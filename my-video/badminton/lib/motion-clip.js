/**
 * Chuyển động nhân vật cầu lông -> vị trí khớp 3D (mét).
 * Hai nguồn cho cùng một định dạng khớp:
 *   - keyframeClip(keys): tư thế viết tay, nội suy mượt.
 *   - poseClip(json, marks): dữ liệu từ tools/pose_from_video.py (video người thật).
 *
 * Hệ toạ độ người chơi: x = phải, y = lên, z = hướng về lưới. Thuận tay phải.
 */
import rig from "./rig.json" with { type: "json" };

const V = {
  add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]],
  sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
  mul: (a, k) => [a[0] * k, a[1] * k, a[2] * k],
  dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
  len: (a) => Math.hypot(...a),
  lerp: (a, b, u) => a.map((v, i) => v + (b[i] - v) * u),
};
V.norm = (a) => V.mul(a, 1 / (V.len(a) || 1));
V.reject = (a, n) => V.sub(a, V.mul(n, V.dot(a, n)));
export { V };

/** Tỷ lệ cơ thể dùng chung cho mọi cú đánh, mọi nhân vật và tools/pose_from_video.py. */
export const BODY = Object.freeze(rig.bones);
export const JOINTS = rig.joints;

/** Khớp giữa của chuỗi hai xương; `pole` là hướng khuỷu/gối muốn gập về. */
export function twoBone(root, target, a, b, pole) {
  let d = V.sub(target, root);
  const len = Math.min(V.len(d), (a + b) * 0.999);
  d = V.norm(d);
  const end = V.add(root, V.mul(d, len));
  const along = (a * a - b * b + len * len) / (2 * len);
  const out = Math.sqrt(Math.max(0, a * a - along * along));
  const side = V.norm(V.reject(pole, d));
  return [V.add(root, V.add(V.mul(d, along), V.mul(side, out))), end];
}

/** Tham số tư thế -> khớp. Góc yaw dương = xoay người sang phải (vai phải lùi về sau). */
export function solvePose(p) {
  const right = (yaw) => [Math.cos(yaw), 0, -Math.sin(yaw)];
  const front = (yaw) => [Math.sin(yaw), 0, Math.cos(yaw)];
  const up = V.norm([p.tilt[0], 1, p.tilt[1]]);
  const chestR = V.norm(V.add(V.reject(right(p.chest), up), V.mul(up, p.raise)));
  const hipR = right(p.hips);
  const neck = V.add(p.pelvis, V.mul(up, BODY.spine));
  const rs = V.add(neck, V.mul(chestR, BODY.shoulder)), ls = V.add(neck, V.mul(chestR, -BODY.shoulder));
  const rh = V.add(p.pelvis, V.mul(hipR, BODY.hip)), lh = V.add(p.pelvis, V.mul(hipR, -BODY.hip));
  const [re, rw] = twoBone(rs, V.add(rs, p.rHand), BODY.upperArm, BODY.foreArm, p.rElbow);
  const [le, lw] = twoBone(ls, V.add(ls, p.lHand), BODY.upperArm, BODY.foreArm, p.lElbow);
  const toe = (yaw, pitch) => V.add(V.mul(front(yaw), Math.cos(pitch)), [0, -Math.sin(pitch), 0]);
  const rFront = front(p.rFoot[3]), lFront = front(p.lFoot[3]);
  const [rk, ra] = twoBone(rh, p.rFoot.slice(0, 3), BODY.thigh, BODY.shin, V.add(rFront, V.mul(front(p.hips), 0.6)));
  const [lk, la] = twoBone(lh, p.lFoot.slice(0, 3), BODY.thigh, BODY.shin, V.add(lFront, V.mul(front(p.hips), 0.6)));
  const headUp = V.norm(V.add(up, [0, 0.8, 0]));
  const head = V.add(neck, V.mul(headUp, BODY.neck));
  const gaze = V.norm([Math.sin(p.look[0]) * Math.cos(p.look[1]), Math.sin(p.look[1]), Math.cos(p.look[0]) * Math.cos(p.look[1])]);
  return {
    head, nose: V.add(head, V.mul(gaze, BODY.nose)), ls, rs, le, re, lw, rw, lh, rh, lk, rk, la, ra,
    lt: V.add(la, V.mul(toe(p.lFoot[3], p.lFoot[4]), BODY.foot)),
    rt: V.add(ra, V.mul(toe(p.rFoot[3], p.rFoot[4]), BODY.foot)),
    racket: V.norm(p.racket),
    face: V.norm(V.reject(p.face, V.norm(p.racket))),
  };
}

/** Ép tư thế bất kỳ về đúng BODY: giữ hướng từng xương, thay độ dài, đi từ hông ra ngoài. */
export function conform(p) {
  const step = (from, a, b, len) => V.add(from, V.mul(V.norm(V.sub(b, a)), len));
  const pelvis = V.lerp(p.lh, p.rh, 0.5), chest = V.lerp(p.ls, p.rs, 0.5), q = { ...p };
  const collar = step(pelvis, pelvis, chest, BODY.spine);
  for (const s of ["l", "r"]) {
    const o = s === "l" ? "r" : "l", k = (n) => s + n;
    q[k("h")] = step(pelvis, p[o + "h"], p[k("h")], BODY.hip);
    q[k("k")] = step(q[k("h")], p[k("h")], p[k("k")], BODY.thigh);
    q[k("a")] = step(q[k("k")], p[k("k")], p[k("a")], BODY.shin);
    q[k("t")] = step(q[k("a")], p[k("a")], p[k("t")], BODY.foot);
    q[k("s")] = step(collar, p[o + "s"], p[k("s")], BODY.shoulder);
    q[k("e")] = step(q[k("s")], p[k("s")], p[k("e")], BODY.upperArm);
    q[k("w")] = step(q[k("e")], p[k("e")], p[k("w")], BODY.foreArm);
  }
  q.head = step(collar, chest, p.head, BODY.neck);
  q.nose = step(q.head, p.head, p.nose, BODY.nose);
  return q;
}

/** Nội suy bậc ba đơn điệu: mượt, không vọt quá tư thế đã đặt. */
export function pchip(ts, ys, t, flow = false) {
  const n = ts.length;
  if (t <= ts[0]) return ys[0];
  if (t >= ts[n - 1]) return ys[n - 1];
  let i = 0;
  while (t > ts[i + 1]) i++;
  const slope = (k) => (ys[k + 1] - ys[k]) / (ts[k + 1] - ts[k]);
  const tangent = (k) => {
    if (k === 0 || k === n - 1) return flow ? slope(Math.min(k, n - 2)) : 0; // flow: không dừng ở hai đầu
    const a = slope(k - 1), b = slope(k);
    if (a * b <= 0) return 0;
    const h0 = ts[k] - ts[k - 1], h1 = ts[k + 1] - ts[k];
    const w1 = 2 * h1 + h0, w2 = h1 + 2 * h0;
    return (w1 + w2) / (w1 / a + w2 / b);
  };
  const h = ts[i + 1] - ts[i], u = (t - ts[i]) / h;
  const u2 = u * u, u3 = u2 * u;
  return (2 * u3 - 3 * u2 + 1) * ys[i] + (u3 - 2 * u2 + u) * h * tangent(i)
    + (3 * u2 - 2 * u3) * ys[i + 1] + (u3 - u2) * h * tangent(i + 1);
}

/**
 * Cú đánh liên tục: mỗi bộ phận có đường thời gian riêng nên hông, vai, tay, chân lệch pha như thật.
 *   tracks: { kênh: [[giây, giá trị], ...] }   smooth: { kênh: sigma giây }
 * rToe/lToe = [x, y, z, yaw, độ chúi] của MŨI chân; chân trụ đứng yên khi hai mốc liền nhau bằng nhau.
 */
/** Mũi chân [x, y, z, yaw, độ chúi] -> mắt cá. */
export const ankle = ([x, y, z, yaw, pitch]) => [x - BODY.foot * Math.cos(pitch) * Math.sin(yaw), y + BODY.foot * Math.sin(pitch), z - BODY.foot * Math.cos(pitch) * Math.cos(yaw), yaw, pitch];

export function trackClip(duration, tracks, smooth = {}) {
  const RATE = 480, n = Math.ceil(duration * RATE), baked = {};
  for (const [name, keys] of Object.entries(tracks)) {
    const ts = keys.map((k) => k[0]), size = [].concat(keys[0][1]).length;
    const sigma = (smooth[name] ?? smooth.default ?? 0.02) * RATE, r = Math.ceil(sigma * 3);
    const w = Array.from({ length: 2 * r + 1 }, (_, i) => Math.exp(-0.5 * ((i - r) / sigma) ** 2)), sum = w.reduce((a, b) => a + b);
    baked[name] = Array.from({ length: size }, (_, c) => {
      const ys = keys.map((k) => [].concat(k[1])[c]), raw = Float64Array.from({ length: n + 1 }, (_, i) => pchip(ts, ys, i / RATE));
      return raw.map((_, i) => { let v = 0; for (let j = -r; j <= r; j++) v += w[j + r] * raw[Math.min(n, Math.max(0, i + j))]; return v / sum; });
    });
  }
  return {
    duration,
    /** Tham số tư thế thô (chưa giải khớp), để ghép cú đánh vào chuyển động di chuyển. */
    params(t) {
      const f = Math.min(n, Math.max(0, t * RATE)), a = Math.floor(f), b = Math.min(n, a + 1), p = {};
      for (const [name, cols] of Object.entries(baked)) {
        const v = cols.map((c) => c[a] + (c[b] - c[a]) * (f - a));
        p[name] = v.length > 1 ? v : v[0];
      }
      return p;
    },
    at(t) { const p = this.params(t); return solvePose({ ...p, rFoot: ankle(p.rToe), lFoot: ankle(p.lToe) }); },
  };
}

export function keyframeClip(keys) {
  const full = [];
  for (const k of keys) full.push({ ...(full.at(-1) || {}), ...k });
  const ts = full.map((k) => k.t);
  const channels = Object.keys(full[0]).filter((k) => k !== "t");
  return {
    duration: ts.at(-1),
    at(t) {
      const p = {};
      for (const c of channels) {
        const v = full.map((k) => k[c]);
        p[c] = Array.isArray(v[0]) ? v[0].map((_, i) => pchip(ts, v.map((x) => x[i]), t)) : pchip(ts, v, t);
      }
      return solvePose(p);
    },
  };
}

/**
 * Bọc JSON từ video thật. `marks` là mốc của bài hướng dẫn (setup/load/contact/land);
 * json.marks là mốc tương ứng trong video gốc. Thời gian được co giãn để hai bên khớp nhau,
 * nên chữ và chú thích của cảnh vẫn rơi đúng khoảnh khắc.
 * Máy không nhận ra vợt, nên json.racket = "reference" sẽ mượn hướng vợt của cú mẫu.
 */
export function poseClip(json, marks, reference = null) {
  const names = ["setup", "load", "contact", "land"].filter((n) => json.marks?.[n] != null);
  if (!names.includes("contact")) throw new Error("Pose JSON thiếu marks.contact (giây chạm cầu)");
  const dst = names.map((n) => marks[n]), src = names.map((n) => json.marks[n]);
  const warp = (t) => {
    if (t <= dst[0]) return src[0] + (t - dst[0]);
    if (t >= dst.at(-1)) return src.at(-1) + (t - dst.at(-1));
    let i = 0;
    while (t > dst[i + 1]) i++;
    return src[i] + ((t - dst[i]) / (dst[i + 1] - dst[i])) * (src[i + 1] - src[i]);
  };
  const idx = JOINTS.map((n) => json.joints.indexOf(n));
  const missing = JOINTS.filter((_, i) => idx[i] < 0);
  if (missing.length) throw new Error(`Pose JSON thiếu khớp: ${missing.join(", ")}`);
  return {
    duration: json.frames.length / json.fps,
    at(t) {
      const f = Math.min(json.frames.length - 1, Math.max(0, warp(t) * json.fps));
      const a = Math.floor(f), b = Math.min(a + 1, json.frames.length - 1);
      const pose = {};
      JOINTS.forEach((n, i) => { pose[n] = V.lerp(json.frames[a][idx[i]], json.frames[b][idx[i]], f - a); });
      if (json.racket === "reference" && reference) {
        const model = reference.at(t);
        pose.racket = model.racket; pose.face = model.face;
      }
      pose.racket = V.norm(pose.racket);
      pose.face = V.norm(V.reject(pose.face, pose.racket));
      return conform(pose);
    },
  };
}
