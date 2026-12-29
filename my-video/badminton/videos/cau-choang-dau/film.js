/** Bị ép cầu cao sâu về góc choàng đầu: 3 cách thử chưa ổn, 3 cách gỡ. Cam (near) = mình, thuận tay phải; góc choàng đầu = góc trái cuối sân. Kịch bản: scripts/cau-choang-dau.md */
import { staged } from "../../lib/film-kit.js";
import { aroundHead } from "../../lib/strokes.js";
const own = { clip: aroundHead, hit: 1.5 }, SOFT = { bend: 0.5, drag: 0.6 };

// Sáu pha mở giống hệt nhau tới lúc chạm cầu ở góc choàng đầu (giây 1.5), chỉ khác cú đánh ra.
const FEED = { who: "far", t: -0.2, kind: "over", at: [0.4, -5.0], apex: 4.1 };
const hit = (o) => ({ who: "near", t: 1.5, kind: "over", own, at: [-1.35, 5.2], ...o });
const run = (...after) => [[-1.6, 0, 3.9], [0.1, 0, 3.9], ...after], home = (...after) => [[-1.6, 0.4, -4.8], [1.2, 0, -3.6], ...after];
const base = { pace: 0.17 };

const rallies = [
  { ...base, id: "dap-thang", duration: 7, // 0
    shots: [FEED, hit({ sag: 0.62, drag: 1.4, name: "Đập thẳng" }), { who: "far", t: 2.15, kind: "low", side: 1, at: [-1.0, -3.5], apex: 1.95, ...SOFT, name: "Chặn chéo", key: true }, { t: 3.2, land: [1.9, 1.5] }],
    near: run([3.6, 0.6, 3.1], [8, 0.6, 3.1]), far: home([4, -0.4, -3.4], [8, 0, -3.5]), miss: { who: "near", t: 3.35, kind: "low", side: 1, at: [0.45, 3.2] } },
  { ...base, id: "chat-thang", duration: 7.5, // 1
    shots: [FEED, hit({ apex: 2.95, bend: 0.62, drag: 1.6, name: "Chặt thẳng" }), { who: "far", t: 2.6, kind: "net", side: 1, at: [-1.1, -1.8], apex: 1.8, ...SOFT }, { who: "near", t: 3.7, kind: "lift", side: -1, at: [-1.0, 1.85], apex: 2.6, ...SOFT }, { who: "far", t: 4.6, kind: "kill", high: 1, at: [-0.9, -1.15], sag: 0.06, drag: 1.2, name: "Chụp", key: true }, { t: 5.02, land: [1.3, 2.7] }],
    near: run([5.5, -0.6, 2.4], [9, -0.5, 2.6]), far: home([3.4, -0.9, -1.7], [9, -0.8, -1.6]) },
  { ...base, id: "phong-tra", duration: 7, // 2
    shots: [FEED, hit({ apex: 3.9, name: "Phông trả" }), { who: "far", t: 3.0, kind: "over", at: [-0.9, -4.7], sag: 0.7, drag: 2.0, name: "Bị đập", key: true }, { t: 3.5, land: [1.8, 3.0] }],
    near: run([2.8, -0.1, 4.2], [4.6, 0.7, 4.0], [8, 0.4, 4.0]), far: home([4.6, -0.6, -4.0], [8, -0.3, -3.8]), miss: { who: "near", t: 3.62, kind: "low", side: 1, at: [0.45, 3.7] } },
  { ...base, id: "chat-cheo", duration: 7.5, // 3
    shots: [FEED, hit({ apex: 2.95, bend: 0.62, drag: 1.6, name: "Chặt chéo" }), { who: "far", t: 2.75, kind: "net", side: -1, at: [1.3, -1.8], apex: 1.95, ...SOFT }, { who: "near", t: 3.85, kind: "net", side: 1, at: [0.6, 1.75], apex: 3.1, bend: 0.5, drag: 0.9, name: "Đẩy ra sau", key: true }, { t: 4.95, land: [-1.9, -5.5] }],
    near: run([5.4, 0.3, 2.6], [9, 0.2, 2.9]), far: [[-1.6, 0.4, -4.8], [1.2, 0, -3.6], [1.6, -0.25, -3.5], [4.0, 0.9, -2.2], [9, -0.6, -3.9]], miss: { who: "far", t: 5.15, kind: "low", side: 1, at: [-0.5, -4.3] } },
  { ...base, id: "dap-diem-cheo", duration: 7.5, // 4
    shots: [FEED, hit({ sag: 0.7, drag: 1.9, name: "Đập điểm chéo" }), { who: "far", t: 2.05, kind: "low", side: -1, at: [1.15, -3.4], apex: 2.2, ...SOFT }, { who: "near", t: 3.55, kind: "net", side: 1, at: [0.5, 1.8], apex: 1.85, bend: 0.5, drag: 0.6, name: "Bỏ nhỏ chéo", key: true }, { t: 4.5, land: [-1.7, -1.0] }],
    near: run([5.2, 0.2, 2.5], [9, 0.2, 2.8]), far: home([3.6, 0.9, -3.3], [9, -0.3, -2.8]), miss: { who: "far", t: 4.75, kind: "lift", side: 1, at: [-0.1, -2.6] } },
  { ...base, id: "ep-nguoi", duration: 7, // 5
    shots: [FEED, hit({ sag: 0.7, drag: 1.9, name: "Ép vô người" }), { who: "far", t: 2.05, kind: "low", side: -1, at: [0.0, -3.5], apex: 2.55, ...SOFT }, { who: "near", t: 3.6, kind: "kill", high: 1, at: [-0.1, 1.15], sag: 0.06, drag: 1.2, name: "Chụp!", key: true }, { t: 4.02, land: [1.4, -3.2] }],
    near: run([5, -0.1, 1.7], [9, 0, 2.2]), far: home([3.4, -0.1, -3.4], [9, 0.2, -3.5]), miss: { who: "far", t: 4.15, kind: "low", side: -1, at: [0.35, -3.4] } },
];

const TOP = [[[0.3, 7.7, 13.6], [0, 1.75, 0.2], 50], [[0.3, 7.4, 12.8], [0, 1.7, 0.1], 50]];
const HOOK = [[[-0.3, 9.2, 15.6], [-0.2, 1.05, 1.0], 50], [[-0.4, 9.0, 15.2], [-0.3, 1.05, 1.0], 50]];
const END = [[[0.3, 5.6, 14.2], [0, 3.6, 0.2], 50], [[0.3, 5.5, 14.0], [0, 3.6, 0.2], 50]];
const SIDE = [[[-7.0, 1.9, 3.9], [-1.4, 2.25, 4.9], 50], [[-6.8, 1.9, 3.7], [-1.4, 2.25, 4.8], 50]]; // nhìn ngang: thấy đang lùi, điểm chạm cầu
const SWING = [[[-0.7, 2.3, 10.0], [-1.25, 2.35, 5.0], 52], [[-0.8, 2.25, 9.6], [-1.3, 2.3, 5.0], 52]]; // sau lưng, thấy rõ tay và vợt
const FACE = [[[-0.9, 1.9, 0.5], [-1.45, 2.3, 5.2], 52], [[-0.95, 1.9, 0.8], [-1.5, 2.3, 5.2], 52]]; // trước mặt
const bad = (n) => ({ step: n, stepText: `THỬ ${n}`, plain: true, pointText: "-1" }), good = (n) => ({ step: n, stepText: `CÁCH ${n}`, plain: true }), slow = { quiet: true, pointText: "" };

const cuts = [
  { id: "hook", say: "Bị ép cầu cao sâu về góc choàng đầu, đánh sao để gỡ?", title: "BỊ ÉP GÓC|CHOÀNG ĐẦU?", tint: 1, ...slow, rally: 0, ghost: [[0.2, 0.9, [-1.7, 5.1], "Góc choàng đầu", [400, 0]]], ...staged(rallies[0], [[0, -0.1], [1.9, 1.3]], HOOK) },
  { id: "hook-can", join: true, title: "BỊ ÉP GÓC|CHOÀNG ĐẦU?", tint: 1, ...slow, rally: 0, ...staged(rallies[0], [[0, 1.05], [0.5, 1.3], [1.7, 1.5], [2.2, 1.75]], SWING) },

  { id: "w1", say: "Thử đập thẳng. Đang lùi nên cú đập không có lực, đối thủ chặn chéo. Mình đứng tít góc này, chạy không kịp!", titles: [[0, "ĐẬP THẲNG|CÓ ỔN KHÔNG?"], [6.5, "ĐẬP THẲNG|CHƯA ỔN!"]], ...bad(1), rally: 0, roles: [[1.7, 3.5, "near", "Đập thiếu lực"]], ...staged(rallies[0], [[0, 0.5], [1.0, 1.5], [3.6, 2.15], [6.4, 3.2], [7.8, 4.6]], TOP) },
  { id: "w2", say: "Thử chặt thẳng dọc biên. Họ đã về giữa sân, bắt cầu ngay trên cao. Mình chạy từ cuối sân lên, tới nơi thì bị chụp!", titles: [[0, "CHẶT THẲNG|CÓ ỔN KHÔNG?"], [7.5, "CHẶT THẲNG|CHƯA ỔN!"]], ...bad(2), rally: 1, roles: [[3.3, 4.9, "far", "Bắt cầu cao", 130, -10], [5.3, 6.5, "near", "Chạy xa quá", 210, 110]], ...staged(rallies[1], [[0, 0.5], [1.0, 1.5], [3.7, 2.6], [6.1, 3.7], [7.1, 4.6], [7.52, 5.02], [8.7, 6.2]], TOP) },
  { id: "w3", say: "Vậy phông trả lại cao sâu? Họ dư thời gian lùi ra đập, mình vẫn bị ép!", titles: [[0, "PHÔNG TRẢ LẠI|CÓ ỔN KHÔNG?"], [4.1, "PHÔNG TRẢ LẠI|CHƯA ỔN!"]], ...bad(3), rally: 2, roles: [[2.4, 3.6, "far", "Dư thời gian"]], ...staged(rallies[2], [[0, 0.7], [0.8, 1.5], [3.3, 3.0], [4.0, 3.5], [5.6, 4.9]], TOP) },

  { id: "hoi", say: "Vậy đánh đi đâu? Ba cách này mới gỡ được thế!", title: "3 CÁCH|GỠ THẾ BỊ ÉP", tint: 1, ...slow, rally: 3, ...staged(rallies[3], [[0, 0.5], [1.4, 1.25], [2.6, 1.5], [3.4, 1.8]], FACE) },

  { id: "r1", say: "Một, chặt chéo. Vung như sắp đánh thẳng, tới lúc chạm cầu thì xoay mặt vợt, cắt cầu qua góc kia.", title: "CHẶT CHÉO|XOAY MẶT VỢT", ...good(1), ...slow, rally: 3, roles: [[1.4, 2.9, "near", "Vung như thật", -190, 40]], ...staged(rallies[3], [[0, 0.7], [1.9, 1.2], [3.9, 1.48], [5.0, 1.51], [6.3, 1.85]], SWING) },
  { id: "r1b", join: true, say: "Họ chạy xa, mình lên lưới đón cầu cao, đẩy nhanh ra sau!", title: "CHẶT CHÉO|LÊN LƯỚI ĐẨY SÂU", ...good(1), labels: { side: -1, point: [-60, 150] }, rally: 3, ...staged(rallies[3], [[0, 1.45], [1.6, 2.75], [2.9, 3.85], [4.2, 4.95], [5.4, 6.1]], TOP) },

  { id: "r2", say: "Hai, đập điểm chéo. Đang lùi thì khó đập mạnh, nên đừng ráng sức, chỉ cần nhanh và trúng chỗ.", title: "ĐẬP ĐIỂM CHÉO|NHANH, TRÚNG CHỖ", ...good(2), ...slow, rally: 4, ...staged(rallies[4], [[0, 0.7], [2.2, 1.25], [4.9, 1.5], [6.6, 1.95]], SIDE) },
  { id: "r2b", join: true, say: "Họ phải đỡ ở tầm thấp. Mình lên bỏ nhỏ chéo, hoặc đẩy sâu!", title: "ĐẬP ĐIỂM CHÉO|GIÀNH LẠI THẾ", ...good(2), labels: { side: -1, point: [-60, 150] }, rally: 4, roles: [[1.0, 2.2, "far", "Đỡ thấp"]], ...staged(rallies[4], [[0, 1.4], [1.0, 2.05], [2.8, 3.55], [3.8, 4.5], [5.0, 5.6]], TOP) },

  { id: "r3", say: "Ba, ép thẳng vô người. Cầu tới ngay bụng, họ khó xoay vợt, chỉ đỡ nhẹ qua lưới. Mình lên chụp luôn!", title: "ÉP VÔ NGƯỜI|KHÓ TRẢ CẦU", ...good(3), rally: 5, roles: [[2.8, 5.0, "far", "Kẹt vợt!"]], ...staged(rallies[5], [[0, 0.5], [1.2, 1.5], [2.8, 2.05], [6.0, 3.6], [6.5, 4.02], [7.7, 5.2]], TOP) },

  { id: "outro", say: "Nhớ nha, bị ép góc này thì đánh chéo, hoặc ép vô người. Đừng cố đập thẳng!", title: "BỊ ÉP GÓC NÀY|NHỚ 3 CÁCH", tint: 1, ...slow, rally: 3, list: ["Chặt chéo", "Đập điểm chéo", "Ép vô người"], ...staged(rallies[3], [[0, 0.2], [2.2, 1.5], [5.8, 5.0]], END) },
];

export default {
  title: "Bị ép cầu cao sâu về góc choàng đầu", theme: "xanh-la", stepWord: "CÁCH", rallies, cuts,
  cover: { rally: 3, at: 1.5, title: ["BỊ ÉP GÓC", "CHOÀNG ĐẦU?"], badge: ["3", "CÁCH GỠ"], badgeLeft: true, point: false, quiet: true, cam: [[-0.9, 1.6, 0.2], [-1.32, 2.6, 5.2], 50] },
};
