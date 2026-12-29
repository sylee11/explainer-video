/** Góc máy. Góc chính = toàn sân, luôn thấy trọn đường cầu. Chỉ zoom ở cú đập thật, cú trái tay của Xanh và cú giả đập cuối cùng. */
import { b, DUR } from "./kich-ban.js";
const on = (w, dx, y, dz) => ({ on: p }) => { const a = p(w); return [a[0] + dx, y, a[2] + dz]; };
/** s = 1 đứng sau Cam, -1 đứng sau Xanh; máy ngước theo cầu bổng. */
const eye = (s, y, z) => ({ ball, on: p }) => { const q = ball(), a = p(s > 0 ? "near" : "far"); return [0.3 * q[0] + 0.32 * a[0], y, s * z]; };
const aim = (s, y) => ({ ball, on: p }) => { const q = ball(), a = p(s > 0 ? "near" : "far"); return [0.42 * q[0] + 0.24 * a[0], y + 0.42 * Math.max(0, q[1] - 2.4), 0]; };
const cut = (id, s, e, cam, more = {}) => ({ id, s, e, cam, ...more });
const wide = (id, s, e, side, [y0, z0], [y1, z1], look = 1.2, fov = 50) => cut(id, s, e, [[s, eye(side, y0, z0), aim(side, look), fov], [e, eye(side, y1, z1), aim(side, look), fov]], { wide: true });
const T = b(68), L = b(75);
export const SHOTS = [
  cut("mat-xanh", 0, b(8), [[0, [0.95, 2.1, -8.1], [-0.75, 2.15, 0], 54], [b(2), [0.9, 2.05, -7.9], [-0.8, 2.0, 0], 50], [b(6), [0.95, 2.35, -8.2], [-1.15, 1.0, -1], 54], [b(8), [0.95, 2.35, -8.1], [-1.15, 0.95, -1], 53]], { bars: true, ball: 2.4 }),
  wide("rong-1", b(8), b(29.3), 1, [3.7, 10.2], [3.3, 9.7]),
  cut("dap", b(29.3), b(31) + 0.3, [[b(29.3), on("near", 1.4, 0.4, -3.2), on("near", 0, 1.5, 0), 60], [b(31) + 0.3, on("near", 1.1, 0.35, -2.8), on("near", -0.1, 1.95, 0), 60]], { noNet: true, ghost: ["near"], lines: "focus", focus: ({ on: p }) => p("near"), roll: 0.05, bars: true }),
  wide("rong-2", b(31) + 0.3, b(40.4), 1, [3.2, 9.7], [3.7, 10.2]),
  cut("trai-tay", b(40.4), b(42) + 0.52, [[b(40.4), on("far", 1.3, 0.6, 3.6), on("far", 0.1, 1.35, 0), 60], [b(42), on("far", 0.9, 0.5, 3.0), on("far", 0.15, 1.6, 0), 58], [b(42) + 0.52, on("far", 0.85, 0.5, 2.9), on("far", 0.15, 1.62, 0), 57]], { noNet: true, ghost: ["far"], lines: "focus", focus: ({ on: p }) => p("far"), roll: -0.07, bars: true }),
  wide("rong-2b", b(42) + 0.52, b(47), 1, [3.5, 10], [3.7, 10.2]),
  wide("rong-3", b(47), b(56), -1, [3.3, 10.2], [3.6, 10.6]),
  wide("rong-4", b(56), b(66.2), 1, [3.9, 10.4], [3.4, 9.9]),
  cut("vung", b(66.2), T + 0.3, [[b(66.2), on("near", 1.5, 0.4, -3.3), on("near", 0, 1.45, 0), 60], [T + 0.3, on("near", 1.15, 0.35, -2.75), on("near", -0.1, 1.95, 0), 60]], { noNet: true, halo: "near", ghost: ["near"], roll: 0.07, bars: true }),
  cut("hai-duong", T + 0.3, b(71.6), [[T + 0.3, [1.7, 4.9, 11.7], [-0.85, 1.35, 0.5], 50], [b(71.6), [1.2, 4.5, 11.2], [-0.95, 1.25, 0.2], 49]], { split: true, ball: 2.4, tail: 0.6 }),
  cut("roi", b(71.6), L + 0.92, [[b(71.6), [-3.7, 0.95, 1.5], [-1.55, 1.2, -3], 60], [L, [-3.2, 0.55, 0.2], [-1.4, 0.8, -3.4], 56], [L + 0.92, [-3.15, 0.55, 0.1], [-1.38, 0.8, -3.4], 54]], { noNet: true, ball: 1.5, tail: 0.4, bars: true, hide: ["near"] }),
  cut("ket", L + 0.92, DUR, [[L + 0.92, [-2.6, 2.3, 9.9], [-0.62, 1.75, -1], 49], [DUR, [-2.5, 2.05, 9.2], [-0.6, 1.75, -1], 46]], { ball: 1.8 }),
];
