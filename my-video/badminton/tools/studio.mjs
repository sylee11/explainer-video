#!/usr/bin/env node
/**
 * Xưởng video cầu lông stickman: mỗi video một thư mục videos/<tên>/ gồm video.mp4, thumbnail.png (3:4), title.md, film.js.
 *   node my-video/badminton/tools/studio.mjs setup                     cài môi trường Python riêng (một lần)
 *   ... studio.mjs new <tên> [--from <tên video có sẵn>]               tạo thư mục video mới từ kịch bản có sẵn
 *   ... studio.mjs ref <tên> <link hoặc file>                          tải video mẫu về để xem: ảnh tổng hợp, phụ đề, thông tin
 *   ... studio.mjs check <tên>                                         kiểm tra chuyển động, nhãn, khung hình (cả hai khổ)
 *   ... studio.mjs sheet <tên> [giây ...] [--aspect 16:9]              ảnh tổng hợp nhiều khung để tự xem
 *   ... studio.mjs voice <tên> [--voice <ID ElevenLabs>]               tạo giọng và đo xem có vừa cảnh không
 *   ... studio.mjs thumbnail <tên>                                     xuất thumbnail.png 1080x1440
 *   ... studio.mjs build <tên> [--voice <ID>]                          làm tất cả rồi kiểm tra file xuất ra
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import { spawn, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { layout, voiceLines } from "../lib/film-kit.js";

const home = path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."), root = path.resolve(home, "../..");
const [cmd, slug, ...rest] = process.argv.slice(2);
const die = (message) => { console.error(`LỖI   ${message}`); process.exit(1); };
const opt = (name, fallback) => { const i = rest.indexOf(name); return i >= 0 ? rest[i + 1] : fallback; };
const venv = path.join(home, ".venv"), python = path.join(venv, process.platform === "win32" ? "Scripts/python.exe" : "bin/python");
const env = { ...process.env, ...(fs.existsSync(python) ? { PYTHON: python, EXPLAINER_PYTHON: python } : {}) };
const EDGE = { name: "vi-VN-HoaiMyNeural", rate: "+10%" };

/** Chạy một lệnh, gom kết quả; không ném lỗi. */
const run = (bin, args, options = {}) => new Promise((done) => {
  const p = spawn(bin, args, { cwd: root, env, ...options }); let text = "";
  p.stdout.on("data", (d) => { text += d; }); p.stderr.on("data", (d) => { text += d; });
  p.on("error", (e) => done({ ok: false, text: e.message })); p.on("close", (code) => done({ ok: code === 0, text }));
});
const node = (...args) => run(process.execPath, args);
const tool = (name) => path.join(home, "tools", name);
const needSetup = () => { if (!fs.existsSync(python)) die("Chưa cài môi trường. Chạy: node my-video/badminton/tools/studio.mjs setup"); };

if (cmd === "setup") {
  for (const bin of ["ffmpeg", "ffprobe"]) if (spawnSync(bin, ["-version"]).status !== 0) die(`Thiếu ${bin}, hãy cài FFmpeg`);
  if (!fs.existsSync(path.join(root, "node_modules/three"))) die("Thiếu node_modules, chạy npm install ở thư mục gốc");
  // --without-pip rồi cài bằng pip của máy: chạy được cả khi Ubuntu thiếu gói python3-venv, không cần sudo.
  const system = process.env.PYTHON || "python3", made = await run(system, ["-m", "venv", "--clear", "--without-pip", venv]);
  if (!made.ok) die(`Không tạo được môi trường Python: ${made.text.slice(-400)}`);
  const site = (await run(python, ["-c", "import site; print(site.getsitepackages()[0])"])).text.trim();
  const pip = await run(system, ["-m", "pip", "install", "-q", "--disable-pip-version-check", "--upgrade", "--target", site, "numpy", "scipy", "pillow", "edge-tts", "yt-dlp"]);
  const usable = await run(python, ["-c", "import numpy, scipy, PIL, edge_tts, yt_dlp"]);
  if (!usable.ok) die((pip.text + usable.text).slice(-600));
  const { launchHeadlessBrowser } = await import(path.join(root, "core/render/browser.mjs"));
  await (await launchHeadlessBrowser()).close();
  console.log("Sẵn sàng."); process.exit(0);
}
if (!["new", "ref", "check", "sheet", "voice", "thumbnail", "build"].includes(cmd)) { console.log(fs.readFileSync(fileURLToPath(import.meta.url), "utf8").split("*/")[0].split("\n").slice(2).join("\n")); process.exit(cmd ? 1 : 0); }
if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug || "")) die("Tên video chỉ gồm chữ thường không dấu, số và gạch nối, ví dụ: 3-loi-phong-cau");
const dir = path.join(home, "videos", slug), source = path.join(dir, "source"), at = (...p) => path.join(dir, ...p), show = (p) => path.relative(root, p);
const page = `my-video/badminton/rally.html?video=${slug}`;

if (cmd === "new") {
  if (fs.existsSync(at("film.js"))) die(`${show(at("film.js"))} đã có, không ghi đè`);
  const from = path.join(home, "videos", opt("--from", "4-cach-len-trinh-v2"), "film.js");
  if (!fs.existsSync(from)) die(`Không thấy ${show(from)}`);
  fs.mkdirSync(source, { recursive: true }); fs.copyFileSync(from, at("film.js"));
  console.log(`Đã tạo ${show(at("film.js"))} (chép từ ${show(from)}). Viết lại nội dung, đừng giữ nguyên.`); process.exit(0);
}

if (cmd === "ref") {
  const link = rest[0]; if (!link) die("Thiếu link hoặc file");
  const out = path.join(source, "reference"); fs.mkdirSync(out, { recursive: true });
  let video = path.resolve(link), info = {};
  if (/^https?:\/\//.test(link)) {
    needSetup();
    const temp = fs.mkdtempSync(path.join(os.tmpdir(), "badminton-ref-"));
    const got = await run(python, ["-m", "yt_dlp", "--no-playlist", "--write-info-json", "-f", "bv*[height<=1280]+ba/b", "--merge-output-format", "mp4", "-o", path.join(temp, "ref.%(ext)s"), "--", link]);
    video = path.join(temp, "ref.mp4");
    if (!fs.existsSync(video)) die(`Không tải được video mẫu: ${got.text.slice(-500)}`);
    await run(python, ["-m", "yt_dlp", "--no-playlist", "--skip-download", "--write-subs", "--write-auto-subs", "--sub-langs", "vi,en", "--sub-format", "vtt", "-o", path.join(out, "sub.%(ext)s"), "--", link]);
    if (!fs.readdirSync(out).some((f) => f.endsWith(".vtt"))) console.log("Không lấy được phụ đề, chỉ có hình.");
    const d = JSON.parse(fs.readFileSync(path.join(temp, "ref.info.json"), "utf8"));
    info = { link, title: d.title, channel: d.channel || d.uploader, duration: d.duration, description: (d.description || "").slice(0, 1500) };
  } else if (!fs.existsSync(video)) die(`Không thấy file ${video}`);
  const seconds = Number((await run("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", video])).text);
  if (!(seconds > 0)) die("File không đọc được như video");
  const count = Math.min(60, Math.max(20, Math.ceil(seconds))), step = seconds / count;
  fs.readdirSync(out).filter((f) => /^sheet-\d+\.png$/.test(f)).forEach((f) => fs.rmSync(path.join(out, f)));
  const made = await run("ffmpeg", ["-v", "error", "-y", "-i", video, "-vf", `fps=${1 / step},scale=240:-2,tile=5x4:padding=4`, path.join(out, "sheet-%d.png")]);
  if (!made.ok) die(made.text);
  const cuts = [...(await run("ffmpeg", ["-hide_banner", "-i", video, "-vf", "select='gt(scene,0.3)',showinfo", "-an", "-f", "null", "-"])).text.matchAll(/pts_time:([\d.]+)/g)].map((m) => +Number(m[1]).toFixed(2));
  fs.writeFileSync(path.join(out, "info.json"), JSON.stringify({ ...info, seconds, secondsPerFrame: +step.toFixed(2), sceneCuts: cuts }, null, 2));
  console.log(`Xem: ${fs.readdirSync(out).map((f) => show(path.join(out, f))).join("\n     ")}\nẢnh đọc từ trái sang phải, mỗi ô cách ${step.toFixed(2)} giây. Chỉ lấy ý và cấu trúc; không dùng lại hình, tiếng, câu chữ.`); process.exit(0);
}

if (!fs.existsSync(at("film.js"))) die(`Chưa có ${show(at("film.js"))}. Chạy: studio.mjs new ${slug}`);
fs.mkdirSync(source, { recursive: true });
const { default: film } = await import(at("film.js")), shots = layout(film.cuts), seconds = shots.at(-1).end;

/** Chụp khung hình của trang. */
async function capture(query, aspect, times, name, clip) {
  const { startStaticServer } = await import(path.join(root, "core/render/server.mjs")), { launchHeadlessBrowser } = await import(path.join(root, "core/render/browser.mjs"));
  const srv = await startStaticServer({ rootDir: root }), browser = await launchHeadlessBrowser(), tall = aspect === "9:16", errors = [];
  try {
    const p = await (await browser.newContext({ viewport: { width: tall ? 1080 : 1920, height: tall ? 1920 : 1080 } })).newPage(); p.on("pageerror", (e) => errors.push(e.message));
    await p.goto(`${srv.baseUrl}/${page}${query}&aspect=${aspect}&capture=1`, { waitUntil: "networkidle" });
    await p.waitForFunction(() => window.READY === true, null, { timeout: 20000 }).catch(() => die(errors[0] || "Trang không tải xong"));
    for (const [i, t] of times.entries()) { await p.evaluate((s) => window.seekTo(s), t); await p.screenshot({ path: name(i), ...(clip ? { clip } : {}) }); }
  } finally { await browser.close(); await srv.close?.(); }
  if (errors.length) die(errors[0]);
}

async function check() {
  needSetup();
  const [rally, tall, wide, read] = await Promise.all([node(tool("check-rally.mjs"), slug), node(tool("check-film.mjs"), slug), node(tool("check-film.mjs"), slug, "--aspect", "16:9"), node(path.join(root, "core/render/readcheck.mjs"), page, "--aspect", "both")]);
  const readOk = read.ok && /"passed": true/.test(read.text) && !/"passed": false/.test(read.text);
  const brief = (r) => r.text.split("\n").filter((l) => /^(LỖI|LƯU Ý)|Error/.test(l)).join("\n") || (r.ok ? "" : r.text.slice(-500));
  for (const [name, r, ok] of [["Chuyển động", rally, rally.ok], ["Hình 9:16", tall, tall.ok], ["Hình 16:9", wide, wide.ok]]) { console.log(`${ok ? "ĐẠT  " : "LỖI  "} ${name}`); if (brief(r)) console.log(brief(r).replace(/^/gm, "        ")); }
  console.log(`${readOk ? "ĐẠT  " : "LỖI  "} Độ dễ đọc`); if (!readOk) console.log(read.text.slice(0, 1500));
  return rally.ok && tall.ok && wide.ok && readOk;
}

async function sheet() {
  const aspect = opt("--aspect", "9:16"), given = rest.filter((v, i) => rest[i - 1] !== "--aspect" && /^\d+(\.\d+)?$/.test(v)).map(Number);
  const times = given.length ? given : shots.flatMap((s) => [0.15, 0.5, 0.88].map((k) => +(s.start + (s.end - s.start) * k).toFixed(2)));
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), "badminton-sheet-")), out = path.join(source, aspect === "9:16" ? "preview.png" : "preview-16x9.png"), cols = Math.min(times.length, aspect === "9:16" ? 7 : 4);
  await capture("", aspect, times, (i) => path.join(temp, `${String(i).padStart(3, "0")}.png`));
  const r = await run("ffmpeg", ["-v", "error", "-y", "-i", path.join(temp, "%03d.png"), "-vf", `scale=${aspect === "9:16" ? 300 : 480}:-1,tile=${cols}x${Math.ceil(times.length / cols)}:padding=4`, "-frames:v", "1", out]);
  fs.rmSync(temp, { recursive: true, force: true }); if (!r.ok) die(r.text);
  console.log(`${show(out)}: giây ${times.join(", ")}`);
}

const eleven = opt("--voice"), voiceDir = path.join(source, "voice"), silent = path.join(source, "khong-giong.mp4");
/** Tên file giọng gắn với nội dung câu, nên sửa lời là tự tạo lại. */
async function voice(...extra) {
  needSetup();
  const key = eleven || `${EDGE.name}${EDGE.rate}`, id = (l) => `${l.id}-${crypto.createHash("sha1").update(`${key}|${l.text}`).digest("hex").slice(0, 8)}`;
  const script = path.join(source, "voiceover.json");
  fs.writeFileSync(script, JSON.stringify({ film: show(silent), model: "eleven_v3", lines: voiceLines(film).map((l) => ({ ...l, id: id(l) })) }, null, 2));
  const r = await run(process.execPath, [tool("voiceover.mjs"), "--script", path.relative(home, script), "--dir", show(voiceDir), "--out", show(at("video.mp4")), ...(eleven ? ["--voice", eleven] : ["--edge", EDGE.name, "--rate", EDGE.rate]), ...extra]);
  console.log(r.text.trim()); return r.ok;
}

async function thumbnail() {
  await capture("&cut=cover", "9:16", [0.5], () => at("thumbnail.png"), { x: 0, y: 240, width: 1080, height: 1440 });
  console.log(`Ảnh bìa: ${show(at("thumbnail.png"))} (1080x1440)`);
}

/** Đo trên chính file sẽ đăng. */
async function verify() {
  const file = at("video.mp4"), [probe, audio, freeze] = await Promise.all([
    run("ffprobe", ["-v", "error", "-show_entries", "stream=codec_type,width,height,duration", "-of", "json", file]),
    run("ffmpeg", ["-hide_banner", "-i", file, "-af", "ebur128=peak=true", "-vn", "-f", "null", "-"]),
    run("ffmpeg", ["-hide_banner", "-i", file, "-vf", "freezedetect=n=0.0001:d=0.4", "-an", "-f", "null", "-"])]);
  const streams = JSON.parse(probe.text).streams, v = streams.find((s) => s.codec_type === "video"), loud = Number(audio.text.match(/I:\s+(-?[\d.]+) LUFS\s+Threshold/)?.[1]), peak = Number(audio.text.match(/Peak:\s+(-?[\d.]+)/)?.[1]);
  const stuck = [...freeze.text.matchAll(/freeze_start: ([\d.]+)/g)].map((m) => m[1]), title = fs.existsSync(at("title.md")) ? fs.readFileSync(at("title.md"), "utf8").trim() : "";
  const list = [[v.width === 1080 && v.height === 1920 && Math.abs(v.duration - seconds) < 0.1, `hình ${v.width}x${v.height}, ${Number(v.duration).toFixed(1)} giây`], [streams.some((s) => s.codec_type === "audio") && Math.abs(loud + 14) < 1.5 && peak <= -1, `âm lượng ${loud} LUFS, đỉnh ${peak} dB`],
    [!stuck.length, stuck.length ? `hình đứng yên từ giây ${stuck.join(", ")}` : "không có đoạn đứng hình"], [title.length > 0, title ? `title.md: ${title.split("\n")[0]}` : "chưa có title.md"]];
  list.forEach(([ok, text]) => console.log(`${ok ? "ĐẠT  " : "LỖI  "} ${text}`)); return list.every(([ok]) => ok);
}

if (cmd === "sheet") await sheet();
else if (cmd === "thumbnail") await thumbnail();
else if (cmd === "check") process.exit(await check() ? 0 : 1);
else if (cmd === "voice") process.exit(await voice("--dry") ? 0 : 1);
else {
  const [good, fits] = await Promise.all([check(), voice("--dry")]); if (!good || !fits) die("Sửa các lỗi trên rồi build lại");
  const [film916] = await Promise.all([node(path.join(root, "core/build-film.mjs"), page, "--aspect", "9:16", "--no-voice", "--out", show(silent)), thumbnail()]);
  if (!film916.ok || !fs.existsSync(silent)) die(film916.text.slice(-800));
  if (!(await voice())) die("Không ghép được giọng");
  const ok = await verify(); console.log(`\n${ok ? "Xong" : "Chưa đạt"}: ${show(dir)}/ (video.mp4, thumbnail.png, title.md)`); process.exit(ok ? 0 : 1);
}
process.exit(0);
