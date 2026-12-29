/** Động tác riêng của phim này. Hệ người chơi: x dương = bên thuận tay, z = hướng về lưới. Chạm cầu ở giây 1. */
import { trackClip } from "../../../lib/motion-clip.js";
import { smash } from "../../../lib/strokes.js";
const R = smash.params(0), H = 1;
const way = (rest, load, hit, after, a = 0.5) => [[0, rest], [H - a, rest], [H - 0.17, load], [H, hit], [H + 0.12, after], [H + 0.24, after], [H + 0.62, rest], [2, rest]];
const hold = (rest, hit, a = 0.46, b = 0.14, c = 0.64) => [[0, rest], [H - a, rest], [H - 0.1, hit], [H + b, hit], [H + c, rest], [2, rest]];
/** Trái tay trên đầu: xoay lưng về lưới, khuỷu nâng trước, cẳng tay bật lên, chạm cầu trên cao. */
export const backhand = { hit: 1, ground: true, clip: trackClip(2, {
  drop: hold(0, 0.05), lunge: hold(0, 0.55), hips: way(R.hips, -1.75, -1.55, -1.2), chest: way(R.chest, -2.2, -1.85, -1.35),
  tilt: way(R.tilt, [-0.05, 0.12], [-0.1, 0.02], [-0.04, 0.12]), raise: way(0, 0.12, 0.3, 0.12), look: way(R.look, [-0.9, 0.7], [-0.75, 0.75], [-0.3, 0.25]),
  rHand: way(R.rHand, [-0.3, 0.02, -0.12], [-0.16, 0.52, 0.06], [0.1, 0.42, 0.24]), rElbow: way(R.rElbow, [0.1, 1, 0.5], [0.3, 0.2, 1], [0.6, 0, 0.6]),
  racket: way(R.racket, [-0.45, -0.7, -0.4], [-0.16, 0.96, 0.12], [0.35, 0.6, 0.7]), face: way(R.face, [-0.3, 0.2, 1], [0, -0.1, 1], [0, -0.6, 0.8]),
  lHand: way(R.lHand, [0.02, -0.3, -0.28], [-0.1, -0.36, -0.24], [-0.24, -0.3, -0.1]), lElbow: way(R.lElbow, [-0.4, -0.8, -0.5], [-0.4, -0.8, -0.5], [-0.6, -0.8, 0]),
}, { default: 0.026, racket: 0.014, rHand: 0.016 }) };
/** Xoạc hết người bên trái tay, mặt vợt sát sàn, tay kia vung ngược lên giữ thăng bằng. */
export const stretch = { hit: 1, ground: true, clip: trackClip(2, {
  drop: hold(0, 0.29, 0.5, 0.2, 0.75), lunge: hold(0, 1, 0.52, 0.22, 0.75), hips: hold(R.hips, -0.75), chest: hold(R.chest, -1.35),
  tilt: hold(R.tilt, [-0.55, 1.25], 0.46, 0.16, 0.7), raise: hold(0, 0), look: hold(R.look, [-0.4, -0.45]),
  rHand: way(R.rHand, [-0.16, -0.3, 0.3], [-0.2, -0.4, 0.4], [0, -0.16, 0.5]), rElbow: hold(R.rElbow, [0.5, -0.6, 0.5]),
  racket: way(R.racket, [-0.5, -0.3, 0.8], [-0.5, -0.06, 0.86], [-0.2, 0.45, 0.86]), face: hold(R.face, [0, 0.9, 0.4]),
  lHand: hold(R.lHand, [0.1, 0.42, -0.34]), lElbow: hold(R.lElbow, [-0.4, 0.3, -0.8]),
}, { default: 0.028, racket: 0.016 }) };
/** Xanh bị lừa: hạ người chờ quả đập rồi đứng khựng; cầu rơi thì ngoái nhìn; cuối cùng đứng dậy gãi đầu. Chạm "1" = lúc đã hạ người xong. */
const N = 8, step = (rest, wait, turn, up) => [[0, rest], [0.35, rest], [0.8, wait], [1.4, wait], [1.62, turn], [2.0, turn], [2.75, up], [N, up]];
const rub = (rest, wait, p, q) => [[0, rest], [0.35, rest], [0.8, wait], [2.05, wait], [2.75, p], ...Array.from({ length: 12 }, (_, i) => [3.0 + i * 0.22, i % 2 ? p : q]), [N, p]];
export const sung = { hit: 1, ground: true, clip: trackClip(N, {
  drop: step(0, 0.2, 0.17, 0.0), lunge: step(0, 0.12, 0.12, 0), hips: step(R.hips, -0.12, 0.1, 0.1), chest: step(R.chest, -0.2, 0.3, 0.12),
  tilt: step(R.tilt, [-0.1, 0.36], [0.02, 0.26], [0.03, 0.05]), raise: step(0, 0.04, 0, 0), look: step(R.look, [-0.2, 0.05], [0.95, -0.22], [0.75, -0.2]),
  rHand: step(R.rHand, [0.1, -0.3, 0.36], [0.12, -0.36, 0.3], [0.12, -0.46, 0.12]), rElbow: step(R.rElbow, [0.7, -0.6, -0.2], [0.7, -0.6, -0.3], [0.6, -0.4, -0.8]),
  racket: step(R.racket, [0.3, 0.1, 0.95], [0.35, -0.2, 0.9], [0.25, -0.75, 0.6]), face: step(R.face, [0, 0.5, 1], [0, 0.6, 0.8], [1, 0, 0.2]),
  lHand: rub(R.lHand, [-0.28, -0.22, 0.3], [0.02, 0.3, 0.02], [0.09, 0.34, 0.03]), lElbow: rub(R.lElbow, [-0.8, -0.5, 0], [-1, 0.25, 0.25], [-1, 0.3, 0.2]),
}, { default: 0.03 }) };
