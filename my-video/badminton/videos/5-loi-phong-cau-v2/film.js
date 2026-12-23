/** Bản 2, lời thoại nói rõ nguyên nhân và cách sửa. 5 lỗi phông cầu người mới hay mắc: mỗi lỗi một pha sai (-1) rồi một pha sửa (+1). Cách viết: .agents/skills/badminton-tiktok/references/film-format.md */
import { beat, longer } from "../../lib/film-kit.js";

const feed = { who: "far", t: -0.35, kind: "over", at: [0, -4.2], apex: 3.6 }; // đối thủ phông sang trước khi vào cảnh
const farIdle = [[-1.6, 0, -4], [0.8, 0, -3.8]];

const base = [
  { id: "sai-cham-thap", duration: 5.2,
    shots: [feed, { who: "near", t: 1.35, kind: "lift", side: 1, at: [0.6, 5.0], apex: 3.6, name: "Chạm quá thấp" },
      { who: "far", t: 3.15, kind: "over", at: [0.3, -3.2], name: "Bị đập", key: true, sag: 0.1, drag: 2.2 }, { t: 3.6, land: [-1.6, 4.2] }],
    near: [[-1.6, 0.2, 3.9], [3.0, 0.4, 4.6], [6, 0.2, 4.2]], far: [...farIdle, [4.7, 0.2, -3.4]],
    miss: { who: "near", t: 3.75, kind: "lift", side: -1, at: [-0.1, 4.5] } },
  { id: "dung-cham-cao", duration: 4.4,
    shots: [feed, { who: "near", t: 1.3, kind: "over", at: [0.5, 4.75], apex: 3.45, name: "Cầu đi sâu", key: true }, { t: 2.7, land: [-1.9, -6.1] }],
    near: [[-1.6, 0.2, 4.0], [2.6, 0.2, 3.9], [5.5, 0.1, 3.7]], far: [...farIdle, [2.0, -0.5, -4.4]],
    miss: { who: "far", t: 2.85, kind: "lift", side: 1, at: [-0.9, -4.7] } },
  { id: "sai-phong-ngan", duration: 4.5,
    shots: [feed, { who: "near", t: 1.2, kind: "over", at: [-0.5, 4.6], apex: 3.7 },
      { who: "far", t: 2.5, kind: "over", at: [-0.4, -2.9], name: "Bị đập", key: true, sag: 0.1, drag: 2.2 }, { t: 2.95, land: [1.7, 3.9] }],
    near: [[-1.6, 0, 3.9], [2.4, 0, 4.0], [5.5, 0.1, 3.9]], far: [...farIdle, [4.1, -0.2, -3.2]],
    miss: { who: "near", t: 3.1, kind: "lift", side: 1, at: [0.45, 4.0] } },
  { id: "dung-phong-sau", duration: 4.4,
    shots: [feed, { who: "near", t: 1.3, kind: "over", at: [-0.5, 4.7], apex: 3.45, name: "Sát vạch cuối", key: true }, { t: 2.75, land: [0.9, -6.35] }],
    near: [[-1.6, 0, 3.9], [2.6, 0, 3.8], [5.5, 0, 3.7]], far: [...farIdle, [2.1, 0.1, -4.5]],
    miss: { who: "far", t: 2.9, kind: "lift", side: -1, at: [0.2, -4.9] } },
  { id: "sai-phong-thap", duration: 4.2,
    shots: [feed, { who: "near", t: 1.25, kind: "over", at: [0.5, 4.6], apex: 3.05 },
      { who: "far", t: 2.15, kind: "over", at: [0.6, -2.9], name: "Bị chặn", key: true, sag: 0.1, drag: 2.2 }, { t: 2.6, land: [-1.7, 3.6] }],
    near: [[-1.6, 0.1, 3.9], [2.35, 0.3, 4.3], [5.5, 0.1, 4]], far: [[-1.6, 0, -4], [1.0, 0.3, -3.5], [3.7, 0.4, -3.2]],
    miss: { who: "near", t: 2.85, kind: "lift", side: -1, at: [-0.1, 4.1] } },
  { id: "dung-phong-cao", duration: 4.5,
    shots: [feed, { who: "near", t: 1.3, kind: "over", at: [0.5, 4.7], apex: 3.9, name: "Vồng cao", key: true }, { t: 2.85, land: [1.5, -6.2] }],
    near: [[-1.6, 0.1, 3.9], [2.6, 0.2, 3.8], [5.5, 0.1, 3.7]], far: [...farIdle, [2.2, 0.4, -4.4]],
    miss: { who: "far", t: 3.0, kind: "lift", side: -1, at: [0.7, -4.8] } },
  { id: "sai-mot-goc", duration: 4.7,
    shots: [feed, { who: "near", t: 1.2, kind: "over", at: [0.8, 4.7], apex: 3.8 },
      { who: "far", t: 2.6, kind: "over", at: [-1.5, -4.4], name: "Đập chéo", key: true, sag: 0.1, drag: 2.2 }, { t: 3.1, land: [2.1, 4.1] }],
    near: [[-1.6, 0.3, 3.9], [2.4, 0.3, 4.0], [5.5, 0.3, 3.9]], far: [[-1.6, 0, -4], [1.2, -1.2, -4.1], [4.2, -0.9, -4.1]],
    miss: { who: "near", t: 3.25, kind: "lift", side: 1, at: [0.6, 4.0] } },
  { id: "dung-doi-goc", duration: 4.4,
    shots: [feed, { who: "near", t: 1.3, kind: "over", at: [0.6, 4.7], apex: 3.4, name: "Trái tay", key: true }, { t: 2.7, land: [2.1, -6.0] }],
    near: [[-1.6, 0.3, 3.9], [2.6, 0.3, 3.8], [5.5, 0.2, 3.7]], far: [[-1.6, 0, -4], [1.2, -0.7, -4.1], [2.1, 0.1, -4.4]],
    miss: { who: "far", t: 2.85, kind: "lift", side: -1, at: [0.6, -4.7] } },
  { id: "sai-dung-nhin", duration: 5.2,
    shots: [feed, { who: "near", t: 1.2, kind: "over", at: [-0.6, 4.9], apex: 4.0 },
      { who: "far", t: 2.6, kind: "over", at: [0.2, -5.0], apex: 2.95, name: "Bỏ nhỏ", key: true, bend: 0.62, drag: 1.6 }, { t: 3.65, land: [1.4, 1.2] }],
    near: [[-1.6, 0, 4], [2.4, -0.6, 4.8], [3.0, -0.5, 4.7], [5.5, 0, 4.0]], far: [...farIdle, [4.2, 0.1, -4.2]],
    miss: { who: "near", t: 3.9, kind: "lift", side: 1, at: [-0.1, 4.2] } },
  { id: "dung-ve-giua", duration: 5.3,
    shots: [feed, { who: "near", t: 1.0, kind: "over", at: [-0.6, 4.7], apex: 4.0, name: "Phông" },
      { who: "far", t: 2.4, kind: "over", at: [0.2, -5.0], apex: 2.95, bend: 0.62, drag: 1.6 },
      { who: "near", t: 3.5, kind: "net", side: 1, at: [0.6, 2.2], apex: 2.0, name: "Kịp bỏ nhỏ", key: true, bend: 0.5, drag: 0.5 }, { t: 4.35, land: [-1.2, -0.95] }],
    near: [[-1.6, 0, 4], [2.3, 0.1, 3.1], [4.7, 0.5, 2.4], [6, 0.3, 2.6]], far: [...farIdle, [3.6, 0.1, -4.2]],
    miss: { who: "far", t: 4.6, kind: "lift", side: 1, at: [-0.1, -3.6] } },
];

// 0-9: pha gốc (sai, đúng xen kẽ). 10-19: cùng pha đó, thêm một lượt đánh qua lại phía trước cho cảnh có lời dài.
const rallies = [...base, ...base.map((r) => longer(r))];

// Góc máy: sau lưng mình lệch phải / lệch trái / thấp để thấy cầu đập xuống sân mình
const RIGHT = [[[1.4, 3.7, 11.4], [0, 1.5, -0.3], 49], [[1.4, 3.7, 11.2], [0.1, 1.4, -1.2], 46]];
const LEFT = [[[-3.0, 2.9, 11.0], [0, 1.5, 0], 49], [[-2.9, 3.0, 10.8], [0.2, 1.4, -1], 46]];
const LOW = [[[2.9, 2.4, 11.4], [0.2, 1.3, 0.6], 50], [[2.9, 2.2, 10.9], [0.5, 1.2, 1.0], 48]];
const MIDR = [[[1.7, 2.6, 11.8], [0.2, 1.2, 0.6], 51], [[1.7, 2.5, 11.5], [0.3, 1.0, 0.8], 50]]; // người bên trái, cầu rơi bên phải
const MIDL = [[[-1.7, 2.6, 11.8], [-0.2, 1.2, 0.6], 51], [[-1.7, 2.5, 11.5], [-0.3, 1.0, 0.8], 50]];

const TV = [[[0, 7.4, 13.6], [0, 1.6, -0.6], 48], [[0.2, 7.2, 13.2], [0.2, 1.5, -0.4], 46]]; // nhìn cao như truyền hình
const wrong = { pointText: "-1", gapText: "Bỏ trống" }, right = { gapText: "Vào đây" };

/** Cảnh n dài đúng `giây` cho khớp lời đọc. */
const play = (n, cams, seconds) => ({ rally: n, ...beat(rallies[n], cams, seconds) });

const cuts = [
  // Mở đầu: nỗi bực quen thuộc, bác lý do "tay yếu", rồi hé lỗi số năm
  { id: "hook", say: "Phông hết sức mà cầu vẫn rơi giữa sân, rồi ăn đập? Đừng vội đổ tại tay yếu!",
    rally: 2, length: 1.5, titles: [[0, "PHÔNG HẾT SỨC|VẪN BỊ ĐẬP?"]], tint: 1, quiet: true,
    clock: [[0, 2.27], [0.6, 2.45], [1.15, 2.54], [1.5, 2.64]], cam: [[0, [1.4, 0.8, 0.6], [-0.3, 2.45, -2.6], 64], [1.5, [1.3, 0.8, 0.5], [-0.3, 2.5, -2.5], 62]] },
  { id: "hook-b", rally: 2, length: 3.7, join: true, point: true, tint: 1, pointText: "-1", labels: { side: -1 }, title: "PHÔNG HẾT SỨC|VẪN BỊ ĐẬP?",
    clock: [[0, 2.6], [0.7, 2.95], [2.0, 3.5], [3.7, 4.6]], cam: [[0, ...LOW[0]], [0.9, ...LOW[1]], [3.7, [2.7, 2.1, 10.6], [0.5, 1.2, 1.0], 47]] },
  { id: "tease", say: "Thường là do một trong năm lỗi này. Mà dính lỗi số năm thì phông đẹp mấy cũng mất điểm!", point: true, pointText: "-1", tint: 1, title: "5 LỖI|PHÔNG CẦU", ...play(8, TV, 5.2) },

  { id: "s1", labels: { side: -1, first: [-230, -70, 0.35], gap: [-40, -150], last: [-60, -150] }, step: 1, title: "CHỜ CẦU RƠI|MỚI ĐÁNH", say: "Một: đợi cầu rơi xuống thấp mới đánh. Tay co lại, hết đà vung, cầu lơ lửng cho họ đập.", ...wrong, rally: 10, length: 6.2, // quay chậm lúc chạm cầu thấp cho kịp thấy
    clock: [[0, 2.0], [1.75, 4.05], [2.45, 4.3], [3.1, 4.8], [4.0, 5.87], [4.5, 6.07], [4.85, 6.4], [6.2, 7.6]], cam: [[0, ...MIDL[0]], [4.5, ...MIDL[0]], [4.97, ...MIDL[1]], [6.2, ...MIDL[1]]] },
  { id: "d1", labels: { side: -1, gap: [-220, 100], last: [-220, 100] }, step: 1, title: "SỬA: LÙI SỚM|ĐÁNH TRÊN CAO", say: "Sửa: thấy cầu bay lên là lùi ngay, xoay ngang người, chạm cầu ở trên cao, hơi trước mặt.", ...right, ...play(11, RIGHT, 5.3) },
  { id: "s2", labels: { gap: [60, -150], last: [60, -150] }, step: 2, title: "GỒNG CỨNG TAY|CẦU RƠI NGẮN", say: "Hai: gồng cứng cả cánh tay. Tưởng là mạnh, mà cầu rơi giữa sân, mời họ đập!", ...wrong, ...play(12, MIDR, 5.8) },
  { id: "d2", labels: { gap: [-110, 140], last: [-110, 140] }, step: 2, title: "SỬA: THẢ LỎNG|CHẠM MỚI SIẾT", say: "Sửa: thả lỏng tay, tới lúc chạm cầu mới siết cán vợt. Nghe tiếng bốp thật giòn là đúng!", ...right, ...play(13, LEFT, 5.7) },
  { id: "s3", labels: { side: -1, gap: [-40, -150], last: [-60, -150] }, step: 3, title: "PHÔNG THẤP|BỊ CHẶN", say: "Ba: phông thấp quá. Cầu chưa kịp qua đầu, họ đã nhảy lên chặn mất.", ...wrong, ...play(14, MIDL, 4.9) },
  { id: "d3", labels: { gap: [200, 120], last: [200, 120] }, step: 3, title: "SỬA: ĐÁNH|VỒNG LÊN CAO", say: "Sửa: hơi ngửa mặt vợt, đánh vồng lên cao. Cầu càng cao, bạn càng có thời gian về chỗ.", ...right, ...play(15, RIGHT, 6.3) },
  { id: "s4", labels: { gap: [40, -150], last: [60, -150] }, step: 4, title: "PHÔNG MÃI|MỘT GÓC", say: "Bốn: lần nào cũng phông một góc. Vài quả là họ bắt bài, đứng chờ sẵn ở đó!", ...wrong, ...play(16, LOW, 5.6) },
  { id: "d4", labels: { gap: [200, 120], last: [200, 120] }, step: 4, title: "SỬA: NHẮM|GÓC TRÁI TAY", say: "Sửa: đổi góc liên tục. Chưa biết đánh đâu, cứ nhắm góc trái tay của họ.", ...right, ...play(17, RIGHT, 5.0) },
  { id: "s5", labels: { gap: [80, 150], last: [80, 150] }, step: 5, title: "PHÔNG XONG|ĐỨNG NGẮM", say: "Và lỗi số năm: phông xong, đứng ngắm! Cầu bay đẹp lắm, nhưng họ bỏ nhỏ một cái là bạn chạy không kịp.", ...wrong, ...play(18, MIDR, 6.7) },
  { id: "d5", labels: { side: -1, gap: [-140, 160], last: [-140, 160] }, step: 5, title: "SỬA: VỀ NGAY|GIỮA SÂN", say: "Sửa: đánh xong là về giữa sân ngay. Họ bỏ nhỏ? Giờ tới lượt bạn chờ sẵn!", ...right, ...play(19, RIGHT, 6.4) },

  { id: "outro", say: "Lưu lại, buổi tới chọn đúng một lỗi để sửa thôi nhé! Bạn đang dính lỗi số mấy? Bình luận cho mình biết!",
    rally: 3, length: 7.2, title: "LƯU LẠI|SỬA TỪNG LỖI", list: ["Chờ cầu rơi mới đánh", "Gồng cứng tay", "Phông quá thấp", "Phông mãi một góc", "Phông xong đứng ngắm"], ask: "Bạn dính lỗi số mấy?",
    clock: [[0, 0.1], [7.2, 4.9]], cam: [[0, [1.0, 3.2, 12.6], [-0.2, 3.0, -0.4], 54], [7.2, [0.8, 3.1, 12.2], [-0.2, 3.0, -0.5], 54]] },
];

export default {
  title: "5 lỗi phông cầu người mới hay mắc", stepWord: "LỖI", rallies, cuts,
  cover: { rally: 2, at: 3.09, title: ["5 LỖI SAI", "PHÔNG CẦU"], badge: ["NGƯỜI", "MỚI"], pointText: "-1", cam: [[2.6, 1.6, 9.9], [0.75, 1.3, 2.6], 48] },
};
