/** Bản 2, lời thoại chi tiết hơn. 4 cách lên trình cầu lông: đi học, giao lưu, xem thi đấu, không bỏ cuộc. Cách viết: .agents/skills/badminton-tiktok/references/film-format.md */
import { beat, longer } from "../../lib/film-kit.js";

const feed = { who: "far", t: -0.35, kind: "over", at: [0, -4.2], apex: 3.6 }; // đối thủ phông sang trước khi vào cảnh
const farIdle = [[-1.6, 0, -4], [0.8, 0, -3.8]];

const base = [
  { id: "tu-tap-sai", duration: 4.5, // phông hời hợt, bị đập
    shots: [feed, { who: "near", t: 1.2, kind: "over", at: [0.5, 4.6], apex: 3.4 },
      { who: "far", t: 2.5, kind: "over", at: [0.4, -2.9], name: "Bị đập", key: true, sag: 0.1, drag: 2.2 }, { t: 2.95, land: [-1.7, 3.8] }],
    near: [[-1.6, 0.2, 3.9], [2.4, 0.3, 4.2], [5.5, 0.1, 3.9]], far: [...farIdle, [4.1, 0.2, -3.2]],
    miss: { who: "near", t: 3.1, kind: "lift", side: -1, at: [-0.2, 4.1] } },
  { id: "tap-bo-phap", duration: 5.2, // thầy thả cầu cho lùi rồi lên lưới
    shots: [{ who: "far", t: -0.1, kind: "lift", side: 1, at: [0, -2.4], apex: 3.6 },
      { who: "near", t: 1.35, kind: "over", at: [-0.6, 4.4], apex: 2.95, name: "Lùi đánh", bend: 0.62, drag: 1.6 },
      { who: "far", t: 2.4, kind: "net", side: 1, at: [0.1, -2.1], apex: 2.05, drag: 0.5 },
      { who: "near", t: 3.6, kind: "net", side: 1, at: [0.5, 2.1], apex: 2.0, name: "Lên lưới", key: true, bend: 0.5, drag: 0.5 }, { t: 4.45, land: [-1.4, -0.95] }],
    near: [[-1.6, 0, 3.4], [2.5, 0, 3.1], [4.8, 0.4, 2.4], [6, 0.2, 2.8]], far: [[-1.6, 0, -2.5], [1.2, 0.1, -2.4], [3.6, 0.3, -2.4], [6, 0.3, -2.5]] },
  { id: "bi-an-hanh", duration: 5.2, // vờ đập rồi bỏ nhỏ
    shots: [feed, { who: "near", t: 1.2, kind: "over", at: [0.5, 4.8], apex: 3.8 },
      { who: "far", t: 2.6, kind: "over", at: [0.3, -5.0], apex: 2.95, name: "Bỏ nhỏ", key: true, bend: 0.62, drag: 1.6 }, { t: 3.65, land: [-1.5, 1.3] }],
    near: [[-1.6, 0.2, 4], [2.6, 0.4, 4.4], [5.5, 0, 4.0]], far: [...farIdle, [4.2, 0.1, -4.2]],
    miss: { who: "near", t: 3.9, kind: "lift", side: -1, at: [0.0, 3.7] } },
  { id: "hoc-duoc-chieu", duration: 4.4, // mình dùng lại đúng chiêu đó
    shots: [feed, { who: "near", t: 1.4, kind: "over", at: [-0.4, 4.4], apex: 2.95, name: "Bỏ nhỏ", key: true, bend: 0.62, drag: 1.6 }, { t: 2.45, land: [1.5, -1.2] }],
    near: [[-1.6, 0, 3.9], [2.7, 0, 3.6], [5.5, 0.1, 3.4]], far: [[-1.6, 0, -4], [1.0, 0, -4.4], [1.9, 0.1, -4.4]],
    miss: { who: "far", t: 2.7, kind: "lift", side: -1, at: [0.5, -3.9] } },
  { id: "xem-cao-thu", duration: 5.4, // ép cuối sân, chờ cầu ngắn rồi đập
    shots: [feed, { who: "near", t: 1.1, kind: "over", at: [0.6, 4.7], apex: 3.7, name: "Ép cuối sân" },
      { who: "far", t: 2.45, kind: "over", at: [-0.5, -5.3], apex: 3.6 },
      { who: "near", t: 3.75, kind: "over", at: [-0.3, 3.6], name: "Đập!", key: true, sag: 0.1, drag: 2.2 }, { t: 4.2, land: [1.8, -4.2] }],
    near: [[-1.6, 0.2, 3.9], [2.4, 0.1, 3.7], [6, -0.1, 3.4]], far: [...farIdle, [3.6, -0.1, -4.4]],
    miss: { who: "far", t: 4.3, kind: "lift", side: -1, at: [0.45, -4.2] } },
  { id: "hom-nay-danh-do", duration: 4.5,
    shots: [feed, { who: "near", t: 1.2, kind: "over", at: [-0.5, 4.6], apex: 3.5 },
      { who: "far", t: 2.5, kind: "over", at: [-0.2, -2.9], name: "Bị đập", key: true, sag: 0.1, drag: 2.2 }, { t: 2.95, land: [1.7, 3.8] }],
    near: [[-1.6, 0, 3.9], [2.4, 0.1, 4.0], [5.5, 0.1, 3.9]], far: [...farIdle, [4.1, -0.1, -3.2]],
    miss: { who: "near", t: 3.1, kind: "lift", side: 1, at: [0.5, 4.0] } },
  { id: "do-duoc", duration: 5.0, // vẫn cú đập đó, lần này đỡ được
    shots: [feed, { who: "near", t: 1.2, kind: "over", at: [-0.4, 4.6], apex: 3.5 },
      { who: "far", t: 2.5, kind: "over", at: [-0.2, -2.9], sag: 0.1, drag: 2.0 },
      { who: "near", t: 3.0, kind: "lift", side: 1, at: [0.6, 4.0], apex: 2.3, name: "Đỡ được!", key: true, bend: 0.55, drag: 0.8 }, { t: 4.0, land: [-1.5, -1.1] }],
    near: [[-1.6, 0, 3.9], [2.4, 0.3, 4.05], [4.2, 0.4, 3.7], [6, 0.2, 3.6]], far: [...farIdle, [3.6, -0.2, -3.4]],
    miss: { who: "far", t: 4.25, kind: "lift", side: 1, at: [-0.6, -3.0] } },
  { id: "tu-quay-video", duration: 4.4, // phông sâu, máy quay đặt thấp sau sân
    shots: [feed, { who: "near", t: 1.3, kind: "over", at: [-0.3, 4.6], apex: 3.4, name: "Soi lại cú này", key: true }, { t: 2.7, land: [1.9, -6.0] }],
    near: [[-1.6, -0.1, 3.9], [2.6, -0.1, 3.8], [5.5, 0, 3.7]], far: [...farIdle, [2.0, 0.2, -4.4]],
    miss: { who: "far", t: 2.85, kind: "lift", side: -1, at: [0.5, -4.7] } },
  { id: "nhin-buoc-chan", duration: 5.4, // đánh cuối sân, về giữa, lên lưới
    shots: [feed, { who: "near", t: 1.1, kind: "over", at: [0.7, 4.7], apex: 3.6, name: "Về giữa ngay" },
      { who: "far", t: 2.45, kind: "over", at: [0.2, -5.0], apex: 2.95, bend: 0.62, drag: 1.6 },
      { who: "near", t: 3.6, kind: "net", side: -1, at: [-0.5, 2.2], apex: 2.0, name: "Kịp lên lưới", key: true, bend: 0.5, drag: 0.5 }, { t: 4.45, land: [1.4, -0.95] }],
    near: [[-1.6, 0.2, 3.9], [2.35, 0, 3.2], [4.8, -0.4, 2.4], [6.2, -0.2, 2.8]], far: [...farIdle, [3.7, 0.1, -4.2]],
    miss: { who: "far", t: 4.7, kind: "lift", side: -1, at: [0.2, -3.7] } },
];

// longer() = thêm một lượt đánh qua lại phía trước, cho cảnh có lời dài
const rallies = [...base, longer(base[0]), longer(base[2]), longer(base[5]), longer(base[6]), longer(base[3]), longer(base[8])]; // 9 tự tập, 10 bị ăn hành, 11 đánh dở, 12 đỡ được, 13 học chiêu, 14 bước chân

// Góc máy
const RIGHT = [[[1.4, 3.7, 11.4], [0, 1.5, -0.3], 49], [[1.4, 3.7, 11.2], [0.1, 1.4, -1.2], 46]];
const MIDR = [[[1.7, 2.6, 11.8], [0.2, 1.2, 0.6], 51], [[1.7, 2.5, 11.5], [0.3, 1.0, 0.8], 50]]; // người bên trái, cầu rơi bên phải
const MIDL = [[[-1.7, 2.6, 11.8], [-0.2, 1.2, 0.6], 51], [[-1.7, 2.5, 11.5], [-0.3, 1.0, 0.8], 50]];
const TV = [[[0, 7.4, 13.6], [0, 1.6, -0.6], 48], [[0.2, 7.0, 12.6], [0.2, 1.2, -1.2], 43]]; // nhìn cao như xem truyền hình

const FEET = [[[-2.6, 4.6, 12.6], [0, 1.6, 0.2], 48], [[-2.4, 4.4, 12.0], [0.1, 1.3, 0], 46]]; // chếch cao, thấy rõ bước chân của mình
const TRIPOD = [[[2.2, 2.3, 11.8], [0.3, 1.7, -0.3], 48], [[2.1, 2.3, 11.6], [0.3, 1.6, -0.8], 46]]; // như điện thoại đặt sau sân

const lose = { pointText: "-1", gapText: "Bỏ trống" }, win = { gapText: "Vào đây" };
const L1 = { side: -1, gap: [-40, -150], last: [-60, -150] }, L2 = { side: -1, gap: [-140, 160], last: [-140, 160] };

const cuts = [
  // Mở đầu: nỗi đau, rồi hé cách số bốn để người xem ở lại
  { id: "hook", say: "Chơi cả năm mà trình vẫn y như cũ? Khoan đổ tại năng khiếu!",
    rally: 2, length: 4.0, point: true, pointText: "-1", tint: 1, labels: { side: -1 }, titles: [[0, "CHƠI CẢ NĂM|TRÌNH VẪN CŨ?"]],
    clock: [[0, 2.42], [0.22, 2.6], [1.25, 3.65], [1.7, 3.95], [4.0, 5.1]], cam: [[0, [-4.2, 1.9, 10.4], [-0.5, 1.6, 2.4], 52], [1.5, [-3.9, 1.8, 9.9], [-0.55, 1.5, 2.4], 50], [4.0, [-3.6, 1.8, 9.6], [-0.55, 1.5, 2.4], 49]] },
  { id: "hook2", say: "Bạn chỉ đang thiếu một trong bốn cách này. Và cách số bốn quyết định cả ba cách kia!",
    point: true, tint: 1, title: "4 CÁCH|LÊN TRÌNH", rally: 4, ...beat(rallies[4], MIDR, 5.0) },

  { id: "a1", step: 1, title: "TỰ TẬP SAI|LÀ THÀNH TẬT", say: "Một: tìm người sửa lỗi cho mình. Tập một mình, sai một động tác, lặp cả trăm lần là thành tật.", ...lose, labels: L1, rally: 9, ...beat(rallies[9], MIDL, 6.3) },
  { id: "a2", step: 1, title: "CÓ THẦY|CHỈNH TẠI CHỖ", say: "Có thầy thì sai đâu chỉnh đó, lại được tập bộ pháp: lùi cuối sân, rồi lên lưới.", ...win, pointText: "OK", labels: { ...L2, first: [220, -60, 0.4] }, rally: 1, ...beat(rallies[1], RIGHT, 5.0) },
  { id: "a3", step: 1, title: "CHƯA CÓ THẦY?|QUAY VIDEO LẠI", say: "Chưa có thầy? Nhờ bạn quay video, rồi tự soi lại từng cú.", ...win, pointText: "OK", labels: { gap: [150, 130], last: [150, 130] }, rally: 7, ...beat(rallies[7], TRIPOD, 4.6) },

  { id: "b1", step: 2, title: "GẶP CAO THỦ|BỊ ĂN HÀNH", say: "Hai: đánh với người giỏi hơn. Lúc đầu bị ăn hành là chắc. Họ vờ đập, rồi bỏ nhỏ, mình đứng hình luôn!", ...lose, labels: { side: -1, gap: [-80, 150], last: [-80, 150] }, rally: 10, ...beat(rallies[10], MIDL, 8.0) },
  { id: "b2", step: 2, title: "THUA CHIÊU NÀO|HỌC CHIÊU ĐÓ", say: "Nhưng thua chiêu nào, về tập đúng chiêu đó. Buổi sau, tới lượt họ đứng hình!", ...win, labels: { gap: [100, 170], last: [100, 170] }, rally: 13, ...beat(rallies[13], RIGHT, 5.3) },

  { id: "c1", step: 3, title: "XEM THI ĐẤU|NHÌN BƯỚC CHÂN", say: "Ba: xem thi đấu, nhưng đừng chỉ nhìn quả cầu. Nhìn chân họ kìa: đánh xong là về giữa sân ngay.", ...win, labels: { first: [160, -90, 0.3], gap: [110, 150], last: [110, 150] }, rally: 14, ...beat(rallies[14], FEET, 6.7) },
  { id: "c2", step: 3, title: "ÉP CUỐI SÂN|RỒI MỚI ĐẬP", say: "Rồi xem cách họ ghi điểm: ép cuối sân, chờ cầu ngắn, rồi mới đập!", ...win, labels: { first: [200, -70, 0.3], gap: [60, 150], last: [60, 150] }, rally: 4, ...beat(rallies[4], TV, 4.7) },

  { id: "d1", step: 4, title: "ĐÁNH DỞ|LÀ MUỐN NGHỈ?", say: "Bốn, cách quyết định: đừng nản sau một buổi đánh dở. Về nhà, tự hỏi mình đúng một câu:", ...lose, labels: { gap: [60, -150], last: [60, -150] }, rally: 11, ...beat(rallies[11], MIDR, 6.2) },
  { id: "d2", step: 4, title: "THUA VÌ ĐÂU?|SỬA ĐÚNG LỖI ĐÓ", say: "hôm nay mình mất điểm nhiều nhất vì lỗi gì? Buổi sau, chỉ cần sửa đúng lỗi đó thôi.", ...win, labels: L2, rally: 12, ...beat(rallies[12], RIGHT, 5.7) },

  { id: "outro", say: "Lưu lại để buổi tới áp dụng nhé! Còn bạn, đang thiếu cách số mấy? Bình luận cho mình biết!",
    rally: 3, length: 6.7, title: "LƯU LẠI|BUỔI TỚI ÁP DỤNG", list: ["Có người sửa lỗi", "Đánh với người giỏi hơn", "Xem bước chân, chiến thuật", "Thua vì đâu, sửa chỗ đó"], ask: "Bạn thiếu cách số mấy?",
    clock: [[0, 0.1], [6.7, 4.9]], cam: [[0, [1.0, 3.2, 12.6], [-0.2, 2.8, -0.4], 54], [6.7, [0.8, 3.1, 12.2], [-0.2, 2.8, -0.5], 54]] },
];

export default {
  title: "4 cách lên trình cầu lông", stepWord: "CÁCH", rallies, cuts,
  cover: { rally: 4, at: 3.74, title: ["4 CÁCH", "LÊN TRÌNH"], badge: ["LƯU", "NGAY"], point: false, cam: [[-2.4, 1.2, 12.0], [0.1, 3.0, 1.0], 48] },
};
