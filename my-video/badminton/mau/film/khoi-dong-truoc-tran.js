/** Khởi động trước trận: bốn bước từ nhẹ tới mạnh. Đánh đôi: Cam (near), Vàng (near2) là người hối vô trận, bên kia lưới là hai người xanh. Kịch bản: scripts/khoi-dong-truoc-tran.md */
import { staged } from "../../lib/film-kit.js";

/** Chạy nhẹ lên lưới, chạy lùi về cuối sân, lên lại nửa chừng rồi chạy tại chỗ; mặt luôn hướng lưới. s = 1 sân mình, -1 sân đối thủ; d = trễ mấy giây cho bốn người không đều tăm tắp. */
const jog = (x, s, d) => [[-1.6, x, 4.8 * s], [1.95 + d, x, 4.8 * s], [3.85 + d, x, 2.1 * s], [5.85 + d, x, 4.7 * s], [7.4 + d, x, 3.4 * s], ...Array.from({ length: 14 }, (_, i) => [7.8 + d + i * 0.21, x + (i % 2 ? 0.12 : -0.12), 3.4 * s])];
const still = (x, z) => [[-1.6, x, z], [1.4, x + 0.1, z], [3.2, x - 0.05, z + 0.12], [5.2, x + 0.1, z - 0.05], [7.4, x, z + 0.08], [9.6, x + 0.1, z], [12, x, z + 0.1], [16, x + 0.05, z]];
const LOOSE = [[-2, 40]], EASY = [[-2, 40, 0.55]]; // đứng thường; cầm vợt thấp khi chạy nhẹ

/** Bước bốn: cùng quả phông, cùng chỗ đứng, chỉ khác tốc độ cầu đập. */
const step4 = (id, fly, land, more) => ({ id, duration: 5.4, pace: 0.19,
  shots: [{ who: "near", t: -0.35, kind: "over", at: [-0.8, 4.2], apex: 3.4 }, { who: "far", t: 1.0, kind: "over", at: [0.9, -4.4], apex: 3.5 }, { who: "near", t: 2.4, kind: "over", at: [-0.9, 3.7], key: true, ...more }, { t: 2.4 + fly, land }],
  near: [[-1.6, -0.8, 3.9], [0.9, -0.9, 3.7], [4.1, -0.9, 3.3], [6, -0.9, 3.3]], near2: [[-1.6, 1.7, 3.6], [1.5, 1.8, 3.7], [3.4, 1.7, 3.5], [6, 1.8, 3.6]],
  far: [[-1.6, 0.9, -4.2], [2.3, 0.9, -4.1], [6, 0.8, -4.0]], far2: [[-1.6, -0.9, -3.5], [1.5, -1.0, -3.6], [6, -0.9, -3.5]],
  miss: { who: "far", t: 2.4 + fly + 0.22, kind: "lift", side: 1, at: [0.8, land[1] - 0.45] } }); // xanh với theo mà trễ, không đứng nhìn

const rallies = [
  { id: "dap-qua-dau", duration: 5.6, out: true, pace: 0.19, relax: { near: [[1.75, 40]], near2: [[-2, 40]], far: [[1.3, 40]], far2: [[-2, 40]] }, // 0 PHA A: chưa khởi động, đập hết sức, cầu bay qua vạch cuối sân xanh
    shots: [{ who: "far", t: -0.35, kind: "lift", side: 1, at: [1.5, -2.4], apex: 3.6 }, { who: "near", t: 1.1, kind: "over", at: [-0.7, 4.4], name: "Đập", key: true, sag: 0.34, drag: 1.6 }, { t: 1.72, land: [-0.25, -7.35] }],
    near: [[-1.6, -0.8, 4.4], [2.6, -0.85, 4.4], [6, -0.85, 4.5]], near2: [[-1.6, 1.15, 4.3], [2, 1.1, 4.3], [6, 1.0, 4.4]], far: [[-1.6, 1.5, -2.5], [1, 1.5, -2.3], [6, 1.55, -2.4]], far2: [[-1.6, -1.5, -2.3], [6, -1.55, -2.4]] },
  { id: "noi-chuyen", duration: 14, relax: { near: [[1.7, 40]], near2: LOOSE, far: LOOSE, far2: LOOSE }, // 1: đứng ngang nhau nói chuyện, chỉ dùng đoạn sau giây 3
    shots: [{ who: "near", t: 0, kind: "lift", side: 1, at: [-1.0, 4.2], apex: 3.4, name: "x", key: true }, { t: 1.4, land: [2.7, -6.3] }],
    near: still(-1.0, 4.2), near2: still(1.05, 4.3), far: still(0.55, -3.4), far2: still(-0.85, -3.2) },
  { id: "chay", duration: 10.6, out: true, relax: { near: EASY, near2: EASY, far: [[1.2, 40, 0.55]], far2: EASY }, // 2: bước một. Cầu rơi trước khi vào cảnh, ngoài khung hình
    shots: [{ who: "far", t: 0, kind: "lift", side: 1, at: [1.3, -5.0], apex: 3.6, name: "x", key: true }, { t: 1.5, land: [4.3, 8.1] }],
    near: jog(-1.3, 1, 0), near2: jog(1.3, 1, 0.15), far: jog(1.3, -1, 0.3), far2: jog(-1.3, -1, 0.1) },
  { id: "bo-nho", duration: 9.6, relax: { near2: [[-2, 40, 0.8]], far2: [[-2, 40, 0.8]] }, // 3: bước hai
    shots: Array.from({ length: 9 }, (_, i) => ({ who: i % 2 ? "far" : "near", t: 0.2 + i * 1.02, kind: "net", side: 1, at: i % 2 ? [0.1, -1.75] : [-0.5, 1.75], apex: 2.05, bend: 0.5, drag: 0.5, ...(i === 8 ? { name: "x", key: true } : {}) })).concat({ t: 9.3, land: [-0.5, -1.2] }),
    near: [[-1.6, -0.5, 1.95], [1.2, -0.5, 1.95], [3.3, -0.5, 1.95], [5.3, -0.5, 1.95], [7.3, -0.5, 1.95], [10.4, -0.5, 1.95]], near2: still(1.9, 3.0),
    far: [[-1.6, 0.1, -1.95], [0.2, 0.1, -1.95], [2.2, 0.1, -1.95], [4.3, 0.1, -1.95], [6.3, 0.1, -1.95], [8.3, 0.1, -1.95], [10.4, 0.1, -1.95]], far2: still(2.5, -3.0) },
  { id: "phong-xa-dan", duration: 8.2, relax: { near: [[-2, 40, 0.8]], far: [[-2, 40, 0.8]] }, // 4: bước ba, Vàng và xanh 2
    shots: [{ who: "far2", t: 0.3, kind: "over", at: [-0.3, -3.1], apex: 3.3 }, { who: "near2", t: 1.65, kind: "over", at: [0.6, 3.6], apex: 3.2 }, { who: "far2", t: 2.95, kind: "over", at: [-0.3, -3.1], apex: 3.4 },
      { who: "near2", t: 4.4, kind: "over", at: [0.6, 4.3], apex: 3.9 }, { who: "far2", t: 5.95, kind: "over", at: [-0.2, -5.5], apex: 3.7, name: "x", key: true }, { t: 7.4, land: [0.6, 5.2] }],
    near2: [[-1.6, 0.6, 3.6], [0.4, 0.6, 3.6], [3.0, 0.6, 3.9], [5.8, 0.6, 4.1], [9, 0.6, 4.3]], far2: [[-1.6, -0.3, -3.0], [1.6, -0.3, -3.0], [4.2, -0.3, -3.4], [7.3, -0.2, -5.0], [9, -0.2, -5.0]],
    near: still(-2.4, 2.6), far: still(2.4, -2.4) },
  { ...step4("dap-nua-suc", 0.95, [0.1, -3.3], { apex: 2.75, bend: 0.4, drag: 0.8, name: "Nửa sức" }) }, // 5
  { ...step4("dap-manh-dan", 0.44, [0.1, -4.6], { sag: 0.1, drag: 2.0, name: "Mạnh dần" }) }, // 6
  { id: "vo-tran", duration: 6.4, // 7: trận thật, bốn người phông qua lại
    shots: [{ who: "far", t: 0.3, kind: "over", at: [1.2, -4.3], apex: 3.4 }, { who: "near2", t: 1.7, kind: "over", at: [1.3, 4.2], apex: 3.4 }, { who: "far2", t: 3.1, kind: "over", at: [-1.2, -4.2], apex: 3.4 }, { who: "near", t: 4.5, kind: "over", at: [-1.2, 4.2], apex: 3.4, name: "x", key: true }, { t: 5.9, land: [1.2, -5] }],
    near: [[-1.6, -1.2, 3.6], [1.6, -1.3, 3.8], [3.1, -1.2, 3.9], [7, -1.2, 3.8]], near2: [[-1.6, 1.3, 3.8], [0.4, 1.3, 3.8], [3.2, 1.3, 3.7], [7, 1.3, 3.8]], far: [[-1.6, 1.2, -4.0], [1.8, 1.2, -3.9], [7, 1.2, -3.9]], far2: [[-1.6, -1.2, -3.6], [1.7, -1.2, -3.8], [4.6, -1.2, -3.8], [7, -1.2, -3.8]] },
  { id: "dau-thi-nghi", duration: 8.4, relax: { near: LOOSE, near2: LOOSE, far: [[1.1, 40]], far2: LOOSE }, // 8: vẫn lúc chưa khởi động. Xanh đưa quả kế, Cam không vung, rồi đi ra khỏi sân
    shots: [{ who: "far", t: 0.3, kind: "lift", side: 1, at: [1.3, -3.4], apex: 3.5, name: "x", key: true }, { t: 1.95, land: [-0.35, 3.35] }],
    near: [[-1.6, -0.85, 4.4], [3.6, -0.85, 4.4], [4.2, -0.95, 4.5], [6.9, -2.3, 4.9], [9, -3.6, 5.2]], near2: [[-1.6, 1.0, 4.4], [2.4, 0.95, 4.4], [4, 0.6, 4.4], [9, 0.5, 4.45]], far: still(1.3, -3.3), far2: still(-1.6, -3.3) },
];

// Góc máy
const FACE = [[[0.05, 3.9, -11.2], [0.05, 1.75, 0], 40], [[0.05, 3.8, -10.9], [0.05, 1.75, 0], 40]]; // hook, k6: máy sau lưng hai người xanh, Cam đập thẳng về phía ống kính
const LINE = [[[-3.9, 2.3, -10.6], [-0.1, 0.75, -6.3], 48], [[-3.8, 2.2, -10.4], [-0.1, 0.75, -6.3], 48]]; // ngay vạch cuối sân xanh: thấy cầu rơi ngoài vạch
const CLOSE = [[[0.3, 1.95, 0.15], [0.3, 1.75, 4.5], 70], [[0.2, 1.9, 0.45], [0.3, 1.75, 4.5], 68]]; // trước mặt Cam và Vàng
const TALK = [[[-3.9, 3.5, 11.2], [0.3, 1.6, 1.7], 48], [[-3.7, 3.3, 10.8], [0.3, 1.6, 1.8], 47]]; // hook2, k5: cùng một góc để thấy lời hối được trả lại
const RUN = [[[7.9, 5.8, 11.4], [0, 1.6, 2.1], 57], [[7.7, 5.7, 11.2], [0, 1.6, 2.1], 57]];
const QUEUE = [[[7.4, 6.8, 10.8], [-0.8, 1.5, 0.4], 52], [[7.2, 6.6, 10.5], [-0.8, 1.5, 0.4], 52]];
const NET = [[[-6.4, 2.25, 7.4], [1.1, 1.62, 0.75], 57], [[-6.2, 2.2, 7.2], [1.1, 1.62, 0.75], 57]];
const HIGH = [[[0.3, 8.0, 13.4], [0, 1.8, -0.8], 48], [[0.2, 7.8, 13.0], [0, 1.8, -0.8], 48]];
const SPEED = [[[-7.6, 4.2, 10.4], [0.2, 2.0, 0.6], 54], [[-7.5, 4.1, 10.2], [0.2, 2.0, 0.6], 54]];
const COURT = [[[0.5, 6.6, 13.4], [0, 1.7, -0.3], 50], [[0.4, 6.5, 13.2], [0, 1.7, -0.3], 50]];

const talk = { tint: 1, quiet: true, pointText: "" };

const cuts = [
  { id: "hook", say: "Vừa tới sân, đập luôn quả đầu! Cầu bay ra ngoài, cái vai đòi về.", title: "ĐẬP QUẢ ĐẦU|VAI ĐÒI VỀ", ...talk, rally: 0, ...staged(rallies[0], [[0, 0.85], [0.25, 1.1], [0.75, 1.5]], FACE) },
  { id: "hook-ngoai", join: true, title: "ĐẬP QUẢ ĐẦU|VAI ĐÒI VỀ", tint: 1, quiet: true, point: true, pointText: "NGOÀI!", labels: { side: 0, point: [190, 235] }, rally: 0, ...staged(rallies[0], [[0, 1.5], [0.3, 1.72], [1.35, 2.5]], LINE) },
  { id: "hook-vai", join: true, title: "ĐẬP QUẢ ĐẦU|VAI ĐÒI VỀ", ...talk, rally: 0, look: [[0.3, 9, "near2", "near"], [1.3, 9, "near", "cam"]], aim: [[0.8, 9, "near", "near"]], roles: [[1.6, 3.0, "near", "Ui, cái vai!"]], // tay trái chỉ về chính mình = ôm vai
    ...staged(rallies[0], [[0, 2.4], [3.0, 5.4]], CLOSE) },
  { id: "hook2", say: "Tua lại! Đồng đội hối: vô trận luôn đi! Khoan, bốn bước đã. Bước ai cũng khoái nhất, phải để cuối!", title: "TUA LẠI NÀO!|VỪA TỚI SÂN", tint: 1, quiet: true, pointText: "", rec: "Tua lại", rally: 0, // tua ngược thật: cầu bay từ ngoài sân về lại vợt Cam
    length: 1.25, clock: [[0, 1.9], [1.25, 0.75]], cam: [[0, ...FACE[1]], [1.25, ...FACE[0]]] },
  { id: "hook2-hoi", join: true, titles: [[0, "TUA LẠI NÀO!|VỪA TỚI SÂN"], [4.7, "BƯỚC KHOÁI NHẤT|PHẢI ĐỂ CUỐI"]], ...talk, rally: 1,
    look: [[0.1, 2.6, "near2", "near"], [2.9, 9, "near2", "near"], [0.4, 4.7, "near", "near2"], [4.8, 9, "near", "cam"]], aim: [[0.5, 2.7, "near2", "far"], [5.9, 9, "near", "cam"]], roles: [[0.7, 2.6, "near2", "Vô trận luôn đi!"], [2.75, 4.5, "near", "Khoan!"]],
    ...staged(rallies[1], [[0, 3.0], [7.25, 10.25]], TALK) },
  { id: "k1", say: "Một: rủ người đang hối chạy nhẹ lên lưới, rồi chạy lùi về, chừng ba phút. Sân đông? Chạy tại chỗ, lúc chờ lượt!", title: "CHẠY LÊN LƯỚI|RỒI CHẠY LÙI", ...talk, rally: 2,
    roles: [[0.1, 1.4, "near2", "Vô trận đi mà!"], [3.3, 4.8, "near", "Khoảng 3 phút"]], ...staged(rallies[2], [[0, 1.8], [4.9, 6.6]], RUN) },
  { id: "k1-cho", join: true, title: "SÂN ĐÔNG?|CHẠY LÚC CHỜ", ...talk, bench: true, rally: 2,
    roles: [[0.15, 1.4, "wait1", "Tụi mình chờ nè!", -110, 0], [1.5, 3.6, "near", "Chạy tại chỗ!"]], ...staged(rallies[2], [[0, 6.8], [3.6, 10.4]], QUEUE) },
  { id: "k2", say: "Hai: bỏ nhỏ qua lại trước lưới. Đánh nhẹ thôi, cho tay quen cầu, khoan tính chuyện ăn điểm!", title: "BỎ NHỎ QUA LẠI|ĐÁNH NHẸ THÔI", ...talk, rally: 3,
    look: [[2.4, 4.9, "near2", "cam"]], roles: [[2.6, 4.8, "near2", "Vô trận chưa?"]], ...staged(rallies[3], [[0, 0.9], [6.3, 7.2]], NET) },
  { id: "k3", say: "Ba: phông nhẹ, tới lượt người hối luôn! Mấy quả đầu tới giữa sân thôi, rồi xa dần.", title: "PHÔNG NHẸ TRƯỚC|RỒI XA DẦN", ...talk, rally: 4,
    look: [[0.2, 2.6, "near", "near2"], [3.0, 4.4, "near", "cam"], [4.7, 9, "near", "far2"], [1.6, 4.2, "far", "far2"]],
    ghost: [[1.7, 4.2, [-0.3, -3.1], "Giữa sân", [-230, 0]], [4.6, 9, [-0.2, -5.4], "Cuối sân", [-230, 0]]], ...staged(rallies[4], [[0, 0.05], [6.5, 6.55]], HIGH) },
  { id: "k4", say: "Bốn, món khoái nhất: đập! Quả đầu nửa sức thôi, tay thấy ổn mới mạnh dần.", title: "ĐẬP NỬA SỨC|RỒI MẠNH DẦN", tint: 1, point: true, pointText: "", rally: 5,
    roles: [[1.95, 3.6, "near", "Nửa sức"]], ...staged(rallies[5], [[0, 0.75], [1.75, 2.3], [3.05, 3.35], [3.7, 3.85]], [SPEED[0], SPEED[0]]) },
  { id: "k4-manh", join: true, title: "ĐẬP NỬA SỨC|RỒI MẠNH DẦN", tint: 1, point: true, pointText: "", rally: 6,
    roles: [[0.8, 2.3, "near", "Mạnh dần", 0, -14]], ...staged(rallies[6], [[0, 1.75], [0.65, 2.4], [1.1, 2.84], [2.3, 4.0]], [SPEED[0], SPEED[1]]) },
  { id: "k5", say: "Xong, giờ thì vô trận! Người hối nãy giờ, cũng ấm người luôn rồi.", title: "GIỜ THÌ|VÔ TRẬN!", ...talk, rally: 1,
    look: [[0, 9, "near", "near2"], [0.2, 3.3, "near2", "near"], [3.3, 9, "near2", "cam"]], aim: [[0.4, 2.4, "near", "far"]], roles: [[0.6, 2.4, "near", "Vô trận luôn đi!", 110, 0], [3.3, 5.3, "near2", "Ủa, ấm rồi nè!"]],
    ...staged(rallies[1], [[0, 5.0], [5.3, 10.3]], TALK) },
  { id: "k5-tran", join: true, title: "GIỜ THÌ|VÔ TRẬN!", ...talk, rally: 7, ...staged(rallies[7], [[0, 1.45], [1.9, 3.35]], COURT) },
  { id: "k6", say: "Còn quả đập ở đầu video? Thấy đau là dừng liền, đừng ráng! Khởi động giúp giảm nguy cơ, chứ không phải bùa.", title: "ĐAU NHƯ LÚC ĐẦU?|LÀ DỪNG LIỀN", ...talk, rec: "Chưa khởi động", rally: 0,
    ...staged(rallies[0], [[0, 0.8], [1.3, 1.1], [2.3, 1.72]], FACE) },
  { id: "k6-nghi", join: true, titles: [[0, "ĐAU NHƯ LÚC ĐẦU?|LÀ DỪNG LIỀN"], [2.8, "GIẢM NGUY CƠ|KHÔNG PHẢI BÙA"]], ...talk, rec: "Chưa khởi động", rally: 8,
    look: [[-1, 1.9, "near", "cam"], [1.9, 9, "near", "near2"], [0.4, 4.4, "near2", "near"], [4.4, 9, "near2", "cam"]], roles: [[0.1, 2.2, "near", "Đau, mình nghỉ!"], [2.4, 4.3, "near2", "Nghỉ đi!"]],
    ...staged(rallies[8], [[0, 1.72], [0.55, 1.95], [5.5, 6.9]], CLOSE) },
  { id: "outro", say: "Lưu lại, buổi tới làm thử! Nói thiệt đi: bạn khởi động mấy phút, hay vô là đập?", title: "KHỞI ĐỘNG|MẤY PHÚT?", tint: 1, quiet: true, pointText: "", list: ["Chạy lên, chạy lùi", "Bỏ nhỏ nhẹ", "Phông xa dần", "Đập nhẹ trước"], rally: 2, roles: [[3.3, 6, "near2", "Khởi động đi!", 60, 0]],
    ...staged(rallies[2], [[0, 1.9], [6.2, 8.1]], [[[0.4, 6.4, 14.2], [0, 3.2, 0], 54], [[0.3, 6.2, 13.9], [0, 3.2, 0], 54]]) },
];

export default {
  title: "Khởi động cầu lông trước trận: 4 bước, đập phải để cuối 🏸", theme: "xanh-la", rallies, cuts,
  bench: [{ id: "wait1", at: [-3.75, -1.6] }, { id: "wait2", at: [-3.75, -2.9] }, { id: "wait3", at: [-3.75, -4.2] }],
  cover: { rally: 0, at: 1.1, title: ["VÔ TRẬN LUÔN?", "KHOAN ĐẬP ĐÃ"], point: false, quiet: true, look: [[-1, 9, "near", "cam"], [-1, 9, "near2", "near"]], cam: [[0.3, 1.5, 0.1], [0.3, 2.62, 4.4], 77] },
};
