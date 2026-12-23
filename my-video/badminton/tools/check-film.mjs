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
const c = worst("cover"), o = worst("out"), gone = rows.filter((r) => r.shuttleOut);
say(worst("bone").bone < 0.001, `xương lệch ${(worst("bone").bone * 1000).toFixed(2)} mm`);
say(c.cover <= 0, `nhãn đè người/vợt ${Math.max(0, c.cover).toFixed(0)} px lúc ${c.t}s`);
say(o.out <= 0, `người ra ngoài khung ${Math.max(0, o.out).toFixed(0)} px lúc ${o.t}s`);
say(worst("labels").labels <= 1, `tối đa ${worst("labels").labels} nhãn cùng lúc`);
say(gone.length / rows.length < 0.05, `cầu ngoài khung ${(100 * gone.length / rows.length).toFixed(0)}% thời lượng ${gone.length ? `(${gone[0].t}s...)` : ""}`);
const un = rows.filter((r) => r.unsafe); say(!un.length, `nhãn và điểm rơi trong vùng an toàn TikTok ${un.length ? `(vi phạm ${un[0].t}s ${un[0].shot}, ${un.length} khung)` : ""}`);
const clash = rows.filter((r) => r.clash); say(!clash.length, `chữ không đè lên nhau ${clash.length ? `(${clash[0].t}s ${clash[0].shot}, ${clash.length} khung)` : ""}`);
const low = rows.filter((r) => !r.opening).reduce((a, b) => (b.low > a.low ? b : a), { low: 0, t: 0 }); console.log(`       chân thấp nhất y=${low.low.toFixed(0)} lúc ${low.t}s`);
const hit = rows.filter((r) => r.titleHit); if (hit.length) console.log(`LƯU Ý  cầu bay ngang tiêu đề ${hit.length} khung, đầu tiên lúc ${hit[0].t}s: hạ apex hoặc nâng điểm nhìn của máy`);
process.exit(bad ? 1 : 0);
