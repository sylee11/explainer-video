/**
 * Pha cầu hai người: chạy, dừng, đánh qua lại. Mọi cú đánh dùng chung khung xương.
 * Điểm chạm lấy từ mặt vợt thật nên cầu luôn bay từ vợt này sang vợt kia.
 */
import { V, BODY, solvePose, pchip, ankle, trackClip } from "./motion-clip.js";
import { smash, weak, late, SMASH_MARKS } from "./strokes.js";

const FLAT = 0.21, TOE_Y = 0.036, RATE = 240, STEP = 0.21;
const mix = (a, b, k) => Array.isArray(a) ? a.map((v, i) => v + (b[i] - v) * k) : a + (b - a) * k;
const ease = (a, b, x) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
const rot = ([x, z], yaw) => [x * Math.cos(yaw) + z * Math.sin(yaw), z * Math.cos(yaw) - x * Math.sin(yaw)];
const REST = smash.params(0);
/** Đứng bình thường (nói chuyện, nghỉ giữa hai quả): người thẳng, vợt buông xuống, thở nhẹ. */
const relaxed = (t) => { const s = Math.sin(t * 1.9), q = Math.sin(t * 0.8 + 1); return { hips: 0.06 * q, chest: 0.1 * q, tilt: [0.03 * q, 0.03 + 0.01 * s], raise: 0, look: [0.12 * q, 0.02], rHand: [0.1, -0.47 + 0.008 * s, 0.13], rElbow: [0.5, -0.4, -0.8], racket: [0.12, -0.72, 0.68], face: [1, 0, 0], lHand: [-0.1, -0.47 + 0.008 * s, 0.1], lElbow: [-0.5, -0.4, -0.8], drop: 0, lunge: 0 }; };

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
/** Gõ cầu sát lưới, chân không rời sàn: chạm cầu trước mặt trên cao, vợt theo đà đi ngang qua phía trên mép lưới rồi rút về, không hạ xuống lưới. */
function tapClip() {
  const H = 1, R = REST, way = (rest, load, hit, over) => [[0, rest], [H - 0.5, rest], [H - 0.16, load], [H, hit], [H + 0.13, over], [H + 0.3, over], [H + 0.52, load], [H + 0.85, rest], [2, rest]];
  return trackClip(2, {
    drop: way(0, 0.03, 0, 0.02), lunge: way(0, 0.4, 0.75, 0.8), hips: way(R.hips, 0.15, -0.1, -0.2), chest: way(R.chest, 0.3, -0.15, -0.35),
    tilt: way(R.tilt, [0, 0.05], [0, 0.16], [0, 0.24]), raise: way(0, 0.1, 0.25, 0.15), look: way(R.look, [0, 0.35], [0, 0.25], [0, 0]),
    rHand: way(R.rHand, [0.1, 0.3, 0.16], [0.05, 0.44, 0.3], [0, 0.4, 0.4]), rElbow: way(R.rElbow, [0.9, -0.5, 0], [0.9, -0.4, 0.2], [0.9, -0.4, 0.2]),
    racket: way(R.racket, [0.1, 0.95, -0.25], [0, 0.88, 0.48], [-0.08, 0.36, 0.93]), face: way(R.face, [0, 0.1, 1], [0, -0.3, 0.95], [0, -0.93, 0.36]),
    lHand: way(R.lHand, [-0.2, 0.05, 0.3], [-0.3, -0.1, 0.1], [-0.32, -0.14, -0.05]), lElbow: way(R.lElbow, [-0.6, -0.9, 0], [-0.6, -0.8, 0], [-0.6, -0.8, 0]),
  }, { default: 0.025 });
}
/** Vợt giơ sẵn trước mặt, đầu vợt cao hơn mép lưới, hai chân trên sàn (spec.guard). */
const GUARD = { hips: 0.02, chest: 0.06, tilt: [0, 0.12], look: [0, 0.12], rHand: [0.02, 0.14, 0.32], rElbow: [0.75, -0.9, 0], racket: [-0.05, 0.93, 0.36], face: [0, -0.2, 0.98], lHand: [-0.16, -0.08, 0.34], lElbow: [-0.6, -1, -0.1] };
/** Đứng tại chỗ ở lưới, từ thế GUARD: "kill" = chụp, vung ngắn rồi thu vợt về; "block" = chặn nhẹ, chỉ đưa mặt vợt ra. Không bước, không nhảy, vợt không qua lưới. high: 0 = chạm khoảng 1.8 m, 1 = khoảng 2.1 m. */
const stands = new Map();
function standClip(kind, high) {
  const id = `${kind}${high}`; if (stands.has(id)) return stands.get(id);
  const H = 1, R = REST, G = GUARD, kill = kind === "kill", at = (a, b) => mix(a, b, high);
  const way = (rest, guard, load, hit, after) => [[0, rest], [H - 0.62, rest], [H - 0.34, guard], [H - 0.22, guard], [H - 0.09, load], [H, hit], [H + (kill ? 0.1 : 0.16), after], [H + 0.42, guard], [H + 0.62, guard], [H + 1, rest], [2.2, rest]];
  const same = (key, hit = G[key]) => way(R[key], G[key], G[key], hit, hit);
  const clip = trackClip(2.2, {
    drop: way(0, 0.02, 0.03, at(0.02, -0.02), 0.02), lunge: way(0, 0, 0, 0, 0), hips: same("hips"), chest: kill ? way(R.chest, G.chest, 0.22, -0.12, -0.2) : same("chest"),
    tilt: kill ? way(R.tilt, G.tilt, [0, 0.06], [0, 0.16], [0, 0.2]) : same("tilt", [0, 0.17]), raise: way(0, 0, 0.05, at(0.05, 0.2), 0.02), look: same("look", [0, 0.1]),
    rHand: kill ? way(R.rHand, G.rHand, at([0.05, 0.18, 0.2], [0.06, 0.3, 0.16]), at([0.02, 0.14, 0.42], [0.02, 0.36, 0.36]), at([0, 0.1, 0.3], [0, 0.22, 0.28])) : same("rHand", at([0.02, 0.1, 0.44], [0.02, 0.2, 0.42])),
    rElbow: same("rElbow", [0.85, -0.7, 0.1]),
    racket: kill ? way(R.racket, G.racket, [0.05, 0.96, -0.28], at([0, 0.8, 0.6], [0, 0.87, 0.5]), [-0.06, 0.3, 0.95]) : same("racket", [0, 0.86, 0.5]),
    face: kill ? way(R.face, G.face, [0, 0.2, 0.98], [0, -0.5, 0.86], [0, -0.95, 0.3]) : same("face", [0, -0.2, 0.98]),
    lHand: same("lHand", [-0.24, -0.12, 0.2]), lElbow: same("lElbow"),
  }, { default: 0.022 });
  stands.set(id, clip); return clip;
}
/** "drive" = tạt ngang tầm vai, với sang bên; "low" = hạ trọng tâm đỡ cầu đập. Chỉ tính khi kịch bản dùng tới. side = 1 thuận tay, -1 trái tay. */
function sideClip(kind, side) {
  const low = kind === "low", fore = side > 0, H = 1, R = REST;
  const way = (rest, load, hit, after) => [[0, rest], [H - 0.42, rest], [H - 0.15, load], [H, hit], [H + 0.13, after], [H + 0.24, after], [H + 0.6, rest], [2, rest]];
  const hold = (rest, hit, a = 0.42, b = 0.14, c = 0.62) => [[0, rest], [H - a, rest], [H - 0.06, hit], [H + b, hit], [H + c, rest], [2, rest]];
  return trackClip(2, {
    drop: hold(0, low ? 0.27 : 0.12), lunge: hold(0, low ? 0.35 : 0.85, 0.46, 0.18, 0.66),
    hips: way(R.hips, fore ? 0.35 : -0.45, fore ? 0.05 : -0.6, fore ? -0.1 : -0.45), chest: way(R.chest, fore ? 0.6 : -1.1, fore ? 0.05 : -0.85, fore ? -0.35 : -0.5),
    tilt: hold(R.tilt, [(low ? 0.16 : 0.24) * side, low ? 0.5 : 0.28]), raise: hold(0, 0), look: hold(R.look, [0.35 * side, low ? -0.25 : 0.05]),
    rHand: low ? (fore ? way(R.rHand, [0.34, -0.3, 0.12], [0.3, -0.3, 0.38], [0.12, -0.06, 0.5]) : way(R.rHand, [-0.2, -0.32, 0.3], [-0.14, -0.28, 0.46], [0.08, -0.04, 0.52]))
      : (fore ? way(R.rHand, [0.42, 0.1, -0.04], [0.38, 0.14, 0.34], [0.02, 0.14, 0.5]) : way(R.rHand, [-0.24, 0.02, 0.3], [-0.12, 0.12, 0.48], [0.24, 0.16, 0.44])),
    rElbow: hold(R.rElbow, fore ? [0.7, -1, -0.1] : [0.8, -0.3, 0.3]),
    racket: low ? way(R.racket, [0.75 * side, -0.35, 0.35], [0.62 * side, -0.35, 0.72], [0.1 * side, 0.55, 0.8]) : way(R.racket, [0.6 * side, 0.6, -0.5], [0.72 * side, 0.4, 0.56], [-0.35 * side, 0.45, 0.8]),
    face: hold(R.face, [0, low ? 0.45 : 0.05, 1]),
    lHand: hold(R.lHand, fore ? [-0.42, 0.08, 0.02] : [-0.34, 0.02, -0.3]), lElbow: hold(R.lElbow, [-0.6, -0.7, 0]),
  }, { default: 0.026, racket: 0.014, rHand: 0.016 });
}
const extra = new Map(), sideKind = (kind, side) => { const id = kind + side; if (!extra.has(id)) extra.set(id, { clip: sideClip(kind, side), hit: 1, ground: true }); return extra.get(id); };
const KINDS = { over: { clip: smash, hit: SMASH_MARKS.contact } };
for (const kind of ["net", "lift"]) for (const side of [1, -1]) KINDS[kind + side] = { clip: reach(kind, side), hit: 1, ground: true };
// Hai lỗi đập cầu, chân không rời sàn: "arm" = đứng yên đập bằng mỗi cánh tay, "late" = với ra sau đầu.
KINDS.arm1 = { clip: weak, hit: 1.5, ground: true }; KINDS.late1 = { clip: late, hit: 1.5, ground: true };
KINDS.tap1 = { clip: tapClip(), hit: 1, ground: true };
/** Cú nhún (split-step): t = lúc hai chân rời sàn. Chùng gối trước đó, đáp sau `air` giây với hai chân rộng hơn, gối chùng, rồi mới bước đi. */
const HOP = { air: 0.13, wide: 0.4, high: 0.06, lead: "r" }, HOP_IN = 0.34, HOP_OUT = 0.05;
const SPAN = 1.5, AHEAD = 0.2; // có cú nhún = chạy hết sức: hai chân cùng rời sàn chốc lát, bước dài mà không giật
const JUMP = [1.0, 1.86]; // đoạn cú trên đầu mà chân đi theo clip, tính theo giờ của clip

/** strokes: { t, kind, side, at: [x, z] } theo toạ độ người chơi; stops: [t, x, z] = chỗ đứng khi không đánh. */
function createActor(strokes, stops, from, to, aims, low, pace = STEP, relax, hop, guard) {
  const hops = (hop || []).map(([t, o]) => ({ ...HOP, ...o, t, foot: {} }));
  const sink = (q, t) => pchip([-0.32, -0.1, 0, q.air / 2, q.air, q.air + 0.08, q.air + 0.26, q.air + 0.5].map((d) => q.t + d), [0, 0.12, 0, -0.16 * q.high - 1.23 * q.air ** 2, 0.02, 0.17, 0.1, 0], t);
  const calm = (t) => (relax || []).reduce((m, [a, b, k = 1]) => Math.max(m, k * ease(a, a + 0.45, t) * (1 - ease(b - 0.35, b, t))), 0);
  const brisk = pace !== STEP; // chạy nhanh: chân đưa mềm hơn, gối duỗi dần thay vì khựng khi hết tầm
  const list = strokes.map((s) => ({ ...s, ...(s.own ? s.own : s.kind === "kill" || s.kind === "block" ? { clip: standClip(s.kind, s.high ?? 0.5), hit: 1, ground: true, stand: true } : s.kind === "drive" || s.kind === "low" ? sideKind(s.kind, s.side || 1) : KINDS[s.kind === "over" ? "over" : s.kind + (s.side || 1)]) })), n = Math.ceil((to - from) * RATE), T = (i) => from + i / RATE;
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
  const body = (t) => { const p = play(t), m = relax ? calm(t) : 0; if (m > 0) { const q = relaxed(t); for (const key of Object.keys(q)) p[key] = mix(p[key], q[key], m); } return p; };
  // Giơ vợt chờ sẵn: tự nhường chỗ lúc đang đánh
  const guarded = (t) => (guard || []).reduce((m, [a, b]) => Math.max(m, ease(a, a + 0.32, t) * (1 - ease(b - 0.35, b, t))), 0) * list.reduce((m, s) => { const lead = s.stand ? 0.2 : 0.5; return m * (1 - ease(-lead, 0.1 - lead, t - s.t) * (1 - ease(0.4, 0.62, t - s.t))); }, 1);
  const play = (t) => { const p = swing(t), m = guard ? guarded(t) : 0; if (m > 0) for (const key of Object.keys(GUARD)) p[key] = mix(p[key], GUARD[key], m); return p; };
  const swing = (t) => {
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
    const h = hip(t), b = body(t), s = foot === "r" ? 1 : -1, L = b.lunge, o = rot([s * (0.27 - 0.13 * L - (relax ? 0.12 * calm(t) : 0)), L * (s > 0 ? 0.6 : -0.42) + 0.05], b.hips * (1 - 0.6 * L));
    return [h[0] + o[0], h[2] + o[1], b.hips * 0.8 * (1 - L) + (s > 0 ? 0.3 - 0.2 * L : -0.3 + 1.0 * L)];
  };
  const flat = ([x, z, yaw]) => [x, TOE_Y, z, yaw, FLAT];
  const clipToe = (s, foot, c) => { const q = s.clip.params(c)[foot + "Toe"]; return [q[0] + s.at[0], q[1], q[2] + s.at[1], q[3], q[4]]; };
  const plans = {};
  const gaps = []; let g0 = from, last = null;
  for (const s of jumps) { gaps.push([g0, s.t + JUMP[0] - s.hit, last, s]); g0 = s.t + JUMP[1] - s.hit; last = s; }
  gaps.push([g0, to, last, null]);
  for (const q of hops) { // cú nhún cắt đôi khoảng chạy bộ đang chứa nó
    const a = q.t - HOP_IN, b = q.t + q.air + HOP_OUT, i = gaps.findIndex((g) => g[0] <= a && b <= g[1]); if (i < 0) throw new Error(`Cú nhún ở giây ${q.t} trùng lúc đang đánh trên đầu`);
    const [x, y, before, after] = gaps[i]; gaps.splice(i, 1, [x, a, before, { hop: q }], [b, y, { hop: q }, after]);
  }
  const wideToe = (foot, q) => { const t = q.t + q.air, h = hip(t), b = body(t), s = foot === "r" ? 1 : -1, o = rot([s * q.wide, 0.05], b.hips); return [h[0] + o[0], TOE_Y, h[2] + o[1], b.hips * 0.8 + s * 0.4, FLAT + 0.26]; };
  for (const foot of ["r", "l"]) {
    const swings = [];
    for (const [a, b, before, after] of gaps) {
      let now = before ? (before.hop ? wideToe(foot, before.hop) : clipToe(before, foot, JUMP[1])) : flat(home(foot, a));
      const count = Math.max(2, 2 * Math.round((b - a) / pace / 2)), P = (b - a) / count;
      swings.push([a, a, now, now]);
      for (let i = foot === (before?.hop?.lead || "r") ? 0 : 1; i < count; i += 2) {
        const t0 = a + i * P, t1 = hop ? Math.min(b - 0.02 * P, t0 + P * SPAN) : t0 + P * 0.94, end = after && !after.hop && i + 2 >= count;
        const next = end ? clipToe(after, foot, JUMP[0]) : flat(home(foot, Math.min(b, t1 + P * (hop ? AHEAD : 0.53))));
        if (!end && Math.hypot(next[0] - now[0], next[2] - now[2]) < 0.07) continue;
        swings.push([t0, t1, now, next]); now = next;
      }
      if (after?.hop) after.hop.foot[foot] = now;
    }
    plans[foot] = swings;
  }
  const hopToe = (foot, q, t) => {
    const a = q.foot[foot], b = wideToe(foot, q), u = Math.min(1, Math.max(0, (t - q.t) / q.air)), off = a[4] + 0.42 * ease(-0.12, 0, t - q.t);
    if (t <= q.t) return [...a.slice(0, 4), off];
    const p = mix([...a.slice(0, 4), off], b, ease(0, 1, u)); p[1] += q.high * 16 * (u * (1 - u)) ** 2; return p;
  };
  const toeAt = (foot, t) => {
    for (const q of hops) if (t > q.t - HOP_IN && t < q.t + q.air + HOP_OUT) return hopToe(foot, q, t);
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
      const b = body(t), h = hip(t); h[1] -= Math.max(b.drop, low ? pchip(low.map((q) => q[0]), low.map((q) => q[1]), t) * (1 - airborne(t)) : 0); if (relax) h[1] += 0.085 * calm(t); for (const q of hops) h[1] -= sink(q, t);
      const feet = {};
      for (const foot of ["r", "l"]) { // kiễng gót khi hông đi xa bàn chân, thay vì kéo lê chân
        const toe = toeAt(foot, t), s = foot === "r" ? 1 : -1, joint = [h[0] + s * BODY.hip * Math.cos(b.hips), h[1], h[2] - s * BODY.hip * Math.sin(b.hips)];
        const reachAt = (pitch) => V.len(V.sub(ankle([...toe.slice(0, 4), pitch]), joint)), limit = (BODY.thigh + BODY.shin) * 0.97;
        if (brisk) {
          const x = reachAt(toe[4]), soft = 0.07, d = x - limit + soft, want = d <= 0 ? x : d < 2 * soft ? x - d * d / (4 * soft) : limit;
          if (want < x) { let lo = toe[4], hi = 1.45; for (let i = 0; i < 24; i++) { const m = (lo + hi) / 2; reachAt(m) > want ? lo = m : hi = m; } toe[4] = hi; }
        } else if (reachAt(toe[4]) > limit) { let lo = toe[4], hi = 1.4; for (let i = 0; i < 24; i++) { const m = (lo + hi) / 2; reachAt(m) > limit ? lo = m : hi = m; } toe[4] = hi; }
        feet[foot] = ankle(toe);
        if (hop) { // chạy hết sức: chân đang vung mà quá tầm thì co lại, gối không khựng thẳng
          const d = V.sub(feet[foot], joint), x = V.len(d), top = (BODY.thigh + BODY.shin) * 0.985, soft = 0.05, e = x - top + soft, want = e <= 0 ? x : top - soft + soft * (1 - Math.exp(-e / soft));
          if (want < x) { const q = V.add(joint, V.mul(d, want / x)); feet[foot] = [...q, ...feet[foot].slice(3)]; }
        }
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
 * kind "drive" (tạt ngang tầm vai) và "low" (hạ thấp đỡ cầu đập) cũng có side 1/-1.
 * Cú viết riêng cho một phim: thêm own: { clip, hit, ground: true } vào cú đó (clip = trackClip như reach()).
 * spec.near / spec.far: [[t, x, z]...] chỗ đứng khi không đánh. spec.miss: cú với hụt của đối thủ (một cú hoặc mảng nhiều cú).
 * Đánh đôi: thêm spec.near2 / spec.far2 (đồng đội), dùng được trong shots.who. spec.low: { near: [[t, mét]...] } = hạ thấp trọng tâm.
 * spec.lefty: ["near"] = người thuận tay trái (soi gương động tác); side = 1 vẫn là bên thuận tay.
 * spec.relax: { near: [[từ, đến]...] } = đứng bình thường, vợt buông xuống, theo giờ pha cầu; dùng khi nói chuyện, nghỉ giữa hai quả.
 * spec.hop: { near: [[giây rời sàn, { air, wide, high, lead }]] } = cú nhún; lead = chân bước đi trước ("r" = chân trái đạp). Đứng yên từ 0,34 giây trước tới lúc đáp.
 * spec.guard: { far: [[từ, đến]...] } = vợt giơ sẵn trước mặt, cao hơn mép lưới, theo giờ pha cầu. Cú kind "kill" (chụp đứng tại lưới) và "block" (chặn nhẹ), high 0-1 = chạm cầu ở 1.8-2.1 m.
 * spec.touch: { who, t } = cầu của cú cuối trúng ngực người đó lúc t rồi rớt xuống land. Cú có rim: true = chạm khung trên của vợt, không phải mặt dây.
 * spec.netShake: [[giây, x, mét]...] = lưới rung từ giây đó tại x (rally.html vẽ).
 * spec.pace: giây mỗi bước chân (mặc định 0.21; pha cầu nhanh như thi đấu dùng khoảng 0.16).
 */
export function createRally(spec) {
  const hand = (who) => (spec.lefty?.includes(who) ? -1 : 1);
  const from = -1.6, to = spec.duration + 0.6, hits = spec.shots.filter((s) => s.who), land = spec.shots.at(-1);
  const local = (who, [x, z]) => [-FACING[who] * hand(who) * x, FACING[who] * z];
  const cast = ["near", "far", "near2", "far2"].filter((who) => spec[who]), misses = [spec.miss || []].flat();
  const build = (aims) => Object.fromEntries(cast.map((who) => {
    const own = [...hits.filter((s) => s.who === who), ...misses.filter((s) => s.who === who)].sort((a, b) => a.t - b.t); // vung nhử có thể nằm giữa hai cú thật
    return [who, createActor(own.map((s) => ({ ...s, at: local(who, s.at) })), spec[who].map(([t, x, z]) => [t, ...local(who, [x, z])]), from, to, aims && own.map((s) => aims.get(s)), spec.low?.[who], spec.pace, spec.relax?.[who], spec.hop?.[who], spec.guard?.[who])];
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
  // Cầu trúng người: đường bay cuối dừng ở ngực áo, phía lưới, rồi cầu rớt xuống chỗ land.
  const touch = spec.touch, fall = touch && flights.at(-1), chest = touch && (() => { const p = world(actors[touch.who].at(touch.t), FACING[touch.who], hand(touch.who)), m = (a, b) => V.lerp(a, b, 0.5); return V.add(V.lerp(m(p.ls, p.rs), m(p.lh, p.rh), 0.3), [0, 0, FACING[touch.who] * 0.15]); })();
  if (touch) { const { a, c, shot } = fall, k = shot.bend ?? 0.6; fall.b = chest; fall.t1 = touch.t; fall.c = [a[0] + (chest[0] - a[0]) * k, c[1], a[2] + (chest[2] - a[2]) * k]; }
  const drop = (t) => { const u = Math.min(1, (t - touch.t) / (land.t - touch.t)), e = 1 - (1 - u) ** 2; return [chest[0] + (land.land[0] - chest[0]) * e, chest[1] + 0.25 * u * (1 - u) + (0.06 - chest[1]) * u * u, chest[2] + (land.land[1] - chest[2]) * e]; };
  const rims = hits.filter((s) => s.rim).map((s) => [s.t, V.mul(V.norm(world(actors[s.who].at(s.t), FACING[s.who], hand(s.who)).racket), 0.15)]); // từ giữa mặt vợt ra khung trên
  const along = (f, u) => V.lerp(V.lerp(f.a, f.c, u), V.lerp(f.c, f.b, u), u);
  const progress = (f, t) => { const u = Math.min(1, Math.max(0, (t - f.t0) / (f.t1 - f.t0))); return Math.log(1 + f.drag * u) / Math.log(1 + f.drag); };
  const flightAt = (t) => { let f = flights[0]; for (const g of flights) if (g.t0 <= t) f = g; return f; };
  const pos = (t) => { const f = flightAt(t); if (touch && t > touch.t) return drop(t); return rims.reduce((p, [at, d]) => V.add(p, V.mul(d, Math.exp(-(((t - at) / 0.09) ** 2)))), along(f, progress(f, t))); };
  /** Chỗ cầu của một đường bay đi qua phía trên lưới: { t, p }. */
  const crossing = (f) => { for (let i = 0; i < 400; i++) { const t = f.t0 + (f.t1 - f.t0) * (i + 1) / 400, p = along(f, progress(f, t)); if (p[2] * f.a[2] <= 0) return { t, p: [p[0], p[1], 0] }; } return null; };
  return {
    spec, flights, crossing, along, progress, hits,
    cast, ...Object.fromEntries(cast.map((who) => [who, (t) => world(actors[who].at(t), FACING[who], hand(who))])), shuttle: pos,
    cork(t) {
      if (touch && t > touch.t) return V.norm(V.sub(drop(Math.min(t, land.t - 0.01) + 0.01), drop(Math.min(t, land.t - 0.01))));
      const f = flightAt(t), late = Math.min(t, f.t1 - 0.004), dir = V.norm(V.sub(along(f, progress(f, late + 0.004)), along(f, progress(f, late - 0.000))));
      const d = t - f.t0; if (d > 0.08 || t < flights[0].t0) return dir;
      const back = V.mul(dir, -1), up = V.norm(V.reject([0, 1, 0.01], dir)), a = Math.PI * ease(0.004, 0.06, d);
      return V.norm(V.lerp(V.add(V.mul(back, Math.cos(a)), V.mul(up, Math.sin(a))), dir, ease(0.05, 0.08, d)));
    },
  };
}
