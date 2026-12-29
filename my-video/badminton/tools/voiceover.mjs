#!/usr/bin/env node
/**
 * Ghép giọng đọc vào phim, mỗi câu đúng cảnh của nó.
 *   node my-video/badminton/tools/voiceover.mjs                  ghép các file đã có trong out/voice/
 *   node my-video/badminton/tools/voiceover.mjs --voice <ID>     tạo giọng bằng ElevenLabs rồi ghép
 *   node my-video/badminton/tools/voiceover.mjs --edge vi-VN-HoaiMyNeural [--rate +10%] [--pitch +0Hz]   giọng Microsoft (cần pip install edge-tts)
 * --edge gửi lời thoại tới Microsoft. --voice gửi lời thoại trong voiceover.json tới ElevenLabs và tốn credit; cần biến ELEVENLABS_API_KEY.
 * Câu đã có file thì không tạo lại; muốn tạo lại một câu, xóa file của câu đó.
 * Tùy chọn: --script <file json trong my-video/badminton, mặc định voiceover.json>  --dir <thư mục giọng>  --out <phim ra>
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";

const opt = (name, fallback) => { const i = process.argv.indexOf(name); return i > 0 ? process.argv[i + 1] : fallback; };
const die = (message) => { console.error(message); process.exit(1); };
const script = JSON.parse(fs.readFileSync(new URL(`../${opt("--script", "voiceover.json")}`, import.meta.url), "utf8"));
const dir = opt("--dir", "out/voice"), out = opt("--out", script.film.replace(/\.mp4$/, "-voice.mp4")), voice = opt("--voice"), edge = opt("--edge");
const MAX_SPEED = 1.25;
const find = (id) => ["mp3", "wav", "m4a"].map((e) => path.join(dir, `${id}.${e}`)).find(fs.existsSync);
if (path.resolve(out) === path.resolve(script.film)) die("--out trùng phim gốc");
const dry = process.argv.includes("--dry"); // chỉ tạo giọng và đo, chưa ghép
if (!dry && !fs.existsSync(script.film)) die(`Không thấy phim ${script.film}`);
fs.mkdirSync(dir, { recursive: true });

const missing = script.lines.filter((l) => !find(l.id));
if (missing.length && !voice && !edge) die(`Thiếu giọng trong ${dir}/:\n${missing.map((l) => `  ${l.id}.mp3  "${l.text}"`).join("\n")}`);
if (missing.length && edge) {
  for (const l of missing) {
    const target = path.join(dir, `${l.id}.mp3`), temp = `${target}.part`;
    const args = ["-m", "edge_tts", "--voice", l.voice?.name || edge, `--rate=${l.voice?.rate || opt("--rate", "+0%")}`, `--pitch=${l.voice?.pitch || opt("--pitch", "+0Hz")}`, "--text", l.text, "--write-media", temp];
    let done = false, note = "";
    for (let k = 0; k < 3 && !done; k++) { // dịch vụ thỉnh thoảng ngắt kết nối
      if (k) await new Promise((r) => setTimeout(r, 4000 * k));
      try { execFileSync(process.env.PYTHON || "python3", args, { stdio: "pipe" }); done = fs.statSync(temp).size > 0; } catch (e) { note = String(e.stderr || e.message).trim().split("\n").at(-1); }
    }
    if (!done) { fs.rmSync(temp, { force: true }); die(`Microsoft không trả âm thanh ở ${l.id}: ${note.slice(0, 300)}`); }
    fs.renameSync(temp, target);
    console.log(`Đã tạo ${l.id}`);
  }
} else if (missing.length) {
  const key = process.env.ELEVENLABS_API_KEY;
  if (!key) die("Chưa có ELEVENLABS_API_KEY");
  for (const l of missing) {
    const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voice)}?output_format=mp3_44100_128`, {
      method: "POST", headers: { "xi-api-key": key, "Content-Type": "application/json" },
      body: JSON.stringify({ text: l.text, model_id: script.model, language_code: "vi" }),
    });
    if (!res.ok) die(`ElevenLabs báo lỗi ${res.status} ở ${l.id}: ${(await res.text()).slice(0, 400)}`);
    fs.writeFileSync(path.join(dir, `${l.id}.mp3`), Buffer.from(await res.arrayBuffer()));
    console.log(`Đã tạo ${l.id}`);
  }
}

// Bỏ khoảng lặng hai đầu rồi mới đo, để tiếng bắt đầu đúng lúc vào cảnh.
const TRIM = "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse";
const run = (args) => execFileSync("ffmpeg", ["-v", "error", "-y", ...args], { maxBuffer: 1 << 28 });
const PCM = "aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo";
let late = 0;
const jobs = script.lines.map((l, i) => {
  const long = run(["-i", find(l.id), "-af", TRIM, "-ac", "1", "-ar", "48000", "-f", "s16le", "-"]).length / 96000;
  if (!long) die(`${l.id}: file không có tiếng`);
  const slot = l.end - l.start, speed = Math.min(MAX_SPEED, Math.max(1, long / slot)), over = long / speed - slot;
  if (over > 0.01) late++;
  console.log(`${over > 0.01 ? "DÀI " : "ĐẠT "} ${l.id}: ${long.toFixed(1)}s / ${slot.toFixed(1)}s, tốc độ x${speed.toFixed(2)}${over > 0.01 ? `, dư ${over.toFixed(1)}s` : ""}`);
  return { filter: `${TRIM},aresample=48000,aformat=channel_layouts=stereo,loudnorm=I=-16:TP=-2,aresample=48000,atempo=${speed.toFixed(4)}`, seconds: long / speed };
});
if (late) die(`${late} câu quá dài, sẽ đè lên câu sau. Rút ngắn lời hoặc tăng tốc độ đọc rồi thử lại.`);
if (dry) process.exit(0);
// Cân âm lượng từng câu thành file riêng rồi mới ghép: loudnorm chạy chung nhiều câu trong một lệnh sẽ nuốt mất câu đầu.
const temp = fs.mkdtempSync(path.join(os.tmpdir(), "voiceover-")), wav = script.lines.map((_, i) => path.join(temp, `${i}.wav`));
process.on("exit", () => fs.rmSync(temp, { recursive: true, force: true }));
script.lines.forEach((l, i) => run(["-i", find(l.id), "-af", jobs[i].filter, "-ar", "48000", "-ac", "2", wav[i]]));
const n = script.lines.length;
const mixed = path.join(temp, "mixed.wav"), final = path.join(temp, "final.wav");
const probe = (file, kind) => Number(execFileSync("ffprobe", ["-v", "error", "-select_streams", kind, "-show_entries", "stream=duration", "-of", "csv=p=0", file]).toString().split("\n")[0]);
const length = probe(script.film, "v");
// Từng bước ra file trọn vẹn: loudnorm giữ lại 3 giây trong bộ đệm nên ghép chung một lệnh dễ hụt đầu hoặc đuôi.
run(["-i", script.film, ...wav.flatMap((f) => ["-i", f]), "-filter_complex", [...script.lines.map((l, i) => `[${i + 1}:a]adelay=${Math.round(l.start * 1000)}:all=1[v${i}]`),
  `${script.lines.map((_, i) => `[v${i}]`).join("")}amix=inputs=${n}:normalize=0,${PCM},apad=whole_dur=${length},asplit[talk][key]`,
  `[0:a]aresample=48000,volume=0.6,${PCM},apad=whole_dur=${length}[bed];[bed][key]sidechaincompress=threshold=0.03:ratio=8:attack=15:release=300[duck]`,
  `[duck][talk]amix=inputs=2:normalize=0:duration=longest[mix]`].join(";"), "-map", "[mix]", "-t", String(length), mixed]);
run(["-i", mixed, "-af", `loudnorm=I=-14:TP=-2,${PCM},alimiter=limit=0.68:level=false`, "-ar", "48000", final]);
run(["-i", script.film, "-i", final, "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-aac_is", "0", "-b:a", "256k", "-movflags", "+faststart", out]);

// Nghe lại bằng máy trên chính file sẽ đăng: sóng âm của từng câu gốc phải có mặt đúng chỗ, từ đầu đến cuối câu.
// Lọc âm trầm để trống nền không gây nhiễu; tiếng "whoosh", "+1" che vài ô lẻ là bình thường, mất liền từ 0,3 giây mới là bị cắt. atempo làm lệch vài mili giây nên dò trong ±8 ms.
const RATE = 8000, W = 800, pcm = (file) => { const b = run(["-i", file, "-vn", "-af", "highpass=f=350", "-ac", "1", "-ar", String(RATE), "-f", "f32le", "-"]); return new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + (b.length >> 2) * 4)); };
const whole = pcm(out), alike = (a, i, b, j) => { let ab = 0, aa = 0, bb = 0; for (let k = 0; k < W; k++) { const x = a[i + k] || 0, y = b[j + k] || 0; ab += x * y; aa += x * x; bb += y * y; } return ab / Math.sqrt(aa * bb + 1e-12); };
let bad = 0; const fail = (text) => { bad++; console.log(`LỖI  ${text}`); };
if (Math.abs(probe(out, "a") - length) > 0.15) fail(`tiếng dài ${probe(out, "a")}s, hình dài ${length}s`);
script.lines.forEach((l, i) => {
  const own = pcm(wav[i]), at = Math.round(l.start * RATE); let loud = 0, lost = 0, gap = 0, worst = 0;
  if (own.length / RATE < jobs[i].seconds - 0.25) fail(`${l.id}: câu bị hụt, còn ${(own.length / RATE).toFixed(1)}s / ${jobs[i].seconds.toFixed(1)}s`);
  for (let j = 0; j + W <= own.length; j += W) {
    let e = 0; for (let k = 0; k < W; k++) e += own[j + k] ** 2; if (Math.sqrt(e / W) < 0.03) continue;
    loud++; let best = 0; for (let d = -64; d <= 64; d++) best = Math.max(best, alike(own, j, whole, at + j + d)); if (best < 0.5) { lost++; worst = Math.max(worst, ++gap); } else gap = 0;
  }
  if (process.env.DO) console.log(`đo ${l.id}: ${lost}/${loud} ô, liền nhau ${worst}`);
  if (!loud || lost > loud * 0.15 || worst > 2) fail(`${l.id}: mất tiếng ${(lost / 10).toFixed(1)}s / ${(loud / 10).toFixed(1)}s`);
});
if (bad) die("Tiếng bị cắt khi ghép, đừng đăng file này");
console.log(`ĐẠT  đủ tiếng cả ${n} câu\nXong: ${out}`);
