/** 4 chiến thuật đánh đơn. Cách viết file này: .agents/skills/badminton-tiktok/references/film-format.md */
import { pace } from "../../lib/film-kit.js";

// Pha cầu. Toạ độ sân (mét): x sang phải, z > 0 là nửa sân của ta, lưới ở z = 0.
const rallies = [
  { id: "cheo-sau", duration: 5.0,
    shots: [{ who: "far", t: -0.35, kind: "over", at: [0, -4.2], apex: 4.0 },
      { who: "near", t: 0.95, kind: "over", at: [0.9, 4.7], apex: 3.2, name: "Đánh thẳng" },
      { who: "far", t: 2.1, kind: "over", at: [1.75, -4.9], apex: 3.9 },
      { who: "near", t: 3.3, kind: "over", at: [0.7, 4.7], apex: 3.15, name: "Chéo sâu", key: true }, { t: 4.3, land: [-2.15, -6.0] }],
    near: [[-1.6, 0.5, 3.9], [2.05, 0.6, 3.8], [5.6, 0.3, 3.6]], far: [[-1.6, 0, -4], [0.45, 0.3, -4.0], [3.3, 0.8, -4.1]],
    miss: { who: "far", t: 4.42, kind: "lift", side: 1, at: [-0.6, -4.6] } },
  { id: "bo-nho-cheo", duration: 4.8,
    shots: [{ who: "far", t: -0.35, kind: "over", at: [0, -4.2], apex: 4.0 },
      { who: "near", t: 0.95, kind: "over", at: [-1.0, 4.5], apex: 3.15, name: "Đánh thẳng" },
      { who: "far", t: 2.05, kind: "lift", side: 1, at: [-1.3, -4.6], apex: 3.0 },
      { who: "near", t: 3.2, kind: "net", side: -1, at: [-0.8, 2.0], apex: 2.0, name: "Bỏ nhỏ chéo", key: true, bend: 0.5, drag: 0.5 }, { t: 4.05, land: [2.1, -0.95] }],
    near: [[-1.6, -0.4, 3.9], [4.3, -0.5, 2.0], [5.4, -0.4, 2.4]], far: [[-1.6, 0, -4], [0.5, -0.2, -3.9], [3.1, -0.55, -3.9]],
    miss: { who: "far", t: 4.35, kind: "lift", side: -1, at: [0.45, -2.9] } },
  { id: "phong-bo-nho", duration: 5.4,
    shots: [{ who: "far", t: -0.35, kind: "over", at: [0, -4.2], apex: 4.0 },
      { who: "near", t: 0.95, kind: "over", at: [0.4, 4.7], apex: 4.0, name: "Phông sâu" },
      { who: "far", t: 2.4, kind: "over", at: [0.3, -5.6], apex: 4.0 },
      { who: "near", t: 3.8, kind: "over", at: [-0.5, 4.3], apex: 2.95, name: "Bỏ nhỏ", key: true, bend: 0.62, drag: 1.6 }, { t: 4.85, land: [1.2, -1.15] }],
    near: [[-1.6, 0.2, 3.9], [2.2, 0, 3.8], [6, -0.2, 3.6]], far: [[-1.6, 0, -4], [0.5, 0.1, -4.0], [3.9, 0.3, -4.5]],
    miss: { who: "far", t: 5.0, kind: "lift", side: -1, at: [0.55, -3.1] } },
  { id: "ep-phong-dap", duration: 4.7,
    shots: [{ who: "far", t: -0.1, kind: "net", side: 1, at: [0.1, -2.1], apex: 2.05, drag: 0.4 },
      { who: "near", t: 0.85, kind: "net", side: 1, at: [0.1, 1.95], apex: 1.98, name: "Thả sát lưới", bend: 0.5, drag: 0.4 },
      { who: "far", t: 1.7, kind: "lift", side: 1, at: [0.7, -2.15], apex: 4.0 },
      { who: "near", t: 3.1, kind: "over", at: [0.3, 3.7], name: "Đập!", key: true, sag: 0.1, drag: 2.2 }, { t: 3.55, land: [-1.75, -4.1] }],
    near: [[-1.6, 0.2, 2.6], [5.3, 0.1, 3.4]], far: [[-1.6, 0.2, -2.2], [3.0, 0.4, -2.7]],
    miss: { who: "far", t: 3.62, kind: "lift", side: 1, at: [-0.35, -3.0] } },
];

// Cảnh. clock: [giây trong cảnh, giây trong pha cầu]. cam: [giây, vị trí máy, điểm nhìn, fov]. say: lời đọc.
const cuts = [
  { id: "hook", say: "Đánh mãi không ăn điểm? Thử ngay bốn chiến thuật này!",
    rally: 3, length: 1, titles: [[0, "ĐÁNH MÃI|KHÔNG ĂN ĐIỂM?"]], tint: 1,
    clock: [[0, 2.89], [0.4, 3.07], [0.75, 3.15], [1, 3.26]], quiet: true, cam: [[0, [-1.6, 0.8, 0.0], [0.15, 2.45, 3.4], 64], [1, [-1.5, 0.8, 0.1], [0.15, 2.5, 3.3], 62]] },
  { id: "hook2", rally: 3, length: 1.9, join: true, point: true, tint: 1, titles: [[-1, "ĐÁNH MÃI|KHÔNG ĂN ĐIỂM?"], [0.65, "THỬ NGAY|4 CHIẾN THUẬT"]],
    clock: [[0, 3.2], [0.38, 3.55], [1.9, 4.3]], cam: [[0, [-2.9, 1.8, -10.0], [-0.8, 0.95, -1.6], 50], [0.5, [-2.8, 1.7, -9.6], [-0.9, 0.85, -1.6], 47], [1.9, [-2.7, 1.7, -9.5], [-0.95, 0.85, -1.6], 46]] },
  { id: "t1", say: "Một: đánh thẳng, kéo đối thủ sang một bên, rồi đánh chéo sâu vào góc trống.",
    rally: 0, step: 1, follow: 0.35, title: "ĐÁNH THẲNG|RỒI CHÉO SÂU",
    labels: { side: -1, first: [-260, 40, 0.2], gap: [-60, -150], last: [-60, -150] },
    ...pace(rallies[0], 0.45, [[1.4, 3.7, 11.2], [0, 0.9, -0.3], 48], [[1.4, 3.8, 10.8], [-0.6, 1.0, -2.6], 41]) },
  { id: "t2", say: "Hai: cũng đánh thẳng, nhưng quả sau thì bỏ nhỏ chéo sân.",
    rally: 1, step: 2, follow: 0.35, title: "ĐÁNH THẲNG|RỒI BỎ NHỎ CHÉO",
    labels: { first: [190, 90, 0.2], gap: [70, 265], last: [70, 265] },
    ...pace(rallies[1], 0.45, [[-3.3, 2.7, 10.4], [0.1, 1.1, 0], 48], [[-3.1, 2.8, 9.8], [0.7, 0.95, -0.6], 41]) },
  { id: "t3", say: "Ba: phông cầu thật sâu, ép đối thủ lùi về cuối sân, rồi bỏ nhỏ sát lưới.",
    rally: 2, step: 3, follow: 0.35, title: "PHÔNG SÂU|RỒI BỎ NHỎ",
    labels: { first: [250, 50, 0.12] },
    ...pace(rallies[2], 0.45, [[1.4, 3.7, 11.2], [0, 1.2, -0.3], 48], [[1.4, 3.6, 10.8], [0.4, 1.05, -1.2], 41]) },
  { id: "t4", say: "Bốn: thả cầu sát lưới, ép đối thủ phông lên, và đập!",
    rally: 3, step: 4, title: "ÉP PHÔNG|RỒI ĐẬP",
    labels: { first: [240, -120, 0.6], gap: [170, -150], last: [170, -150] },
    ...pace(rallies[3], 0.3, [[-2.9, 2.0, -10.6], [-0.4, 1.05, -1.0], 48], [[-2.8, 1.8, -9.7], [-0.85, 0.85, -1.6], 46]) },
  { id: "outro", say: "Lưu lại, ra sân thử nhé! Bạn chọn chiêu số mấy?",
    rally: 0, length: 3.8, title: "LƯU LẠI|RA SÂN THỬ!", list: ["Thẳng, rồi chéo sâu", "Thẳng, rồi bỏ nhỏ chéo", "Phông, rồi bỏ nhỏ", "Ép phông, rồi đập"], ask: "Bạn thử chiêu số mấy?",
    clock: [[0, 0.3], [3.8, 4.1]], cam: [[0, [1.4, 3.2, 12.4], [0, 2.6, -0.4], 54], [3.8, [1.2, 3.1, 12], [0, 2.6, -0.5], 54]] },
];

export default {
  title: "4 chiến thuật đánh đơn", rallies, cuts,
  cover: { rally: 3, at: 3.68, title: ["4 CHIÊU", "ĂN ĐIỂM"], badge: ["ĐÁNH", "ĐƠN"], cam: [[-2.2, 1.35, -9.3], [-1.0, 1.36, -2.6], 45] },
};
