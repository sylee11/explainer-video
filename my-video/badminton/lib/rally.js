/**
 * Pha cầu hai người: chạy, dừng, đánh qua lại. Mọi cú đánh dùng chung khung xương.
 * Điểm chạm lấy từ mặt vợt thật nên cầu luôn bay từ vợt này sang vợt kia.
 */
import { V, BODY, solvePose, pchip, ankle, trackClip } from "./motion-clip.js";
import { smash, SMASH_MARKS } from "./strokes.js";

const FLAT = 0.21, TOE_Y = 0.036, RATE = 240, STEP = 0.21;
const mix = (a, b, k) => Array.isArray(a) ? a.map((v, i) => v + (b[i] - v) * k) : a + (b - a) * k;
const ease = (a, b, x) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
const rot = ([x, z], yaw) => [x * Math.cos(yaw) + z * Math.sin(yaw), z * Math.cos(yaw) - x * Math.sin(yaw)];
const REST = smash.params(0);

/** Cú đánh trước mặt: "net" = bỏ nhỏ, "lift" = múc cầu cao. side = 1 thuận tay, -1 trái tay. Chạm cầu ở giây 1. */
function reach(kind, side) {
  const lift = kind === "lift", fore = side > 0, H = 1, R = REST;
  const hold = (rest, hit, a = 0.42, b = 0.12, c = 0.6) => [[0, rest], [H - a, rest], [H - 0.06, hit], [H + b, hit], [H + c, rest], [2, rest]];
  return trackClip(2, {
    drop: hold(0, lift ? 0.2 : 0.12), lunge: hold(0, 1, 0.5, 0.2, 0.65),
    hips: hold(R.hips, fore ? -0.3 : -0.55), chest: hold(R.chest, fore ? -0.55 : -1.05),
    tilt: hold(R.tilt, [fore ? 0.1 : -0.12, lift ? 0.55 : 0.4]), raise: hold(0, 0), look: hold(R.look, [fore ? 0.2 : -0.2, lift ? -0.3 : 0]),
    rHand: lift ? [[0, R.rHand], [H - 0.42, R.rHand], [H - 0.18, [0.2 * side, -0.28, 0.3]], [H, [0.16 * side, -0.24, 0.46]], [H + 0.16, [0.04 * side, 0.12, 0.5]], [H + 0.6, R.rHand], [2, R.rHand]]
      : hold(R.rHand, [0.14 * side, 0.06, 0.52]),
    rElbow: hold(R.rElbow, [0.6, -1, 0]),
    racket: lift ? [[0, R.racket], [H - 0.42, R.racket], [H - 0.16, [0.4 * side, -0.85, 0.15]], [H, [0.3 * side, -0.3, 0.9]], [H + 0.12, [0.1 * side, 0.55, 0.8]], [H + 0.26, [-0.2 * side, 0.95, 0.15]], [H + 0.62, R.racket], [2, R.racket]]
      : hold(R.racket, [0.35 * side, 0.4, 0.85]),
    face: hold(R.face, [0, 0.75, 0.6]),
    lHand: hold(R.lHand, [-0.3, 0.02, -0.36]), lElbow: hold(R.lElbow, [-0.6, -0.6, 0.1]),
  }, { default: 0.03 });
}
const KINDS = { over: { clip: smash, hit: SMASH_MARKS.contact } };
for (const kind of ["net", "lift"]) for (const side of [1, -1]) KINDS[kind + side] = { clip: reach(kind, side), hit: 1, ground: true };
const JUMP = [1.0, 1.86]; // đoạn cú trên đầu mà chân đi theo clip, tính theo giờ của clip

/** strokes: { t, kind, side, at: [x, z] } theo toạ độ người chơi; stops: [t, x, z] = chỗ đứng khi không đánh. */
function createActor(strokes, stops, from, to, aims, low, pace = STEP) {
  const brisk = pace !== STEP; // chạy nhanh: chân đưa mềm hơn, gối duỗi dần thay vì khựng khi hết tầm
  const list = strokes.map((s) => ({ ...s, ...KINDS[s.kind === "over" ? "over" : s.kind + (s.side || 1)] })), n = Math.ceil((to - from) * RATE), T = (i) => from + i / RATE;
  const clock = (s, t) => t - s.t + s.hit, jumps = list.filter((s) => !s.ground);
  // 1. Đường đi của hông
  const keys = stops.map(([t, x, z]) => [t, [x, 0.77, z]]);
  for (const s of list) {
    if (s.ground) for (const d of [-0.05, 0.14]) keys.push([s.t + d, [s.at[0], 0.77, s.at[1]]]);
    else for (let c = JUMP[0]; c <= JUMP[1] + 1e-6; c += 0.02) { const p = s.clip.params(c).pelvis; keys.push([s.t + c - s.hit, [s.at[0] + p[0], p[1], s.at[1] + p[2]]]); }
  }
  keys.sort((a, b) => a[0] - b[0]);
  const ts = keys.map((k) => k[0]), raw = [0, 1, 2].map((c) => { const ys = keys.map((k) => k[1][c]); return Float64Array.from({ length: n + 1 }, (_, i) => pchip(ts, ys, T(i))); });
  const r = 8, w = Array.from({ length: 2 * r + 1 }, (_, i) => Math.exp(-0.5 * ((i - r) / 4) ** 2)), sum = w.reduce((a, b) => a + b);
  const pelvis = raw.map((col) => col.map((_, i) => { let v = 0; for (let j = -r; j <= r; j++) v += w[j + r] * col[Math.min(n, Math.max(0, i + j))]; return v / sum; }));
  const hip = (t) => { const f = Math.min(n, Math.max(0, (t - from) * RATE)), a = Math.floor(f), b = Math.min(n, a + 1); return pelvis.map((c) => c[a] + (c[b] - c[a]) * (f - a)); };
  // 2. Thân và tay: cú đánh gần nhất, chuyển mềm giữa hai cú
  const body = (t) => {
    let k = 0; while (k < list.length - 1 && t > (list[k].t + list[k + 1].t) / 2) k++;
    const one = (s) => { const p = s.clip.params(Math.min(s.clip.duration, Math.max(0, clock(s, t)))); return { ...p, drop: p.drop || 0, lunge: p.lunge || 0 }; };
    if (!list.length) return { ...REST, drop: 0, lunge: 0 }; // đứng chờ cả pha (đồng đội trong đánh đôi)
    const p = one(list[k]);
    for (const [o, edge, dir] of [[list[k - 1], k ? (list[k - 1].t + list[k].t) / 2 : 0, 1], [list[k + 1], k < list.length - 1 ? (list[k].t + list[k + 1].t) / 2 : 0, -1]]) if (o) {
      const q = one(o), m = 0.5 - 0.5 * ease(0, 0.18, dir * (t - edge));
      if (m > 0) for (const key of Object.keys(p)) if (key in q) p[key] = mix(p[key], q[key], m);
    }
    list.forEach((s, i) => { const a = aims?.[i]; if (!a) return; const k = Math.exp(-0.5 * ((t - s.t) / 0.045) ** 2); if (k < 1e-3) return;
      const r = V.norm(p.racket); p.racket = V.sub(r, V.mul(a, V.dot(r, a) * 0.8 * k)); p.face = mix(p.face, a, k); // ngả vợt để mặt vợt vuông góc hướng cầu đi
    });
    return p;
  };
  // 3. Chân: bước luân phiên tới chỗ cơ thể sắp tới; lúc bật nhảy đi theo clip
  const home = (foot, t) => {
    const h = hip(t), b = body(t), s = foot === "r" ? 1 : -1, L = b.lunge, o = rot([s * (0.27 - 0.13 * L), L * (s > 0 ? 0.6 : -0.42) + 0.05], b.hips * (1 - 0.6 * L));
    return [h[0] + o[0], h[2] + o[1], b.hips * 0.8 * (1 - L) + (s > 0 ? 0.3 - 0.2 * L : -0.3 + 1.0 * L)];
  };
  const flat = ([x, z, yaw]) => [x, TOE_Y, z, yaw, FLAT];
  const clipToe = (s, foot, c) => { const q = s.clip.params(c)[foot + "Toe"]; return [q[0] + s.at[0], q[1], q[2] + s.at[1], q[3], q[4]]; };
  const plans = {};
  const gaps = []; let g0 = from, last = null;
  for (const s of jumps) { gaps.push([g0, s.t + JUMP[0] - s.hit, last, s]); g0 = s.t + JUMP[1] - s.hit; last = s; }
  gaps.push([g0, to, last, null]);
  for (const foot of ["r", "l"]) {
    const swings = [];
    for (const [a, b, before, after] of gaps) {
      let now = before ? clipToe(before, foot, JUMP[1]) : flat(home(foot, a));
      const count = Math.max(2, 2 * Math.round((b - a) / pace / 2)), P = (b - a) / count;
      swings.push([a, a, now, now]);
      for (let i = foot === "r" ? 0 : 1; i < count; i += 2) {
        const t0 = a + i * P, t1 = t0 + P * 0.94, end = after && i + 2 >= count;
        const next = end ? clipToe(after, foot, JUMP[0]) : flat(home(foot, Math.min(b, t1 + P * 0.53)));
        if (!end && Math.hypot(next[0] - now[0], next[2] - now[2]) < 0.07) continue;
        swings.push([t0, t1, now, next]); now = next;
      }
    }
    plans[foot] = swings;
  }
  const toeAt = (foot, t) => {
    for (const s of jumps) { const c = clock(s, t); if (c > JUMP[0] && c < JUMP[1]) return clipToe(s, foot, c); }
    let q = plans[foot][0]; for (const s of plans[foot]) if (s[0] <= t) q = s;
    const [t0, t1, a, b] = q; if (t >= t1) return b.slice();
    // Nhấc lên trước, đưa đi, rồi hạ thẳng xuống: không quét sàn.
    const u = (t - t0) / (t1 - t0), w = Math.min(1, Math.max(0, (u - 0.07) / 0.86)), go = brisk ? w ** 3 * (10 - 15 * w + 6 * w * w) : ease(0.1, 0.9, u), rise = 16 * (u * (1 - u)) ** 2, far = Math.hypot(b[0] - a[0], b[2] - a[2]), out = mix(a, b, go);
    const lift = brisk ? 0.55 : 1; out[1] += lift * Math.min(0.17, 0.05 + far * 0.13) * rise; out[4] += lift * 0.5 * Math.min(1, far) * rise;
    return out;
  };
  const airborne = (t) => Math.max(0, ...jumps.map((s) => ease(JUMP[0] - 0.25, JUMP[0], clock(s, t)) * (1 - ease(JUMP[1], JUMP[1] + 0.25, clock(s, t)))));
  return {
    at(t) {
      const b = body(t), h = hip(t); h[1] -= Math.max(b.drop, low ? pchip(low.map((q) => q[0]), low.map((q) => q[1]), t) * (1 - airborne(t)) : 0);
      const feet = {};
      for (const foot of ["r", "l"]) { // kiễng gót khi hông đi xa bàn chân, thay vì kéo lê chân
        const toe = toeAt(foot, t), s = foot === "r" ? 1 : -1, joint = [h[0] + s * BODY.hip * Math.cos(b.hips), h[1], h[2] - s * BODY.hip * Math.sin(b.hips)];
        const reachAt = (pitch) => V.len(V.sub(ankle([...toe.slice(0, 4), pitch]), joint)), limit = (BODY.thigh + BODY.shin) * 0.97;
        if (brisk) {
          const x = reachAt(toe[4]), soft = 0.07, d = x - limit + soft, want = d <= 0 ? x : d < 2 * soft ? x - d * d / (4 * soft) : limit;
          if (want < x) { let lo = toe[4], hi = 1.45; for (let i = 0; i < 24; i++) { const m = (lo + hi) / 2; reachAt(m) > want ? lo = m : hi = m; } toe[4] = hi; }
        } else if (reachAt(toe[4]) > limit) { let lo = toe[4], hi = 1.4; for (let i = 0; i < 24; i++) { const m = (lo + hi) / 2; reachAt(m) > limit ? lo = m : hi = m; } toe[4] = hi; }
        feet[foot] = ankle(toe);
      }
      return solvePose({ ...b, pelvis: h, rFoot: feet.r, lFoot: feet.l });
    },
  };
}

export const sweetSpot = (p) => V.add(V.add(p.rw, V.mul(V.norm(V.sub(p.rw, p.re)), 0.045)), V.mul(V.norm(p.racket), 0.485));
const world = (pose, facing, hand = 1) => Object.fromEntries(Object.entries(pose).map(([k, v]) => [k, [-facing * hand * v[0], v[1], facing * v[2]]]));
const FACING = { near: -1, near2: -1, far: 1, far2: 1 };

/**
 * spec.shots: [{ who: "near"|"far", t, kind, side, at: [x, z] trên sân, apex, name }], cuối cùng { t, land: [x, z] }.
 * spec.near / spec.far: [[t, x, z]...] chỗ đứng khi không đánh. spec.miss: cú với hụt của đối thủ (một cú hoặc mảng nhiều cú).
 * Đánh đôi: thêm spec.near2 / spec.far2 (đồng đội), dùng được trong shots.who. spec.low: { near: [[t, mét]...] } = hạ thấp trọng tâm.
 * spec.lefty: ["near"] = người thuận tay trái (soi gương động tác); side = 1 vẫn là bên thuận tay.
 * spec.pace: giây mỗi bước chân (mặc định 0.21; pha cầu nhanh như thi đấu dùng khoảng 0.16).
 */
export function createRally(spec) {
  const hand = (who) => (spec.lefty?.includes(who) ? -1 : 1);
  const from = -1.6, to = spec.duration + 0.6, hits = spec.shots.filter((s) => s.who), land = spec.shots.at(-1);
  const local = (who, [x, z]) => [-FACING[who] * hand(who) * x, FACING[who] * z];
  const cast = ["near", "far", "near2", "far2"].filter((who) => spec[who]), misses = [spec.miss || []].flat();
  const build = (aims) => Object.fromEntries(cast.map((who) => {
    const own = [...hits.filter((s) => s.who === who), ...misses.filter((s) => s.who === who)];
    return [who, createActor(own.map((s) => ({ ...s, at: local(who, s.at) })), spec[who].map(([t, x, z]) => [t, ...local(who, [x, z])]), from, to, aims && own.map((s) => aims.get(s)), spec.low?.[who], spec.pace)];
  }));
  const points = (actors) => hits.map((s) => { const p = world(actors[s.who].at(s.t), FACING[s.who], hand(s.who)); return V.add(sweetSpot(p), V.mul(p.face, 0.045)); });
  const arcs = (pts) => pts.map((a, i) => {
    const b = pts[i + 1] || [land.land[0], 0.06, land.land[1]], s = hits[i], flat = s.apex === undefined, k = s.bend ?? 0.6;
    // Đỉnh parabol bậc hai -> cao độ điểm điều khiển
    const top = s.top !== undefined ? s.top : flat ? V.lerp(a, b, 0.5)[1] + (s.sag ?? 0.12) : s.apex + Math.sqrt(Math.max(0, (s.apex - a[1]) * (s.apex - b[1])));
    return { a, b, c: [a[0] + (b[0] - a[0]) * k, top, a[2] + (b[2] - a[2]) * k], t0: s.t, t1: (hits[i + 1] || land).t, drag: s.drag ?? 1.2, shot: s };
  });
  const rough = arcs(points(build(null))), aims = new Map(rough.map(({ a, c, shot }) => { const d = V.norm(V.sub(c, a)), f = FACING[shot.who]; return [shot, [-f * hand(shot.who) * d[0], d[1], f * d[2]]]; }));
  const actors = build(aims), flights = arcs(points(actors));
  const along = (f, u) => V.lerp(V.lerp(f.a, f.c, u), V.lerp(f.c, f.b, u), u);
  const progress = (f, t) => { const u = Math.min(1, Math.max(0, (t - f.t0) / (f.t1 - f.t0))); return Math.log(1 + f.drag * u) / Math.log(1 + f.drag); };
  const flightAt = (t) => { let f = flights[0]; for (const g of flights) if (g.t0 <= t) f = g; return f; };
  const pos = (t) => { const f = flightAt(t); return along(f, progress(f, t)); };
  return {
    spec, flights, along, progress, hits,
    cast, ...Object.fromEntries(cast.map((who) => [who, (t) => world(actors[who].at(t), FACING[who], hand(who))])), shuttle: pos,
    cork(t) {
      const f = flightAt(t), late = Math.min(t, f.t1 - 0.004), dir = V.norm(V.sub(along(f, progress(f, late + 0.004)), along(f, progress(f, late - 0.000))));
      const d = t - f.t0; if (d > 0.08 || t < flights[0].t0) return dir;
      const back = V.mul(dir, -1), up = V.norm(V.reject([0, 1, 0.01], dir)), a = Math.PI * ease(0.004, 0.06, d);
      return V.norm(V.lerp(V.add(V.mul(back, Math.cos(a)), V.mul(up, Math.sin(a))), dir, ease(0.05, 0.08, d)));
    },
  };
}
