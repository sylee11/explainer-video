/** node am-thanh.mjs <ra.wav>: nhạc và tiếng động cả phim, tự tổng hợp, không dùng mẫu có sẵn. Nhịp 0,46 giây; giờ các cú chạm cầu lấy từ kich-ban.js. */
import fs from "node:fs"; import { CONTACTS, GUESS, DUR, b as beat } from "./kich-ban.js";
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


// ── Bản nhạc (La thứ, nhịp đung đưa): rón rén như đang giấu bài. Cú đập thật nổ to; cú giả đập thì cả ban nhạc im bặt. ──
const SW = B * 2 / 3;
/** Dây gảy ngón: hai dao động lệch nhẹ, tắt nhanh, có tiếng ngón tay. */
const pizz = (t, m, g = 1, pan = 0) => { const h = hz(m), f = svf(1.1); put(music, t, 0.42, g, (q) => 0.9 * f(saw(h * q) + 0.7 * saw(h * 1.004 * q) + 0.5 * noise() * dec(q, 200), 260 + 3400 * dec(q, 24))[0] * dec(q, 9.5) * Math.min(1, q * 900), pan, 0.32); };
const snap = (t, g = 1) => { const f = svf(5), k = svf(2.5); put(music, t, 0.16, g, (q) => 2.2 * f(noise(), 2150)[1] * dec(q, 48) + 0.9 * k(noise(), 3900)[1] * dec(q, 90), 0.15, 0.5); };
const upright = (t, m, g = 1, len = 0.4) => { let p = 0; put(music, t, len, g, (q) => { p += hz(m) * (1 + 0.02 * dec(q, 40)) / SR; return Math.tanh(1.9 * Math.sin(TAU * p) + 0.6 * Math.sin(TAU * 2 * p) * dec(q, 9)) * dec(q, 3.4) * Math.min(1, q * 500) * Math.min(1, (len - q) / 0.04) + 0.3 * noise() * dec(q, 220); }, 0, 0.03); };
const ride = (t, g = 1) => { const f = svf(); put(music, t, 0.3, g, (q) => f(noise(), 6800)[2] * dec(q, 13) + 0.16 * Math.sin(TAU * 5210 * q) * dec(q, 9), 0.3, 0.12); };
const vibe = (t, m, g = 1, pan = 0, len = 1.2) => { const h = hz(m); put(music, t, len, g, (q) => (Math.sin(TAU * h * q) + 0.35 * Math.sin(TAU * 4 * h * q) * dec(q, 12)) * dec(q, 3.2) * (1 + 0.25 * Math.sin(TAU * 5.6 * q)) * Math.min(1, q * 600), pan, 0.5); };
/** Kèn bịt loa "oa": bộ lọc mở ra rồi khép lại, cao độ trượt xuống. */
const wah = (t, m, len, g = 1, bend = 0) => { const f = svf(4.5); let p = 0; put(music, t, len, g, (q) => { const u = q / len; p += hz(m + bend * u * u + 0.18 * Math.sin(TAU * 5.5 * q) * u) / SR; return (0.35 * saw(p) + 1.1 * f(saw(p) + 0.3 * sq(p), 420 + 1500 * Math.sin(Math.PI * Math.min(1, u * 1.15)) ** 0.8)[1]) * Math.min(1, q * 60) * Math.min(1, (len - q) / 0.07); }, -0.1, 0.4); };
/** Còi trượt: quả cầu lả lướt rơi xuống. */
const slide = (t0, t1, m0, m1, g) => { let p = 0; const len = t1 - t0, n = svf(6); put(sfx, t0, len, g, (q) => { const u = q / len, f = hz(m0 + (m1 - m0) * u ** 1.4 + 0.35 * Math.sin(TAU * 6.5 * q)); p += f / SR; return (Math.sin(TAU * p) + 0.25 * n(noise(), f)[1]) * Math.min(1, q * 14) * Math.min(1, (len - q) / 0.05); }, 0, 0.6); };
const plop = (t, g = 1) => { let p = 0; const f = svf(3); put(sfx, t, 0.3, g, (q) => { p += (210 + 260 * dec(q, 30)) / SR; return Math.sin(TAU * p) * dec(q, 24) + 1.4 * f(noise() * dec(q, 120), 1250)[1]; }, -0.2, 0.7); };
const WALK = [[45, 48, 52, 51], [50, 53, 57, 54], [52, 50, 47, 44], [45, 52, 48, 47]]; // bè trầm đi bộ
const LINE = [[69, 0], [0, 72], [71, 69], [0, 64], [65, 0], [0, 69], [68, 65], [0, 62], [64, 0], [0, 68], [71, 74], [72, 0], [69, 0], [64, 63], [62, 60], [57, 0]]; // giai điệu rón rén, hai nốt mỗi phách
const STAB = [[57, 60, 64, 69], [57, 62, 65, 69], [56, 59, 64, 68], [57, 60, 64, 72]];
function sneak(a, z, lv) { for (let k = a; k < z; k++) { const i = k - a, bar = Math.floor(i / 4) % 4, q = i % 4, T = beat(k);
    upright(T, WALK[bar][q] - 12, 0.62); if (lv > 1 && q === 3) upright(T + SW, WALK[(bar + 1) % 4][0] - 13, 0.36, 0.16);
    if (q % 2) snap(T, 0.5); ride(T, 0.13); if (q % 2 || lv > 2) ride(T + SW, 0.1);
    if (lv > 1) { kick(T, 0.5); if (q % 2) clap(T, 0.24 + 0.05 * lv); } if (lv > 2 && q % 2 === 0) kick(T + SW, 0.32);
    LINE[(bar * 4 + q) % 16].forEach((m, j) => { if (!m) return; const t = T + j * SW; pizz(t, m, 0.5, j ? 0.35 : -0.35); if (lv > 1) pizz(t, m - 12, 0.28, j ? -0.3 : 0.3); if (lv > 2) vibe(t, m + 12, 0.13, 0.4, 0.5); });
    if (lv > 2 && q === 1) brass(T + SW, STAB[bar], 0.16, 0.5, 4200); if (lv > 1 && q === 0 && i) brass(T, STAB[bar], 0.12, 0.26, 2600); } }
const roll = (a, z, g = 1) => { const n = Math.round((z - a) * 8); for (let i = 0; i < n; i++) { const t = beat(a) + i * S16 / 2; if (i % 2 && i < n / 2) continue; clap(t, g * (0.12 + 0.4 * i / n)); taiko(t, g * (0.18 + 0.4 * i / n), 66 + 40 * i / n, i % 2 ? 0.4 : -0.4); } };
const hitBig = (t, g = 1, notes = [45, 52, 57, 60, 64]) => { boom(t, 1.05 * g, 1.3); crash(t, 0.45 * g); taiko(t, 0.8 * g, 54); brass(t, notes, 0.45, 0.95 * g, 6500); };
const oops = (k, g = 1) => { wah(beat(k), 63, 0.36, 0.62 * g, -0.4); wah(beat(k + 1), 62, 0.8, 0.7 * g, -3.5); }; // "oa... oaaa"
// Mở đầu: dồn trống như sắp có quả đập trời giáng, chạm cầu thì tắt hết, cầu lững lờ rơi
taiko(0, 0.7); roll(0.1, 1.85, 0.95); rise(0, beat(2) - 0.06, 1.1, 57, 88); squeak(0.3, 0.16, 2000, 0.3);
slide(beat(2) + 0.12, beat(6) - 0.03, 93, 69, 0.13); heart(beat(3), 0.6); heart(beat(4.5), 0.7); plop(beat(6), 1.5); oops(6.15); roll(7.4, 8, 0.4);
// Pha cầu
sneak(8, 20, 1); sneak(20, 29, 2); roll(28.5, 30.8, 0.75); rise(beat(28.5), beat(31) - 0.07, 0.95, 52, 84); hitBig(beat(31), 1.15); crowd(beat(31) + 0.1, 1.3, 0.4, true, 0.08, 0.08);
sneak(32, 40, 2); roll(40, 41.8, 0.6); rise(beat(40), beat(42) - 0.07, 0.85, 57, 86); whoosh(beat(41.2), 0.36, 0.7, 500, 3200, 0.3); hitBig(beat(42), 0.95); crowd(beat(42) + 0.08, 1.4, 0.45, true, 0.1, 0.08);
sneak(44, 46, 2); roll(46, 47, 0.45); crash(beat(47), 0.28); sneak(47, 55, 2); for (let k = 47; k < 55; k++) taiko(beat(k), 0.34, k % 2 ? 80 : 58, k % 2 ? 0.4 : -0.4); roll(55, 56, 0.5); crash(beat(56), 0.32); sneak(56, 64, 3);
// Lần vung cuối: dồn y hệt cú đập thật, còn to hơn, rồi im
for (let k = 64; k < 68; k++) { kick(beat(k), 0.65); kick(beat(k) + B / 2, 0.45); } roll(64, 67.86, 1.05); rise(beat(64), beat(68) - 0.05, 1.25, 57, 91); crowd(beat(65), beat(3) - 0.08, 0.5, false, 0.55, 0.9); squeak(beat(66.4), 0.2, 1900, -0.3);
vibe(beat(68) + 0.06, 88, 0.22, 0.2, 2); vibe(beat(68) + 0.36, 93, 0.16, -0.2, 2); for (let k = 69; k < 75; k++) { snap(beat(k), 0.22); heart(beat(k), 0.55 + 0.05 * (k - 68)); }
whoosh(beat(68) + 0.36, 0.3, 0.5, 900, 3600, 0.2); pizz(beat(68) + 0.62, 57, 0.6); [69, 72, 76, 81].forEach((m, i) => pizz(beat(68) + 0.86 + i * 0.13, m, 0.5, -0.4 + 0.25 * i));
slide(beat(71.6), beat(75) - 0.03, 96, 67, 0.15); plop(beat(75), 1.8); crowd(beat(75) + 0.1, 2.6, 0.62, true, -0.12, 0.12); oops(75.5, 1.1);
// Kết: chủ đề quay lại đầy đủ
sneak(78, 86, 3); [[78, 69], [78.67, 72], [79.33, 76], [80, 74], [81, 72], [81.67, 69], [82, 68], [83, 71], [83.67, 74], [84, 76]].forEach(([k, m], i) => bell(beat(k), m, 0.26, i % 2 ? 0.3 : -0.3));
hitBig(beat(86), 0.6, [45, 57, 60, 64, 69]); 

// ── Tiếng vợt ở mọi lần chạm cầu; Xanh đoán trúng thì có hai nốt chuông ──
CONTACTS.forEach((h, i) => { const pan = Math.max(-0.7, Math.min(0.7, h.p[0] / 4)); if (h.trick) { const f = svf(3); put(sfx, h.at, 0.12, 1.1, (q) => f(noise(), 3100)[1] * dec(q, 60) + 0.5 * Math.sin(TAU * 1500 * q) * dec(q, 55), pan, 0.6); return; } // lướt nhẹ qua dây
  const loud = h.big ? 2.2 : h.kind === "over" || h.kind === "arm" ? 1.9 : h.kind === "net" ? 1.4 : 1.7; smack(h.at, loud, pan); whoosh(h.at - 0.12, 0.18, 0.28, 700, 2600, pan); squeak(h.at - 0.16, 0.08 + 0.03 * (i % 3), 1750 + 240 * (i % 5), pan); });
GUESS.forEach((g) => { const z = CONTACTS.find((h) => !h.intro && h.t === g.to).at; bell(z + 0.06, 81, 0.3, 0.2); bell(z + 0.06 + S16, 88, 0.3, -0.2); });

// ── Trộn: nhạc nép xuống khi chạm cầu, độ vang nhà thi đấu, chặn đỉnh ──
const HITS = CONTACTS.filter((h) => h.big || h.trick).map((h) => [h.at, h.big ? 0.07 : 0.05]);
const SMALL = CONTACTS.filter((h) => !h.big && !h.trick).map((h) => h.at);
const verb = (x, shift) => { const out = new Float64Array(N); for (const d of [1557, 1617, 1491, 1422, 1277, 1356]) { const n = d + shift, b = new Float64Array(n); let lp = 0; for (let i = 0; i < N; i++) { const y = b[i % n]; lp += 0.55 * (y - lp); b[i % n] = x[i] + 0.82 * lp; out[i] += y / 6; } } for (const d of [556, 225]) { const n = d + shift, b = new Float64Array(n); for (let i = 0; i < N; i++) { const y = b[i % n], v = out[i] + 0.5 * y; b[i % n] = v; out[i] = y - 0.5 * v; } } return out; };
const V = [verb(wet[0], 0), verb(wet[1], 37)], mix = bus(); let peak = 0;
for (let i = 0; i < N; i++) { const t = i / SR; let duck = 1, hush = 1; for (const h of SMALL) if (t >= h && t < h + 0.5) duck *= 1 - 0.3 * dec(t - h, 12); for (const [h, gap] of HITS) { if (t >= h) duck *= 1 - 0.45 * dec(t - h, 7); else if (t > h - gap - 0.02) hush = Math.max(0.06, Math.min(1, (h - gap - t) / 0.02)); }
  for (const c of [0, 1]) { const v = (music[c][i] * duck * 0.66 + sfx[c][i] + V[c][i] * 0.9) * hush * Math.min(1, (N - i) / (0.14 * SR)); mix[c][i] = Math.tanh(0.8 * v); peak = Math.max(peak, Math.abs(mix[c][i])); } }
const b = Buffer.alloc(44 + N * 4); b.write("RIFF", 0); b.writeUInt32LE(36 + N * 4, 4); b.write("WAVEfmt ", 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(2, 22); b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 4, 28); b.writeUInt16LE(4, 32); b.writeUInt16LE(16, 34); b.write("data", 36); b.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N; i++) for (const c of [0, 1]) b.writeInt16LE(Math.round(mix[c][i] / peak * 29000), 44 + i * 4 + c * 2); fs.writeFileSync(process.argv[2], b);
