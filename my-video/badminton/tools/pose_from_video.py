#!/usr/bin/env python3
"""Trích chuyển động từ video người thật -> JSON khớp 3D cho nhân vật cầu lông.

Chạy hoàn toàn trên máy bạn; chỉ tải file model MediaPipe một lần (khoảng 30 MB).

  python3 pose_from_video.py goc.mp4 --out ../clips/dap.json --start 3.2 --end 6 --contact 4.85

--contact là giây chạm cầu TRONG VIDEO GỐC. Bỏ trống thì máy đoán (lúc cổ tay phải cao nhất).
Máy KHÔNG nhận ra cây vợt; hướng vợt lấy theo cú đánh mẫu khi phát lại.
"""
import argparse, json, math, os, sys, urllib.request
import cv2
import numpy as np
import mediapipe as mp
from mediapipe.tasks import python as mp_python
from mediapipe.tasks.python import vision

MODEL_URL = "https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_heavy/float16/latest/pose_landmarker_heavy.task"
# Cùng một rig với nhân vật trên web.
with open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "lib", "rig.json")) as _f:
    _RIG = json.load(_f)
BODY, JOINTS = _RIG["bones"], _RIG["joints"]
LM = dict(nose=0, lear=7, rear=8, ls=11, rs=12, le=13, re=14, lw=15, rw=16, lh=23, rh=24, lk=25, rk=26, la=27, ra=28, lt=31, rt=32)
CORE = ["ls", "rs", "le", "re", "lw", "rw", "lh", "rh", "lk", "rk", "la", "ra"]
BONES = [("ls", "rs"), ("ls", "le"), ("le", "lw"), ("rs", "re"), ("re", "rw"), ("ls", "lh"), ("rs", "rh"), ("lh", "rh"),
         ("lh", "lk"), ("lk", "la"), ("rh", "rk"), ("rk", "ra"), ("la", "lt"), ("ra", "rt")]


def unit(v):
    return v / np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-6)


def detect(a):
    if not os.path.exists(a.model):
        os.makedirs(os.path.dirname(a.model), exist_ok=True)
        print("Đang tải model MediaPipe...", file=sys.stderr)
        urllib.request.urlretrieve(MODEL_URL, a.model + ".part")
        os.replace(a.model + ".part", a.model)
    cap = cv2.VideoCapture(a.video)
    if not cap.isOpened():
        sys.exit(f"Không mở được video: {a.video}")
    fps = cap.get(cv2.CAP_PROP_FPS) or 30
    opts = vision.PoseLandmarkerOptions(base_options=mp_python.BaseOptions(model_asset_path=a.model),
                                        running_mode=vision.RunningMode.VIDEO, num_poses=1)
    world, image, vis, writer = [], [], [], None
    end = a.end if a.end is not None else 1e9
    with vision.PoseLandmarker.create_from_options(opts) as lm:
        i = -1
        while True:
            ok, frame = cap.read()
            i += 1
            if not ok or i / fps > end:
                break
            if i / fps < a.start:
                continue
            if a.crop:
                x, y, w, h = a.crop
                frame = frame[y:y + h, x:x + w]
            H, W = frame.shape[:2]
            rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
            r = lm.detect_for_video(mp.Image(image_format=mp.ImageFormat.SRGB, data=np.ascontiguousarray(rgb)), int(i * 1000 / fps))
            if r.pose_world_landmarks:
                world.append([[p.x, -p.y, p.z] for p in r.pose_world_landmarks[0]])  # x phải, y lên, z ra xa máy quay
                image.append([[p.x * W, p.y * H] for p in r.pose_landmarks[0]])
                vis.append([p.visibility for p in r.pose_landmarks[0]])
            else:
                world.append(np.full((33, 3), np.nan)); image.append(np.full((33, 2), np.nan)); vis.append(np.zeros(33))
            if a.preview:
                if writer is None:
                    writer = cv2.VideoWriter(a.preview, cv2.VideoWriter_fourcc(*"mp4v"), fps, (W, H))
                if r.pose_landmarks:
                    pt = lambda n: tuple(int(v) for v in image[-1][LM[n]])
                    for p, q in BONES:
                        cv2.line(frame, pt(p), pt(q), (45, 84, 242), max(2, H // 200))
                writer.write(frame)
    if writer:
        writer.release()
    if not world:
        sys.exit("Không có khung hình nào trong khoảng --start/--end.")
    return fps, np.array(world, float), np.array(image, float), np.array(vis, float)


def fill_and_smooth(x, good, sigma):
    """Nội suy khung bị mất/khuất rồi làm mượt Gauss."""
    t = np.arange(len(x)); out = x.copy()
    for j in range(x.shape[1]):
        ok = good[:, j]
        if ok.sum() < 2:
            ok = np.isfinite(x[:, j, 0])
        for k in range(x.shape[2]):
            out[:, j, k] = np.interp(t, t[ok], x[ok, j, k])
    r = max(1, math.ceil(3 * sigma)); g = np.exp(-.5 * (np.arange(-r, r + 1) / sigma) ** 2); g /= g.sum()
    pad = np.concatenate([np.repeat(out[:1], r, 0), out, np.repeat(out[-1:], r, 0)])
    return np.apply_along_axis(lambda v: np.convolve(v, g, "valid"), 0, pad)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("video"); ap.add_argument("--out", required=True)
    ap.add_argument("--start", type=float, default=0); ap.add_argument("--end", type=float)
    for m in ("setup", "load", "contact", "land"):
        ap.add_argument(f"--{m}", type=float, help=f"giây '{m}' trong video gốc")
    ap.add_argument("--facing", type=float, help="độ: hướng lưới so với hướng nhìn của máy quay (0 = quay từ sau lưng, 90 = lưới ở bên phải khung hình)")
    ap.add_argument("--crop", type=lambda s: [int(v) for v in s.split(",")], help="x,y,w,h: cắt quanh một người nếu có nhiều người")
    ap.add_argument("--left-handed", action="store_true"); ap.add_argument("--smooth", type=float, default=.022, help="giây")
    ap.add_argument("--preview", help="xuất mp4 vẽ khung xương lên video để kiểm tra")
    ap.add_argument("--model", default=os.path.expanduser("~/.cache/badminton-pose/pose_landmarker_heavy.task"))
    a = ap.parse_args()

    fps, world, image, vis = detect(a)
    found = np.isfinite(world[:, 0, 0]); rate = found.mean()
    if rate < .5:
        sys.exit(f"Chỉ thấy người ở {rate:.0%} khung hình. Thử --crop quanh người đánh hoặc video rõ hơn.")
    sig = max(.6, a.smooth * fps)
    world = fill_and_smooth(world, found[:, None] & (vis > .3), sig)
    image = fill_and_smooth(image, found[:, None] & (vis > .3), sig)
    if a.left_handed:  # lật gương để dùng chung nhân vật thuận tay phải
        world[..., 0] *= -1; image[..., 0] *= -1
        swap = {n: ("r" + n[1:] if n[0] == "l" else "l" + n[1:]) if n != "nose" else n for n in LM}
    else:
        swap = {n: n for n in LM}
    P = {n: world[:, LM[swap[n]]] for n in LM}
    I = {n: image[:, LM[swap[n]]] for n in LM}
    n = len(world); sec = lambda i: a.start + i / fps; idx = lambda s: int(np.clip(round((s - a.start) * fps), 0, n - 1))

    hip = (P["lh"] + P["rh"]) / 2
    auto = a.contact is None
    ci = int(np.argmax((P["rw"] - hip)[:, 1])) if auto else idx(a.contact)
    s0, s1 = max(0, ci - int(1.2 * fps)), max(1, ci - int(.2 * fps))
    si = idx(a.setup) if a.setup is not None else s0 + int(np.argmax((P["lw"] - hip)[s0:s1, 1])) if s1 > s0 else 0
    li = idx(a.load) if a.load is not None else round(si + (ci - si) * .5)
    after = np.where((P["rw"] - P["rs"])[ci:, 1] < -.05)[0]
    di = idx(a.land) if a.land is not None else min(n - 1, ci + max(int(.18 * fps), int(after[0]) if len(after) else 0))
    if not si < li < ci < di:
        sys.exit(f"Mốc không theo thứ tự setup<load<contact<land: {[round(sec(i), 2) for i in (si, li, ci, di)]}. "
                 "Nới --start/--end hoặc đặt mốc bằng tay.")

    # Xoay sao cho hướng ngực lúc chạm cầu là hướng lưới.
    if a.facing is not None:
        yaw = math.radians(a.facing)
    else:
        w = slice(max(0, ci - 1), ci + 2); r = (P["rs"] - P["ls"])[w].mean(0)
        yaw = math.atan2(-r[2], r[0])
    cs, sn = math.cos(yaw), math.sin(yaw)
    turn = lambda v: np.stack([v[..., 0] * cs - v[..., 2] * sn, v[..., 1], v[..., 0] * sn + v[..., 2] * cs], -1)

    # Tỉ lệ pixel/mét rồi suy ra dịch chuyển ngang và độ bật nhảy từ ảnh.
    ih = (I["lh"] + I["rh"]) / 2
    rel_i = np.stack([I[k] - ih for k in CORE], 1) * [1, -1]; rel_w = np.stack([P[k] - hip for k in CORE], 1)[..., :2]
    ppm = np.median((rel_i * rel_w).sum((1, 2)) / (rel_w ** 2).sum((1, 2)))
    foot_px = np.maximum.reduce([I[k][:, 1] for k in ("la", "ra", "lt", "rt")])
    t = np.arange(n); b0, b1 = max(0, ci - int(.4 * fps)), min(n - 1, ci + int(.35 * fps))
    base = np.interp(t, [b0, b1], [foot_px[b0], foot_px[b1]])
    jump = np.where((t > b0) & (t < b1), np.clip((base - foot_px) / ppm, 0, .6), 0)
    shift = np.zeros((n, 3)); shift[:, 0] = (ih[:, 0] - ih[ci, 0]) / ppm
    shift = turn(shift); shift[:, 1] = 0; shift[:, 2] += .18

    # Dựng lại theo độ dài xương của nhân vật: giữ hướng, bỏ rung kích thước.
    d = lambda p, q: unit(turn(P[q] - P[p]))
    J = {}; pel = np.zeros((n, 3)); mid = (P["ls"] + P["rs"]) / 2
    up = unit(turn(mid - hip)); neck = pel + up * BODY["spine"]
    J["rh"], J["lh"] = pel + d("lh", "rh") * BODY["hip"], pel - d("lh", "rh") * BODY["hip"]
    J["rs"], J["ls"] = neck + d("ls", "rs") * BODY["shoulder"], neck - d("ls", "rs") * BODY["shoulder"]
    for s in "lr":
        J[s + "e"] = J[s + "s"] + d(s + "s", s + "e") * BODY["upperArm"]; J[s + "w"] = J[s + "e"] + d(s + "e", s + "w") * BODY["foreArm"]
        J[s + "k"] = J[s + "h"] + d(s + "h", s + "k") * BODY["thigh"]; J[s + "a"] = J[s + "k"] + d(s + "k", s + "a") * BODY["shin"]
        J[s + "t"] = J[s + "a"] + d(s + "a", s + "t") * BODY["foot"]
    ears = (P["lear"] + P["rear"]) / 2
    J["head"] = neck + unit(unit(turn(ears - mid)) + up) * BODY["neck"]
    J["nose"] = J["head"] + unit(turn(P["nose"] - ears)) * BODY["nose"]
    low = np.minimum.reduce([J["la"][:, 1] - .07, J["ra"][:, 1] - .07, J["lt"][:, 1] - .03, J["rt"][:, 1] - .03])
    root = shift.copy(); root[:, 1] = jump - low
    for k in J:
        J[k] = J[k] + root
    fore = unit(J["rw"] - J["re"]); J["racket"] = fore
    side = np.tile([0., 0., 1.], (n, 1)); J["face"] = unit(side - fore * (side * fore).sum(1, keepdims=True))

    out = dict(version=1, fps=round(fps, 4), racket="reference", joints=JOINTS,
               marks={k: round(i / fps, 3) for k, i in dict(setup=si, load=li, contact=ci, land=di).items()},
               frames=np.round(np.stack([J[k] for k in JOINTS], 1), 4).tolist())
    os.makedirs(os.path.dirname(os.path.abspath(a.out)), exist_ok=True)
    with open(a.out, "w") as f:
        json.dump(out, f, separators=(",", ":"))
    print(json.dumps(dict(out=a.out, frames=n, fps=round(fps, 2), detected=f"{rate:.0%}", facing_deg=round(math.degrees(yaw)),
                          contact_auto=auto, marks_in_source={k: round(sec(i), 2) for k, i in dict(setup=si, load=li, contact=ci, land=di).items()},
                          jump_m=round(float(jump.max()), 2)), ensure_ascii=False, indent=1))


if __name__ == "__main__":
    main()
