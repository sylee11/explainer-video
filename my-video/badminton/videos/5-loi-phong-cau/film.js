/** 5 lỗi phông cầu người mới hay mắc: mỗi lỗi một pha sai (-1) rồi một pha sửa (+1). Cách viết: .agents/skills/badminton-tiktok/references/film-format.md */
import { pace } from "../../lib/film-kit.js";

const feed = { who: "far", t: -0.35, kind: "over", at: [0, -4.2], apex: 3.6 }; // đối thủ phông sang trước khi vào cảnh
const farIdle = [[-1.6, 0, -4], [0.8, 0, -3.8]];

const rallies = [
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

// Góc máy: sau lưng mình lệch phải / lệch trái / thấp để thấy cầu đập xuống sân mình
const RIGHT = [[[1.4, 3.7, 11.4], [0, 1.5, -0.3], 49], [[1.4, 3.7, 11.2], [0.1, 1.4, -1.2], 46]];
const LEFT = [[[-3.0, 2.9, 11.0], [0, 1.5, 0], 49], [[-2.9, 3.0, 10.8], [0.2, 1.4, -1], 46]];
const LOW = [[[2.9, 2.4, 11.4], [0.2, 1.3, 0.6], 50], [[2.9, 2.2, 10.9], [0.5, 1.2, 1.0], 48]];
const MIDR = [[[1.7, 2.6, 11.8], [0.2, 1.2, 0.6], 51], [[1.7, 2.5, 11.5], [0.3, 1.0, 0.8], 50]]; // người bên trái, cầu rơi bên phải
const MIDL = [[[-1.7, 2.6, 11.8], [-0.2, 1.2, 0.6], 51], [[-1.7, 2.5, 11.5], [-0.3, 1.0, 0.8], 50]];

/** pace() rồi giữ thêm `hold` giây ở cuối cho kịp nghe lời đọc. */
const beat = (n, start, [wide, zoom], hold = 0) => {
  const p = pace(rallies[n], start, wide, zoom), add = ([a, ...rest], d) => [a + hold, ...rest.map((v) => (d ? v + hold : v))];
  return { rally: n, length: p.length + hold, clock: [...p.clock.slice(0, -1), add(p.clock.at(-1), true)], cam: [...p.cam.slice(0, -1), add(p.cam.at(-1), false)] };
};
const wrong = { pointText: "-1", gapText: "Bỏ trống" }, right = { gapText: "Vào đây" };

const cuts = [
  { id: "hook", say: "Phông cầu mà cứ bị đập? Coi chừng năm lỗi này!",
    rally: 2, length: 1, titles: [[0, "PHÔNG CẦU|LÀ BỊ ĐẬP?"]], tint: 1, quiet: true,
    clock: [[0, 2.29], [0.4, 2.47], [0.75, 2.55], [1, 2.66]], cam: [[0, [1.4, 0.8, 0.6], [-0.3, 2.45, -2.6], 64], [1, [1.3, 0.8, 0.5], [-0.3, 2.5, -2.5], 62]] },
  { id: "hook2", rally: 2, length: 2.1, join: true, point: true, tint: 1, pointText: "-1", labels: { side: -1 }, titles: [[-1, "PHÔNG CẦU|LÀ BỊ ĐẬP?"], [0.65, "5 LỖI|PHÔNG CẦU"]],
    clock: [[0, 2.6], [0.38, 2.95], [2.1, 3.9]], cam: [[0, ...LOW[0]], [0.5, ...LOW[1]], [2.1, ...LOW[1]]] },

  { id: "s1", labels: { side: -1, first: [-230, -70, 0.35], gap: [-40, -150], last: [-60, -150] }, step: 1, title: "CHỜ CẦU RƠI|MỚI ĐÁNH", say: "Một: chờ cầu rơi thấp mới đánh. Cầu đi yếu, dễ bị đập.", ...wrong, rally: 0, length: 4.7, // quay chậm lúc chạm cầu thấp cho kịp thấy
    clock: [[0, 0.4], [0.75, 1.25], [1.45, 1.5], [2.1, 2.0], [3.0, 3.07], [3.5, 3.27], [3.85, 3.6], [4.7, 4.35]], cam: [[0, ...MIDL[0]], [3.5, ...MIDL[0]], [3.97, ...MIDL[1]], [4.7, ...MIDL[1]]] },
  { id: "d1", labels: { side: -1, gap: [-220, 100], last: [-220, 100] }, step: 1, title: "SỬA: LÙI SỚM|ĐÁNH TRÊN CAO", say: "Lùi sớm, xoay người, chạm cầu ở trên cao, trước mặt.", ...right, ...beat(1, 0, RIGHT, 0.4) },
  { id: "s2", labels: { gap: [60, -150], last: [60, -150] }, step: 2, title: "PHÔNG NGẮN|GIỮA SÂN", say: "Hai: phông ngắn, cầu rơi giữa sân là mời đối thủ đập.", ...wrong, ...beat(2, 0, MIDR, 0.5) },
  { id: "d2", labels: { gap: [-110, 140], last: [-110, 140] }, step: 2, title: "SỬA: PHÔNG|TỚI CUỐI SÂN", say: "Vung hết tay, đưa cầu tới sát vạch cuối sân.", ...right, ...beat(3, 0, LEFT, 0.3) },
  { id: "s3", labels: { side: -1, gap: [-40, -150], last: [-60, -150] }, step: 3, title: "PHÔNG THẤP|BỊ CHẶN", say: "Ba: phông quá thấp, cầu chưa qua đầu đã bị chặn.", ...wrong, ...beat(4, 0, MIDL, 0.6) },
  { id: "d3", labels: { gap: [200, 120], last: [200, 120] }, step: 3, title: "SỬA: ĐÁNH|VỒNG LÊN CAO", say: "Hơi ngửa mặt vợt, cho cầu bay vồng qua đầu đối thủ.", ...right, ...beat(5, 0, RIGHT, 0.3) },
  { id: "s4", labels: { gap: [40, -150], last: [60, -150] }, step: 4, title: "PHÔNG MÃI|MỘT GÓC", say: "Bốn: lần nào cũng phông một góc, đối thủ đứng chờ sẵn.", ...wrong, ...beat(6, 0, LOW, 0.4) },
  { id: "d4", labels: { gap: [200, 120], last: [200, 120] }, step: 4, title: "SỬA: ĐỔI GÓC|ÉP TRÁI TAY", say: "Đổi góc liên tục, ép sâu vào bên trái tay.", ...right, ...beat(7, 0, RIGHT, 0.3) },
  { id: "s5", labels: { gap: [80, 150], last: [80, 150] }, step: 5, title: "PHÔNG XONG|ĐỨNG NHÌN", say: "Năm, lỗi nặng nhất: phông xong đứng nhìn. Họ bỏ nhỏ là thua!", ...wrong, ...beat(8, 0, MIDR, 0.3) },
  { id: "d5", labels: { side: -1, gap: [-140, 160], last: [-140, 160] }, step: 5, title: "SỬA: VỀ NGAY|GIỮA SÂN", say: "Đánh xong về giữa sân ngay, quả nào cũng kịp.", ...right, ...beat(9, 0.3, RIGHT) },

  { id: "outro", say: "Lưu lại, ra sân sửa từng lỗi nhé! Bạn đang mắc lỗi số mấy?",
    rally: 3, length: 4.6, title: "LƯU LẠI|SỬA TỪNG LỖI", list: ["Chạm cầu quá thấp", "Phông ngắn giữa sân", "Phông quá thấp", "Phông mãi một góc", "Phông xong đứng nhìn"], ask: "Bạn mắc lỗi số mấy?",
    clock: [[0, 0.1], [4.6, 4.0]], cam: [[0, [1.0, 3.2, 12.6], [-0.2, 3.0, -0.4], 54], [4.6, [0.8, 3.1, 12.2], [-0.2, 3.0, -0.5], 54]] },
];

export default {
  title: "5 lỗi phông cầu người mới hay mắc", stepWord: "LỖI", rallies, cuts,
  cover: { rally: 2, at: 3.09, title: ["5 LỖI SAI", "PHÔNG CẦU"], badge: ["NGƯỜI", "MỚI"], pointText: "-1", cam: [[2.6, 1.6, 9.9], [0.75, 1.3, 2.6], 48] },
};
