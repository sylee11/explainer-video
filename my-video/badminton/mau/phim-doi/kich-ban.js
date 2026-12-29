/**
 * Dữ liệu phim "Thủ như tường": một pha đánh đôi đo từ video gốc và dòng thời gian. Hình (index.html) và tiếng (am-thanh.mjs) cùng đọc file này.
 * Giờ pha cầu = giây của video gốc. Toạ độ sân: x sang phải nhìn từ phía Cam, z > 0 là nửa sân Cam, mét.
 * near, near2 = Cam (đội thủ); far, far2 = Xanh (đội đập). side 1 = thuận tay, -1 = trái tay.
 */
import { V } from "../../../lib/motion-clip.js";
import { createRally, sweetSpot } from "../../../lib/rally.js";
import { DO_NGUOI, XOAC, mung } from "./dong-tac.js";
const HARD = { sag: 0.05, drag: 1.6 };
// [giây, ai, loại, bên, x, z, đường cầu, phách trên phim]
const P = [
  [0.42, "far", "low", 1, -0.4, -2.1, { sag: 0.7 }, 6.4], [1.13, "near", "low", 1, 1.35, 2.95, { apex: 4.6, own: XOAC }, 8],
  [1.78, "far2", "over", 1, 0.85, -4.3, HARD, 10], [2.12, "near", "drive", -1, 1.35, 3.4, { apex: 3.5 }, 11],
  [2.54, "far2", "arm", 1, 0.95, -3.8, HARD, 12], [2.86, "near", "drive", 1, 1.3, 3.3, { apex: 4.1 }, 13],
  [3.66, "far2", "over", 1, 0.75, -4.4, HARD, 15], [3.93, "near", "drive", 1, 1.35, 3.3, { apex: 4.7 }, 16],
  [5.12, "far2", "over", 1, 0.9, -4.6, HARD, 19], [5.5, "near", "low", -1, 1.5, 3.3, { apex: 4.5 }, 20],
  [6.5, "far", "over", 1, -0.25, -4.2, HARD, 22], [6.93, "near", "drive", -1, 1.35, 3.2, { apex: 4.8 }, 23],
  [8.2, "far", "over", 1, 0.4, -4.4, HARD, 26], [8.58, "near", "drive", 1, 1.35, 3.25, { apex: 4.5 }, 27],
  [9.62, "far2", "over", 1, -0.35, -3.8, HARD, 29], [9.93, "near2", "low", -1, -0.75, 3.2, { apex: 3.7 }, 30],
  [10.5, "far", "arm", 1, 0.5, -3.6, HARD, 31], [10.88, "near", "low", -1, 1.1, 2.9, { apex: 4.5 }, 32],
  [11.75, "far2", "over", 1, -0.35, -4.5, HARD, 34], [12.12, "near", "low", 1, 1.5, 3.3, { apex: 3.8, own: DO_NGUOI }, 37],
  [12.82, "far2", "arm", 1, 0.55, -3.9, { sag: 0.35 }, 40], [13.35, "near2", "drive", 1, -0.1, 2.6, { apex: 3.6 }, 41],
  [13.95, "far2", "over", 1, 0.8, -3.9, { sag: 0.2, drag: 1.4 }, 43], [14.6, "near", "low", 1, 1.25, 3.15, { apex: 5.3 }, 45],
  [15.83, "far", "over", 1, -0.4, -4.6, HARD, 48], [16.2, "near2", "drive", -1, -0.95, 3.1, { apex: 3.6 }, 49],
  [16.65, "far2", "arm", 1, -0.4, -3.1, HARD, 50], [16.97, "near2", "low", 1, -1.0, 3.0, { apex: 3.0 }, 51],
  [17.42, "far2", "drive", 1, -0.1, -2.8, { sag: 0.2 }, 52], [17.82, "near2", "drive", -1, -1.35, 2.9, { sag: 0.5 }, 53],
  [18.17, "far2", "drive", 1, -0.4, -2.5, { sag: 0.35 }, 54], [18.52, "near2", "drive", 1, -1.5, 2.4, { apex: 3.3 }, 55],
  [18.97, "far2", "arm", 1, -0.4, -2.7, { apex: 3.7, drag: 0.7 }, 57],
];
/** Quả thứ 17: Cam để cầu bay qua, rơi sau vạch cuối sân (vạch ở 6,70 m). */
export const LAND = [20.05, [-0.85, 6.93]], LINE_Z = 6.7;
const path = (s) => s.split(",").map((q) => q.trim().split(" ").map(Number));
const STOPS = {
  near: path("-1 -.2 3.3,.5 -.1 3.2,1.6 1.25 3.3,2.5 1.3 3.4,3.4 1.1 3.3,4.7 1.4 3.3,6.2 1.3 3.2,7.8 1.3 3.2,9.2 1.4 3.1,10.1 1.3 2.9,11.4 .9 3,11.7 1.05 3.1,13.6 .9 3.1,14.1 .95 3,15.3 1 3,16.1 1.2 3,17.4 1.2 2.9,18.4 1.2 2.7,20.2 1.2 2.7,21.4 .5 2.6,26 .5 2.6"),
  near2: path("-1 .2 2.2,.5 .1 2.2,.9 -.3 2.3,1.3 -.45 2.6,1.7 -.6 2.9,2.2 -.8 3,3 -1.25 3.1,4.5 -1.25 3,6.2 -.95 3.1,7.8 -.8 3,9.2 -.8 3.1,10.6 -1.1 3.2,11.6 -1.1 3.1,12.3 -1.1 2.9,12.9 -.6 2.8,13.8 -.1 2.7,14.4 -.2 2.6,15.2 -.4 2.7,15.7 -.85 2.9,19.2 -1.5 2.6,20.2 -1.3 2.8,21.4 -.5 2.7,26 -.5 2.7"),
  far: path("-1 -.7 -1.9,.9 -.4 -2.3,1.4 -.2 -2.5,1.9 0 -2.7,2.6 .1 -2.9,5 .1 -2.9,5.5 .1 -3.1,7.3 0 -4.5,9.2 .5 -4,10 .45 -3.6,11.1 .4 -3,11.8 .4 -2.8,12.4 .1 -2.8,13.1 -.2 -2.9,13.7 -.4 -3.3,14.4 -.6 -3.7,15 -.5 -4.3,16.5 0 -4.2,17.1 .4 -4,18 .5 -3.9,19 .6 -3.8,20.6 .6 -3.7,26 .6 -3.6"),
  far2: path("-1 .2 -4.4,.9 .4 -4.3,3 .6 -4.1,4.3 .9 -4.1,5.8 .9 -3.9,6.6 .8 -3.6,7.3 .3 -3.1,8 .1 -3,8.9 .3 -3,10.4 -.5 -3.7,11 -.4 -4.1,12.3 .1 -4.2,14.6 .8 -3.4,15.1 .5 -2.9,15.8 .2 -2.8,20.4 -.5 -2.8,26 -.5 -2.8"),
};
export const notes = [], WHO = ["near", "near2", "far", "far2"];
const busy = (w, t) => P.some(([q, who, kind, , , , o]) => who === w && (kind === "over" ? t > q - 0.62 && t < q + 0.52 : Math.abs(t - q) < (o.own ? 0.42 : 0.24)));
// Mốc đứng nằm trong lúc đang đánh thì bỏ; mốc đòi chạy quá 4,4 m/giây thì kéo lại gần cú trước và cú sau.
for (const w of WHO) {
  STOPS[w] = STOPS[w].filter(([t]) => !busy(w, t)); const own = P.filter((s) => s[1] === w).flatMap(([t, , kind, , x, z]) => (kind === "over" ? [[t - 0.5, x, z], [t + 0.36, x, z - Math.sign(z) * 0.45]] : [[t - 0.05, x, z], [t + 0.14, x, z]]).map((k) => [...k, true])), keys = [...STOPS[w], ...own].sort((p, q) => p[0] - q[0]);
  for (let n = 0; n < 60; n++) for (let i = 0; i < keys.length; i++) { const k = keys[i]; if (k[3]) continue; for (const o of [keys[i - 1], keys[i + 1]]) if (o) { const d = Math.hypot(k[1] - o[1], k[2] - o[2]), top = 4.4 * Math.abs(k[0] - o[0]); if (d > top) { const m = top / d; k[1] = o[1] + (k[1] - o[1]) * m; k[2] = o[2] + (k[2] - o[2]) * m; } } }
  for (let i = 1; i < keys.length; i++) { const p = keys[i - 1], q = keys[i], v = Math.hypot(p[1] - q[1], p[2] - q[2]) / (q[0] - p[0]); if (v > 5) notes.push(`${w} ${p[0].toFixed(2)}-${q[0].toFixed(2)}: ${v.toFixed(1)} m/s`); }
}
const END = 26, CROUCH = 0.15, R = createRally({ id: "thu-nhu-tuong", duration: END, pace: 0.17, hop: { near: [], near2: [], far: [], far2: [] }, relax: { far: [[20.4, 90]], far2: [[20.3, 90]] },
  miss: [{ who: "near", t: 21.3, own: mung(-1, 0.1), at: [0.5, 2.6] }, { who: "near2", t: 21.15, own: mung(1, 0.03), at: [-0.5, 2.7] }],
  shots: [...P.map(([t, who, kind, side, x, z, o]) => ({ who, t, kind, side, at: [x, z], ...o })), { t: LAND[0], land: LAND[1] }], ...STOPS,
  low: { near: [[0, CROUCH], [19, CROUCH], [20, 0]], near2: [[0, CROUCH], [19, CROUCH], [20, 0]], far: [[0, 0.1], [19.6, 0.1], [20.4, 0]], far2: [[0, 0.07], [19.6, 0.07], [20.3, 0]] } });
// Cầu phải qua trên mép lưới (1,55 m): cú nào thấp thì nâng cong đường bay.
for (const f of R.flights) for (let i = 0; i < 90; i++) { const c = R.crossing(f); if (!c || c.p[1] >= 1.68) break; f.c = [f.c[0], f.c[1] + 0.04, f.c[2]]; }
export const ball = (t) => R.shuttle(t), cork = (t) => R.cork(t), flights = () => ({ list: R.flights, R, T0: 0 });
/** Quả thứ 17: hai người Cam ngoái đầu nhìn theo cầu bay qua. */
const soft = (a, b, x) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
function watch(p, w, t) { const k = soft(19.15, 19.5, t) * (1 - soft(20.6, 21.0, t)); if (!k || w[0] !== "n") return p; const v = V.sub(p.nose, p.head), L = V.len(v), d = V.sub(R.shuttle(Math.min(t, LAND[0])), p.head), a0 = Math.atan2(v[0], -v[2]), full = Math.atan2(d[0], -d[2]), a = a0 + (Math.max(-1.75, Math.min(1.75, full)) - a0) * k, y = 0.25 * k * Math.sign(d[1]) * L; const f = Math.sqrt(L * L - y * y); return { ...p, nose: V.add(p.head, [Math.sin(a) * f, y, -Math.cos(a) * f]) }; }
export const one = (w, t) => watch(R[w](t), w, t), cast = (t) => Object.fromEntries(WHO.map((w) => [w, one(w, t)]));
let saves = 0;
export const HITS = P.map(([t, who, kind, side, , , o, beat], i) => ({ n: i + 1, t, who, kind: o.own ? "own" : kind, side, beat, save: who[0] === "n" ? ++saves : 0, hard: o.sag === 0.05, p: R.flights[i].a }));
export { sweetSpot };

// ── Dòng thời gian. Mỗi lần chạm cầu rơi đúng một phách 0,46 giây. ──
export const BEAT = 0.46, b = (n) => +(n * BEAT).toFixed(3), DUR = b(78);
const HOLD = { 1.13: 0.12, 5.12: 0.14, 12.12: 0.42, 15.83: 0.1, 18.97: 0.14 };
export const CLOCK = [
  [0, 11.42], [b(1), 11.75], [b(3), 12.05], [b(5), 12.095], null,                   // mở đầu: cầu sắp chạm sàn thì khựng lại
  [b(5), 0.05], ...P.flatMap(([t, , , , , , , n]) => (HOLD[t] ? [[b(n), t], [b(n) + HOLD[t], t]] : [[b(n), t]])),
  [b(59), 19.25], [b(64), LAND[0]], [b(67), 20.5], [DUR, 25.3],
];
export function clockAt(t) { let v = 0; for (let i = 0; i < CLOCK.length - 1; i++) { const p = CLOCK[i], q = CLOCK[i + 1]; if (p && q && t >= p[0]) v = p[1] + (q[1] - p[1]) * Math.min(1, (t - p[0]) / Math.max(1e-6, q[0] - p[0])); } return v; }
/** Mọi lần chạm cầu trên phim. big = có khung mực và khựng hình. */
export const CONTACTS = (() => { const out = []; for (let i = 0; i < CLOCK.length - 1; i++) { const p = CLOCK[i], q = CLOCK[i + 1]; if (!p || !q || q[1] <= p[1]) continue; for (const h of HITS) if (h.t > p[1] + 1e-6 && h.t <= q[1] + 1e-6) out.push({ ...h, at: p[0] + (h.t - p[1]) / (q[1] - p[1]) * (q[0] - p[0]), big: h.t in HOLD, intro: p[0] < b(5) - 0.01 }); } return out; })();
/**
 * Số riêng của phim cho tools/phim.mjs, giây trên phim trừ khi ghi khác.
 * measure = khoảng giờ pha cầu cần đo; cover = giây chụp ảnh bìa; still = cảnh không cần thấy cầu; compare = một giây không có chữ đè, để so với video gốc;
 * source = đổi giờ pha cầu sang giây của video gốc.
 */
export const FILM = { measure: [0.05, 25.2], cover: 1.75, still: ["mung"], compare: 20, source: (t) => t };
