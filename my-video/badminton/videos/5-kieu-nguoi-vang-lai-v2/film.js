/** 5 kiểu đồng đội khi đi vãng lai (hài, bản v2: có diễn xuất và thanh độ bực). Cam = mình, vàng = người xếp chung đội, xanh = đối thủ. Cách viết: .agents/skills/badminton-tiktok/references/film-format.md */
const SMASH = { sag: 0.26, drag: 2.2 };
const DUO = { far: [[-1.6, 1.0, -4.1], [8.5, 1.0, -4.0]], far2: [[-1.6, -1.2, -3.0], [8.5, -1.2, -3.0]] };

const rallies = [
  { id: "bung-keo", duration: 8.4, // thiếu một người thì sân vẫn đánh 2-2 bình thường
    shots: [{ who: "far", t: -0.35, kind: "over", at: [1.0, -4.3], apex: 3.1 }, { who: "near2", t: 1.05, kind: "lift", side: 1, at: [1.6, 3.8], apex: 3.2 },
      { who: "far2", t: 2.45, kind: "over", at: [-1.2, -4.0], apex: 3.1 }, { who: "near", t: 3.85, kind: "lift", side: -1, at: [-1.5, 3.8], apex: 3.2 },
      { who: "far", t: 5.25, kind: "over", at: [0.9, -4.2], apex: 3.1 }, { who: "near2", t: 6.65, kind: "lift", side: 1, at: [1.6, 3.8], name: "Vẫn đánh", key: true, apex: 3.2 }, { t: 8.0, land: [-1.2, -4.6] }],
    near: [[-1.6, -1.2, 3.8], [2.6, -1.2, 3.8], [5.0, -1.2, 3.8], [9, -1.2, 3.8]], near2: [[-1.6, 1.3, 3.9], [2.6, 1.3, 3.9], [5.2, 1.3, 3.9], [9, 1.3, 3.9]],
    far: [[-1.6, 1.0, -4.2], [2.5, 1.0, -4.0], [4.1, 1.0, -4.0], [9, 0.9, -4.0]], far2: [[-1.6, -1.2, -3.2], [1.3, -1.2, -3.8], [3.7, -0.4, -3.2], [9, -0.4, -3.1]] },
  { id: "khai-khong", duration: 6.8, // phông tới tận mặt vẫn vung hụt
    shots: [{ who: "near", t: -0.35, kind: "lift", side: 1, at: [-1.3, 3.8], apex: 3.25 }, { who: "far", t: 1.1, kind: "over", at: [1.0, -4.3], apex: 3.25 },
      { who: "near", t: 2.5, kind: "over", at: [-1.3, 4.4], apex: 3.25 }, { who: "far", t: 3.9, kind: "over", at: [0.9, -4.3], name: "Tận mặt", key: true, apex: 3.25 }, { t: 5.25, land: [1.75, 4.3] }],
    near: [[-1.6, -1.3, 3.9], [3.6, -1.3, 3.9], [7.4, -1.2, 3.9]], near2: [[-1.6, 1.3, 3.8], [3.7, 1.3, 3.8], [7.4, 1.2, 3.8]],
    far: [[-1.6, 1.0, -4.1], [7.4, 1.0, -4.0]], far2: [[-1.6, -0.6, -3.0], [8.5, -0.6, -3.0]],
    miss: { who: "near2", t: 4.92, kind: "over", at: [1.4, 4.3] } },
  { id: "xin-loi-1", duration: 3.4, out: true, // đập ra ngoài bên trái
    shots: [{ who: "far", t: -0.35, kind: "over", at: [1.0, -4.3], apex: 3.25 }, { who: "near2", t: 1.1, kind: "over", at: [0.9, 4.2], name: "Ra ngoài", key: true, sag: 0.2, drag: 2.0 }, { t: 1.75, land: [-3.6, -3.6] }],
    near: [[-1.6, -1.3, 3.6], [4, -1.3, 3.6]], near2: [[-1.6, 1.1, 3.8], [2.4, 1.1, 3.8], [4, 1.1, 3.8]], ...DUO },
  { id: "xin-loi-2", duration: 5.0, out: true, // phông dài quá vạch cuối
    shots: [{ who: "far", t: -0.35, kind: "over", at: [1.0, -4.3], apex: 3.25 }, { who: "near2", t: 1.1, kind: "over", at: [1.0, 4.3], name: "Lại ra ngoài", key: true, apex: 3.35 }, { t: 2.5, land: [-0.2, -7.4] }],
    near: [[-1.6, -1.3, 3.6], [5.6, -1.3, 3.6]], near2: [[-1.6, 1.1, 3.8], [2.6, 1.1, 3.8], [5.6, 1.0, 3.8]], ...DUO },
  { id: "thay-day", duration: 6.8, // "thầy" vung mẫu giữa pha cầu, cầu rơi ngay sau lưng
    shots: [{ who: "near", t: -0.35, kind: "lift", side: 1, at: [-1.4, 3.8], apex: 3.25 }, { who: "far", t: 1.1, kind: "over", at: [-0.6, -4.3], apex: 3.2 },
      { who: "near", t: 2.5, kind: "over", at: [-1.4, 4.4], apex: 3.25 }, { who: "far", t: 3.9, kind: "over", at: [-0.6, -4.3], name: "Sau lưng", key: true, apex: 3.2 }, { t: 5.3, land: [1.4, 4.7] }],
    near: [[-1.6, -1.4, 3.9], [3.6, -1.4, 3.9], [7.4, -1.3, 3.9]], near2: [[-1.6, 1.0, 3.1], [3.6, 1.0, 3.1], [7.4, 1.0, 3.1]],
    far: [[-1.6, -0.6, -4.1], [7.4, -0.6, -4.0]], far2: [[-1.6, -2.4, -3.0], [8.5, -2.4, -3.0]],
    miss: [{ who: "near2", t: 1.6, kind: "over", at: [1.0, 3.3] }, { who: "near2", t: 3.4, kind: "over", at: [1.0, 3.3] }] },
  // vàng vung hụt; ba lần rơi ở ba chỗ khác nhau
  ...[[1.75, 4.3], [0.95, 4.35], [1.8, 4.2]].map((land, k) => ({ id: `do-loi-${k + 1}`, duration: 5.4,
    shots: [{ who: "far", t: 0.35, kind: "over", at: [-0.5 + k * 0.1, -4.3], name: "Hụt", key: true, apex: 3.2 }, { t: 1.75, land }],
    near: [[-1.6, -1.35, 3.9], [6, -1.3, 3.9]], near2: [[-1.6, 1.25, 3.8], [0.2, 1.25, 3.8], [2.7, 1.2, 3.8], [6, 1.2, 3.8]], far: [[-1.6, -0.5, -4.1], [6, -0.4, -4.0]], far2: [[-1.6, -2.4, -3.0], [6, -2.4, -3.0]],
    miss: { who: "near2", t: 1.45, kind: "over", at: [1.3, 4.2] } })),
];

// Góc máy cao để thấy cả đồng đội và chỗ trống
const DEEP = [[[0.2, 5.8, 13.6], [0.1, 0.5, 0.4], 51], [[0.3, 5.6, 13.2], [0.2, 0.35, 0.6], 50]];
const FAR = [[[0.4, 5.6, 13.0], [-0.3, 1.0, -0.6], 51], [[0.4, 5.6, 12.6], [-0.4, 0.9, -0.9], 50]];

/** Diễn đều cả pha cầu trong đúng `giây`: [giây cảnh] kéo từ `a` tới `b` của pha cầu. */
const run = (n, [w, z], a, b, seconds) => ({ rally: n, length: seconds, clock: [[0, a], [seconds, b]], cam: [[0, ...w], [seconds, ...z]] });
const SPOT = [-3.75, 3.7], UNDER = [0, 100]; // chỗ trống trên hàng ghế chờ
const SOLO = [[[0.2, 5.4, 13.0], [0.1, 0.65, 0.3], 51], [[0.3, 5.2, 12.6], [0.2, 0.55, 0.4], 50]];

const WIDE = [[[-0.2, 7.6, 14.0], [-1.25, 0.95, 0.9], 54], [[-0.3, 7.4, 13.7], [-1.3, 0.9, 1.0], 54]]; // thấy cả sân và ghế chờ bên trái

// Cận hai người mình để thấy mặt lúc phản ứng
const TWO = [[0.2, 3.0, 11.7], [0.2, 1.65, 3.4], 53], MID = [[0.3, 4.3, 11.8], [-0.1, 1.2, 0.6], 51];

const cuts = [
  { id: "hook", say: "Vung hụt, xong quay sang trách mình? Đi vãng lai, gặp năm kiểu đồng đội này, là muốn nghỉ chơi!", rally: 5, titles: [[0, "NÓ ĐÁNH HỤT|MÌNH BỊ LA?"], [2.4, "5 KIỂU ĐỒNG ĐỘI|MUỐN NGHỈ CHƠI"]], tint: 1, point: true, pointText: "-1", labels: { side: -1, point: [-130, 60] },
    look: [[0.75, 3.2, "near2", "near"], [1.5, 4.9, "near", "cam"]], aim: [[0.75, 2.9, "near2", "near"]], roles: [[0.85, 2.9, "near2", "Sao không đỡ?!", 20, -10], [3.0, 4.7, "near", "Ơ...?", 154, 0]], fume: [[2.0, 6.2, "near", 0.9]],
    length: 6.0, clock: [[0, 1.15], [0.28, 1.45], [0.62, 1.75], [6.0, 5.0]], cam: [[0, ...TWO], [6.0, [0.2, 2.9, 11.2], [0.2, 1.62, 3.4], 52]] },
  { id: "hook2", say: "Riêng người số năm, không đánh quả nào, mà cả sân phải trả tiền giùm!", tint: 1, title: "SỐ 5 ÁC NHẤT|KHÔNG HỀ ĐÁNH", quiet: true, match: false, bench: true,
    ghost: [[0, 4.6, SPOT, "Số 5 là ai?", UNDER]], ...run(0, WIDE, 0.85, 4.3, 4.5) },

  { id: "k1", step: 1, rage: [0, 20, 7.0], plain: true, title: "KHAI MỘT ĐẰNG|ĐÁNH MỘT NẺO", say: "Một: khai khống trình. Trong nhóm ghi: trung bình khá! Ra sân, cầu tới tận mặt, vung hụt! Và người bị xếp chung đội, luôn là mình!",
    pointText: "-1", labels: { side: -1, point: [-130, 60] }, roles: [[0.6, 5.4, "near2", "Trung bình khá", 60, -22], [8.0, 10.0, "near", "Lại là mình!"]], look: [[7.1, 8.6, "near", "near2"], [8.6, 10.2, "near", "cam"], [7.5, 10.2, "near2", "near"]], fume: [[8.8, 10.3, "near", 0.7]],
    rally: 1, length: 10.0, clock: [[0, 0.3], [4.9, 3.9], [6.45, 4.9], [6.9, 5.25], [10.0, 6.7]], cam: [[0, ...SOLO[0]], [6.9, ...SOLO[1]], [7.9, ...TWO], [10.0, ...TWO]] },
  { id: "k2", step: 2, rage: [20, 30, 2.9], plain: true, title: "XIN LỖI 17 LẦN|VẪN ĐÁNH RA", say: "Hai: vua xin lỗi. Đánh ra ngoài, xin lỗi! Lại ra ngoài, lại xin lỗi! Hiền quá, nên mình tức, mà không dám nói!",
    pointText: "NGOÀI!", labels: { side: 1, point: [0, 0] }, roles: [[3.0, 4.3, "near2", "Xin lỗi! ×1"]], look: [[2.9, 4.4, "near2", "near"]], rally: 2, length: 4.3, clock: [[0, 0], [1.9, 1.1], [2.7, 1.75], [4.3, 3.1]], cam: [[0, ...FAR[0]], [4.3, ...FAR[1]]] },
  { id: "k2b", step: 2, rage: [30, 40, 1.6], plain: true, join: true, title: "XIN LỖI 17 LẦN|VẪN ĐÁNH RA", pointText: "NGOÀI!", labels: { side: 1, point: [0, 0] },
    roles: [[1.5, 2.3, "near2", "Xin lỗi! ×2"], [2.3, 2.55, "near2", "Xin lỗi! ×5"], [2.55, 2.8, "near2", "Xin lỗi! ×9"], [2.8, 3.05, "near2", "Xin lỗi! ×13"], [3.05, 5.5, "near2", "Xin lỗi! ×17"]], look: [[1.5, 5.7, "near2", "near"], [3.2, 5.7, "near", "cam"]], fume: [[3.6, 5.7, "near", 0.9]],
    rally: 3, length: 5.5, clock: [[0, 0.75], [0.4, 1.1], [1.5, 2.5], [5.5, 4.9]], cam: [[0, ...FAR[0]], [2.4, ...FAR[1]], [3.4, ...MID], [5.5, ...MID]] },
  { id: "k3", step: 3, rage: [40, 60, 7.9], plain: true, title: "DẠY CẢ SÂN|TRỪ CHÍNH MÌNH", say: "Ba: huấn luyện viên miễn phí. Không ai hỏi, vẫn dạy! Cổ tay phải thả lỏng nè, chân phải... Bịch! Cầu rơi ngay sau lưng thầy.",
    pointText: "-1", labels: { side: 1, point: [-30, 60] }, roles: [[2.0, 4.4, "near2", "Nhìn thầy nè!", 62, -90], [4.6, 7.7, "near2", "Sai rồi, sai rồi!", 62, -30], [8.5, 10.4, "near", "Cầu kìa thầy!"]],
    look: [[0.8, 2.3, "near2", "near"], [4.4, 9.0, "near2", "near"], [8.2, 10.6, "near", "cam"]], fume: [[8.6, 10.6, "near", 1.1]], aim: [[4.6, 8.2, "near2", "near"]],
    rally: 4, length: 10.4, clock: [[0, 0.3], [3.0, 1.75], [5.4, 3.4], [7.75, 5.3], [10.4, 6.7]], cam: [[0, ...DEEP[0]], [7.75, ...DEEP[1]], [10.4, [0.3, 5.0, 12.4], [0.1, 0.75, 0.6], 50]] },
  { id: "k4", step: 4, rage: [60, 66, 2.8], plain: true, title: "NÓ ĐÁNH HỤT|LỖI TẠI SÂN", say: "Bốn: chúa đổ lỗi! Vung hụt, tại sân trơn! Hụt nữa, tại vợt dỏm! Hụt tiếp, quay sang: sao bạn không đỡ?", pointText: "-1", labels: { side: 1, point: [-30, 60] },
    roles: [[2.8, 4.0, "near2", "Tại sân trơn!", 30, -10]], look: [[2.75, 4.2, "near2", "cam"]], rally: 5, length: 4.0, clock: [[0, 0.1], [2.35, 1.45], [2.65, 1.75], [4.0, 2.6]], cam: [[0, ...SOLO[0]], [2.35, ...SOLO[1]], [4.0, ...SOLO[1]]] },
  { id: "k4b", step: 4, rage: [66, 72, 1.1], plain: true, join: true, title: "NÓ ĐÁNH HỤT|LỖI TẠI VỢT", pointText: "-1", labels: { side: 1, point: [-30, 60] },
    roles: [[1.1, 2.3, "near2", "Tại vợt dỏm!", 30, -10]], look: [[1.0, 2.5, "near2", "cam"]], rally: 6, length: 2.3, clock: [[0, 0.95], [0.5, 1.45], [0.8, 1.75], [2.3, 2.8]], cam: [[0, ...SOLO[1]], [2.3, [0.2, 4.6, 12.0], [0.2, 0.85, 0.8], 50]] },
  { id: "k4c", step: 4, rage: [72, 80, 1.6], plain: true, join: true, title: "NÓ ĐÁNH HỤT|LỖI TẠI... MÌNH", pointText: "-1", labels: { side: -1, point: [-130, 60] },
    roles: [[1.55, 3.3, "near2", "Sao không đỡ?!", 20, -10]], look: [[0.95, 3.5, "near2", "near"], [2.1, 3.5, "near", "cam"]], fume: [[2.0, 3.5, "near", 1.3]], aim: [[1.1, 3.5, "near2", "near"]], rally: 7, length: 3.3, clock: [[0, 0.95], [0.5, 1.45], [0.8, 1.75], [3.3, 3.9]], cam: [[0, [0.2, 4.6, 12.0], [0.2, 0.85, 0.8], 50], [1.1, ...TWO], [3.3, ...TWO]] },
  { id: "k5", step: 5, rage: [80, 100, 6.5], plain: true, bench: true, title: "GIỮ CHỖ CHO ĐÃ|RỒI BÙNG KÈO", say: "Và số năm, ác nhất: trùm bùng kèo! Giữ một chỗ, năm phút nữa tới nha! Rồi tắt máy. Người muốn vào thì lỡ từ chối rồi, tiền sân, bảy người còn lại gánh!",
    ghost: [[0, 4.25, SPOT, "Đủ 8 người!", UNDER], [4.25, 6.5, SPOT, "5 phút nữa tới!", UNDER], [6.5, 9.7, SPOT, "Đã tắt máy", UNDER], [9.7, 10.6, SPOT, "~Tiền chia 8", UNDER], [10.6, 13, SPOT, "Tiền chia 7!", UNDER]],
    roles: [[7.9, 9.9, "wait3", "Biết vậy cho bạn kia vào!"]], look: [[10.8, 13, "near", "cam"], [10.9, 13, "wait1", "cam"], [11.0, 13, "wait2", "cam"], [11.1, 13, "wait3", "cam"]], fume: [[11.0, 13, "near", 1.3], [6.8, 9.7, "wait1", 1.0]],
    rally: 0, length: 12.4, clock: [[0, 0.1], [12.4, 7.3]], cam: [[0, ...WIDE[0]], [12.4, ...WIDE[1]]] },

  { id: "outro", say: "Khoan cười! Lỡ cả sân đang gọi bạn là một trong năm người này thì sao? Tag trùm bùng kèo vào đây, xem có dám nhận không!", rally: 7, length: 6.6, title: "KHOAN CƯỜI!|BẠN LÀ SỐ MẤY?",
    list: ["Khai khống trình", "Vua xin lỗi", "HLV miễn phí", "Chúa đổ lỗi", "Trùm bùng kèo"], ask: "Tag trùm bùng kèo!", look: [[0.1, 7, "near", "cam"], [0.4, 7, "near2", "cam"]], clock: [[0, 2.2], [6.6, 5.4]], cam: [[0, [0.0, 3.0, 11.6], [0.0, 2.9, 2.6], 57], [6.6, [0.0, 2.9, 11.1], [0.0, 2.85, 2.6], 57]] },
];

export default {
  title: "5 kiểu đồng đội khi đi vãng lai", stepWord: "KIỂU", rallies, cuts,
  bench: [{ id: "wait1", at: [-3.75, 2.15] }, { id: "wait2", at: [-3.75, 0.65] }, { id: "wait3", at: [-3.75, -0.85] }], benchEmpty: [SPOT], // 4 người đánh + 3 người chờ + 1 người bùng = 8
  cover: { rally: 5, at: 2.6, title: ["5 KIỂU ĐỒNG ĐỘI", "MUỐN NGHỈ CHƠI"], badge: ["ĐI", "VÃNG LAI"], badgeLeft: true, point: false, look: [[-1, 9, "near2", "near"], [-1, 9, "near", "cam"]], aim: [[-1, 9, "near2", "near"]], roles: [[-1, 9, "near2", "Sao không đỡ?!", 20, -10]], fume: [[-1, 9, "near", 1.2]], cam: [[-0.1, 2.9, 10.7], [-0.05, 2.25, 3.4], 52] },
};
