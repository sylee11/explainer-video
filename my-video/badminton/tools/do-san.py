"""Đo vị trí người trên sân từ video trận đấu: khớp vạch trắng của sân vào từng khung rồi kẻ lưới mét lên hình.
  .venv/bin/python tools/do-san.py track <video> <moc.json> <thư mục ra>       tách khung và khớp sân (cách một khung)
  .venv/bin/python tools/do-san.py grid <thư mục ra> <ảnh.png> <số cột> <giây ...>   kẻ lưới mét lên các giây đó

moc.json: {"area": [x0, y0, x1, y1], "segments": [{"at": 12.4, "from": 6.3, "to": 31.7, "points": [[x, z, px, py], ...]}]}
  area = vùng hình có mặt sân (bỏ khán đài, chữ). Mỗi góc máy liền mạch là một segment; at = giây của khung đã chấm điểm.
  points = 6 tới 9 giao điểm vạch, chấm trên khung ở giây at. Pixel theo khung gốc. Giao điểm phải trải ra cả hai nửa sân.
  x sang phải nhìn từ nửa sân gần máy, z > 0 là nửa sân gần máy, mét, lưới ở z = 0.
  Vạch: biên đơn x ±2.59, biên đôi ±3.05, giữa 0; giao cầu trước z ±1.98, giao cầu đôi ±5.94, cuối sân ±6.70.
"""
import glob, json, os, subprocess, sys
from concurrent.futures import ProcessPoolExecutor
os.environ.setdefault('OPENBLAS_NUM_THREADS', '1')
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy.ndimage import gaussian_filter, map_coordinates

S, DB, SV, L, B = 2.59, 3.05, 1.98, 5.94, 6.70

def fit(X, Y, w=None):
    X, Y = np.asarray(X, float), np.asarray(Y, float); w = np.ones(len(X)) if w is None else w
    k = 2 / np.ptp(Y, axis=0).max(); m = Y.mean(0); n = np.array([[k, 0, -k * m[0]], [0, k, -k * m[1]], [0, 0, 1]])
    x, z = X.T; u, v = ((Y - m) * k).T; O = 0 * x; o = O + 1
    A = np.r_[np.c_[x, z, o, O, O, O, -u * x, -u * z, -u] * w[:, None], np.c_[O, O, O, x, z, o, -v * x, -v * z, -v] * w[:, None]]
    H = np.linalg.inv(n) @ np.linalg.eigh(A.T @ A)[1][:, 0].reshape(3, 3); return H / H[2, 2]
def project(H, X): q = np.c_[X, np.ones(len(X))] @ H.T; return q[:, :2] / q[:, 2:]

seg = [((x, z), (1, 0)) for z in (-B, -L, -SV, SV, L, B) for x in np.arange(-3, 3.01, .1)]
seg += [((x, z), (0, 1)) for x in (-DB, -S, S, DB) for z in np.arange(-6.6, 6.61, .1)]
seg += [((0, z), (0, 1)) for z in np.r_[np.arange(-6.6, -2, .1), np.arange(2.1, 6.61, .1)]]
P, D = np.array([s[0] for s in seg]), np.array([s[1] for s in seg]) * .05

def white(path):
    a = np.asarray(Image.open(path)).astype(float); return gaussian_filter(a.min(2) - 0.35 * np.maximum(0, a[:, :, 1] - a[:, :, 0]), 1.2)
def refine(H, im, area, R, rounds):
    err, used = 99., 0
    for k in range(rounds):
        r = max(7, R * 0.6 ** k); p = project(H, P); n = project(H, P + D) - p; n /= np.linalg.norm(n, axis=1)[:, None] + 1e-9; n = np.c_[-n[:, 1], n[:, 0]]
        ok = (p[:, 0] > area[0]) & (p[:, 0] < area[2]) & (p[:, 1] > area[1]) & (p[:, 1] < area[3]); o = np.arange(-r, r + .1, 1.)
        s = map_coordinates(im, [p[:, 1:2] + n[:, 1:2] * o, p[:, 0:1] + n[:, 0:1] * o], order=1, mode='nearest')
        j = (s - 12 * np.abs(o) / r).argmax(1); ok &= s.max(1) - np.median(s, 1) > 28; used = int(ok.sum())
        if used < 40: return H, 99., used
        X, Y = P[ok], (p + n * o[j][:, None])[ok]; w = np.ones(used)
        for _ in range(4): G = fit(X, Y, w); e = np.linalg.norm(project(G, X) - Y, axis=1); w = 1 / (1 + (e / 2.5) ** 2)
        H, err = G, float(np.median(e))
    return H, err, used

def follow(H, i, step, end, frames, area):
    out = {}
    while (end - i) * step >= 0:
        H1, e, n = refine(H, white(f'{frames}/{i:05d}.jpg'), area, 20, 4); out[i] = (H1, e, n)
        if e < 6: H = H1
        i += step
    return out

def track(video, marks, out):
    frames = os.path.join(out, 'khung'); os.makedirs(frames, exist_ok=True); spec = json.load(open(marks)); res, jobs = {}, []
    if not glob.glob(frames + '/*.jpg'): subprocess.run(['ffmpeg', '-v', 'error', '-i', video, '-vf', 'fps=30', '-q:v', '3', frames + '/%05d.jpg'], check=True)
    total = len(glob.glob(frames + '/*.jpg')); name = lambda i: f'{frames}/{i:05d}.jpg'
    for s in spec['segments']:
        at, a, z = (min(total, max(1, round(t * 30) + 1)) for t in (s['at'], s['from'], s['to'])); q = np.array(s['points'], float)
        H0, e, n = refine(fit(q[:, :2], q[:, 2:]), white(name(at)), spec['area'], 26, 8); res[at] = (H0, e, n)
        jobs += [(H0, at + step, step, end, frames, spec['area']) for step, end in ((2, z), (-2, a))]
    with ProcessPoolExecutor(min(len(jobs), 6)) as pool:
        for part in pool.map(follow, *zip(*jobs)): res.update(part)
    json.dump({str(k): v[0].tolist() for k, v in sorted(res.items()) if v[1] < 6}, open(os.path.join(out, 'san.json'), 'w'))
    lost = [round((k - 1) / 30, 2) for k, v in sorted(res.items()) if v[1] >= 6]; e = [v[1] for v in res.values() if v[1] < 6]
    print(f'{len(e)}/{len(res)} khung khớp, lệch giữa {np.median(e):.1f} px, xa nhất {max(e):.1f} px' if e else 'Không khớp khung nào: xem lại points')
    if lost: print('Mất sân ở giây', lost[:20], '... thêm segment cho đoạn này')

def grid(out, png, cols, *secs):
    H = {int(k): np.array(v) for k, v in json.load(open(os.path.join(out, 'san.json'))).items()}; cols = int(cols); ims = []
    font = lambda n: ImageFont.load_default(size=n)
    for t in map(float, secs):
        i = round(t * 30) + 1; k = min(H, key=lambda q: abs(q - i)); a = Image.open(os.path.join(out, 'khung', f'{k:05d}.jpg')).convert('RGB'); d = ImageDraw.Draw(a); u = a.width / 1080
        pt = lambda x, z: tuple(project(H[k], np.array([[x, z]], float))[0])
        for z in range(-7, 8):
            d.line([pt(-3, z), pt(3, z)], fill=(255, 230, 0) if z else (255, 60, 60), width=max(1, round(2 * u)))
            for x in (-2.9, -.1, 2.6): d.text(pt(x, z), str(z), fill=(255, 255, 0), font=font(26 * u))
        for x in range(-3, 4):
            d.line([pt(x, -7), pt(x, 7)], fill=(255, 120, 255), width=max(1, round(2 * u)))
            for z in (-6.5, 2.4, 4.5): d.text(pt(x, z), str(x), fill=(255, 170, 255), font=font(26 * u))
        d.rectangle((0, 0, 260 * u, 54 * u), fill=0); d.text((6, 4), f'{(k - 1) / 30:.2f}' + ('' if abs(k - i) < 3 else ' (gần nhất)'), fill=(0, 255, 0), font=font(38 * u)); ims.append(a.resize((480, round(480 * a.height / a.width))))
    h = ims[0].height; W = Image.new('RGB', (480 * cols, h * -(-len(ims) // cols)))
    for j, a in enumerate(ims): W.paste(a, (j % cols * 480, j // cols * h))
    W.save(png); print(png)

if __name__ == '__main__':
    if len(sys.argv) < 5 or sys.argv[1] not in ('track', 'grid'): sys.exit(__doc__)
    {'track': track, 'grid': grid}[sys.argv[1]](*sys.argv[2:])
