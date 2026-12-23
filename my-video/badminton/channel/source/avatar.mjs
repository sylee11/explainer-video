#!/usr/bin/env node
/** Xuất avatar kênh: node my-video/badminton/channel/source/avatar.mjs <kiểu> <file.png> */
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../../.."), [v = "a", out = path.join(root, "my-video/badminton/channel/avatar.png")] = process.argv.slice(2);
const { startStaticServer } = await import(path.join(root, "core/render/server.mjs")), { launchHeadlessBrowser } = await import(path.join(root, "core/render/browser.mjs"));
const srv = await startStaticServer({ rootDir: root }), browser = await launchHeadlessBrowser(), errors = [];
try {
  const p = await (await browser.newContext({ viewport: { width: 1080, height: 1080 } })).newPage(); p.on("pageerror", (e) => errors.push(e.message));
  await p.goto(`${srv.baseUrl}/my-video/badminton/channel/source/avatar.html?v=${v}`);
  await p.waitForFunction(() => window.READY === true, null, { timeout: 20000 }).catch(() => { throw new Error(errors[0] || "Trang không tải xong"); });
  await p.screenshot({ path: out }); console.log(`Avatar: ${out}`);
} finally { await browser.close(); await srv.close?.(); }
