/** Đo chất lượng rig và silhouette từ khớp thật của khung hình đang hiển thị. Dùng bởi tools/check-style.mjs. */
import { V, BODY } from "./motion-clip.js";

const mid = (a, b) => V.lerp(a, b, 0.5);
export function segments(p) {
  const collar = mid(p.ls, p.rs), pelvis = mid(p.lh, p.rh), out = [["spine", pelvis, collar, BODY.spine]];
  for (const s of ["l", "r"]) out.push(
    [`${s}Shoulder`, collar, p[s + "s"], BODY.shoulder], [`${s}Hip`, pelvis, p[s + "h"], BODY.hip],
    [`${s}UpperArm`, p[s + "s"], p[s + "e"], BODY.upperArm], [`${s}ForeArm`, p[s + "e"], p[s + "w"], BODY.foreArm],
    [`${s}Thigh`, p[s + "h"], p[s + "k"], BODY.thigh], [`${s}Shin`, p[s + "k"], p[s + "a"], BODY.shin], [`${s}Foot`, p[s + "a"], p[s + "t"], BODY.foot]);
  out.push(["neck", collar, p.head, BODY.neck]);
  return out;
}
export const boneError = (p) => Math.max(...segments(p).map(([, a, b, want]) => Math.abs(V.len(V.sub(a, b)) - want)));

/**
 * Tỉ lệ chiều dài tay chân KHÔNG bị bộ phận khác đè lên trong hình chiếu (1 = tách bạch hoàn toàn).
 * project(p) -> [x, y] pixel; ppm = pixel mỗi mét; r = bán kính chi, R = bán kính đầu (mét).
 */
export function silhouette(p, project, ppm, r, R) {
  const segs = segments(p).filter(([n]) => !/Shoulder|Hip|neck|Foot/.test(n)).map(([n, a, b]) => ({ n, a: project(a), b: project(b) }));
  const head = project(p.head), limb = {};
  const dist = (q, { a, b }) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], u = Math.max(0, Math.min(1, ((q[0] - a[0]) * dx + (q[1] - a[1]) * dy) / (dx * dx + dy * dy || 1)));
    return Math.hypot(q[0] - a[0] - dx * u, q[1] - a[1] - dy * u);
  };
  const linked = (m, n) => m === n || (m[0] === n[0] && /Arm/.test(m) && /Arm/.test(n)) || (m[0] === n[0] && /Thigh|Shin/.test(m) && /Thigh|Shin/.test(n));
  for (const s of segs) {
    if (s.n === "spine") continue;
    const key = s.n[0] + (/Arm/.test(s.n) ? "Arm" : "Leg"); limb[key] ??= [0, 0];
    for (let i = 0; i < 24; i++) {
      const u = (i + 0.5) / 24;
      // Gốc chi (sát thân) luôn chạm thân, không tính là lỗi.
      if (/UpperArm|Thigh/.test(s.n) && u < 0.3) continue;
      const q = [s.a[0] + (s.b[0] - s.a[0]) * u, s.a[1] + (s.b[1] - s.a[1]) * u];
      const hit = Math.hypot(q[0] - head[0], q[1] - head[1]) < R * ppm || segs.some((o) => !linked(s.n, o.n) && dist(q, o) < 1.5 * r * ppm);
      limb[key][0] += hit ? 0 : 1; limb[key][1]++;
    }
  }
  const per = Object.fromEntries(Object.entries(limb).map(([k, [a, b]]) => [k, +(a / b).toFixed(2)]));
  const all = Object.values(limb).reduce((q, [a, b]) => [q[0] + a, q[1] + b], [0, 0]);
  return { score: +(all[0] / all[1]).toFixed(2), ...per };
}
