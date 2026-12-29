/** Góc máy. Góc chính = toàn sân, thấy đủ bốn người và cả đường cầu. Chỉ zoom ở cú đập nhảy, cú đổ người và quả cuối. */
import { b, DUR } from "./kich-ban.js";
const on = (w, dx, y, dz) => ({ on: p }) => { const a = p(w); return [a[0] + dx, y, a[2] + dz]; };
const mid = (p, s) => { const [a, c] = s > 0 ? [p("near"), p("near2")] : [p("far"), p("far2")]; return (a[0] + c[0]) / 2; };
const eye = (s, y, z) => ({ ball, on: p }) => [0.36 * ball()[0] + 0.38 * mid(p, s), y, s * z];
const aim = (s, y) => ({ ball, on: p }) => { const q = ball(); return [0.46 * q[0] + 0.3 * mid(p, s), y + 0.42 * Math.max(0, q[1] - 2.4), 0]; };
const cut = (id, s, e, cam, more = {}) => ({ id, s, e, cam, ...more });
const wide = (id, s, e, side, [y0, z0], [y1, z1], look = 1.25, fov = 50) => cut(id, s, e, [[s, eye(side, y0, z0), aim(side, look), fov], [e, eye(side, y1, z1), aim(side, look), fov]], { wide: true });
const pair = ({ on: p }) => p("near");
export const SHOTS = [
  cut("treo", 0, b(5), [[0, [2.3, 0.6, -0.5], [1.35, 0.95, 3.2], 62], [b(3), [2.7, 0.42, -0.35], [2.2, 0.72, 3.2], 61], [b(5), [2.65, 0.4, -0.2], [2.25, 0.7, 3.2], 58]], { noNet: true, lines: "focus", focus: pair, ball: 1.5, tail: 0.4, bars: true, hide: ["far", "far2", "near2"] }),
  wide("rong-1", b(5), b(17.6), 1, [3.9, 10.9], [3.5, 10.3]),
  cut("dap", b(17.6), b(19) + 0.34, [[b(17.6), on("far2", 1.1, 0.35, 2.5), on("far2", 0, 1.55, 0), 60], [b(19), on("far2", 0.9, 0.35, 2.3), on("far2", 0, 1.95, 0), 60], [b(19) + 0.34, on("far2", 0.9, 0.35, 2.25), on("far2", 0, 2, 0), 58]], { noNet: true, halo: "far2", ghost: ["far2"], roll: -0.1, bars: true, hide: ["far"] }),
  wide("rong-2", b(19) + 0.34, b(34) + 0.3, 1, [3.2, 10.1], [3.7, 10.6]),
  cut("do-nguoi", b(34) + 0.3, b(38.9), [[b(34) + 0.3, [1.2, 1.1, -0.8], [1.7, 0.9, 3.3], 60], [b(37), [1.7, 0.5, -0.45], [2.2, 0.72, 3.3], 61], [b(38.9), [1.75, 0.46, -0.3], [2.2, 0.8, 3.3], 60]], { noNet: true, ghost: ["near"], lines: "focus", fadeLines: true, focus: pair, bars: true, tail: 0.6, ball: 1.5, hide: ["far", "far2"] }),
  wide("rong-3", b(38.9), b(47), 1, [3.5, 10.3], [3.8, 10.7]),
  wide("rong-4", b(47), b(56.2), -1, [3.1, 9.6], [2.8, 9.2]),
  wide("qua-cuoi", b(56.2), b(59.4), 1, [3.2, 10.2], [2.7, 9.6], 1.35),
  cut("roi", b(59.4), b(64) + 0.5, [[b(59.4), [-0.5, 0.7, 10.2], [-0.35, 1.75, 3.2], 60], [b(64), [-0.6, 0.45, 9.9], [-0.45, 0.8, 4], 55], [b(64) + 0.5, [-0.6, 0.45, 9.88], [-0.45, 0.78, 4], 54]], { noNet: true, ball: 1.7, tail: 0.4, bars: true, hide: ["far", "far2"] }),
  cut("vach", b(64) + 0.5, b(67), [[b(64) + 0.5, [-0.75, 1.5, 7.9], [-0.8, 0, 6.84], 44], [b(67), [-0.77, 1.25, 7.7], [-0.81, 0, 6.84], 42]], { noNet: true, ball: 1.5, hide: ["near", "near2"] }),
  cut("mung", b(67), DUR, [[b(67), [0.15, 0.8, -1.3], [0, 1.25, 2.7], 58], [DUR, [-0.1, 0.7, -0.9], [0, 1.27, 2.7], 57]], { noNet: true, hide: ["far", "far2"] }),
];
