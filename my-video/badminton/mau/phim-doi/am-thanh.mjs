/** node am-thanh.mjs <ra.wav>: nhạc và tiếng động cả phim, tự tổng hợp, không dùng mẫu có sẵn. Nhịp 0,46 giây; giờ các cú chạm cầu lấy từ kich-ban.js. */
import fs from "node:fs"; import { CONTACTS, DUR, b as beat } from "./kich-ban.js";
const SR = 48000, N = Math.round(DUR * SR), TAU = Math.PI * 2, B = 0.46, S16 = B / 4;
const bus = () => [new Float64Array(N), new Float64Array(N)], music = bus(), sfx = bus(), wet = bus();
let seed = 7; const noise = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 2147483648 - 1; };
/** fn(giây từ lúc bắt đầu) -> mẫu; pan -1..1; send = phần đưa vào độ vang */
function put(out, t0, len, gain, fn, pan = 0, send = 0.15) { const s = Math.round(t0 * SR), a = Math.cos((pan + 1) * Math.PI / 4), b = Math.sin((pan + 1) * Math.PI / 4), n = Math.round(len * SR);
  for (let i = 0; i < n; i++) { const v = fn(i / SR) * gain * Math.min(1, (n - i) / 200), k = s + i; if (k < 0 || k >= N) continue; out[0][k] += v * a; out[1][k] += v * b; wet[0][k] += v * a * send; wet[1][k] += v * b * send; } }
/** Bộ lọc hai cực có cộng hưởng: trả về [thấp, dải, cao]. */
const svf = (q = 0.8) => { let l = 0, b = 0; return (x, f) => { const g = Math.tan(Math.PI * Math.min(f, 20000) / SR), k = 1 / q, h = (x - (g + k) * b - l) / (1 + g * (g + k)), v = g * h + b, w = g * v + l; b = g * h + v; l = g * v + w; return [w, v * k, h]; }; };
const saw = (p) => 2 * (p - Math.floor(p + 0.5)), sq = (p) => (p - Math.floor(p) < 0.5 ? 1 : -1), hz = (m) => 440 * 2 ** ((m - 69) / 12), dec = (t, k) => Math.exp(-t * k);

// ── Nhạc cụ ──
const kick = (t, g = 1) => { let p = 0; put(music, t, 0.34, g, (q) => { p += (46 + 150 * dec(q, 38)) / SR; return Math.tanh(2.2 * Math.sin(TAU * p)) * dec(q, 9) + 0.25 * noise() * dec(q, 260); }, 0, 0.03); };
const clap = (t, g = 1) => { const f = svf(1.2); put(music, t, 0.28, g, (q) => { const e = dec(q % 0.011, 190) * (q < 0.033) + dec(Math.max(0, q - 0.03), 17) * (q >= 0.033); return 1.3 * f(noise(), 1750)[1] * e; }, 0.05, 0.4); };
const hat = (t, g = 1, open = false) => { const f = svf(); put(music, t, open ? 0.22 : 0.06, g, (q) => f(noise(), 8200)[2] * dec(q, open ? 16 : 75), 0.25, 0.05); };
const bass = (t, m, len, g = 1, to = m) => { let p = 0; put(music, t, len, g, (q) => { p += hz(m + (to - m) * Math.min(1, q / len) ** 2) / SR; return Math.tanh(2.6 * Math.sin(TAU * p) + 0.5 * Math.sin(TAU * 2 * p)) * Math.min(1, q * 400) * Math.min(1, (len - q) / 0.03) * dec(q, 1.4); }, 0, 0); };
const bell = (t, m, g = 1, pan = 0) => { const f = svf(1.6), h = hz(m); put(music, t, 0.34, g, (q) => 0.8 * f(sq(h * q) + 0.8 * sq(h * 1.483 * q), h * 2.1)[1] * (0.65 * dec(q, 28) + 0.35 * dec(q, 8)), pan, 0.3); }; // giai điệu chính, kiểu chuông cowbell
const brass = (t, notes, len, g = 1, open = 5200) => notes.forEach((m, j) => [-0.09, 0.02, 0.1].forEach((d, i) => { const f = svf(0.9), h = hz(m + d), ph = j * 0.37 + i * 0.21; put(music, t, len, g / notes.length, (q) => f(saw(h * q + ph), 350 + open * dec(q, 5))[0] * Math.min(1, q * 220) * Math.min(1, (len - q) / 0.06) * (0.45 + 0.55 * dec(q, 6)), (i - 1) * 0.7, 0.35); }));
const pluck = (t, m, g, open = 2600, pan = 0) => { const f = svf(1.4), h = hz(m); put(music, t, 0.16, g, (q) => f(saw(h * q) + saw(h * 1.007 * q), 200 + open * dec(q, 16))[0] * dec(q, 11), pan, 0.2); };
const rise = (t0, t1, g, m0, m1) => { const f = svf(2.2), n = svf(1.5), len = t1 - t0; let p = 0; put(music, t0, len, g, (q) => { const u = q / len; p += hz(m0 + (m1 - m0) * u * u) / SR; return (0.45 * f(saw(p) + saw(p * 1.01), 300 + 5200 * u * u)[0] + 1.1 * n(noise(), 500 + 7000 * u * u)[1]) * u ** 1.7; }, 0, 0.3); };
const crash = (t, g = 1) => { const f = svf(); put(music, t, 1.6, g, (q) => f(noise(), 4800)[2] * (0.6 * dec(q, 22) + 0.4 * dec(q, 3)), -0.1, 0.35); };
const taiko = (t, g = 1, f0 = 62, pan = 0) => { let p = 0; const f = svf(); put(music, t, 0.6, g, (q) => { p += f0 * (1 + 1.3 * dec(q, 30)) / SR; return Math.tanh(1.8 * Math.sin(TAU * p)) * dec(q, 7) + 0.9 * f(noise(), 700)[0] * dec(q, 45); }, pan, 0.35); };

// ── Tiếng động ──
/** Vợt chạm cầu: tiếng "bốp" khô, thân gỗ rồi dây rung. */
const smack = (t, g = 1, pan = 0) => { const a = svf(1.1), b = svf(3); put(sfx, t, 0.3, g, (q) => 1.5 * a(noise(), 2600)[1] * dec(q, 85) + 1.8 * b(noise() * dec(q, 120), 980)[1] + 0.75 * Math.sin(TAU * (620 * q + 9 * (1 - dec(q, 60)))) * dec(q, 38) + 0.22 * Math.sin(TAU * 2350 * q) * dec(q, 26), pan, 0.55); };
const boom = (t, g = 1, len = 1.4) => { let p = 0; const f = svf(); put(sfx, t, len, g, (q) => { p += (33 + 120 * dec(q, 13)) / SR; return Math.tanh(2.4 * Math.sin(TAU * p)) * dec(q, 3) + 1.5 * f(noise(), 180 + 1800 * dec(q, 14))[0] * dec(q, 6); }, 0, 0.3); };
const whoosh = (t, len, g, f0, f1, p0 = 0) => { const f = svf(1.6); put(sfx, t, len, g, (q) => { const u = q / len; return 1.7 * f(noise(), f0 * (f1 / f0) ** u)[1] * Math.sin(Math.PI * u) ** 1.5; }, p0, 0.2); };
const squeak = (t, g, f0 = 2300, pan = 0) => { let p = 0; const len = 0.11; put(sfx, t, len, g, (q) => { const u = q / len; p += f0 * (1 + 0.35 * u - 0.12 * Math.sin(TAU * 60 * q)) / SR; return (Math.sin(TAU * p) + 0.4 * Math.sin(TAU * 2 * p) + 0.3 * noise()) * Math.sin(Math.PI * u); }, pan, 0.5); }; // đế giày rít trên thảm
const heart = (t, g) => { for (const [d, k, f0] of [[0, 1, 50], [0.16, 0.7, 44]]) { let p = 0; put(sfx, t + d, 0.3, g * k, (q) => { p += f0 * (1 + 0.9 * dec(q, 40)) / SR; return Math.tanh(2.4 * Math.sin(TAU * p)) * dec(q, 13); }, 0, 0.12); } };
/** Khán giả: nhiều giọng lệch nhau qua cộng hưởng miệng. "ô" nín thở, "a" vỡ oà. */
function crowd(t, len, g, open, glide, attack) { const F = open ? [760, 1250] : [430, 820];
  for (let i = 0; i < 22; i++) { const f1 = svf(5), f2 = svf(6), base = hz(47 + 18 * ((i * 0.618) % 1)), late = 0.13 * ((i * 0.377) % 1), wob = 4 + (i % 5); let p = i * 0.29; put(sfx, t + late, len - late, g / 9, (q) => { const u = q / len; p += base * (1 + glide * u + 0.015 * Math.sin(TAU * wob * q + i)) / SR; const x = saw(p) + 0.5 * noise(); return (f1(x, F[0])[1] + 0.6 * f2(x, F[1])[1]) * Math.min(1, q / attack) * Math.min(1, (1 - u) / 0.45); }, ((i * 0.71) % 1) * 1.8 - 0.9, 0.45); }
  const n = [svf(0.8), svf(0.8)]; [-0.8, 0.8].forEach((pan, i) => put(sfx, t, len, g * 0.5, (q) => n[i](noise(), open ? 1500 : 700)[1] * Math.min(1, q / attack) * Math.min(1, (1 - q / len) / 0.5), pan, 0.3)); }


// ── Bản nhạc (Mi thứ): mọi cú chạm rơi đúng phách. Xanh đập = trống lớn, Cam đỡ = một nốt chuông leo dần; hai bên đối đáp. ──
const ROOT = [40, 36, 43, 38], CHORD = { 40: [52, 59, 64, 67], 36: [48, 55, 60, 64], 43: [55, 59, 62, 67], 38: [50, 57, 62, 66] };
const RIFF = [52, 0, 52, 55, 0, 52, 0, 50, 52, 0, 57, 0, 55, 0, 50, 0];
function groove(a, z, lv) {
  for (let k = a; k < z; k++) { const i = k - a, bar = Math.floor(i / 4), root = ROOT[bar % 4], ch = CHORD[root], T = beat(k);
    kick(T, 0.62); if (i % 2) clap(T, 0.34 + 0.04 * lv); if (lv > 1 && i % 4 === 3) kick(T + B * 0.75, 0.45);
    for (let n = 0; n < 4; n++) { hat(T + n * S16, n === 2 ? 0.2 : 0.08, n === 2 && lv > 2); const m = RIFF[(i * 4 + n) % 16]; if (m) bass(T + n * S16, m - 52 + root, 0.12, 0.34); if (lv > 1) pluck(T + n * S16, ch[(i * 3 + n) % 4] + 12, 0.11 + 0.025 * lv, 1400 + 600 * lv, n % 2 ? 0.5 : -0.5); }
    if (i % 4 === 0) { if (lv > 2) brass(T, ch, 0.38, 0.3); taiko(T, 0.3); } }
}
const roll = (a, z, g = 1) => { const n = Math.round((z - a) * 8); for (let i = 0; i < n; i++) { const t = beat(a) + i * S16 / 2; if (i % 2 && i < n / 2) continue; clap(t, g * (0.12 + 0.4 * i / n)); taiko(t, g * (0.18 + 0.4 * i / n), 66 + 40 * i / n, i % 2 ? 0.4 : -0.4); } };
const hitBig = (t, g = 1, notes = [40, 52, 59, 64, 67]) => { boom(t, 1.05 * g, 1.3); crash(t, 0.45 * g); taiko(t, 0.8 * g, 54); brass(t, notes, 0.45, 0.95 * g, 6500); };
// Mở đầu: cú đập, thời gian giãn ra, khựng ngay trước lúc cứu được
smack(beat(1), 1.6); hitBig(beat(1), 0.9); whoosh(beat(1) + 0.05, 0.9, 0.8, 3600, 300, 0.4); squeak(beat(2), 0.2, 2100, 0.3); heart(beat(2.2), 0.9); heart(beat(3.4), 1); rise(beat(2), beat(5) - 0.09, 0.8, 52, 83); crowd(beat(1.6), 1.45, 0.42, false, 0.45, 0.6);
// Bão đập: dày dần theo bức tường
crash(beat(5), 0.35); groove(5, 13, 1); groove(13, 18, 2); rise(beat(17), beat(19) - 0.08, 0.6, 52, 79); hitBig(beat(19), 1); groove(20, 34, 2); roll(32, 33.8, 0.5); crash(beat(34), 0.4);
rise(beat(34) + 0.2, beat(37) - 0.08, 0.9, 52, 86); heart(beat(35), 0.9); heart(beat(36), 1); squeak(beat(35.4), 0.2, 1900, 0.4); crowd(beat(35), 0.9, 0.42, false, 0.45, 0.4);
hitBig(beat(37), 1.15); crowd(beat(37) + 0.06, 1.7, 0.65, true, 0.1, 0.06); { const f = svf(1.1); put(sfx, beat(37) + 0.5, 0.6, 0.35, (q) => f(noise(), 2100 - 1500 * q)[1] * Math.min(1, q * 25) * dec(q, 4.2), 0.4, 0.25); }
groove(39, 47, 2); roll(46, 48, 0.6); groove(47, 56, 3); for (let k = 48; k < 56; k++) taiko(beat(k), 0.55, k % 2 ? 78 : 58, k % 2 ? 0.4 : -0.4); roll(54, 56.8, 0.8); rise(beat(54), beat(57) - 0.07, 0.8, 52, 86);
hitBig(beat(57), 1.1);
// Quả thứ 17: im, cầu bay qua đầu
whoosh(beat(58), 2.6, 0.5, 2600, 260, -0.2); for (const [f, p] of [[987.8, -0.6], [1480, 0.6]]) put(music, beat(58), beat(64) - beat(58), 0.05, (q) => Math.sin(TAU * f * q + 0.8 * Math.sin(TAU * 4.6 * q)) * Math.min(1, q * 2) * Math.min(1, (beat(64) - beat(58) - q) / 0.08), p, 0.9);
[59, 60.5, 62, 63.2].forEach((k) => heart(beat(k), 0.95)); crowd(beat(60), 1.8, 0.32, false, 0.35, 1.2);
{ const f = svf(4); put(sfx, beat(64), 0.35, 1.3, (q) => 1.6 * f(noise() * dec(q, 130), 1300)[1] + 0.5 * Math.sin(TAU * 310 * q) * dec(q, 45), -0.2, 0.7); }
hitBig(beat(65), 0.85, [43, 55, 59, 62, 67]); for (const f of [2349, 2960, 3520]) put(sfx, beat(65) + 0.05, 0.9, 0.07, (q) => Math.sin(TAU * f * q) * dec(q, 5), 0, 0.8); crowd(beat(65), 2.8, 0.75, true, 0.08, 0.08);
// Ăn mừng: Son trưởng
groove(67, 75, 3); crowd(beat(67.5), 3, 0.5, true, 0.03, 0.5); [[67, 67], [67.75, 71], [68.5, 74], [69.5, 76], [70.25, 74], [71, 79], [72, 78], [72.75, 74], [73.5, 71], [74, 74], [74.5, 76]].forEach(([k, m], i) => bell(beat(k), m, 0.42, i % 2 ? 0.3 : -0.3));
brass(beat(75), [43, 55, 59, 62, 67], 1, 1); kick(beat(75), 0.9); taiko(beat(75), 0.8); crash(beat(75), 0.4); [67, 71, 74, 79].forEach((m, i) => bell(beat(75) + i * S16, m, 0.42));

// ── Tiếng vợt ở mọi lần chạm cầu ──
const LADDER = [64, 67, 69, 71, 74, 76, 79, 81];
CONTACTS.filter((h) => !h.intro).forEach((h, i) => { const pan = Math.max(-0.7, Math.min(0.7, h.p[0] / 4)), g = h.big ? 1.9 : h.hard ? 1.6 : 1.3; smack(h.at, g, pan);
  if (h.hard) { if (!h.big) boom(h.at, 0.5, 0.5); whoosh(h.at + 0.02, 0.3, 0.6, 3400, 600, -pan); } if (h.save) { const m = LADDER[(h.save - 1) % 8] + (h.save > 8 ? 5 : 0); bell(h.at, m, 0.4, pan); bell(h.at + S16, m + 7, 0.2, -pan); squeak(h.at - 0.1, 0.1 + 0.04 * (i % 3), 1800 + 260 * (i % 4), pan); if (h.save === 16) for (const d of [0, 1, 2]) bell(h.at + 0.1 + d * S16, 76 + 3 * d, 0.32); } });

// ── Trộn: nhạc nép xuống khi chạm cầu, độ vang nhà thi đấu, chặn đỉnh ──
const HITS = CONTACTS.filter((h) => h.big).map((h) => [h.at, [beat(1), beat(19), beat(37), beat(57)].some((t) => Math.abs(t - h.at) < 0.03) ? 0.07 : 0.015]);
const SMALL = CONTACTS.filter((h) => !h.big).map((h) => h.at);
const verb = (x, shift) => { const out = new Float64Array(N); for (const d of [1557, 1617, 1491, 1422, 1277, 1356]) { const n = d + shift, b = new Float64Array(n); let lp = 0; for (let i = 0; i < N; i++) { const y = b[i % n]; lp += 0.55 * (y - lp); b[i % n] = x[i] + 0.82 * lp; out[i] += y / 6; } } for (const d of [556, 225]) { const n = d + shift, b = new Float64Array(n); for (let i = 0; i < N; i++) { const y = b[i % n], v = out[i] + 0.5 * y; b[i % n] = v; out[i] = y - 0.5 * v; } } return out; };
const V = [verb(wet[0], 0), verb(wet[1], 37)], mix = bus(); let peak = 0;
for (let i = 0; i < N; i++) { const t = i / SR; let duck = 1, hush = 1; for (const h of SMALL) if (t >= h && t < h + 0.5) duck *= 1 - 0.3 * dec(t - h, 12); for (const [h, gap] of HITS) { if (t >= h) duck *= 1 - 0.45 * dec(t - h, 7); else if (t > h - gap - 0.02) hush = Math.max(0.06, Math.min(1, (h - gap - t) / 0.02)); }
  for (const c of [0, 1]) { const v = (music[c][i] * duck * 0.66 + sfx[c][i] + V[c][i] * 0.9) * hush * Math.min(1, (N - i) / (0.14 * SR)); mix[c][i] = Math.tanh(0.8 * v); peak = Math.max(peak, Math.abs(mix[c][i])); } }
const b = Buffer.alloc(44 + N * 4); b.write("RIFF", 0); b.writeUInt32LE(36 + N * 4, 4); b.write("WAVEfmt ", 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(2, 22); b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 4, 28); b.writeUInt16LE(4, 32); b.writeUInt16LE(16, 34); b.write("data", 36); b.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N; i++) for (const c of [0, 1]) b.writeInt16LE(Math.round(mix[c][i] / peak * 29000), 44 + i * 4 + c * 2); fs.writeFileSync(process.argv[2], b);
