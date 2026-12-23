#!/usr/bin/env node
/**
 * Kiểm tra cơ học chuyển động của một cú đánh, không cần trình duyệt.
 *   node my-video/badminton/tools/check-motion.mjs [smash|lunge|weak]
 */
import * as strokes from "../lib/strokes.js";
import { V, BODY } from "../lib/motion-clip.js";
import { segments, boneError } from "../lib/audit.js";
import { STICKMAN as SM } from "../lib/stickman-style.js";

const name = process.argv[2] || "smash", clip = strokes[name], M = strokes.SMASH_MARKS;
if (!clip) { console.error(`Không có cú "${name}"`); process.exit(2); }
const isSmash = name === "smash", dt = 1 / 240, N = Math.floor(clip.duration / dt), T = (i) => i * dt;
const P = Array.from({ length: N + 1 }, (_, i) => clip.at(T(i)));
let bad = 0;
const report = (ok, label, value) => { if (!ok) bad++; console.log(`${ok ? "ĐẠT " : "LỖI "} ${label}: ${value}`); };
const palm = (p) => V.add(p.rw, V.mul(V.norm(V.sub(p.rw, p.re)), 0.045));
const tip = (p) => V.add(palm(p), V.mul(p.racket, 0.485));
const vel = (f) => P.map((_, i) => { const a = Math.max(0, i - 1), b = Math.min(N, i + 1); return V.mul(V.sub(f(P[b]), f(P[a])), 1 / ((b - a) * dt)); });
const deg = (a, b) => Math.acos(Math.max(-1, Math.min(1, V.dot(V.norm(a), V.norm(b))))) * 180 / Math.PI;

// 1. Khung xương
report(Math.max(...P.map(boneError)) < 0.001, "Sai lệch độ dài xương", `${(Math.max(...P.map(boneError)) * 1000).toFixed(2)} mm`);

// 2. Liên tục: vận tốc khớp thân dưới không được đổi đột ngột (bỏ tay vợt vì cú quất vốn rất nhanh)
let jerk = [0, 0, ""];
for (const j of ["head", "lh", "rh", "lk", "rk", "lt", "rt", "ls", "rs", "le", "lw"]) {
  const v = vel((p) => p[j]);
  for (let i = 3; i < N - 3; i++) { const d = V.len(V.sub(v[i + 2], v[i - 2])); if (d > jerk[0]) jerk = [d, T(i), j]; }
}
report(jerk[0] < 2.2, "Đổi vận tốc lớn nhất trong 1/60 giây (tối đa 2.2 m/s)", `${jerk[0].toFixed(2)} m/s, khớp ${jerk[2]} lúc ${jerk[1].toFixed(2)}s`);

// 3. Chân trụ không trượt: mũi chân chạm sàn thì phải đứng yên
let slip = [0, 0];
for (const j of ["lt", "rt"]) { const v = vel((p) => p[j]); P.forEach((p, i) => { if (p[j][1] < 0.04) { const s = Math.hypot(v[i][0], v[i][2]); if (s > slip[0]) slip = [s, T(i)]; } }); }
const low = Math.min(...P.flatMap((p) => [p.lt[1], p.rt[1], p.la[1], p.ra[1]]));
report(slip[0] < 0.35, "Trượt chân khi đang chạm sàn (tối đa 0.35 m/s)", `${slip[0].toFixed(2)} m/s lúc ${slip[1].toFixed(2)}s`);
report(low > SM.limb - 0.012, "Chân không lún sàn", `thấp nhất ${(low * 100).toFixed(1)} cm (bán kính ống ${SM.limb * 100})`);

// 4. Xuyên thân: khoảng cách hai ống không kề nhau
function segDist(a, b, c, d) {
  let best = 9;
  for (let i = 0; i <= 8; i++) for (const [p, u, w] of [[V.lerp(a, b, i / 8), c, d], [V.lerp(c, d, i / 8), a, b]]) {
    const uw = V.sub(w, u), k = Math.max(0, Math.min(1, V.dot(V.sub(p, u), uw) / (V.dot(uw, uw) || 1)));
    best = Math.min(best, V.len(V.sub(p, V.add(u, V.mul(uw, k)))));
  }
  return best;
}
let clash = [9, "", 0], hoop = [9, 0];
P.forEach((p, i) => {
  const s = segments(p), get = (n) => s.find((q) => q[0] === n);
  const test = (m, n) => { const A = get(m), B = get(n), d = segDist(A[1], A[2], B[1], B[2]) - 2 * SM.limb; if (d < clash[0]) clash = [d, `${m}/${n}`, T(i)]; };
  for (const m of ["lForeArm", "rForeArm"]) for (const n of ["spine", "lThigh", "rThigh"]) test(m, n);
  test("lForeArm", "rForeArm"); test("lShin", "rShin"); test("lThigh", "rShin"); test("rThigh", "lShin"); test("lFoot", "rFoot");
  for (const [m, a, b] of s) if (/ForeArm|Upper/.test(m)) { const d = segDist(a, b, p.head, p.head) - SM.limb - SM.head; if (d < clash[0]) clash = [d, `${m}/đầu`, T(i)]; }
  const shaft = V.add(palm(p), V.mul(p.racket, 0.6)), bar = Math.min(segDist(palm(p), shaft, p.head, p.head) - SM.head, segDist(tip(p), shaft, get("spine")[1], get("spine")[2]) - 0.05);
  if (bar < hoop[0]) hoop = [bar, T(i)];
});
report(clash[0] > -0.005, "Tay chân không xuyên thân/đầu", `khe nhỏ nhất ${(clash[0] * 100).toFixed(1)} cm, ${clash[1]} lúc ${clash[2].toFixed(2)}s`);
report(hoop[0] > -0.005, "Vợt không xuyên đầu/thân", `khe nhỏ nhất ${(hoop[0] * 100).toFixed(1)} cm lúc ${hoop[1].toFixed(2)}s`);
const wrist = P.reduce((m, p, i) => { const a = deg(p.racket, V.sub(p.rw, p.re)); return a > m[0] ? [a, T(i)] : m; }, [0, 0]);
report(wrist[0] < 125, "Góc vợt so với cẳng tay (tối đa 125°)", `${wrist[0].toFixed(0)}° lúc ${wrist[1].toFixed(2)}s`);

if (isSmash) {
  const c = Math.round(M.contact / dt), from = Math.round(1.05 / dt), to = Math.round(1.62 / dt);
  // 5. Chuỗi động lực: hông -> vai -> khuỷu -> đầu vợt
  const yaw = (p, l, r) => Math.atan2(-(p[r][2] - p[l][2]), p[r][0] - p[l][0]);
  const rate = (f) => P.map((_, i) => i && i < N ? Math.abs(f(P[i + 1]) - f(P[i - 1])) / (2 * dt) : 0);
  const peak = (a) => { let k = from; for (let i = from; i <= to; i++) if (a[i] > a[k]) k = i; return k; };
  const speed = (f) => vel(f).map(V.len), head = speed(tip);
  const chain = { hông: peak(rate((p) => yaw(p, "lh", "rh"))), vai: peak(rate((p) => yaw(p, "ls", "rs"))),
    khuỷu: peak(speed((p) => V.sub(p.re, p.rs))), "đầu vợt": peak(head) };
  const order = Object.values(chain);
  report(order.every((k, i) => !i || k > order[i - 1]), "Chuỗi lực hông → vai → khuỷu → vợt", Object.entries(chain).map(([k, i]) => `${k} ${T(i).toFixed(3)}s`).join(", "));
  report(Math.abs(T(chain["đầu vợt"]) - M.contact) < 0.02, "Đầu vợt nhanh nhất đúng lúc chạm (lệch dưới 20 ms)", `${head[chain["đầu vợt"]].toFixed(0)} m/s, lệch ${((T(chain["đầu vợt"]) - M.contact) * 1000).toFixed(0)} ms`);
  const pre = Math.max(...head.slice(from, Math.round(1.28 / dt)));
  report(head[c] / pre > 3, "Lấy đà rồi tăng tốc (gấp trên 3 lần)", `${pre.toFixed(1)} → ${head[c].toFixed(1)} m/s`);
  // 6. Vợt và cầu
  const out = strokes.SMASH_OUT;
  if (out) {
    report(deg(P[c].face, out) < 8, "Mặt vợt vuông góc hướng cầu đi (tối đa 8°)", `${deg(P[c].face, out).toFixed(1)}°`);
    report(deg(vel(tip)[c], out) < 30, "Hướng quất trùng hướng cầu đi (tối đa 30°)", `${deg(vel(tip)[c], out).toFixed(1)}°`);
  } else report(false, "Mặt vợt so với hướng cầu đi", "chưa có định nghĩa chung giữa vợt và cầu");
  // 7. Trên không phải rơi theo trọng lực; trọng tâm dồn đúng chân
  const y = P.map((p) => (p.lh[1] + p.rh[1]) / 2), acc = [], h = 6;
  const air = (i) => P[i] && Math.min(P[i].lt[1], P[i].rt[1]) > 0.06, edge = 12; // bỏ 50 ms lúc bật và chạm đất
  P.forEach((p, i) => { if (air(i - edge) && air(i) && air(i + edge)) acc.push((y[i + h] - 2 * y[i] + y[i - h]) / (h * dt) ** 2); });
  const mean = acc.reduce((a, b) => a + b, 0) / acc.length, spread = Math.max(...acc.map((a) => Math.abs(a - mean)));
  report(Math.abs(mean + 9.81) < 2 && spread < 4, "Rơi tự do trên không (−9.8 m/s²)", `trung bình ${mean.toFixed(1)}, dao động ±${spread.toFixed(1)}, bay ${((acc.length + 2 * edge) * dt).toFixed(2)}s`);
  const load = (t) => { const p = P[Math.round(t / dt)], m = (k) => (p["l" + k][2] + p["r" + k][2]) / 2; return (m("h") - p.la[2]) / ((p.ra[2] - p.la[2]) || 1); };
  report(load(1.02) > 0.55, "Dồn trọng tâm về chân phải trước khi bật (trên 55%)", `${(load(1.02) * 100).toFixed(0)}%`);
  const end = P[N], home = P[0];
  report(V.len(V.sub(end.head, home.head)) < 0.03, "Hồi về đúng tư thế chuẩn bị", `lệch ${(V.len(V.sub(end.head, home.head)) * 100).toFixed(1)} cm`);
}
process.exit(bad ? 1 : 0);
