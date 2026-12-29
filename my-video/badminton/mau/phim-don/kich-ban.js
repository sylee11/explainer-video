/**
 * Dữ liệu phim "Giả đập bỏ nhỏ": một pha đánh đơn đo từ video gốc (kẻ lưới mét lên từng khung) và dòng thời gian.
 * Giờ pha cầu = giây của video gốc. Video gốc cắt vòng lặp: giây 31,73 nối vào giây 0, nên hai cú cuối ghi là 31,73 + giây.
 * Toạ độ sân: x sang phải nhìn từ phía Cam, z > 0 là nửa sân Cam, mét. near = Cam (thuận tay TRÁI), far = Xanh (tay phải). side 1 = thuận tay, -1 = trái tay.
 */
import { V } from "../../../lib/motion-clip.js";
import { createRally, sweetSpot } from "../../../lib/rally.js";
import { backhand, stretch, sung } from "./dong-tac.js";
const HARD = { sag: 0.05, drag: 1.6 };
// [giây, ai, loại, bên, x, z, đường cầu, phách trên phim, tên cú]
const P = [
  [6.52, "far", "drive", 1, 0.55, -4.0, { sag: 0.4 }, 9, "CHẶN LƯỚI"], [7.5, "near", "net", 1, -0.9, 2.1, { sag: 0.45 }, 11, "BỎ NHỎ"],
  [8.33, "far", "lift", 1, -1.2, -2.6, { apex: 4.7 }, 13, "HẤT CẦU"], [9.42, "near", "over", 1, 0.65, 4.2, { apex: 5.4 }, 15, "PHÔNG CẦU"],
  [11.0, "far", "over", 1, -1.3, -5.6, { sag: 0.25 }, 18, "CẮT CẦU"], [11.8, "near", "low", -1, 0.9, 3.0, { sag: 0.7 }, 20, "BỎ NHỎ"],
  [12.76, "far", "net", -1, 1.2, -2.6, { sag: 0.5 }, 22, "BỎ NHỎ"], [13.75, "near", "net", -1, 1.6, 2.1, { sag: 0.5 }, 24, "BỎ NHỎ"],
  [14.6, "far", "lift", -1, 1.1, -2.6, { apex: 6.2 }, 26, "HẤT CẦU"], [16.8, "near", "over", 1, 0, 4.9, HARD, 31, "ĐẬP CẦU"],
  [17.28, "far", "drive", 1, -0.45, -4.2, { sag: 0.5 }, 32, "ĐỠ ĐẬP"], [18.08, "near", "drive", 1, -1.0, 2.9, { sag: 0.5 }, 34, "CHẶN LƯỚI"],
  [18.95, "far", "low", 1, -1.15, -2.9, { sag: 0.7 }, 36, "BỎ NHỎ"], [19.92, "near", "lift", 1, -1.4, 2.0, { apex: 5.3 }, 38, "HẤT CẦU"],
  [21.32, "far", "drive", -1, 1.1, -5.6, { sag: 0.12, own: backhand }, 42, "TRÁI TAY"], [21.87, "near", "drive", -1, 0.8, 3.5, { sag: 0.5 }, 44, "CHẶN LƯỚI"],
  [22.74, "far", "lift", -1, 1.3, -2.9, { apex: 5.0 }, 46, "HẤT CẦU"], [23.93, "near", "over", 1, -0.95, 5.1, { sag: 0.25 }, 49, "CẮT CẦU"],
  [24.84, "far", "low", 1, -0.85, -4.2, { apex: 4.3 }, 51, "HẤT CẦU"], [26.02, "near", "arm", 1, -1.25, 5.0, { sag: 0.3 }, 53, "CẮT CHÉO"],
  [26.9, "far", "net", -1, 1.05, -3.0, { sag: 0.7 }, 55, "BỎ NHỎ"], [27.97, "near", "lift", -1, 1.3, 1.9, { apex: 6.4, own: stretch }, 57, "CỨU CẦU"],
  [29.93, "far", "over", 1, -0.6, -5.8, { apex: 4.3 }, 61, "PHÔNG CẦU"], [30.98, "near", "arm", 1, -1.35, 5.0, { sag: 0.35 }, 63, "CẮT CẦU"],
  [31.75, "far", "drive", 1, -0.8, -4.3, { apex: 4.4 }, 65, "ĐẨY CẦU"], [32.9, "near", "over", 1, -1.2, 5.1, { sag: 0.45, drag: 1.3 }, 68, "BỎ NHỎ"],
];
/** Quả cuối rơi cách lưới khoảng 2,3 m, bên tay phải của Xanh. */
export const LAND = [33.92, [-2.2, -2.3]];
const path = (s) => s.split(",").map((q) => q.trim().split(" ").map(Number));
const STOPS = {
  near: path("5 -.1 2.9,6.6 -.05 3,7 0 3.2,8 -.7 2.4,8.5 -.4 2.6,8.9 0 3.2,10.2 .5 4.5,10.7 0 4,11.2 0 3.9,12.3 .7 3.5,12.8 .75 3.9,13.3 1.1 3.2,14.2 1.1 2.2,14.7 .7 2.3,15.3 .5 3,16 .3 4.5,17.5 0 4.2,17.8 -.3 3.6,18.4 -.6 3,18.95 -.6 3,19.4 -.9 2.9,20.4 -1 2.4,21 -.2 3.1,21.4 .35 3.3,22.3 .7 3.4,22.8 .8 3.4,23.2 .5 3.8,24.4 -.8 4.7,24.85 -.4 3.9,25.2 -.35 3.9,25.6 -.5 4.3,26.5 -1 4.6,26.95 -.25 4.1,27.3 .2 3.2,28.5 1.1 2.1,28.9 .7 2.9,29.8 -.1 3.6,30.3 -.3 3.7,31.5 -1.05 4.6,31.8 -.7 4.2,32.15 -.45 3.9,33.5 -1 4.7,34.1 -.55 4.2,34.8 -.45 3.6,45 -.45 3.6"),
  far: path("5 .5 -3.9,6.95 .35 -3.3,7.5 -.3 -3.8,8 -.8 -3,8.7 -1.15 -3.1,9.4 -.3 -4.3,9.7 0 -4.2,10.2 -.5 -5,11.8 -.9 -5.1,12.3 .2 -3.9,13.3 1 -2.9,13.9 1 -2.9,15.2 .9 -3.2,16 .3 -4,16.8 0 -4.4,17.7 -.6 -4.4,18.1 -.7 -4.3,18.5 -.8 -3.9,19.4 -.9 -3.2,19.9 -.9 -3.2,20.4 -.3 -4,20.9 .6 -5.3,21.9 .75 -4.9,22.3 1 -4,23.2 1.1 -3.4,23.95 0 -4.2,25.4 -.7 -4.3,26.05 -.5 -4.3,26.5 .3 -3.8,27.4 1 -3.2,28 .85 -3.1,28.6 .6 -4,29.2 -.1 -5.3,30.95 -.5 -4.9,31.3 -.5 -4.7,32.15 -.7 -4.3,32.5 -.4 -4.4,33.3 -.15 -4.4,45 -.15 -4.3"),
};
export const notes = [], WHO = ["near", "far"];
const busy = (w, t) => P.some(([q, who, kind, , , , o]) => who === w && (kind === "over" ? t > q - 0.62 && t < q + 0.52 : Math.abs(t - q) < (o.own ? 0.3 : 0.24)));
// Mốc đứng nằm trong lúc đang đánh thì bỏ; mốc đòi chạy quá 4,4 m/giây thì kéo lại gần cú trước và cú sau.
for (const w of WHO) {
  STOPS[w] = STOPS[w].filter(([t]) => !busy(w, t)); const own = P.filter((s) => s[1] === w).flatMap(([t, , kind, , x, z]) => (kind === "over" ? [[t - 0.5, x, z], [t + 0.36, x, z - Math.sign(z) * 0.45]] : [[t - 0.05, x, z], [t + 0.14, x, z]]).map((k) => [...k, true])), keys = [...STOPS[w], ...own].sort((p, q) => p[0] - q[0]);
  for (let n = 0; n < 60; n++) for (let i = 0; i < keys.length; i++) { const k = keys[i]; if (k[3]) continue; for (const o of [keys[i - 1], keys[i + 1]]) if (o) { const d = Math.hypot(k[1] - o[1], k[2] - o[2]), top = 4.4 * Math.abs(k[0] - o[0]); if (d > top) { const m = top / d; k[1] = o[1] + (k[1] - o[1]) * m; k[2] = o[2] + (k[2] - o[2]) * m; } } }
  for (let i = 1; i < keys.length; i++) { const p = keys[i - 1], q = keys[i], v = Math.hypot(p[1] - q[1], p[2] - q[2]) / (q[0] - p[0]); if (v > 5) notes.push(`${w} ${p[0].toFixed(2)}-${q[0].toFixed(2)}: ${v.toFixed(1)} m/s`); }
}
const END = 45, R = createRally({ id: "gia-dap", duration: END, pace: 0.17, lefty: ["near"], hop: { near: [], far: [] }, relax: { near: [[33.95, 90]] },
  miss: [{ who: "far", t: 33.4, own: sung, at: [-0.15, -4.4] }],
  shots: [...P.map(([t, who, kind, side, x, z, o]) => ({ who, t, kind, side, at: [x, z], ...o })), { t: LAND[0], land: LAND[1] }], ...STOPS,
  low: { near: [[0, 0.07], [33.4, 0.07], [34, 0]], far: [[0, 0.09], [32.9, 0.12], [34.2, 0.06], [34.9, 0]] } });
// Cầu phải qua trên mép lưới (1,55 m): cú nào thấp thì nâng cong đường bay.
for (const f of R.flights) for (let i = 0; i < 90; i++) { const c = R.crossing(f); if (!c || c.p[1] >= 1.68) break; f.c = [f.c[0], f.c[1] + 0.04, f.c[2]]; }
export const ball = (t) => R.shuttle(t), cork = (t) => R.cork(t), flights = () => ({ list: R.flights, R, T0: 0 });
export const one = (w, t) => R[w](t), cast = (t) => ({ near: R.near(t), far: R.far(t) });
export const HITS = P.map(([t, who, kind, side, , , o, beat, name], i) => ({ n: i + 1, t, who, kind: o.own ? "own" : kind, side, beat, name, hard: o.sag === 0.05, trick: i === P.length - 1, p: R.flights[i].a }));
/** Xanh đoán gì mỗi lần Cam vung trên đầu: đúng năm lần, sai lần cuối. at = cú của Cam, to = cú Xanh đỡ. */
export const GUESS = [[9.42, "PHÔNG!"], [16.8, "ĐẬP!"], [23.93, "CẮT!"], [26.02, "CẮT!"], [30.98, "CẮT!"]].map(([t, say]) => ({ t, say, to: P.find((s) => s[0] > t)[0] }));
export { sweetSpot };

// ── Dòng thời gian. Mỗi lần chạm cầu rơi đúng một phách 0,46 giây. ──
export const BEAT = 0.46, b = (n) => +(n * BEAT).toFixed(3), DUR = b(87), LANDED = b(75);
const LAST = P.at(-1)[0], HOLD = { 16.8: 0.1, 21.32: 0.36, [LAST]: 0.6 };
export const CLOCK = [
  [0, 32.3], [b(2), LAST], [b(2) + 0.1, LAST], [b(6), LAND[0]], [b(8), 34.7], null,          // mở đầu: nhìn từ sau lưng Xanh, trọn cú lừa
  [b(8), 6.1], ...P.flatMap(([t, , , , , , , n]) => (HOLD[t] ? [[b(n), t], [b(n) + HOLD[t], t]] : t === 19.92 ? [[b(n), t], [b(40.4), 20.9]] : [[b(n), t]])),
  [b(71.6), 33.4], [LANDED, LAND[0]], [LANDED + 0.92, 34.6], [DUR, 39.4],
];
export function clockAt(t) { let v = 0; for (let i = 0; i < CLOCK.length - 1; i++) { const p = CLOCK[i], q = CLOCK[i + 1]; if (p && q && t >= p[0]) v = p[1] + (q[1] - p[1]) * Math.min(1, (t - p[0]) / Math.max(1e-6, q[0] - p[0])); } return v; }
/** Mọi lần chạm cầu trên phim. big = có khung mực và khựng hình; trick = quả bỏ nhỏ cuối, chạm rất nhẹ. */
export const CONTACTS = (() => { const out = []; for (let i = 0; i < CLOCK.length - 1; i++) { const p = CLOCK[i], q = CLOCK[i + 1]; if (!p || !q || q[1] <= p[1]) continue; for (const h of HITS) if (h.t > p[1] + 1e-6 && h.t <= q[1] + 1e-6) out.push({ ...h, at: p[0] + (h.t - p[1]) / (q[1] - p[1]) * (q[0] - p[0]), big: h.t === 16.8 || h.t === 21.32, intro: p[0] < b(8) - 0.01 }); } return out; })();
/**
 * Số riêng của phim cho tools/phim.mjs, giây trên phim trừ khi ghi khác.
 * measure = khoảng giờ pha cầu cần đo; cover = giây chụp ảnh bìa; still = cảnh không cần thấy cầu; compare = một giây không có chữ đè, để so với video gốc;
 * source = đổi giờ pha cầu sang giây của video gốc.
 */
export const FILM = { measure: [5.6, 39.7], cover: 31.25, still: ["ket"], compare: 10, source: (t) => (t > 31.72 ? t - 31.73 : t) };
