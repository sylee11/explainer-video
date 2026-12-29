/** Động tác riêng của phim: xoạc và đổ người sang bên, ăn mừng. Hệ người chơi: x dương = bên phải, z = hướng về lưới. */
import { dive } from "../../../lib/strokes.js";
import { trackClip } from "../../../lib/motion-clip.js";
const soft = (a, b, x) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
/** Xoay cả người theo hướng lao; k = độ thấp so với cú đổ người đầy đủ. */
function aside(yaw, k) {
  return { hit: 1, ground: true, clip: { duration: dive.duration, params: (t) => {
    const p = { ...dive.params(t) }, a = yaw * soft(0.42, 0.86, t) * (1 - soft(1.35, 2.1, t)), c = Math.cos(a), s = Math.sin(a), r = ([x, y, z]) => [x * c + z * s, y, z * c - x * s];
    p.hips += a; p.chest += a; p.look = [p.look[0] + a, p.look[1]]; p.drop *= k; p.lunge = Math.min(1.25, p.lunge * (0.5 + 0.5 * k));
    const [tx, , tz] = r([p.tilt[0] * k, 0, p.tilt[1] * k]); p.tilt = [tx, tz];
    for (const q of ["rHand", "lHand", "rElbow", "lElbow", "racket", "face"]) p[q] = r(p[q]);
    return p; } } };
}
export const DO_NGUOI = aside(1.15, 1), XOAC = aside(1.15, 0.66);
/** Ăn mừng: nắm đấm trái giơ lên giật theo nhịp, quay về phía đồng đội. side = 1: đồng đội ở bên phải. */
const N = 6, up = (rest, a, b) => [[0, rest], [0.5, rest], [0.85, b], [1, a], [1.3, b], [1.6, a], [1.9, b], [2.2, a], [2.6, a], [2.9, b], [3.2, a], [N, a]];
export const mung = (side, bend) => ({ hit: 1, ground: true, clip: (() => { const R = dive.params(0), go = (rest, a) => [[0, rest], [0.5, rest], [1, a], [N, a]];
  return trackClip(N, { drop: up(0, bend, bend + 0.07), lunge: go(0, 0), hips: go(R.hips, 0.3 * side), chest: go(R.chest, 0.5 * side), tilt: up(R.tilt, [0, -0.06], [0, 0.22]), raise: go(0, 0), look: go(R.look, [0.8 * side, 0.08]),
    rHand: go(R.rHand, [0.14, -0.44, 0.14]), rElbow: go(R.rElbow, [0.6, -0.3, -0.8]), racket: go(R.racket, [0.15, -0.75, 0.6]), face: go(R.face, [1, 0, 0.2]),
    lHand: up(R.lHand, [-0.2, 0.34, 0.16], [-0.12, 0, 0.3]), lElbow: go(R.lElbow, [-0.8, -0.7, 0.2]) }, { default: 0.03 }); })() });
