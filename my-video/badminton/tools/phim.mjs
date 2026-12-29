#!/usr/bin/env node
/**
 * Phim hành động không lời, mô phỏng một pha cầu thật. Mỗi phim nằm ở videos/<tên>/phim/: kich-ban.js, goc-may.js, dong-tac.js, am-thanh.mjs, index.html.
 *   node my-video/badminton/tools/phim.mjs new <tên> --from don|doi     chép engine mẫu đánh đơn hoặc đánh đôi (cũng nhận tên một phim đã có)
 *   ... phim.mjs motion <tên> [--points]                               chỉ đo pha cầu, vài giây, chưa cần hình; --points in chỗ chạm cầu
 *   ... phim.mjs check <tên>                                           motion + cú chạm cầu trong khung (hai khổ) + độ dễ đọc + tiếng vợt nổi hơn nhạc
 *   ... phim.mjs sheet <tên> [giây ...] [--every 0.5 --start 0 --end 40] [--wide] [--out tên]   không ghi giây = mỗi cú chạm cầu một khung
 *   ... phim.mjs compare <tên> <video gốc> [từ cú] [đến cú]             hàng trên video gốc, hàng dưới phim, cùng cú
 *   ... phim.mjs thumbnail <tên>                                       thumbnail.png 1080x1440
 *   ... phim.mjs build <tên> [--parts 5]                               video.mp4 9:16, đo file cuối, ảnh tổng hợp rút từ chính video.mp4
 */
import fs from "node:fs"; import os from "node:os"; import path from "node:path"; import { spawn, execFileSync, spawnSync } from "node:child_process"; import { fileURLToPath, pathToFileURL } from "node:url";

const home = path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."), root = path.resolve(home, "../..");
const [cmd, slug, ...rest] = process.argv.slice(2), die = (m) => { console.error(`LỖI   ${m}`); process.exit(1); };
const opt = (n, d) => { const i = rest.indexOf(n); return i >= 0 ? rest[i + 1] : d; }, has = (n) => rest.includes(n);
const plain = rest.filter((v, i) => !v.startsWith("--") && !(rest[i - 1]?.startsWith("--") && !["--wide", "--points"].includes(rest[i - 1])));
if (!["new", "motion", "check", "sheet", "compare", "thumbnail", "build"].includes(cmd)) { console.log(fs.readFileSync(fileURLToPath(import.meta.url), "utf8").split("*/")[0].split("\n").slice(2).join("\n")); process.exit(cmd ? 1 : 0); }
if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug || "")) die("Tên phim chỉ gồm chữ thường không dấu, số và gạch nối");
const dir = path.join(home, "videos", slug), film = path.join(dir, "phim"), source = path.join(dir, "source"), show = (p) => path.relative(root, p);

if (cmd === "new") {
  const from = opt("--from"); if (!from) die("Thiếu --from don | doi | <tên phim đã có>");
  const src = ["don", "doi"].includes(from) ? path.join(home, "mau", `phim-${from}`) : path.join(home, "videos", from, "phim");
  if (!fs.existsSync(path.join(src, "kich-ban.js"))) die(`Không thấy ${show(src)}`); if (fs.existsSync(film)) die(`${show(film)} đã có, không ghi đè`);
  fs.mkdirSync(source, { recursive: true }); fs.cpSync(src, film, { recursive: true });
  const page = path.join(film, "index.html"); fs.writeFileSync(page, fs.readFileSync(page, "utf8").replace(/new ExplainerStage\(\{ id: "[^"]*"/, `new ExplainerStage({ id: "${slug}"`));
  console.log(`Đã tạo ${show(film)} từ ${show(src)}. Đây là một phim hoàn chỉnh: thay pha cầu, góc máy, chữ, màu, nhạc và ý tưởng hình bằng nội dung mới.`); process.exit(0);
}
if (!fs.existsSync(path.join(film, "kich-ban.js"))) die(`Chưa có ${show(film)}. Chạy: phim.mjs new ${slug} --from don|doi`);
const K = await import(pathToFileURL(path.join(film, "kich-ban.js"))), { DUR, CONTACTS, HITS, FILM } = K; if (!FILM) die("kich-ban.js thiếu export FILM, xem mau/phim-don/kich-ban.js");
const python = path.join(home, ".venv", process.platform === "win32" ? "Scripts/python.exe" : "bin/python"); if (!fs.existsSync(python)) die("Chưa cài môi trường. Chạy: node my-video/badminton/tools/studio.mjs setup");
Object.assign(process.env, { PYTHON: python, EXPLAINER_PYTHON: python });
const bad = [], warn = [], temp = () => fs.mkdtempSync(path.join(os.tmpdir(), "phim-"));
const ff = (...a) => execFileSync("ffmpeg", ["-v", "error", "-y", ...a]);

/** Mở trang phim trong trình duyệt ẩn, làm việc, rồi đóng. */
async function open(wide, work, extra = "") {
  const { startStaticServer } = await import(pathToFileURL(path.join(root, "core/render/server.mjs"))), { launchHeadlessBrowser } = await import(pathToFileURL(path.join(root, "core/render/browser.mjs")));
  const srv = await startStaticServer({ rootDir: root }), br = await launchHeadlessBrowser(), errors = [];
  try {
    const page = await (await br.newContext({ viewport: wide ? { width: 1920, height: 1080 } : { width: 1080, height: 1920 } })).newPage(); page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(`${srv.baseUrl}/${show(film).split(path.sep).join("/")}/index.html?aspect=${wide ? "16:9" : "9:16"}&capture=1${extra}`);
    await page.waitForFunction(() => window.READY === true, null, { timeout: 30000 }).catch(() => die(`Trang phim không chạy: ${errors[0] || "quá 30 giây"}`));
    const r = await work(page); if (errors.length) die(`Lỗi trang: ${errors[0]}`); return r;
  } finally { await br.close(); await srv.close(); }
}

async function motion() {
  const { boneError } = await import("../lib/audit.js"), { V } = await import("../lib/motion-clip.js"), body = ["la", "ra", "lt", "rt", "lk", "rk", "lw", "rw", "le", "re", "head", "lh", "rh"];
  let bone = [0], prev = null, far = 0; const low = {}, jump = {}, [a, z] = FILM.measure;
  for (let t = a; t < z; t += 0.02) { const c = K.cast(t);
    for (const w of K.WHO) { const e = boneError(c[w]); if (e > bone[0]) bone = [e, w, +t.toFixed(2)];
      for (const j of body) { const y = c[w][j][1], k = `${w}.${j}`; if (y < 0.03 && !(low[k]?.[0] <= y)) low[k] = [+y.toFixed(3), +t.toFixed(2)];
        if (prev && j !== "lw" && j !== "rw") { const v = V.len(V.sub(c[w][j], prev[w][j])) / 0.02; if (v > 13 && !(jump[k]?.[0] >= v)) jump[k] = [+v.toFixed(1), +t.toFixed(2)]; } } }
    prev = c; }
  if (bone[0] > 5e-4) bad.push(`khung xương lệch ${(bone[0] * 1000).toFixed(1)} mm (${bone[1]}, giờ pha cầu ${bone[2]})`);
  for (const n of K.notes) bad.push(`chạy quá 5 m/s: ${n}`);
  for (const [k, [y, t]] of Object.entries(low)) warn.push(`${k} thấp ${y} m lúc ${t}: có thể lún sàn`);
  for (const [k, [v, t]] of Object.entries(jump)) warn.push(`${k} nhanh ${v} m/s lúc ${t}: xem có giật không`);
  for (const h of HITS) { const d = V.len(V.sub(K.sweetSpot(K.one(h.who, h.t)), h.p)); far = Math.max(far, d); if (d > 0.08) bad.push(`vợt cách cầu ${(d * 100).toFixed(0)} cm ở cú ${h.t} (${h.who})`); }
  const { list, R, T0 } = K.flights(); for (const f of list) { const c = R.crossing(f), at = (f.t0 + T0).toFixed(2); if (!c) bad.push(`cầu không qua lưới sau cú ${at}`); else if (c.p[1] < 1.62) bad.push(`cầu qua lưới chỉ cao ${c.p[1].toFixed(2)} m sau cú ${at} (mép lưới 1,55)`); }
  console.log(`Pha cầu: ${HITS.length} cú, vợt cách cầu xa nhất ${(far * 100).toFixed(1)} cm, xương lệch ${(bone[0] * 1000).toFixed(2)} mm`);
  if (has("--points")) for (const h of HITS) console.log(h.t, h.who, h.kind, h.p.map((v) => v.toFixed(2)).join(" "));
}
const frame = (wide) => open(wide, async (page) => {
  const W = wide ? 1920 : 1080, H = wide ? 1080 : 1920, name = wide ? "16:9" : "9:16", probe = (t) => page.evaluate((q) => { window.seekTo(q); return window.PROBE(); }, t); let out = 0, n = 0; const by = {};
  for (const q of CONTACTS.filter((c) => !c.intro)) { const r = await probe(q.at), h = r.hitter; if (!h || h[2] < 40 || h[2] > W - 40 || h[3] < 60 || h[3] > H - 60) bad.push(`${name}: cú chạm cầu ngoài khung lúc ${q.at.toFixed(2)} (cảnh ${r.shot}, cú ${q.t} ${q.who})`); }
  for (let t = 0; t < DUR; t += 0.1) { const r = await probe(t); if (!r.ball || FILM.still.includes(r.shot)) continue; n++; if (r.ball[0] < 0 || r.ball[0] > W || r.ball[1] < 0 || r.ball[1] > H) { out++; by[r.shot] = (by[r.shot] || 0) + 0.1; } if (r.camHead < 0.9) warn.push(`${name}: máy cách đầu người ${r.camHead.toFixed(2)} m lúc ${t.toFixed(1)} (${r.shot})`); }
  console.log(`${name}: ${CONTACTS.length} lần chạm cầu; cầu ngoài khung ${(100 * out / Math.max(1, n)).toFixed(0)}% thời gian ${JSON.stringify(Object.fromEntries(Object.entries(by).map(([k, v]) => [k, +v.toFixed(1)])))}`);
});
const readable = () => new Promise((done) => { const p = spawn(process.execPath, [path.join(root, "core/render/readcheck.mjs"), path.join(show(film), "index.html"), "--aspect", "both"], { cwd: root }); let t = ""; p.stdout.on("data", (d) => { t += d; }); p.stderr.on("data", (d) => { t += d; }); p.on("close", (code) => { if (code !== 0 || !/"passed": true/.test(t) || /"passed": false/.test(t)) bad.push(`độ dễ đọc: ${t.slice(-600)}`); else console.log("Độ dễ đọc: đạt cả hai khổ"); done(); }); });
const makeSound = (wav) => new Promise((done) => { const p = spawn(process.execPath, [path.join(film, "am-thanh.mjs"), wav]); let t = ""; p.stderr.on("data", (d) => { t += d; }); p.on("close", (c) => (c ? die(`am-thanh.mjs: ${t.slice(-400)}`) : done())); });
/** Tiếng vợt nổi hơn nền bao nhiêu dB: 0,03 giây từ lúc chạm so với 0,1 giây ngay trước. */
async function sound() {
  const d = temp(); try {
    await makeSound(path.join(d, "am.wav")); const b = fs.readFileSync(path.join(d, "am.wav")).subarray(44), a = new Int16Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length));
    const rms = (t0, t1) => { let s = 0, n = 0; for (let i = Math.max(0, Math.round(t0 * 48000)); i < t1 * 48000; i++) { const v = a[i * 2] / 32768; s += v * v; n++; } return 10 * Math.log10(s / Math.max(1, n) + 1e-12); };
    const g = CONTACTS.map((h) => [h, Math.round(rms(h.at, h.at + 0.03) - rms(h.at - 0.12, h.at - 0.02))]), mid = g.map((q) => q[1]).sort((p, q) => p - q)[g.length >> 1];
    console.log(`Tiếng vợt nổi hơn nền: giữa ${mid} dB; từng cú ${g.map((q) => q[1]).join(" ")}`);
    if (mid < 8) bad.push(`tiếng vợt chìm trong nhạc: giữa ${mid} dB, cần từ 8`); for (const [h, v] of g) if (v < 4 && !h.trick) warn.push(`tiếng vợt chìm lúc ${h.at.toFixed(2)}: ${v} dB`);
  } finally { fs.rmSync(d, { recursive: true, force: true }); }
}
const report = () => { for (const w of warn) console.log(`LƯU Ý ${w}`); for (const w of bad) console.log(`LỖI   ${w}`); console.log(bad.length ? `LỖI   ${bad.length} lỗi` : "ĐẠT"); process.exit(bad.length ? 1 : 0); };
/** Ghép ảnh trong thư mục thành một tờ. */
const tile = (d, n, cols, w, out) => { fs.mkdirSync(path.dirname(out), { recursive: true }); ff("-i", path.join(d, "%03d.jpg"), "-vf", `scale=${w}:-1,tile=${cols}x${Math.ceil(n / cols)}:padding=4`, "-frames:v", "1", out); };
const shoot = async (page, file) => fs.writeFileSync(file, await page.screenshot({ type: "jpeg", quality: 85 }));

if (cmd === "motion") { await motion(); report(); }
if (cmd === "check") { await motion(); await Promise.all([frame(false), frame(true), readable(), sound()]); report(); }
if (cmd === "sheet") {
  const wide = has("--wide"), ts = plain.map(Number), out = path.join(source, `${path.basename(opt("--out", wide ? "xem-ngang" : "xem"), ".png")}.png`); if (ts.some(Number.isNaN)) die("Giây phải là số");
  if (has("--every")) for (let t = +opt("--start", 0); t < +opt("--end", DUR); t += +opt("--every")) ts.push(+t.toFixed(3)); if (!ts.length) ts.push(...CONTACTS.map((h) => +(h.at + 0.03).toFixed(3)));
  const d = temp(); try { await open(wide, async (page) => { for (const [i, t] of ts.entries()) { await page.evaluate((q) => window.seekTo(q), t); await shoot(page, path.join(d, `${String(i).padStart(3, "0")}.jpg`)); } }); tile(d, ts.length, Math.min(ts.length, wide ? 4 : 8), wide ? 480 : ts.length > 8 ? 270 : 480, out); } finally { fs.rmSync(d, { recursive: true, force: true }); }
  console.log(`${show(out)}: giây ${ts.join(", ")}`);
}
if (cmd === "compare") {
  const [src, a = 0, z = 8] = plain; if (!src || !fs.existsSync(src)) die("Thiếu video gốc"); const list = HITS.slice(+a, +z), n = list.length, out = path.join(source, `so-${a}-${z}.png`), d = temp(); if (!n) die("Không có cú nào trong khoảng này");
  try {
    await open(false, async (page) => { for (const [i, h] of list.entries()) { const k = String(i).padStart(3, "0"); await page.evaluate(([q, t]) => { window.SAME(q); window.seekTo(t); }, [h.t, FILM.compare + (h.t % 1)]); await shoot(page, path.join(d, `b${k}.jpg`)); ff("-ss", FILM.source(h.t).toFixed(3), "-i", src, "-frames:v", "1", path.join(d, `a${k}.jpg`)); } });
    fs.mkdirSync(source, { recursive: true }); ff("-i", path.join(d, "a%03d.jpg"), "-i", path.join(d, "b%03d.jpg"), "-filter_complex", `[0]scale=230:-2,tile=${n}x1[a];[1]crop=1080:1250:0:400,scale=230:-2,tile=${n}x1[b];[a][b]vstack`, "-frames:v", "1", out);
  } finally { fs.rmSync(d, { recursive: true, force: true }); }
  console.log(`${show(out)}: ${list.map((h) => `${h.t} ${h.who} ${h.kind}`).join(" | ")}`);
}
if (cmd === "thumbnail") { const out = path.join(dir, "thumbnail.png"); await open(false, async (page) => { await page.evaluate((t) => window.seekTo(t), FILM.cover); await page.screenshot({ path: out, clip: { x: 0, y: 240, width: 1080, height: 1440 } }); }, "&cut=cover"); console.log(show(out)); }
if (cmd === "build") {
  // Hình chỉ phụ thuộc t nên chia đoạn dựng song song rồi nối.
  const { renderExplainer } = await import(pathToFileURL(path.join(root, "core/render/render-video.mjs"))), FPS = 30, N = +opt("--parts", 5), total = Math.round(DUR * FPS), cut = Array.from({ length: N + 1 }, (_, i) => Math.round((i * total) / N)), d = temp(), wav = path.join(d, "am.wav"), out = path.join(dir, "video.mp4");
  try {
    await Promise.all([makeSound(wav), ...cut.slice(0, -1).map((a, i) => renderExplainer({ target: path.join(film, "index.html"), aspect: "9:16", fps: FPS, startTime: a / FPS, duration: (cut[i + 1] - a) / FPS, outMp4: path.join(d, `${i}.mp4`) }))]);
    fs.writeFileSync(path.join(d, "ds.txt"), cut.slice(0, -1).map((_, i) => `file '${i}.mp4'\n`).join(""));
    ff("-f", "concat", "-i", path.join(d, "ds.txt"), "-i", wav, "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-af", "aresample=192000,alimiter=limit=0.76:attack=2:release=60:level=false,aresample=48000", "-c:a", "aac", "-b:a", "256k", "-movflags", "+faststart", out);
    const info = JSON.parse(execFileSync("ffprobe", ["-v", "error", "-show_entries", "stream=codec_name,width,height,duration", "-of", "json", out], { encoding: "utf8" })).streams, v = info.find((s) => s.width), a = info.find((s) => !s.width);
    const loud = spawnSync("ffmpeg", ["-hide_banner", "-nostats", "-i", out, "-map", "0:a", "-af", "ebur128=peak=true", "-f", "null", "-"], { encoding: "utf8" }).stderr.split("Summary:").at(-1), I = +loud.match(/I:\s+(-?[\d.]+|-inf)/)?.[1], P = +loud.match(/Peak:\s+(-?[\d.]+|-inf)/)?.[1];
    console.log(`${show(out)}: ${v.width}x${v.height} ${v.codec_name} ${(+v.duration).toFixed(1)} giây, ${a?.codec_name}, ${I} LUFS, đỉnh ${P} dBFS`);
    if (v.width !== 1080 || v.height !== 1920 || Math.abs(v.duration - DUR) > 0.1 || !a || Math.abs(a.duration - DUR) > 0.1) bad.push("khổ hình hoặc độ dài sai"); if (!(I > -18 && I < -13)) bad.push(`độ to ${I} LUFS, cần khoảng -16`); if (!(P <= -1)) bad.push(`đỉnh ${P} dBFS, cần dưới -1`);
    const k = 40, s = path.join(source, "tu-video.png"); fs.mkdirSync(source, { recursive: true }); ff("-i", out, "-vf", `fps=${k / DUR},scale=216:-1,tile=8x5:padding=4`, "-frames:v", "1", s); console.log(`Ảnh rút từ chính video: ${show(s)}`);
  } finally { fs.rmSync(d, { recursive: true, force: true }); }
  report();
}
