#!/usr/bin/env node
/**
 * Xưởng video cầu lông stickman: mỗi video một thư mục videos/<tên>/ gồm video.mp4, thumbnail.png (3:4), title.md, film.js.
 *   node my-video/badminton/tools/studio.mjs setup                     cài môi trường Python riêng (một lần)
 *   ... studio.mjs new <tên> [--from <tên video hoặc mẫu>]              tạo thư mục video mới từ videos/<tên>/ hoặc mẫu trong mau/film/
 *   ... studio.mjs new <tên> --script                                tạo film.js nháp từ scripts/<tên>.md: đủ cảnh, lời, chữ; chạy voice được ngay
 *   ... studio.mjs ref <tên> <link hoặc file>                          tải video mẫu về để xem: ảnh tổng hợp, phụ đề, thông tin
 *   ... studio.mjs check <tên>                                         kiểm tra chuyển động, nhãn, khung hình (cả hai khổ)
 *   ... studio.mjs sheet <tên> [giây ...] [--aspect 16:9] [--theme san-go] [--crop x,y,rộng,cao] [--out tên]              ảnh tổng hợp nhiều khung để tự xem
 *   ... studio.mjs voice <tên> [--voice <ID ElevenLabs>]               tạo giọng và đo xem có vừa cảnh không
 *   ... studio.mjs thumbnail <tên>                                     xuất thumbnail.png 1080x1440
 *   ... studio.mjs review <tên>                                        rút khung hình và mốc lời từ video.mp4 để người duyệt xem
 *   ... studio.mjs review <tên> 40.4 40.8 41.2 [--out tên]             chụp các giây đó từ chính video.mp4, ra source/review/soi.png (hoặc <tên>.png)
 *   ... studio.mjs check-all                                           kiểm tra mọi video và mọi mẫu trong mau/film/ (sau khi sửa rally.html hoặc lib/)
 *   ... studio.mjs build <tên> [--voice <ID>]                          làm tất cả rồi kiểm tra file xuất ra
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import { spawn, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { layout, voiceLines } from "../lib/film-kit.js";
import { parse, speech } from "../lib/script.js";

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
if (cmd === "check-all") {
  needSetup();
  // Mẫu được chép tạm vào videos/zz-mau-*/ để kiểm tra như video thật, xong thì xoá.
  const made = fs.readdirSync(path.join(home, "mau/film")).map((f) => { const d = path.join(home, "videos", `zz-mau-${f.slice(0, -3)}`); fs.mkdirSync(d, { recursive: true }); fs.copyFileSync(path.join(home, "mau/film", f), path.join(d, "film.js")); return d; });
  process.on("exit", () => made.forEach((d) => fs.rmSync(d, { recursive: true, force: true }))); for (const s of ["SIGINT", "SIGTERM"]) process.on(s, () => process.exit(1));
  const names = fs.readdirSync(path.join(home, "videos")).filter((n) => fs.existsSync(path.join(home, "videos", n, "film.js"))), queue = [...names], bad = [];
  await Promise.all([0, 1, 2].map(async () => { while (queue.length) { const n = queue.shift(), r = await node(fileURLToPath(import.meta.url), "check", n); if (!r.ok) bad.push(n); console.log(`${r.ok ? "ĐẠT  " : "LỖI  "} ${n}`); if (!r.ok) console.log(r.text.trim().replace(/^/gm, "        ")); } })); // 3 video một lúc để không quá tải máy
  console.log(bad.length ? `LỖI   ${bad.length}/${names.length} video` : `ĐẠT   cả ${names.length} video`); process.exit(bad.length ? 1 : 0);
}
if (!["review", "new", "ref", "check", "sheet", "voice", "thumbnail", "build"].includes(cmd)) { console.log(fs.readFileSync(fileURLToPath(import.meta.url), "utf8").split("*/")[0].split("\n").slice(2).join("\n")); process.exit(cmd ? 1 : 0); }
if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug || "")) die("Tên video chỉ gồm chữ thường không dấu, số và gạch nối, ví dụ: 3-loi-phong-cau");
const dir = path.join(home, "videos", slug), source = path.join(dir, "source"), at = (...p) => path.join(dir, ...p), show = (p) => path.relative(root, p);
const page = `my-video/badminton/rally.html?video=${slug}`;

if (cmd === "new") {
  if (fs.existsSync(at("film.js"))) die(`${show(at("film.js"))} đã có, không ghi đè`);
  if (rest.includes("--script")) {
    const p = path.join(home, "scripts", `${slug}.md`), doc = fs.existsSync(p) && parse(fs.readFileSync(p, "utf8")); if (!doc) die(`Không đọc được ${show(p)}`);
    const j = JSON.stringify, cuts = doc.rows.map((r) => {
      const pairs = r.screen.split("→").map((q) => q.trim().split(/\s\/\s/).join("|")), length = +(Math.max(speech(r.say) + 0.4, 2) + Number((r.scene.match(/\(lặng ([\d.,]+) giây\)/)?.[1] || "0").replace(",", "."))).toFixed(1);
      return `  // ${r.scene}\n  { id: ${j(r.id)}, say: ${j(r.say)}, ${pairs.length > 1 ? `titles: ${j(pairs.map((q, i) => [+(length * i / pairs.length).toFixed(1), q]))}` : `title: ${j(pairs[0])}`}, tint: 1, rally: 0, quiet: true, length: ${length}, clock: [[0, 0.2], [${length}, ${+(0.2 + length).toFixed(1)}]], cam: [[0, ...WIDE], [${length}, ...WIDE]] },`;
    });
    fs.mkdirSync(source, { recursive: true });
    fs.writeFileSync(at("film.js"), `/** ${doc.meta.title}. NHÁP từ kịch bản: thay pha cầu, góc máy, clock, nhãn theo dòng ghi chú trên mỗi cảnh, rồi xoá ghi chú. */\nconst WIDE = [[0, 7.4, 13.6], [0, 1.6, -0.6], 48];\n\nconst rallies = [\n  { id: "nhap", duration: 12, shots: [{ who: "far", t: -0.35, kind: "over", at: [0.8, -4.6], apex: 3.5 }, { who: "near", t: 1.1, kind: "over", at: [-1.2, 4.6], apex: 3.5, name: "Phông", key: true }, { t: 2.5, land: [-1.2, -5.8] }],\n    near: [[-1.6, 0, 3.8], [12, 0, 3.7]], far: [[-1.6, 0.4, -4], [12, 0, -3.8]] },\n];\n\nconst cuts = [\n${cuts.join("\n")}\n];\n\nexport default {\n  title: ${j(doc.meta.title)}, theme: ${j(doc.meta.theme || "xanh-ngoc")}, rallies, cuts,\n  cover: { rally: 0, at: 1.25, title: ${j((doc.meta.cover || "").split(/\s\/\s/))}, cam: WIDE },\n};\n`);
    if (!fs.existsSync(at("title.md"))) fs.writeFileSync(at("title.md"), `${doc.meta.title}\n`);
    console.log(`Đã tạo ${show(at("film.js"))} từ kịch bản. Chạy studio voice ${slug} ngay được; giữ nguyên id và lời thì sửa hình không phải tạo lại giọng.`); process.exit(0);
  }
  const name = opt("--from", "4-cach-len-trinh-v2"), own = path.join(home, "videos", name, "film.js"), from = fs.existsSync(own) ? own : path.join(home, "mau/film", `${name}.js`);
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
  const aspect = opt("--aspect", "9:16"), given = rest.filter((v, i) => !["--aspect", "--theme", "--crop", "--out"].includes(rest[i - 1]) && /^\d+(\.\d+)?$/.test(v)).map(Number);
  const times = given.length ? given : shots.flatMap((s) => [0.15, 0.5, 0.88].map((k) => +(s.start + (s.end - s.start) * k).toFixed(2)));
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), "badminton-sheet-")), out = path.join(source, opt("--out") ? `${path.basename(opt("--out"), ".png")}.png` : aspect === "9:16" ? "preview.png" : "preview-16x9.png"), crop = opt("--crop")?.split(",").map(Number), cols = Math.min(times.length, crop ? 4 : aspect === "9:16" ? 7 : 4);
  if (crop && (crop.length !== 4 || crop.some((v) => !(v >= 0)))) die("--crop cần x,y,rộng,cao, ví dụ 100,500,600,600");
  await capture(opt("--theme") ? `&theme=${encodeURIComponent(opt("--theme"))}` : "", aspect, times, (i) => path.join(temp, `${String(i).padStart(3, "0")}.png`), crop && { x: crop[0], y: crop[1], width: crop[2], height: crop[3] });
  const r = await run("ffmpeg", ["-v", "error", "-y", "-i", path.join(temp, "%03d.png"), "-vf", `scale=${crop ? 480 : aspect === "9:16" ? 300 : 480}:-1,tile=${cols}x${Math.ceil(times.length / cols)}:padding=4`, "-frames:v", "1", out]);
  fs.rmSync(temp, { recursive: true, force: true }); if (!r.ok) die(r.text);
  console.log(`${show(out)}: giây ${times.join(", ")}`);
}

const eleven = opt("--voice"), voiceDir = path.join(source, "voice"), silent = path.join(source, "khong-giong.mp4");
/** Tên file giọng gắn với nội dung câu, nên sửa lời là tự tạo lại. */
async function voice(...extra) {
  needSetup();
  const key = eleven || `${EDGE.name}${EDGE.rate}`, id = (l) => `${l.id}-${crypto.createHash("sha1").update(`${key}${l.voice && !eleven ? JSON.stringify(l.voice) : ""}|${l.text}`).digest("hex").slice(0, 8)}`;
  const script = path.join(source, "voiceover.json");
  fs.writeFileSync(script, JSON.stringify({ film: show(silent), model: eleven ? "eleven_v3" : EDGE.name, lines: voiceLines(film).map((l) => ({ ...l, id: id(l) })) }, null, 2));
  const speak = () => run(process.execPath, [tool("voiceover.mjs"), "--script", path.relative(home, script), "--dir", show(voiceDir), "--out", show(at("video.mp4")), ...(eleven ? ["--voice", eleven] : ["--edge", EDGE.name, "--rate", EDGE.rate]), ...extra]);
  let r = await speak();
  for (let n = 1; !r.ok && !eleven && /không trả âm thanh/.test(r.text) && n <= 12; n++) { console.log(`Microsoft ngắt giọng, chờ 12 giây rồi thử lại (${n}/12)`); await new Promise((d) => setTimeout(d, 12000)); r = await speak(); } // câu đã có được giữ
  console.log(r.text.trim()); if (r.ok) console.log(`Mốc từng cụm lời: ${show(await phrases())}`); return r.ok;
}

/** Cụm lời nào vang lên ở giây nào: đo khoảng nghỉ trong từng file giọng rồi ghép với dấu câu. */
async function phrases() {
  const out = path.join(source, "moc-loi.md"), { lines } = JSON.parse(fs.readFileSync(path.join(source, "voiceover.json"), "utf8")), trim = "silenceremove=start_periods=1:start_threshold=-45dB";
  const rows = await Promise.all(lines.map(async (l) => {
    const heard = await run("ffmpeg", ["-hide_banner", "-i", path.join(voiceDir, `${l.id}.mp3`), "-af", `${trim},silencedetect=n=-40dB:d=0.12`, "-f", "null", "-"]);
    const gaps = [...heard.text.matchAll(/silence_end: ([\d.]+) \| silence_duration: ([\d.]+)/g)].map((m) => ({ at: +m[1], d: +m[2] })), total = Number(heard.text.match(/time=\d+:\d+:([\d.]+)(?![\s\S]*time=)/)?.[1] || 0);
    const parts = l.text.split(/(?<=[,.!?:;])\s+/), want = parts.length - 1, inner = gaps.filter((g) => g.at < total - 0.15), pick = [...inner].sort((a, b) => b.d - a.d).slice(0, want).sort((a, b) => a.at - b.at), sure = inner.length >= want;
    const cut = l.id.replace(/-[0-9a-f]{8}$/, "");
    return `| ${cut} | ${parts.map((p, i) => { const t = i ? pick[i - 1]?.at : 0; return t === undefined ? `? ${p}` : `**${(l.start - (shots.find((q) => q.id === cut)?.start ?? 0) + t).toFixed(1)}** (${(l.start + t).toFixed(1)}) ${p}`; }).join(" · ")}${sure ? "" : " · (thiếu khoảng nghỉ, mốc chỉ gần đúng)"} |`;
  }));
  fs.writeFileSync(out, `Số đậm: giây trong cảnh. Trong ngoặc: giây trong video. Đo bằng khoảng nghỉ, sai khoảng 0,1 giây.\n\n| Cảnh | Cụm lời |\n|---|---|\n${rows.join("\n")}\n`); return out;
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

/** Bằng chứng cho người duyệt: khung hình lấy từ chính file sẽ đăng, kèm lời và mốc giây từng cảnh. */
async function review() {
  const file = at("video.mp4"); if (!fs.existsSync(file)) die("Chưa có video.mp4, chạy build trước");
  const out = path.join(source, "review"), given = rest.filter((v, i) => rest[i - 1] !== "--out" && /^\d+(\.\d+)?$/.test(v)).map(Number), picked = path.join(out, `${path.basename(opt("--out", "soi"), ".png")}.png`);
  if (given.length) {
    fs.mkdirSync(out, { recursive: true }); const temp = fs.mkdtempSync(path.join(os.tmpdir(), "badminton-review-"));
    for (const [i, t] of given.entries()) await run("ffmpeg", ["-v", "error", "-y", "-ss", String(t), "-i", file, "-frames:v", "1", path.join(temp, `${String(i).padStart(3, "0")}.png`)]);
    const cols = Math.min(given.length, 6), r = await run("ffmpeg", ["-v", "error", "-y", "-i", path.join(temp, "%03d.png"), "-vf", `scale=400:-1,tile=${cols}x${Math.ceil(given.length / cols)}:padding=4`, "-frames:v", "1", picked]);
    fs.rmSync(temp, { recursive: true, force: true }); if (!r.ok) die(r.text); console.log(`${show(picked)}: giây ${given.join(", ")}`); return;
  }
  fs.mkdirSync(out, { recursive: true }); fs.readdirSync(out).filter((f) => /^(sheet-\d+|hook)\.png$/.test(f)).forEach((f) => fs.rmSync(path.join(out, f))); // giữ ảnh chụp tay (soi.png, --out)
  const made = await Promise.all([run("ffmpeg", ["-v", "error", "-y", "-t", "3", "-i", file, "-vf", "fps=4,scale=300:-1,tile=6x2:padding=4", "-frames:v", "1", path.join(out, "hook.png")]),
    run("ffmpeg", ["-v", "error", "-y", "-i", file, "-vf", "fps=1,scale=270:-1,tile=8x3:padding=4", path.join(out, "sheet-%d.png")])]);
  const wrong = made.find((r) => !r.ok); if (wrong) die(wrong.text);
  fs.writeFileSync(path.join(out, "lines.md"), `Dài ${seconds.toFixed(1)} giây. sheet-1.png bắt đầu từ giây 0, mỗi ô 1 giây, 24 ô một ảnh. hook.png: 3 giây đầu, mỗi ô 0,25 giây.\n\n| Giây | Cảnh | Chữ trên hình | Lời đọc | Nhãn |\n|---|---|---|---|---|\n${shots.map((s) => `| ${s.start.toFixed(1)}-${s.end.toFixed(1)} | ${s.id} | ${(s.titles ? s.titles.map((q) => q[1]).join(" → ") : s.title).replaceAll("|", " / ")} | ${s.say || ""} | ${[...(s.roles || []), ...(s.ghost || [])].map((q) => q[3]).join("; ")} |`).join("\n")}\n`);
  if (fs.existsSync(path.join(source, "voiceover.json"))) fs.appendFileSync(path.join(out, "lines.md"), `\n## Mốc từng cụm lời\n${fs.readFileSync(await phrases(), "utf8")}`);
  if (fs.statSync(at("film.js")).mtimeMs > fs.statSync(file).mtimeMs) console.log("LƯU Ý  film.js mới hơn video.mp4: video chưa có thay đổi cuối");
  console.log(fs.readdirSync(out).map((f) => show(path.join(out, f))).join("\n"));
}

if (cmd === "review") await review();
else if (cmd === "sheet") await sheet();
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
