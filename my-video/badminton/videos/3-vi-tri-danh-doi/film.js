/** 3 vị trí di chuyển cơ bản trong đánh đôi. Cam = tôi (near), vàng = bạn cùng đội (near2), xanh = đối thủ. Cách viết: .agents/skills/badminton-tiktok/references/film-format.md */
import { beat } from "../../lib/film-kit.js";

const SMASH = { sag: 0.26, drag: 2.2 };
const DROP = { apex: 3.02, bend: 0.62, drag: 1.6 };

const rallies = [
  { id: "dung-nhau", duration: 3.6, crash: true, // cầu vào giữa, hai người cùng lao vào
    shots: [{ who: "near", t: -0.35, kind: "lift", side: 1, at: [-1.2, 3.6], apex: 3.8 }, { who: "far", t: 1.2, kind: "over", at: [0.2, -4.2], name: "Vào giữa", key: true, ...SMASH }, { t: 1.7, land: [0.0, 3.3] }],
    near: [[-1.6, -1.2, 3.8], [1.2, -1.2, 3.9], [3.0, -0.8, 4.0], [4.4, -0.8, 4.0]], near2: [[-1.6, 1.2, 3.8], [1.2, 1.2, 3.9], [3.0, 0.8, 4.0], [4.4, 0.8, 4.0]],
    far: [[-1.6, 0, -4], [3, 0.1, -4]], far2: [[-1.6, -1.1, -2.3], [4, -1.1, -2.3]],
    miss: [{ who: "near", t: 1.95, kind: "lift", side: 1, at: [-0.7, 3.9] }, { who: "near2", t: 2.0, kind: "lift", side: -1, at: [0.7, 3.9] }] },
  { id: "thu-ngang", duration: 7.6, // hai người ngang hàng, đỡ hai cú đập rồi chặn ngắn
    shots: [{ who: "near2", t: -0.35, kind: "lift", side: 1, at: [1.2, 3.6], apex: 3.4 },
      { who: "far", t: 1.2, kind: "over", at: [0.6, -4.4], ...SMASH }, { who: "near2", t: 1.72, kind: "lift", side: 1, at: [1.25, 3.7], apex: 3.4 },
      { who: "far", t: 3.2, kind: "over", at: [0.3, -4.5], ...SMASH }, { who: "near", t: 3.72, kind: "lift", side: -1, at: [-1.2, 3.7], apex: 3.4 },
      { who: "far", t: 5.2, kind: "over", at: [0.6, -4.5], ...SMASH }, { who: "near", t: 5.72, kind: "lift", side: 1, at: [-1.25, 3.7], apex: 2.1, name: "Đỡ ngắn", key: true }, { t: 6.75, land: [0.35, -1.4] }],
    near: [[-1.6, -1.25, 3.8], [2.4, -1.25, 3.8], [7.6, -1.2, 3.7]], near2: [[-1.6, 1.25, 3.8], [3.2, 1.25, 3.8], [7.6, 1.2, 3.8]],
    far: [[-1.6, 0.4, -4.2], [6.6, 0.5, -4.2]], far2: [[-1.6, -1.5, -2.6], [5.6, -1.5, -2.7], [7.2, -1.2, -2.6]],
    low: { near: [[0, 0.13], [7, 0.13]], near2: [[0, 0.13], [7, 0.13]] } },
  { id: "ai-do-thi-len", duration: 5.4, // cam đỡ đập rồi lên lưới, vàng lùi giữ phía sau và đập
    shots: [{ who: "near2", t: -0.35, kind: "lift", side: 1, at: [1.2, 3.6], apex: 3.4 },
      { who: "far", t: 1.2, kind: "over", at: [0.6, -4.4], ...SMASH }, { who: "near", t: 1.72, kind: "lift", side: 1, at: [-1.25, 3.7], apex: 2.1 },
      { who: "far2", t: 2.75, kind: "lift", side: 1, at: [-2.15, -2.5], apex: 3.7 }, { who: "near2", t: 4.15, kind: "over", at: [0.4, 4.7], name: "Đập!", key: true, ...SMASH }, { t: 4.62, land: [1.9, -4.4] }],
    near: [[-1.6, -1.25, 3.8], [2.9, -0.6, 2.5], [3.6, -0.5, 2.3], [5.6, -0.5, 2.2]], near2: [[-1.6, 1.25, 3.8], [1.8, 1.25, 3.8], [2.9, 0.8, 4.4], [5.6, 0.4, 4.2]],
    far: [[-1.6, 0.4, -4.2], [2.6, 0.32, -4.0], [5.4, 0.25, -3.9]], far2: [[-1.6, -1.7, -2.5], [4.4, -2.1, -3.0], [5.4, -2.0, -3.1]],
    low: { near: [[1.0, 0.13], [2.2, 0.13], [2.9, 0]], near2: [[1.0, 0.13], [2.0, 0.13], [2.9, 0]] },
    miss: { who: "far", t: 4.85, kind: "lift", side: -1, at: [0.7, -4.0] } },
  { id: "cong-truoc-sau", duration: 6.0, // cam đập phía sau, vàng chờ trên lưới kết liễu
    shots: [{ who: "far2", t: -0.35, kind: "lift", side: 1, at: [-1.2, -3.6], apex: 3.8 },
      { who: "near", t: 1.2, kind: "over", at: [-0.7, 4.6], ...SMASH }, { who: "far", t: 1.72, kind: "lift", side: 1, at: [1.2, -3.7], apex: 3.8 },
      { who: "near", t: 3.2, kind: "over", at: [-0.9, 4.6], ...SMASH }, { who: "far2", t: 3.72, kind: "lift", side: 1, at: [-1.2, -3.7], apex: 2.2 },
      { who: "near2", t: 4.75, kind: "over", at: [0.6, 1.9], name: "Kết liễu", key: true, sag: 0.05, drag: 2.0 }, { t: 5.15, land: [0.1, -4.0] }],
    near: [[-1.6, -0.7, 4.4], [2.2, -0.8, 4.4], [5.0, -0.8, 4.3], [6.4, -0.8, 4.3]], near2: [[-1.6, 0.6, 2.1], [3.6, 0.6, 2.1], [6.4, 0.5, 2.1]],
    far: [[-1.6, 1.25, -3.8], [6.4, 1.2, -3.8]], far2: [[-1.6, -1.25, -3.8], [6.4, -1.2, -3.8]],
    miss: { who: "far", t: 5.35, kind: "lift", side: -1, at: [1.0, -3.8] } },
  { id: "cung-len-luoi", duration: 5.8, // sai: hai người cùng ở lưới, cầu qua đầu
    shots: [{ who: "far", t: -0.6, kind: "over", at: [0, -4.4], apex: 3.6 }, { who: "near", t: 0.8, kind: "over", at: [-0.6, 4.4], ...DROP },
      { who: "far2", t: 1.85, kind: "net", side: 1, at: [-0.5, -1.7], apex: 2.0 }, { who: "near2", t: 2.7, kind: "net", side: 1, at: [0.6, 1.6], apex: 2.0 },
      { who: "far2", t: 3.55, kind: "lift", side: -1, at: [-0.5, -2.8], apex: 3.5, name: "Đẩy qua đầu", key: true }, { t: 4.95, land: [0.1, 5.0] }],
    near: [[-1.6, -0.4, 4.2], [3.1, -0.9, 2.4], [4.1, -0.9, 2.2], [5.3, -0.7, 3.1], [6.4, -0.6, 3.4]], near2: [[-1.6, 0.6, 2.2], [3.9, 0.7, 2.1], [5.2, 0.8, 3.0], [6.4, 0.8, 3.2]],
    far: [[-1.6, 0.4, -4.2], [6, 0.8, -4.1]], far2: [[-1.6, -0.7, -2.2], [6, -0.9, -2.4]] },
  { id: "xoay-vong", duration: 7.8, // cam bỏ nhỏ rồi lên, vàng lùi; rồi đổi lại
    shots: [{ who: "far2", t: -0.35, kind: "lift", side: 1, at: [-1.5, -2.8], apex: 3.8 },
      { who: "near", t: 1.2, kind: "over", at: [-0.4, 4.7], ...DROP }, { who: "far2", t: 2.35, kind: "lift", side: 1, at: [-1.9, -2.3], apex: 3.8 },
      { who: "near2", t: 3.95, kind: "over", at: [0.4, 4.7], ...DROP }, { who: "far", t: 5.1, kind: "lift", side: 1, at: [1.7, -2.5], apex: 3.8 },
      { who: "near", t: 6.7, kind: "over", at: [-0.3, 4.6], name: "Đập!", key: true, ...SMASH }, { t: 7.17, land: [-0.1, -4.6] }],
    near: [[-1.6, -0.3, 4.4], [2.5, -1.1, 3.1], [3.3, -0.6, 2.1], [4.3, -0.6, 2.1], [5.3, -1.1, 3.3], [8.4, -0.2, 4.2]],
    near2: [[-1.6, 0.4, 2.1], [1.3, 0.5, 2.1], [2.5, 1.1, 3.6], [5.2, 1.1, 3.2], [6.2, 0.4, 2.1], [8.4, 0.3, 2.1]],
    far: [[-1.6, 1.4, -3.8], [3.6, 1.6, -3.4], [7.0, 1.7, -3.1], [8.4, 1.6, -3.3]], far2: [[-1.6, -1.5, -3.2], [4, -1.8, -3.2], [8.4, -1.6, -3.6]] },
  { id: "sat-nhau", duration: 5.2, // sai: đứng sát, hở nguyên nửa sân
    shots: [{ who: "far", t: -0.35, kind: "over", at: [0.2, -4.4], apex: 3.6 }, { who: "near", t: 1.1, kind: "over", at: [-1.3, 4.3], apex: 3.6 },
      { who: "far", t: 2.6, kind: "over", at: [0.5, -4.3], name: "Vào chỗ hở", key: true, ...SMASH }, { t: 3.1, land: [1.7, 3.8] }],
    near: [[-1.6, -1.3, 3.8], [2.4, -1.4, 3.8], [5.6, -1.4, 3.8]], near2: [[-1.6, -0.15, 3.5], [2.6, -0.25, 3.6], [5.6, 0.3, 3.8]],
    far: [[-1.6, 0.3, -4], [5.6, 0.5, -4]], far2: [[-1.6, -1.1, -2.2], [5.6, -1.1, -2.2]],
    miss: { who: "near2", t: 3.42, kind: "lift", side: 1, at: [0.25, 3.8] } },
];

// Góc máy: cao để thấy đội hình trên mặt sân
const BACK = [[[0.2, 5.2, 12.8], [0, 0.8, 0.2], 50], [[0.3, 5.0, 12.4], [0.1, 0.7, 0.1], 49]];
const HIGH = [[[0, 7.6, 13.2], [0, 1.3, 0.0], 50], [[0, 7.4, 12.8], [0.1, 1.15, -0.2], 49]];
const DEEP = [[[0.2, 6.2, 14.2], [0, 0.8, 0.2], 50], [[0.2, 6.2, 14.0], [0, 0.6, 0.3], 50]];
const SIDE = [[[-3.4, 6.0, 12.6], [0, 1.3, 0.1], 50], [[-3.2, 5.8, 12.3], [0.1, 1.15, -0.1], 49]];

/** Cảnh n dài đúng `giây` cho khớp lời đọc. */
const play = (n, cams, seconds) => ({ rally: n, ...beat(rallies[n], cams, seconds) });
/** Như play nhưng diễn chậm lại: pha cầu vốn dài `gốc` giây được kéo ra đủ `giây`, không phải giữ hình ở cuối. */
const slow = (n, cams, base, seconds) => { const b = beat(rallies[n], cams, base), k = seconds / base; return { rally: n, length: seconds, clock: b.clock.map(([a, t]) => [a * k, t]), cam: b.cam.map(([a, ...v]) => [a * k, ...v]) }; };
const lose = { pointText: "-1" };

const cuts = [
  { id: "hook", say: "Đánh đôi mà cứ đụng vợt nhau, rồi đứng nhìn cầu rơi?", rally: 0, length: 3.3, titles: [[0, "ĐÁNH ĐÔI|CỨ ĐỤNG NHAU?"]], tint: 1, point: true, pointText: "-1", labels: { side: 1, point: [-150, 270] },
    clock: [[0, 0.98], [0.28, 1.2], [0.9, 1.7], [1.7, 2.25], [3.3, 3.2]], cam: [[0, [0.2, 3.4, 11.6], [0, 1.55, 0.6], 50], [3.3, [0.2, 3.1, 10.8], [0, 1.35, 0.9], 48]] },
  { id: "hook2", say: "Không phải thiếu ăn ý, mà là đứng sai chỗ! Nhớ ba vị trí này, nhất là số ba, chỗ hay rối nhất.", rally: 5, length: 6.8, join: true, tint: 1, title: "NHỚ 3 VỊ TRÍ|LÀ HẾT RỐI",
    clock: [[0, 0.7], [6.8, 6.4]], cam: [[0, ...HIGH[0]], [6.8, ...HIGH[1]]] },
  { id: "k1", step: 1, title: "PHÒNG THỦ|ĐỨNG NGANG", say: "Một: phòng thủ, đứng ngang hàng. Mỗi người giữ nửa sân. Hạ thấp người, vợt đưa ra trước, mắt nhìn người đang đập.", gapText: "Hở lưới",
    link: [[0.5, 3.6, "Ngang hàng", "", [0, 40]]], labels: { side: 1, gap: [-30, 170], last: [-30, 170] }, ...slow(1, BACK, 7.4, 8.2) },
  { id: "k1b", step: 1, title: "AI ĐỠ ĐẬP|THÌ LÊN LƯỚI", say: "Ai đỡ cú đập, người đó lên lưới. Người còn lại, lùi vào giữa giữ phía sau.", gapText: "Hở sườn",
    roles: [[1.65, 2.8, "near", "Tôi lên", 36.5], [1.3, 2.6, "near2", "Bạn lùi"]], labels: { side: 1, gap: [90, -115], last: [90, -115], point: [0, -20] }, ...play(2, BACK, 5.4) },
  { id: "k2", step: 2, title: "TẤN CÔNG|ĐỨNG TRƯỚC SAU", say: "Hai: tấn công, đổi thành trước sau. Người sau cứ đập, người trước chờ sẵn ở lưới, cầu ngắn là kết liễu!", gapText: "Chỗ trống",
    roles: [[1.4, 2.85, "near", "Sau", -60], [1.9, 3.5, "near2", "Trước"]], link: [[0.3, 3.4]], labels: { side: 0, gap: [-190, 120], last: [-190, 120], point: [0, -30] }, ...slow(3, SIDE, 6.2, 7.0) },
  { id: "k2b", step: 2, title: "ĐỪNG CÙNG|LAO LÊN LƯỚI", say: "Nhưng đừng cả hai cùng lao lên, phía sau trống trơn, họ đẩy một phát là xong!", ...lose, gapText: "Trống trơn", labels: { side: 1, gap: [40, -150], last: [40, -125], point: [20, 50] }, ...play(4, DEEP, 4.9) },
  { id: "k3", step: 3, title: "XOAY VÒNG|BẠN LÊN TÔI LÙI", say: "Ba: xoay vòng. Tôi lên trước, bạn lùi sau. Bạn lên trước, tôi lùi sau. Ai vừa bỏ nhỏ thì lên lưới, người kia tự lùi!", gapText: "Chỗ trống",
    roles: [[1.88, 3.85, "near", "Tôi lên", 40], [1.88, 3.7, "near2", "Bạn lùi"], [4.5, 6.2, "near", "Tôi lùi"], [4.5, 6.2, "near2", "Bạn lên", -20]], labels: { side: 0, gap: [-190, 160], last: [-190, 160], point: [0, -30] }, ...slow(5, HIGH, 8.0, 9.8) },
  { id: "k3b", step: 3, title: "GIỮ KHOẢNG CÁCH|2 ĐẾN 3 MÉT", say: "Và luôn cách nhau chừng hai, ba mét. Đứng sát quá, là hở nguyên nửa sân!", ...lose, gapText: "Hở nửa sân", link: [[0.6, 2.8, "Sát quá!", "bad", [18, 64]]], labels: { side: -1, gap: [0, -140], last: [40, -165], point: [20, 130] }, ...play(6, BACK, 5.2) },
  { id: "outro", say: "Thủ thì ngang, công thì dọc, rồi xoay vòng. Gửi ngay cho đồng đội của bạn! Cặp bạn hay rối ở số mấy?", rally: 5, length: 7.5, title: "CẶP BẠN|RỐI Ở SỐ MẤY?",
    list: ["Thủ: đứng ngang", "Công: trước sau", "Xoay: người lên, người lùi"], ask: "Gửi cho đồng đội!", clock: [[0, 0.2], [7.5, 6.9]], cam: [[0, [0, 7.6, 14.2], [0, 2.7, 0.0], 57], [7.5, [0, 7.4, 13.9], [0, 2.7, 0.0], 57]] },
];

export default {
  title: "3 vị trí cơ bản trong đánh đôi", stepWord: "VỊ TRÍ", rallies, cuts,
  cover: { rally: 0, at: 2.0, title: ["ĐÁNH ĐÔI", "HẾT ĐỤNG NHAU"], badge: ["3", "VỊ TRÍ"], point: false, cam: [[0.3, 3.0, 11.0], [0.05, 1.5, 1.5], 50] },
};
