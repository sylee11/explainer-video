/**
 * Mô phỏng một pha cầu đơn nam 54 cú, đúng nhịp thời gian thật. Vị trí, thời điểm, đường cầu nằm ở match.js
 * (đo từ video gốc bằng source/make-match.mjs). Cam = người gần máy, thuận tay trái; xanh = người ăn điểm.
 */
import match from "./match.js";

// Máy đặt cao sau lưng cam như truyền hình, nhích dần vào sân theo thời gian
const TV = (k) => [[0.1, 11.6 - 0.5 * k, 22.6 - 1.2 * k], [0.1, 1.15, 0.3], 32 - 0.5 * k];
const START = 0.2, FINISH = 54.1;
/** Một đoạn của pha cầu, chạy đúng tốc độ thật. */
const live = (id, from, to, title, say, extra = {}) => ({
  id, rally: 0, match: true, quiet: true, tint: 1, track: 0.42, join: from > START, title, say, length: +(to - from).toFixed(3), clock: [[0, from], [to - from, to]],
  cam: [[0, ...TV((from - START) / (FINISH - START))], [to - from, ...TV((to - START) / (FINISH - START))]], ...extra });

const cuts = [
  live("mo-dau", START, 7.9, "54 CÚ ĐÁNH|1 ĐIỂM", "Năm mươi tư cú đánh, chỉ để lấy một điểm. Đoán xem: cam hay xanh thắng pha này?",
    { roles: [[0.3, 3.4, "near", "Cam: tay trái", 0, -22], [0.3, 3.4, "far", "Xanh", 0, -22]] }),
  live("keo-luoi", 7.9, 16.0, "KÉO NHAU|LÊN LƯỚI", "Mở đầu là đấu lưới. Một người bỏ nhỏ, người kia phải lao lên cứu, hết góc phải lại sang góc trái."),
  live("dap", 16.0, 22.2, "CAM ĐẬP|XANH ĐỠ", "Cam bật nhảy đập! Xanh đỡ được. Rồi đập trả ngay lập tức!"),
  live("phong-cao", 22.2, 30.2, "PHÔNG CAO|ĐỂ KỊP THỞ", "Cú phông cao vút này rất đáng học: cầu bay càng lâu, mình càng kịp về giữa sân."),
  live("hai-goc", 30.2, 38.6, "ÉP HAI GÓC|VẪN CỨU", "Cam ép hai góc lưới: hết trái, rồi lại phải. Xanh xoạc hết chân, vẫn cứu được, và đập trả!"),
  live("phong-qua-lai", 38.6, 46.0, "AI NÓNG VỘI|SẼ THUA", "Hơn bốn mươi cú rồi, mà hai người vẫn phông qua, phông lại. Giờ ai phông ngắn trước, là bị tấn công."),
  live("day-cao", 46.0, 50.2, "SÁT LƯỚI|HẤT LÊN CAO", "Cam lao lên sát lưới, chỉ kịp hất cầu lên thật cao."),
  live("ket", 50.2, FINISH, "", "Xanh đập, cam cứu! Và cú năm mươi tư... ăn điểm!", { titles: [[0, "XANH ĐẬP|CAM CỨU"], [2.0, "CÚ 54|ĂN ĐIỂM!"]], point: true, pointText: "VÀO!", labels: { side: -1, point: [215, -40] } }),
  { id: "quay-cham", rally: 0, match: true, count: false, quiet: true, tint: 1, title: "XEM LẠI|CÚ ĂN ĐIỂM", point: true, pointText: "VÀO!", labels: { side: 1, point: [0, -60] },
    say: "Xem lại thật chậm nhé. Bật nhảy như sắp đập, nhưng lại chém chéo sân, cầu rơi ngay trước vạch giao cầu.",
    length: 7.2, clock: [[0, 51.85], [2.2, 52.24], [2.9, 52.36], [6.0, 53.16], [7.2, 53.75]],
    cam: [[0, [-1.5, 3.6, 10.6], [0.1, 1.6, -1.4], 48], [2.9, [-1.5, 3.6, 10.6], [0, 1.5, -1.2], 47], [6.0, [-1.2, 3.8, 9.9], [-1.25, 0.9, 0.4], 49], [7.2, [-1.2, 3.8, 9.7], [-1.25, 0.9, 0.5], 48]] },
  { id: "outro", rally: 0, match: true, count: false, quiet: true, tint: 1, title: "BẠN CHẤM|MẤY ĐIỂM?", say: "Pha này, bạn chấm mấy điểm? Theo dõi kênh, để xem thêm nhiều pha cầu như thế!",
    length: 4.8, clock: [[0, 16.6], [4.8, 21.4]], cam: [[0, [1.8, 3.4, 13.4], [-0.6, 1.9, 0.2], 50], [4.8, [1.6, 3.3, 13.0], [-0.1, 1.9, 0.2], 49]] },
];

export default {
  title: "Mô phỏng pha cầu 54 cú", stepWord: "CÚ", rallies: [match], cuts,
  cover: { rally: 0, match: true, count: false, quiet: true, at: 52.3, title: ["54 CÚ ĐÁNH", "1 ĐIỂM DUY NHẤT"], badge: ["PHA CẦU", "THẬT"], point: false, cam: [[-1.6, 2.5, 8.4], [0.1, 2.9, -1.6], 58] },
};
