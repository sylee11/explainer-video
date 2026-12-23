/** 5 kiểu người đi đánh cầu lông kiểu gì cũng gặp (hài). Cam = mình, xanh = kiểu người mình gặp. Cách viết: .agents/skills/badminton-tiktok/references/film-format.md */
import { beat } from "../../lib/film-kit.js";

const feed = { who: "far", t: -0.35, kind: "over", at: [0, -4.2], apex: 3.6 };
const farIdle = [[-1.6, 0, -4], [0.8, 0, -3.8]];
const SMASH = { sag: 0.25, drag: 2.2 };

const rallies = [
  { id: "thanh-dap", duration: 7.0, // cao cũng đập, xa cũng đập, cuối sân vẫn đập
    shots: [{ who: "near", t: -0.2, kind: "lift", side: 1, at: [0, 3.8], apex: 3.7 },
      { who: "far", t: 1.2, kind: "over", at: [0.2, -3.6], ...SMASH }, { who: "near", t: 1.75, kind: "lift", side: 1, at: [0.4, 3.9], apex: 3.7 },
      { who: "far", t: 3.2, kind: "over", at: [-0.2, -4.2], ...SMASH }, { who: "near", t: 3.75, kind: "lift", side: 1, at: [0, 4.0], apex: 3.8 },
      { who: "far", t: 5.25, kind: "over", at: [0.1, -4.8], name: "Vẫn đập!", key: true, ...SMASH }, { t: 5.8, land: [1.8, 4.0] }],
    near: [[-1.6, 0, 3.8], [6.9, 0.2, 3.9]], far: [[-1.6, 0, -3.6], [6.9, 0.1, -4.2]],
    miss: { who: "near", t: 5.95, kind: "lift", side: 1, at: [0.4, 4.0] } },
  { id: "tuong-dai", duration: 6.2, // tay trả cầu, chân không rời chỗ
    shots: [{ ...feed, at: [0, -4.0], kind: "lift", side: 1 }, { who: "near", t: 1.2, kind: "over", at: [0.4, 4.6], apex: 3.4 },
      { who: "far", t: 2.6, kind: "lift", side: 1, at: [0, -4.0], apex: 3.6 },
      { who: "near", t: 4.0, kind: "over", at: [-0.4, 4.3], apex: 2.95, name: "Đứng nhìn", key: true, bend: 0.62, drag: 1.6 }, { t: 5.05, land: [1.6, -1.3] }],
    near: [[-1.6, 0, 3.9], [2.5, 0, 3.9], [5.4, -0.1, 3.7], [7, 0, 3.6]], far: [[-1.6, 0, -4], [1.2, 0, -4], [4.0, 0, -4], [7, 0, -4]] },
  { id: "vua-bo-nho", duration: 9.8,
    shots: [feed, { who: "near", t: 1.1, kind: "over", at: [0.3, 4.6], apex: 3.5 },
      { who: "far", t: 2.45, kind: "over", at: [0.2, -4.9], apex: 2.95, bend: 0.62, drag: 1.6 },
      { who: "near", t: 3.6, kind: "lift", side: 1, at: [0.5, 2.7], apex: 3.6 },
      { who: "far", t: 5.05, kind: "over", at: [-0.2, -4.8], apex: 2.95, name: "Lại bỏ nhỏ", key: true, bend: 0.62, drag: 1.6 }, { t: 6.1, land: [-1.5, 1.3] }],
    near: [[-1.6, 0.1, 3.9], [2.35, 0.3, 3.6], [5.0, 0.4, 3.3], [6.9, 0, 3.1], [8.0, 0.5, 4.2], [9.1, -0.3, 3.3], [10.2, 0.2, 4.0]], far: [...farIdle, [3.8, 0, -4.4], [6.6, 0, -4.2], [8.2, 0.4, -4.0], [9.8, 0, -4.1]],
    miss: { who: "near", t: 6.35, kind: "lift", side: -1, at: [0.1, 3.1] } },
  { id: "ho-ngoai", duration: 4.2, // cầu rơi trong sân rõ ràng
    shots: [feed, { who: "near", t: 1.4, kind: "over", at: [-0.3, 3.7], name: "Trong mà?", key: true, sag: 0.1, drag: 2.2 }, { t: 1.9, land: [1.5, -4.0] }],
    near: [[-1.6, 0, 3.6], [2.7, -0.1, 3.6], [5, 0, 3.6]], far: [[-1.6, 0, -4], [0.9, -0.5, -4.1], [4.5, -0.9, -4.2]] }, // đứng nhìn rồi phán
  { id: "ho-trong", duration: 4.6, // cầu của họ sát mép vạch
    shots: [feed, { who: "near", t: 1.2, kind: "over", at: [-0.5, 4.6], apex: 3.6 },
      { who: "far", t: 2.5, kind: "over", at: [-0.2, -2.9], name: "Sát vạch", key: true, sag: 0.1, drag: 2.2 }, { t: 2.95, land: [2.5, 3.7] }],
    near: [[-1.6, 0, 3.9], [2.4, 0.1, 4.0], [5.5, 0.1, 3.9]], far: [...farIdle, [4.1, -0.1, -3.2]],
    miss: { who: "near", t: 3.1, kind: "lift", side: 1, at: [0.5, 4.0] } },
  { id: "cao-thu", duration: 7.4, // phông hiền lành, rồi đập
    shots: [feed, { who: "near", t: 1.1, kind: "over", at: [0.2, 4.6], apex: 3.6 }, { who: "far", t: 2.5, kind: "over", at: [0.1, -4.6], apex: 3.6 },
      { who: "near", t: 3.9, kind: "over", at: [0, 4.6], apex: 3.7 },
      { who: "far", t: 5.25, kind: "over", at: [0, -3.0], name: "Bốp!", key: true, sag: 0.1, drag: 2.2 }, { t: 5.7, land: [1.7, 3.8] }],
    near: [[-1.6, 0, 3.9], [2.5, 0, 3.9], [5.1, 0.1, 4.0], [8, 0.1, 3.9]], far: [...farIdle, [3.8, 0, -3.8], [6.9, 0, -3.2]],
    miss: { who: "near", t: 5.85, kind: "lift", side: 1, at: [0.5, 4.0] } },
];

// Góc máy
const RIGHT = [[[1.4, 3.7, 11.4], [0, 1.5, -0.3], 49], [[1.4, 3.7, 11.2], [0.1, 1.4, -1.2], 46]];
const LOW = [[[2.9, 2.4, 11.4], [0.2, 1.3, 0.6], 50], [[2.9, 2.2, 10.9], [0.5, 1.2, 1.0], 48]];
const MIDR = [[[1.7, 2.6, 11.8], [0.2, 1.2, 0.6], 51], [[1.7, 2.5, 11.5], [0.3, 1.0, 0.8], 50]];
const MIDL = [[[-1.7, 2.6, 11.8], [-0.2, 1.2, 0.6], 51], [[-1.7, 2.5, 11.5], [-0.3, 1.0, 0.8], 50]];
const WIDE = [[[2.4, 2.6, 12.2], [0.5, 1.2, 0.6], 52], [[2.4, 2.5, 11.8], [0.7, 1.1, 1.0], 50]];
const TV = [[[0, 7.4, 13.6], [0, 1.6, -0.6], 48], [[0.2, 7.0, 12.6], [0.2, 1.2, -1.2], 43]];

/** Cảnh n dài đúng `giây` cho khớp lời đọc. */
const play = (n, cams, seconds) => ({ rally: n, ...beat(rallies[n], cams, seconds) });
const lose = { pointText: "-1", gapText: "Bỏ trống" };

const cuts = [
  { id: "hook", say: "Đi đánh cầu lông, kiểu gì bạn cũng gặp năm người này. Người số năm trông hiền nhất, mà đáng sợ nhất!",
    rally: 5, length: 1.4, titles: [[0, "5 KIỂU NGƯỜI|Ở SÂN CẦU"]], tint: 1, quiet: true,
    clock: [[0, 5.02], [0.55, 5.2], [1.05, 5.29], [1.4, 5.39]], cam: [[0, [-1.4, 0.8, 0.6], [0.2, 2.45, -2.7], 64], [1.4, [-1.3, 0.8, 0.5], [0.2, 2.5, -2.6], 62]] },
  { id: "hook-b", rally: 5, length: 1.7, join: true, point: true, pointText: "-1", tint: 1, labels: { side: -1 }, title: "5 KIỂU NGƯỜI|Ở SÂN CẦU",
    clock: [[0, 5.35], [0.6, 5.7], [1.7, 6.5]], cam: [[0, ...LOW[0]], [0.7, ...LOW[1]], [1.7, ...LOW[1]]] },
  { id: "hook-c", rally: 2, length: 3.2, join: true, tint: 1, title: "SỐ 5 TRÔNG HIỀN|MÀ ĐÁNG SỢ!", clock: [[0, 0.2], [3.2, 3.6]], cam: [[0, ...TV[0]], [3.2, ...TV[1]]] },

  { id: "k1", step: 1, title: "THÁNH ĐẬP|CẦU NÀO CŨNG ĐẬP", say: "Một: thánh đập. Cầu cao cũng đập, cầu xa cũng đập, đứng tận cuối sân, vẫn đập!", ...lose, gapText: "Tới nữa!", labels: { gap: [60, -150], last: [60, -150] }, ...play(0, MIDR, 5.8) },
  { id: "k2", step: 2, title: "TƯỢNG ĐÀI|ĐỨNG YÊN MỘT CHỖ", say: "Hai: tượng đài. Tay nhanh như chớp, còn chân thì, để quên ở nhà.", gapText: "Cách 2 bước", labels: { gap: [60, 170], last: [100, 170] }, ...play(1, RIGHT, 5.3) },
  { id: "k3", step: 3, title: "VUA BỎ NHỎ|CHẠY MỆT NGHỈ", say: "Ba: vua bỏ nhỏ. Vừa phông xong, bỏ nhỏ. Chạy lên kịp, lại bỏ nhỏ tiếp! Đánh một trận mà như đi chạy bộ.", ...lose, labels: { side: -1, gap: [-80, 150], last: [-80, 150] }, ...play(2, MIDL, 9.1) },
  { id: "k4", step: 4, title: "TRỌNG TÀI|TỰ PHONG", say: "Bốn: trọng tài tự phong. Cầu rơi trong sân rõ ràng, vẫn tỉnh bơ hô: ngoài!", gapText: "Trong sân", pointText: "NGOÀI!", labels: { gap: [60, 150], last: [60, 150] }, ...play(3, TV, 5.6) },
  { id: "k4b", step: 4, title: "CẦU CỦA HỌ|THÌ LẠI KHÁC", say: "Còn cầu của họ, sát mép vạch? Trong, chứ sao không!", gapText: "Sát vạch", pointText: "TRONG!", labels: { side: -1, gap: [-60, -150], last: [-60, -150] }, ...play(4, WIDE, 4.0) },
  { id: "k5", step: 5, title: "“LÂU RỒI|KHÔNG ĐÁNH”", say: "Và người số năm: Lâu lắm rồi không cầm vợt, nhẹ tay thôi nha!", rally: 5, length: 4.2, labels: { gap: [60, -150], last: [60, -150] },
    clock: [[0, 0], [4.2, 4.2]], cam: [[0, [1.4, 3.7, 11.9], [0, 1.4, -0.3], 51], [4.2, [1.4, 3.7, 11.9], [0.1, 1.3, -0.5], 49]] },
  { id: "k5b", say: "Rồi, bốp! Hỏi ra mới biết, hồi xưa toàn đi đánh giải!", rally: 5, length: 1.2, title: "RỒI...|BỐP!", tint: 1, quiet: true,
    clock: [[0, 4.95], [0.5, 5.18], [0.9, 5.27], [1.2, 5.38]], cam: [[0, [-1.4, 0.8, 0.6], [0.2, 2.45, -2.7], 64], [1.2, [-1.25, 0.8, 0.4], [0.2, 2.5, -2.6], 58]] },
  { id: "k5c", step: 5, join: true, title: "CAO THỦ|GIẤU NGHỀ", ...lose, rally: 5, length: 3.4, labels: { gap: [60, -150], last: [60, -150] },
    clock: [[0, 5.34], [0.7, 5.7], [3.4, 7.2]], cam: [[0, ...LOW[0]], [0.8, ...LOW[1]], [3.4, ...LOW[1]]] },

  { id: "outro", say: "Bạn là kiểu số mấy? Gửi ngay cho đứa bạn giống y chang trong này!",
    rally: 1, length: 4.8, title: "BẠN LÀ|KIỂU SỐ MẤY?", list: ["Thánh đập", "Tượng đài", "Vua bỏ nhỏ", "Trọng tài tự phong", "Cao thủ giấu nghề"], ask: "Tag đứa bạn vào đây!",
    clock: [[0, 0.1], [4.8, 4.4]], cam: [[0, [1.0, 3.2, 12.6], [-0.2, 3.0, -0.4], 54], [4.8, [0.8, 3.1, 12.2], [-0.2, 3.0, -0.5], 54]] },
];

export default {
  title: "5 kiểu người đi đánh cầu lông", stepWord: "KIỂU", rallies, cuts,
  cover: { rally: 3, at: 2.06, title: ["5 KIỂU NGƯỜI", "Ở SÂN CẦU"], badge: ["GẶP LÀ", "BIẾT"], pointText: "NGOÀI!", cam: [[-0.5, 1.9, -0.25], [0.3, 1.72, -4.2], 80] },
};
