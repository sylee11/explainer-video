/** 5 kiểu người đi vãng lai là gặp (hài). Cam = mình, vàng = người xếp chung đội, xanh = đối thủ. Cách viết: .agents/skills/badminton-tiktok/references/film-format.md */
const SMASH = { sag: 0.26, drag: 2.2 };
const DUO = { far: [[-1.6, 1.0, -4.1], [8.5, 1.0, -4.0]], far2: [[-1.6, -1.2, -3.0], [8.5, -1.2, -3.0]] };

const rallies = [
  { id: "bung-keo", duration: 7.0, // một mình lo cả sân, chạy ngang qua chỗ trống của đồng đội
    shots: [{ who: "far", t: -0.35, kind: "over", at: [1.0, -4.3], apex: 3.25 }, { who: "near", t: 1.05, kind: "lift", side: -1, at: [-1.5, 3.9], apex: 3.25 },
      { who: "far2", t: 2.45, kind: "over", at: [-1.2, -4.0], apex: 3.2 }, { who: "near", t: 3.85, kind: "lift", side: 1, at: [1.6, 3.75], apex: 3.35 },
      { who: "far", t: 5.25, kind: "over", at: [0.9, -4.2], name: "Hết chạy", key: true, ...SMASH }, { t: 5.75, land: [-1.9, 3.9] }],
    near: [[-1.6, -0.5, 3.9], [2.2, -0.6, 3.8], [5.0, 0.7, 3.9], [7.6, 0, 4.0]], far: [[-1.6, 1.0, -4.2], [2.5, 1.0, -4.0], [4.1, 1.0, -4.0], [7.6, 0.9, -4.0]], far2: [[-1.6, -1.2, -3.2], [1.3, -1.2, -3.8], [3.8, -1.2, -3.3], [7.6, -1.2, -3.1]],
    miss: { who: "near", t: 5.95, kind: "lift", side: -1, at: [0.1, 3.9] } },
  { id: "khai-khong", duration: 6.8, // phông tới tận mặt vẫn vung hụt
    shots: [{ who: "near", t: -0.35, kind: "lift", side: 1, at: [-1.3, 3.8], apex: 3.25 }, { who: "far", t: 1.1, kind: "over", at: [1.0, -4.3], apex: 3.25 },
      { who: "near", t: 2.5, kind: "over", at: [-1.3, 4.4], apex: 3.25 }, { who: "far", t: 3.9, kind: "over", at: [0.9, -4.3], name: "Tận mặt", key: true, apex: 3.25 }, { t: 5.25, land: [1.75, 4.3] }],
    near: [[-1.6, -1.3, 3.9], [3.6, -1.3, 3.9], [7.4, -1.2, 3.9]], near2: [[-1.6, 1.3, 3.8], [3.7, 1.3, 3.8], [7.4, 1.2, 3.8]],
    far: [[-1.6, 1.0, -4.1], [7.4, 1.0, -4.0]], far2: DUO.far2,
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
  { id: "sec-cuoi", duration: 9.6, // vàng chiếm sân, cam đứng chờ ngoài biên
    shots: [{ who: "far", t: -0.35, kind: "over", at: [0.7, -4.3], apex: 3.25 }, { who: "near2", t: 1.1, kind: "over", at: [0.1, 4.5], apex: 3.25 }, { who: "far", t: 2.5, kind: "over", at: [0.9, -4.5], apex: 3.2 },
      { who: "near2", t: 3.85, kind: "over", at: [0.4, 4.6], ...SMASH }, { who: "far", t: 4.4, kind: "lift", side: 1, at: [0.9, -4.0], apex: 3.35 }, { who: "near2", t: 5.9, kind: "over", at: [0, 4.4], apex: 3.25 },
      { who: "far", t: 7.3, kind: "over", at: [0.8, -4.4], apex: 3.2 }, { who: "near2", t: 8.6, kind: "over", at: [0.2, 4.3], name: "Đập!", key: true, ...SMASH }, { t: 9.1, land: [-1.2, -4.2] }],
    near: [[-1.6, 3.6, 3.3], [10.2, 3.6, 3.3]], near2: [[-1.6, 0.3, 3.9], [2.5, 0.3, 4.0], [7.2, 0.3, 3.9], [10.2, 0.3, 3.9]], far: [[-1.6, 0.8, -4.1], [10.2, 0.8, -4.1]] },
];

// Góc máy cao để thấy cả đồng đội và chỗ trống
const BACK = [[[0.2, 5.2, 12.8], [0, 1.0, 0.2], 51], [[0.3, 5.0, 12.4], [0.1, 0.9, 0.2], 50]];
const DEEP = [[[0.2, 5.8, 13.6], [0.1, 0.5, 0.4], 51], [[0.3, 5.6, 13.2], [0.2, 0.35, 0.6], 50]];
const FAR = [[[0.4, 5.6, 13.0], [-0.3, 1.0, -0.6], 51], [[0.4, 5.6, 12.6], [-0.4, 0.9, -0.9], 50]];
const WAIT = [[[2.4, 4.8, 13.2], [1.15, 1.2, 0.4], 55], [[2.3, 4.6, 12.9], [1.2, 1.1, 0.5], 54]];

/** Diễn đều cả pha cầu trong đúng `giây`: [giây cảnh] kéo từ `a` tới `b` của pha cầu. */
const run = (n, [w, z], a, b, seconds) => ({ rally: n, length: seconds, clock: [[0, a], [seconds, b]], cam: [[0, ...w], [seconds, ...z]] });
/** Diễn theo mốc: keys = [[giây cảnh, giây pha cầu], ...] để khớp từng chữ trong lời đọc. */
const sync = (n, [w, z], keys) => ({ rally: n, length: keys.at(-1)[0], clock: keys, cam: [[0, ...w], [keys.at(-2)[0], ...z], [keys.at(-1)[0], ...z]] });
const SPOT = [1.7, 3.6], UNDER = [0, 106];
const SOLO = [[[0.2, 5.4, 13.0], [0.1, 0.65, 0.3], 51], [[0.3, 5.2, 12.6], [0.2, 0.55, 0.4], 50]];

const cuts = [
  { id: "hook", say: "Đóng tiền sân đầy đủ, mà lúc về còn bực hơn lúc tới? Tại năm người này!", rally: 0, length: 5.1, title: "TRẢ TIỀN SÂN|ĐỂ RƯỚC BỰC?", tint: 1, point: true, pointText: "-1", labels: { side: 1, point: [-20, 40] },
    ghost: [[0, 5.1, SPOT, "???", UNDER]], clock: [[0, 5.0], [0.3, 5.25], [0.95, 5.75], [2.2, 6.4], [5.1, 7.4]], cam: [[0, ...SOLO[0]], [5.1, ...SOLO[1]]] },
  { id: "hook2", say: "Riêng người số năm, phá cả buổi, mà không đánh một quả nào!", join: true, tint: 1, title: "NGƯỜI SỐ 5|KHÔNG HỀ ĐÁNH", quiet: true, match: false,
    ghost: [[0, 3.7, SPOT, "Số 5 là ai?", UNDER]], ...run(0, SOLO, 0.9, 4.4, 3.7) },

  { id: "k1", step: 1, plain: true, title: "KHAI MỘT ĐẰNG|ĐÁNH MỘT NẺO", say: "Một: khai khống trình. Trong nhóm ghi: trung bình khá! Ra sân, cầu tới tận mặt, vung hụt! Và người bị xếp chung đội, luôn là mình!",
    pointText: "-1", labels: { side: -1, point: [-135, 60] }, roles: [[0.6, 5.4, "near2", "Trung bình khá", 60, -22], [8.0, 10.0, "near", "Lại là mình!"]], ...sync(1, SOLO, [[0, 0.3], [4.9, 3.9], [6.45, 4.9], [6.9, 5.25], [10.0, 6.7]]) },
  { id: "k2", step: 2, plain: true, title: "XIN LỖI 17 LẦN|VẪN ĐÁNH RA", say: "Hai: vua xin lỗi. Đánh ra ngoài, xin lỗi! Lại ra ngoài, lại xin lỗi! Hiền quá, nên mình tức, mà không dám nói!",
    pointText: "NGOÀI!", labels: { side: 1, point: [0, 0] }, roles: [[3.0, 4.3, "near2", "Xin lỗi! ×1"]], rally: 2, length: 4.3, clock: [[0, 0], [1.9, 1.1], [2.7, 1.75], [4.3, 3.1]], cam: [[0, ...FAR[0]], [4.3, ...FAR[1]]] },
  { id: "k2b", step: 2, plain: true, join: true, title: "XIN LỖI 17 LẦN|VẪN ĐÁNH RA", pointText: "NGOÀI!", labels: { side: 1, point: [0, 0] },
    roles: [[1.5, 2.3, "near2", "Xin lỗi! ×2"], [2.3, 2.55, "near2", "Xin lỗi! ×5"], [2.55, 2.8, "near2", "Xin lỗi! ×9"], [2.8, 3.05, "near2", "Xin lỗi! ×13"], [3.05, 5.5, "near2", "Xin lỗi! ×17"]], rally: 3, length: 5.5, clock: [[0, 0.75], [0.4, 1.1], [1.5, 2.5], [5.5, 4.9]], cam: [[0, ...FAR[0]], [5.5, ...FAR[1]]] },
  { id: "k3", step: 3, plain: true, title: "DẠY CẢ SÂN|TRỪ CHÍNH MÌNH", say: "Ba: huấn luyện viên miễn phí. Không ai hỏi, vẫn dạy! Cổ tay phải thả lỏng nè, chân phải... Bịch! Cầu rơi ngay sau lưng thầy.",
    pointText: "-1", labels: { side: 1, point: [-30, 60] }, roles: [[2.0, 4.4, "near2", "Nhìn thầy nè!", 62, -90], [4.6, 6.8, "near2", "Thả lỏng cổ tay!", 62, -90], [8.5, 10.4, "near", "Cầu kìa thầy!"]], ...sync(4, DEEP, [[0, 0.3], [3.0, 1.75], [5.4, 3.4], [7.75, 5.3], [10.4, 6.7]]) },
  { id: "k4", step: 4, plain: true, title: "SÉC CUỐI...|LẦN THỨ NHẤT", say: "Bốn: trùm séc cuối. Séc cuối nha!", roles: [[1.6, 3.2, "near2", "Séc cuối nha!", -40, -34]], ...run(5, WAIT, 0.1, 3.2, 3.2) },
  { id: "k4b", step: 4, plain: true, title: "SÉC CUỐI...|LẦN THỨ HAI", say: "Séc này mới cuối!", roles: [[0.1, 1.5, "near2", "Séc này cuối!", -130, -50]], ...run(5, WAIT, 3.4, 4.9, 1.5) },
  { id: "k4c", step: 4, plain: true, title: "SÉC CUỐI...|LẦN THỨ BA", say: "Thôi, thêm séc nữa! Còn mình, đóng tiền để ngồi xem họ đánh!", roles: [[0.1, 1.6, "near2", "Thêm séc nữa!", -40, -44], [2.1, 4.7, "near", "Tới mình?"]], ...run(5, WAIT, 5.3, 9.0, 4.7) },
  { id: "k5", step: 5, plain: true, title: "PHÁ CẢ BUỔI|MÀ KHÔNG TỚI", say: "Và số năm, ác nhất: trùm bùng kèo! Năm phút nữa tới nha! Rồi tắt máy. Bỏ mình lại, một chấm hai, chạy muốn xỉu!",
    pointText: "-1", labels: { side: 1, point: [-20, 40] }, ghost: [[0, 1.6, SPOT, "???", UNDER], [1.6, 3.15, SPOT, "Trùm bùng kèo", UNDER], [3.15, 5.1, SPOT, "5 phút nữa tới!", UNDER], [5.1, 10.2, SPOT, "Đã tắt máy", UNDER]], ...sync(0, SOLO, [[0, -0.3], [8.6, 5.25], [9.1, 5.75], [10.2, 6.6]]) },

  { id: "outro", say: "Khoan cười! Lỡ cả sân đang gọi bạn là một trong năm người này thì sao? Tag trùm bùng kèo vào đây, xem có dám nhận không!", rally: 5, length: 6.6, title: "KHOAN CƯỜI!|BẠN LÀ SỐ MẤY?",
    list: ["Khai khống trình", "Vua xin lỗi", "HLV miễn phí", "Trùm séc cuối", "Trùm bùng kèo"], ask: "Tag trùm bùng kèo!", clock: [[0, 0.2], [6.6, 6.8]], cam: [[0, [1.6, 4.4, 14.6], [0.9, 3.5, 0], 57], [6.6, [1.4, 4.3, 14.2], [0.9, 3.5, 0], 57]] },
];

export default {
  title: "5 kiểu người đi vãng lai là gặp", stepWord: "KIỂU", rallies, cuts,
  cover: { rally: 0, at: 5.95, title: ["TRẢ TIỀN SÂN", "ĐỂ RƯỚC BỰC"], badge: ["SỐ 5", "ÁC NHẤT"], pointText: "-1", point: false, ghost: [[0, 2, SPOT, "Đã tắt máy"]], cam: [[0.1, 4.2, 12.0], [0.1, 1.95, 1.0], 54] },
};
