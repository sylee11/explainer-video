/** Đọc kịch bản scripts/<tên>.md và ước lượng thời gian đọc. Dùng chung cho pipeline.mjs và studio.mjs. */

export function parse(text) {
  const head = text.match(/^---\n([\s\S]*?)\n---\n/); if (!head) return null;
  const meta = Object.fromEntries(head[1].split("\n").filter((l) => l.includes(":")).map((l) => [l.slice(0, l.indexOf(":")).trim(), l.slice(l.indexOf(":") + 1).trim().replace(/^"(.*)"$/, "$1")]));
  const body = text.slice(head[0].length), part = (name) => body.match(new RegExp(`^## ${name}\\n([\\s\\S]*?)(?=^## |$(?![\\s\\S]))`, "m"))?.[1].trim() || "";
  const rows = part("Cảnh").split("\n").filter((l) => l.startsWith("|")).slice(2).map((l) => l.split("|").slice(1, -1).map((q) => q.trim())).map(([id, screen, say, scene]) => ({ id, screen, say: (say || "").replace(/^"(.*)"$/, "$1"), scene }));
  return { meta, rows, part };
}
/** Giây đọc của giọng Hoài My +10%, khớp từ 94 câu đã tạo (sai trung bình 0,13 giây). */
export const speech = (t) => (t ? 0.211 * (t.match(/[\p{L}\p{N}]+/gu) || []).length + 0.923 * (t.trim().replace(/[.!?]+$/, "").match(/[.!?]+(?=\s)/g) || []).length + 0.304 * (t.trim().replace(/[.!?]+$/, "").match(/[,:;]/g) || []).length : 0);
