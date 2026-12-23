#!/usr/bin/env node
/**
 * Kiểm tra 4 quy tắc trong STYLE.md trên cảnh thật.
 *   node my-video/badminton/tools/check-style.mjs ["index.html?look=stickman"] [--aspect 9:16]
 */
import path from "node:path";
import { fileURLToPath } from "node:url";
import { startStaticServer, REPO_ROOT } from "../../../core/render/server.mjs";
import { launchHeadlessBrowser } from "../../../core/render/browser.mjs";

const args = process.argv.slice(2), ai = args.indexOf("--aspect");
const aspect = ai >= 0 ? args.splice(ai, 2)[1] : "9:16";
const base = path.relative(REPO_ROOT, path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")).split(path.sep).join("/");
const target = args[0] || "index.html?look=stickman";
const srv = await startStaticServer({ rootDir: REPO_ROOT }), browser = await launchHeadlessBrowser();
let bad = 0;
try {
  const page = await (await browser.newContext({ viewport: { width: 1080, height: 1080 } })).newPage();
  const errors = []; page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(`${srv.baseUrl}/${base}/${target}${target.includes("?") ? "&" : "?"}capture=1&aspect=${aspect}`, { waitUntil: "networkidle" });
  await page.waitForFunction(() => window.READY && window.AUDIT, null, { timeout: 15000 }).catch(() => { throw new Error("Cảnh không chạy: " + errors.join("; ")); });
  const rows = await page.evaluate(() => {
    const out = [];
    for (let i = 0; i < window.DUR * 30; i++) { window.seekTo(i / 30); out.push({ t: +(i / 30).toFixed(2), ...window.AUDIT() }); } // đủ mọi khung hình
    return out;
  });
  const fail = (ok, msg) => { if (!ok) bad++; console.log(`${ok ? "ĐẠT " : "LỖI "} ${msg}`); };
  const bone = Math.max(...rows.map((r) => r.bone));
  fail(bone < 0.001, `1. Rig: sai lệch độ dài xương lớn nhất ${(bone * 1000).toFixed(2)} mm (tối đa 1)`);
  console.log("2. Silhouette tại khoảnh khắc giữ hình (tối thiểu 0.80, mỗi chi 0.55):");
  for (const h of await page.evaluate(() => window.HOLDS)) {
    const r = rows.reduce((a, b) => Math.abs(b.t - h.t) < Math.abs(a.t - h.t) ? b : a), { score, ...limbs } = r.shape;
    fail(score >= 0.8 && Math.min(...Object.values(limbs)) >= 0.55, `   ${h.id.padEnd(8)} t=${r.t} tổng ${score.toFixed(2)}  ${JSON.stringify(limbs)}`);
  }
  const sheet = await browser.newPage();
  await sheet.goto(`${srv.baseUrl}/${base}/model-sheet.html?capture=1&aspect=16:9`, { waitUntil: "networkidle" });
  await sheet.waitForFunction(() => window.READY && window.SHEET?.length, null, { timeout: 15000 });
  for (const s of await sheet.evaluate(() => window.SHEET)) fail(s.score >= 0.75 && s.bone < 0.001, `   bảng mẫu: ${s.name} ${s.score.toFixed(2)} (tối thiểu 0.75)`);
  const labels = Math.max(...rows.map((r) => r.labels)), marks = Math.max(...rows.map((r) => r.marks));
  const busy = rows.filter((r) => r.marks > 0).length / rows.length;
  fail(labels <= 1 && marks <= 2, `3. Chú thích: tối đa ${labels} nhãn, ${marks} ký hiệu cùng lúc (cho phép 1 và 2)`);
  fail(busy <= 0.6, `   có chú thích ở ${(busy * 100).toFixed(0)}% thời lượng (tối đa 60%)`);
  const cover = rows.reduce((a, b) => b.cover > a.cover ? b : a);
  fail(cover.cover <= 0, `   nhãn không đè người, vợt, cầu: lấn ${Math.max(0, cover.cover).toFixed(0)} px${cover.cover > 0 ? ` lúc ${cover.t}s (${cover.shot})` : ""}`);
  let run = 0, freeze = [0, 0];
  rows.forEach((r, i) => { run = i && r.shot === rows[i - 1].shot && (r.clock - rows[i - 1].clock) * 30 < 0.004 ? run + 1 / 30 : 0; if (run > freeze[0]) freeze = [run, r.t]; });
  fail(freeze[0] <= 1.5, `   không đứng hình quá 1,5 giây: lâu nhất ${freeze[0].toFixed(1)}s`);
  const styles = new Set(rows.map((r) => r.style));
  fail(styles.size === 1, `4. Nhất quán: ${styles.size} bộ thông số nhân vật trong toàn video`);
} finally { await browser.close(); await srv.close(); }
process.exit(bad ? 1 : 0);
