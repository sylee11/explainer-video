#!/usr/bin/env node
/** Kiểm tra hình từng khung của rally.html: node my-video/badminton/tools/check-film.mjs <tên video> [--aspect 9:16|16:9] */
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const { startStaticServer } = await import(`${root}/core/render/server.mjs`), { launchHeadlessBrowser } = await import(`${root}/core/render/browser.mjs`);
const i = process.argv.indexOf("--aspect"), aspect = i > 0 ? process.argv[i + 1] : "9:16", tall = aspect === "9:16";
const srv = await startStaticServer({ rootDir: root }), browser = await launchHeadlessBrowser();
const page = await (await browser.newContext({ viewport: { width: tall ? 1080 : 1920, height: tall ? 1920 : 1080 } })).newPage(), errors = [];
page.on("pageerror", (e) => errors.push(e.message));
await page.goto(`${srv.baseUrl}/my-video/badminton/rally.html?video=${process.argv[2]}&aspect=${aspect}&capture=1`, { waitUntil: "networkidle" });
await page.waitForFunction(() => window.READY && window.AUDIT, null, { timeout: 20000 });
const rows = await page.evaluate(async () => { const out = []; for (let f = 0; f < window.EXPLAINER_META.duration * 15; f++) { await window.seekTo(f / 15); out.push({ t: +(f / 15).toFixed(2), ...window.AUDIT() }); } return out; });
await browser.close(); await srv.close?.();
let bad = errors.length; errors.forEach((e) => console.log("LỖI  ", e));
const worst = (k) => rows.reduce((a, b) => (b[k] > a[k] ? b : a)), say = (ok, text) => { if (!ok) bad++; console.log(`${ok ? "ĐẠT " : "LỖI "}  ${text}`); };
const c = worst("cover"), o = worst("out"), gone = rows.filter((r) => r.shuttleOut && !r.closeup); // cảnh thoại (quiet) không cần thấy cầu
say(worst("bone").bone < 0.001, `xương lệch ${(worst("bone").bone * 1000).toFixed(2)} mm`);
say(c.cover <= 0, `nhãn đè người/vợt ${Math.max(0, c.cover).toFixed(0)} px lúc ${c.t}s${c.cover > 0 ? ` (cảnh ${c.shot}, đè lên ${c.covered.split(" ")[0]})` : ""}`);
for (const id of new Set(rows.filter((r) => r.cover > 0 && r.shot !== c.shot).map((r) => r.shot))) { const w = rows.filter((r) => r.shot === id).reduce((a, b) => (b.cover > a.cover ? b : a)); console.log(`LỖI    nhãn đè người/vợt ${w.cover.toFixed(0)} px lúc ${w.t}s (cảnh ${id}, đè lên ${w.covered.split(" ")[0]})`); } // mỗi cảnh một dòng
say(o.out <= 0, `người ra ngoài khung ${Math.max(0, o.out).toFixed(0)} px lúc ${o.t}s`);
say(worst("labels").labels <= 1, `tối đa ${worst("labels").labels} nhãn cùng lúc`);
say(gone.length / rows.length < 0.05, `cầu ngoài khung ${(100 * gone.length / rows.length).toFixed(0)}% thời lượng ${gone.length ? `(${gone[0].t}s...)` : ""}`);
const un = rows.filter((r) => r.unsafe); say(!un.length, `nhãn và điểm rơi trong vùng an toàn TikTok ${un.length ? `(vi phạm ${un[0].t}s ${un[0].shot}, ${un.length} khung${un[0].landed ? `, cầu rơi ở x=${un[0].land[0].toFixed(0)} y=${un[0].land[1].toFixed(0)}, giới hạn x=940 y=1500` : ""})` : ""}`);
const others = (list, text) => { for (const id of new Set(list.filter((r) => r.shot !== list[0].shot).map((r) => r.shot))) { const w = list.filter((r) => r.shot === id); console.log(`LỖI    ${text(w[0])} (${w[0].t}s ${id}, ${w.length} khung)`); } }; // các cảnh còn lại, mỗi cảnh một dòng
if (un.length) others(un, (r) => (r.landed ? `cầu rơi ngoài vùng an toàn, x=${r.land[0].toFixed(0)} y=${r.land[1].toFixed(0)}` : "nhãn ngoài vùng an toàn"));
const clash = rows.filter((r) => r.clash); say(!clash.length, `chữ không đè lên nhau ${clash.length ? `(${clash[0].t}s ${clash[0].shot}, ${clash.length} khung)` : ""}`);
if (clash.length) others(clash, () => "chữ đè lên nhau");
const low = rows.filter((r) => !r.opening).reduce((a, b) => (b.low > a.low ? b : a), { low: 0, t: 0 }); console.log(`       chân thấp nhất y=${low.low.toFixed(0)} lúc ${low.t}s`);
const hit = rows.filter((r) => r.titleHit); if (hit.length) console.log(`LƯU Ý  cầu bay ngang tiêu đề ${hit.length} khung, đầu tiên lúc ${hit[0].t}s: hạ apex hoặc nâng điểm nhìn của máy`);
process.exit(bad ? 1 : 0);
