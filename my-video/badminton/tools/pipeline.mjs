#!/usr/bin/env node
/**
 * Dây chuyền kịch bản của kênh. Mỗi kịch bản một file scripts/<tên>.md, tên trùng với videos/<tên>/.
 *   node my-video/badminton/tools/pipeline.mjs status                 bảng kịch bản và video, việc kế tiếp
 *   ... pipeline.mjs new <tên> <cam-nang|huong-dan|cau-chuyen|hai>    tạo kịch bản trống
 *   ... pipeline.mjs lint <tên> [45-62]                               kiểm tra kịch bản (khoảng giây: ở lệnh, hoặc dòng length: ở đầu file): cấu trúc, độ dài chữ, thời lượng, trùng ý
 *   ... pipeline.mjs catalog                                          title và lời đọc của mọi video, kịch bản: để tránh trùng ý
 *   ... pipeline.mjs time "<câu>"                                     ước lượng số giây đọc một câu
 *   ... pipeline.mjs set <tên> <trạng thái>                           nhap | da-review | da-duyet | da-dung | video-dat | da-dang
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parse, speech } from "../lib/script.js";

const home = path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."), scripts = path.join(home, "scripts"), videos = path.join(home, "videos");
const NEXT = { nhap: "agent badminton-reviewer duyệt kịch bản", "da-review": "chờ người dùng duyệt", "da-duyet": "agent badminton-producer dựng", "da-dung": "agent badminton-reviewer duyệt video", "video-dat": "người dùng xem và đăng", "da-dang": "xong" };
const KINDS = ["cam-nang", "huong-dan", "cau-chuyen", "hai"];
const [cmd, slug, value] = process.argv.slice(2), die = (m) => { console.error(`LỖI   ${m}`); process.exit(1); };
const file = (s) => path.join(scripts, `${s}.md`), list = (dir) => (fs.existsSync(dir) ? fs.readdirSync(dir) : []);

const words = (t) => new Set((t.toLowerCase().match(/[\p{L}]+/gu) || []));
const close = (a, b) => { const x = words(a), y = words(b), n = [...x].filter((w) => y.has(w)).length; return n / Math.max(1, Math.min(x.size, y.size)); };

if (cmd === "status") {
  const names = [...new Set([...list(scripts).filter((f) => f.endsWith(".md") && f !== "README.md").map((f) => f.slice(0, -3)), ...list(videos)])].sort();
  console.log("| Tên | Loại | Trạng thái | Việc kế tiếp |\n|---|---|---|---|");
  for (const n of names) {
    const s = fs.existsSync(file(n)) ? parse(fs.readFileSync(file(n), "utf8")) : null, built = fs.existsSync(path.join(videos, n, "video.mp4"));
    console.log(`| ${n} | ${s?.meta.kind || "-"} | ${s ? s.meta.status : built ? "có video (làm trước khi có dây chuyền)" : "có thư mục video, chưa dựng"} | ${s ? NEXT[s.meta.status] || "trạng thái lạ" : "-"} |`);
  }
  process.exit(0);
}
if (cmd === "time") { if (!slug) die("Thiếu câu"); console.log(`${speech(slug).toFixed(1)} giây`); process.exit(0); }
if (cmd === "catalog") {
  for (const n of list(videos).sort()) {
    if (list(videos).includes(`${n}-v2`) || !fs.existsSync(path.join(videos, n, "film.js"))) continue; // có bản v2 thì chỉ in bản mới
    const film = (await import(path.join(videos, n, "film.js"))).default; console.log(`## video ${n}: ${film.title}\n${film.cuts.filter((c) => c.say).map((c) => `${c.id}: ${c.say}`).join("\n")}\n`);
  }
  for (const f of list(scripts).filter((q) => q.endsWith(".md")).sort()) { const s = parse(fs.readFileSync(path.join(scripts, f), "utf8")); if (s && !list(videos).includes(f.slice(0, -3))) console.log(`## kịch bản ${f.slice(0, -3)} (${s.meta.status}): ${s.meta.title}\n${s.rows.map((r) => `${r.id}: ${r.say}`).join("\n")}\n`); }
  process.exit(0);
}
if (!["new", "lint", "set"].includes(cmd)) { console.log(fs.readFileSync(fileURLToPath(import.meta.url), "utf8").split("*/")[0].split("\n").slice(2).join("\n")); process.exit(cmd ? 1 : 0); }
if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug || "")) die("Tên chỉ gồm chữ thường không dấu, số và gạch nối");
if (cmd === "new") {
  if (!KINDS.includes(value)) die(`Loại phải là: ${KINDS.join(", ")}`);
  if (fs.existsSync(file(slug))) die("Kịch bản đã có, không ghi đè");
  fs.mkdirSync(scripts, { recursive: true });
  fs.writeFileSync(file(slug), `---\nkind: ${value}\nstatus: nhap\ntitle: ""\ncover: " / "\ntheme: xanh-ngoc\n---\n\n## Góc nhìn\nNgười xem là ai, đang bực hay tò mò điều gì, xem xong làm được gì.\n\n## Cảnh\n| Cảnh | Chữ trên hình | Lời đọc | Hình |\n|---|---|---|---|\n| hook |  /  | "" |  |\n\n## Nguồn\n- \n\n## Cần xác nhận\n- \n`);
  console.log(`Đã tạo ${path.relative(process.cwd(), file(slug))}`); process.exit(0);
}
if (!fs.existsSync(file(slug))) die(`Chưa có scripts/${slug}.md`);
const text = fs.readFileSync(file(slug), "utf8"), doc = parse(text); if (!doc) die("Thiếu phần đầu --- ... ---");
if (cmd === "set") {
  if (!NEXT[value]) die(`Trạng thái phải là: ${Object.keys(NEXT).join(", ")}`);
  if (value === "da-dung" && !fs.existsSync(path.join(videos, slug, "video.mp4"))) die("Chưa có video.mp4");
  fs.writeFileSync(file(slug), text.replace(/^status:.*$/m, `status: ${value}`)); console.log(`${slug}: ${doc.meta.status} → ${value}. Kế tiếp: ${NEXT[value]}`); process.exit(0);
}

let bad = 0; const fail = (m) => { bad++; console.log(`LỖI    ${m}`); }, note = (m) => console.log(`LƯU Ý  ${m}`);
const { meta, rows, part } = doc, wide = (t) => [...t].length;
if (!KINDS.includes(meta.kind)) fail(`kind phải là ${KINDS.join(", ")}`);
if (!NEXT[meta.status]) fail(`status lạ: ${meta.status}`);
if (!meta.title) fail("thiếu title"); else if (wide(meta.title) > 75) fail(`title dài ${wide(meta.title)} ký tự, tối đa 75`);
const cover = (meta.cover || "").split(/\s\/\s/).map((q) => q.trim()); if (cover.length !== 2 || cover.some((q) => !q)) fail('cover phải có hai dòng, dạng "4 CHIÊU / ĂN ĐIỂM"'); else cover.forEach((q) => wide(q) > 15 && fail(`cover "${q}" dài ${wide(q)} ký tự, tối đa 15`));
if (rows.length < 4) fail(`chỉ có ${rows.length} cảnh`);
let total = 0; const table = [];
for (const r of rows) {
  const pairs = (r.screen || "").split("→").map((p) => p.trim().split(/\s\/\s/).map((q) => q.trim())), lines = pairs.flat(), s = speech(r.say), rest = Number((r.scene || "").match(/\(lặng ([\d.,]+) giây\)/)?.[1].replace(",", ".") || 0), len = (s ? Math.max(s + 0.4, 2) : 2.5) + rest; total += len; table.push(`${r.id} ${len.toFixed(1)}s`);
  if (pairs.some((p) => p.length !== 2 || p.some((q) => !q))) fail(`${r.id}: chữ trên hình phải có hai dòng cách bằng " / "; đổi chữ giữa cảnh thì nối bằng "→"`);
  if (/lặng/i.test(r.scene || "") && !rest) note(`${r.id}: khoảng lặng phải viết đúng dạng "(lặng 1,3 giây)" mới được tính`);
  for (const q of (r.scene || "").match(/nhãn[^"“.;]*["“]([^"”]+)["”]/gi) || []) { const t = q.match(/["“]([^"”]+)/)[1]; if (wide(t) > 20) note(`${r.id}: nhãn "${t}" dài ${wide(t)} ký tự, nên dưới 18`); }
  lines.forEach((q) => wide(q) > 16 && fail(`${r.id}: dòng "${q}" dài ${wide(q)} ký tự, tối đa 16`));
  if (/\d/.test(r.say)) fail(`${r.id}: viết số bằng chữ trong lời đọc`);
  if (!r.scene) fail(`${r.id}: thiếu mô tả hình`);
  if (s > 12.5) fail(`${r.id}: một câu đọc ${s.toFixed(1)} giây, tách thành hai cảnh`);
}
if (rows[0] && speech(rows[0].say) > 7) fail(`hook dài ${speech(rows[0].say).toFixed(1)} giây, tối đa 7`);
const range = value || meta.length || "", [low, high] = /^\d+-\d+$/.test(range) ? range.split("-").map(Number) : [40, 75]; if (total < low || total > high) fail(`tổng ước lượng ${total.toFixed(0)} giây, nên trong ${low}-${high}`);
if (!part("Nguồn").replace(/[-\s]/g, "")) fail('mục "## Nguồn" trống: ghi link đã đọc, hoặc "kiến thức phổ biến, chưa đối chiếu"');
for (const n of list(videos)) { if (n === slug || n.replace(/-v\d+$/, "") === slug.replace(/-v\d+$/, "")) continue; const p = path.join(videos, n, "title.md"); if (!fs.existsSync(p)) continue; const t = fs.readFileSync(p, "utf8").split("\n")[0]; if (close(t, meta.title || "") >= 0.7) note(`title gần giống video ${n}: "${t}"`); }
console.log(`${bad ? "CHƯA ĐẠT" : "ĐẠT"}: ${rows.length} cảnh, khoảng ${total.toFixed(0)} giây (${table.join(", ")})`);
process.exit(bad ? 1 : 0);
