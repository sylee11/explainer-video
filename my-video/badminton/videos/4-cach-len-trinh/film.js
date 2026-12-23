/** 4 cách lên trình cầu lông: đi học, giao lưu, xem thi đấu, không bỏ cuộc. Cách viết: .agents/skills/badminton-tiktok/references/film-format.md */
import { pace } from "../../lib/film-kit.js";

const feed = { who: "far", t: -0.35, kind: "over", at: [0, -4.2], apex: 3.6 }; // đối thủ phông sang trước khi vào cảnh
const farIdle = [[-1.6, 0, -4], [0.8, 0, -3.8]];

const rallies = [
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
];

// Góc máy
const RIGHT = [[[1.4, 3.7, 11.4], [0, 1.5, -0.3], 49], [[1.4, 3.7, 11.2], [0.1, 1.4, -1.2], 46]];
const MIDR = [[[1.7, 2.6, 11.8], [0.2, 1.2, 0.6], 51], [[1.7, 2.5, 11.5], [0.3, 1.0, 0.8], 50]]; // người bên trái, cầu rơi bên phải
const MIDL = [[[-1.7, 2.6, 11.8], [-0.2, 1.2, 0.6], 51], [[-1.7, 2.5, 11.5], [-0.3, 1.0, 0.8], 50]];
const TV = [[[0, 7.4, 13.6], [0, 1.6, -0.6], 48], [[0.2, 7.0, 12.6], [0.2, 1.2, -1.2], 43]]; // nhìn cao như xem truyền hình

/** pace() rồi giữ thêm `hold` giây ở cuối cho kịp nghe lời đọc. */
const beat = (n, start, [wide, zoom], hold = 0) => {
  const p = pace(rallies[n], start, wide, zoom), add = ([a, ...rest], d) => [a + hold, ...rest.map((v) => (d ? v + hold : v))];
  return { rally: n, length: p.length + hold, clock: [...p.clock.slice(0, -1), add(p.clock.at(-1), true)], cam: [...p.cam.slice(0, -1), add(p.cam.at(-1), false)] };
};
const lose = { pointText: "-1", gapText: "Bỏ trống" }, win = { gapText: "Vào đây" };

const cuts = [
  { id: "hook", say: "Chơi cầu hoài mà không lên tay? Thử đủ bốn cách này!",
    rally: 2, length: 3.8, point: true, pointText: "-1", tint: 1, labels: { side: -1 }, titles: [[0, "CHƠI HOÀI|KHÔNG LÊN TAY?"], [2.35, "4 CÁCH|LÊN TRÌNH"]],
    clock: [[0, 2.42], [0.22, 2.6], [1.25, 3.65], [1.7, 3.95], [3.8, 5.0]], cam: [[0, [-4.2, 1.9, 10.4], [-0.5, 1.6, 2.4], 52], [1.5, [-3.9, 1.8, 9.9], [-0.55, 1.5, 2.4], 50], [3.8, [-3.7, 1.8, 9.8], [-0.55, 1.5, 2.4], 50]] },

  { id: "a1", step: 1, title: "TỰ TẬP Ở NHÀ|SAI KHÔNG BIẾT", say: "Một, đi học. Tự tập ở nhà, sai cũng chẳng ai sửa.", ...lose, labels: { side: -1, gap: [-40, -150], last: [-60, -150] }, ...beat(0, 0, MIDL, 0.6) },
  { id: "a2", step: 1, title: "CÓ THẦY|SỬA TẠI CHỖ", say: "Có thầy, sai đâu sửa đó, lại được tập bộ pháp di chuyển.", ...win, pointText: "OK", labels: { side: -1, first: [220, -60, 0.4], gap: [-140, 160], last: [-140, 160] }, ...beat(1, 0.3, RIGHT, 0.2) },
  { id: "b1", step: 2, title: "GẶP CAO THỦ|BỊ ĂN HÀNH", say: "Hai, giao lưu với người trên trình. Lúc đầu sẽ thua nhiều.", ...lose, labels: { side: -1, gap: [-80, 150], last: [-80, 150] }, ...beat(2, 0, MIDL, 0.2) },
  { id: "b2", step: 2, title: "THUA CHIÊU NÀO|HỌC CHIÊU ĐÓ", say: "Nhưng thua chiêu nào, mình học luôn chiêu đó!", ...win, labels: { gap: [100, 170], last: [100, 170] }, ...beat(3, 0, RIGHT, 0.4) },
  { id: "c", step: 3, title: "XEM THI ĐẤU|HỌC CHIẾN THUẬT", say: "Ba, xem thi đấu nhiều. Để ý cách họ ép cuối sân, chờ cầu ngắn rồi mới đập.", ...win, labels: { first: [200, -70, 0.3], gap: [60, 150], last: [60, 150] }, ...beat(4, 0, TV, 0.4) },
  { id: "d1", step: 4, title: "HÔM NAY|ĐÁNH DỞ TỆ?", say: "Bốn, quan trọng nhất: đừng nản. Hôm nay đánh dở,", ...lose, labels: { gap: [60, -150], last: [60, -150] }, ...beat(5, 0, MIDR, 0.4) },
  { id: "d2", step: 4, title: "XEM LẠI LỖI|MAI ĐÁNH TIẾP", say: "thì xem lại mình sai ở đâu, mai ra sân đánh tiếp!", ...win, labels: { side: -1, gap: [-140, 160], last: [-140, 160] }, ...beat(6, 0.2, RIGHT, 0.4) },

  { id: "outro", say: "Lưu lại nhé! Trong bốn cách này, bạn còn thiếu cách nào?",
    rally: 3, length: 4.4, title: "LƯU LẠI|TẬP DẦN NHÉ!", list: ["Đi học để được sửa", "Giao lưu người giỏi hơn", "Xem thi đấu nhiều", "Đánh dở cũng không nản"], ask: "Bạn còn thiếu cách nào?",
    clock: [[0, 0.1], [4.4, 3.9]], cam: [[0, [1.0, 3.2, 12.6], [-0.2, 2.8, -0.4], 54], [4.4, [0.8, 3.1, 12.2], [-0.2, 2.8, -0.5], 54]] },
];

export default {
  title: "4 cách lên trình cầu lông", stepWord: "CÁCH", rallies, cuts,
  cover: { rally: 4, at: 3.74, title: ["4 CÁCH", "LÊN TRÌNH"], badge: ["LƯU", "NGAY"], point: false, cam: [[-2.4, 1.2, 12.0], [0.1, 3.0, 1.0], 48] },
};
