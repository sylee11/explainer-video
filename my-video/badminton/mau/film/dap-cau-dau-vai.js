/** Đập cầu đau vai: ba thói quen, mỗi cái một cặp sai/đúng cùng quả cầu và góc máy; rồi lúc nào ngưng, lúc nào đi khám. Kịch bản: scripts/dap-cau-dau-vai.md */
import { staged } from "../../lib/film-kit.js";
const SMASH = { sag: 0.1, drag: 2.2 };
const feed = { who: "far", t: -0.35, kind: "over", at: [0.1, -4.4], apex: 3.5 };
const farHome = [[-1.6, 0.1, -4], [0.9, 0, -3.8]];

/** Bốn cú đập liền nhau, xanh múc lên liên tục. */
const spam = Array.from({ length: 4 }, (_, i) => [{ who: "near", t: 1.0 + i * 1.7, kind: "over", at: [i % 2 ? 0.3 : -0.2, 3.5], ...SMASH }, { who: "far", t: 1.5 + i * 1.7, kind: "lift", side: i % 2 ? 1 : -1, at: [i % 2 ? -0.3 : 0.3, -3.7], apex: 3.4 }]).flat();
spam[6] = { ...spam[6], name: "Đập nữa", key: true };

const rallies = [
  { id: "dap-dau", duration: 6, relax: { near: [[1.9, 9]] }, // 0: đập ăn điểm rồi ôm vai
    shots: [feed, { who: "near", t: 1.1, kind: "over", at: [-0.2, 3.7], name: "Đập", key: true, ...SMASH }, { t: 1.56, land: [1.2, -4.4] }],
    near: [[-1.6, 0, 3.8], [2.6, -0.2, 3.7], [7, -0.2, 3.7]], far: [...farHome, [3, 0.3, -3.7], [7, 0.2, -3.8]], miss: { who: "far", t: 1.76, kind: "lift", side: -1, at: [0.3, -3.8] } },
  { id: "phong-qua-lai", duration: 9.8, // 1
    shots: [{ who: "far", t: -0.35, kind: "over", at: [0.8, -4.6], apex: 3.5 }, { who: "near", t: 1.1, kind: "over", at: [-1.1, 4.5], apex: 3.5 }, { who: "far", t: 2.5, kind: "over", at: [-1.0, -4.7], apex: 3.5 }, { who: "near", t: 3.9, kind: "over", at: [1.1, 4.5], apex: 3.5 },
      { who: "far", t: 5.3, kind: "over", at: [1.0, -4.7], apex: 3.5 }, { who: "near", t: 6.7, kind: "over", at: [-1.0, 4.5], apex: 3.5, name: "Phông", key: true }, { who: "far", t: 8.1, kind: "over", at: [-0.8, -4.7], apex: 3.5 }, { t: 9.5, land: [0.9, 5.4] }],
    near: [[-1.6, 0, 3.8], [2.5, 0, 3.7], [5.3, 0, 3.7], [8.1, 0, 3.7], [10.5, 0.4, 4.4]], far: [[-1.6, 0.4, -4], [1.1, 0, -3.8], [3.9, 0, -3.8], [6.7, 0, -3.8], [10.5, 0, -3.8]] },
  { id: "dung-dap", duration: 5.6, relax: { near: [[2.2, 9]] }, // 2: đứng yên, đập bằng mỗi cánh tay
    shots: [feed, { who: "near", t: 1.35, kind: "arm", at: [0, 3.6], name: "Đập bằng tay", key: true, apex: 2.7, bend: 0.5, drag: 0.8 }, { who: "far", t: 2.4, kind: "lift", side: 1, at: [-0.3, -3.6], apex: 3.6 }, { t: 4.1, land: [0.7, 5.6] }],
    near: [[-1.6, 0, 3.6], [0.4, 0, 3.6], [2.6, 0, 3.6], [7, 0, 3.6]], far: [...farHome, [3.9, -0.1, -3.8], [7, 0, -3.8]] },
  { id: "ca-nguoi", duration: 5.6, // 3: đạp chân, xoay người, vung
    shots: [feed, { who: "near", t: 1.35, kind: "over", at: [0, 3.6], name: "Đập cả người", key: true, ...SMASH }, { who: "far", t: 1.87, kind: "lift", side: 1, at: [-0.3, -3.8], apex: 3.4 }, { who: "near", t: 3.35, kind: "over", at: [0.1, 3.7], apex: 3.4 }, { who: "far", t: 4.75, kind: "over", at: [0.2, -4.6], apex: 3.4 }, { t: 5.5, land: [0.3, 5] }],
    near: [[-1.6, 0, 3.7], [4.6, 0, 3.7], [7, 0, 3.7]], far: [...farHome, [3.2, 0, -3.9], [7, 0, -3.9]] },
  { id: "sau-dau", duration: 5.6, relax: { near: [[2.4, 9]] }, // 4: lùi trễ, cầu đã ở sau đầu
    shots: [feed, { who: "near", t: 1.5, kind: "late", at: [0, 4.2], name: "Với ra sau", key: true, apex: 2.9, bend: 0.5, drag: 0.8 }, { who: "far", t: 2.6, kind: "over", at: [0.1, -2.7], ...SMASH }, { t: 3.08, land: [-1.4, 3.6] }],
    near: [[-1.6, 0, 3.0], [0.35, 0, 3.0], [2.8, 0, 4.1], [7, 0, 4.1]], far: [...farHome, [4, 0.1, -2.8], [7, 0.1, -2.9]] },
  { id: "truoc-mat", duration: 5.6, // 5: cùng quả đó, lùi sớm
    shots: [feed, { who: "near", t: 1.35, kind: "over", at: [0, 4.2], name: "Trước mặt", key: true, ...SMASH }, { who: "far", t: 1.89, kind: "lift", side: 1, at: [-0.3, -3.8], apex: 3.4 }, { who: "near", t: 3.35, kind: "over", at: [0.1, 4.0], apex: 3.4 }, { who: "far", t: 4.75, kind: "over", at: [0.2, -4.6], apex: 3.4 }, { t: 5.5, land: [0.3, 5] }],
    near: [[-1.6, 0, 3.0], [-0.4, 0, 3.2], [4.6, 0, 3.8], [7, 0, 3.8]], far: [...farHome, [3.2, 0, -3.9], [7, 0, -3.9]] },
  { id: "dap-bu", duration: 8.6, // 6
    shots: [feed, ...spam, { t: 8.2, land: [0.8, 5.6] }],
    near: [[-1.6, 0, 3.7], [8.6, 0, 3.7]], far: [[-1.6, 0.1, -4], [0.7, 0.2, -3.8], [9, 0, -3.8]] },
  { id: "thoi-nghi", duration: 8, relax: { near: [[-2, 40]], far: [[1.1, 40]] }, // 7: xanh đưa cầu, cam ôm vai không đánh
    shots: [{ who: "far", t: 0.3, kind: "lift", side: 1, at: [0.6, -3.4], apex: 3.5, name: "Múc", key: true }, { t: 1.95, land: [-1.2, 3.7] }],
    near: [[-1.6, 0.1, 3.9], [2, 0.15, 3.9], [5, 0.05, 3.95], [9, 0.1, 3.9]], far: [[-1.6, 0.6, -3.4], [3, 0.5, -3.3], [9, 0.4, -3.3]] },
];

const LOW = [[[-2.4, 1.9, 10.4], [-0.1, 1.95, 1.2], 50], [[-2.1, 1.85, 9.7], [-0.1, 1.9, 1.6], 48]];
const HIGH = [[[-0.4, 7.2, 13.8], [0, 2.1, -0.4], 50], [[0.4, 6.9, 13.3], [0, 2.0, -0.4], 50]];
const SIDE = [[[-6.0, 2.5, 7.6], [0.2, 2.25, 2.3], 50], [[-5.7, 2.4, 7.3], [0.2, 2.2, 2.4], 50]];
const PROF = [[[-6.3, 2.2, 5.6], [0, 2.25, 3.2], 50], [[-6.0, 2.15, 5.5], [0, 2.2, 3.3], 50]];
const BACK = [[[1.7, 3.4, 12.2], [0, 1.95, 0.6], 50], [[1.4, 3.2, 11.6], [0, 1.9, 0.7], 49]];
const FRONT = [[[1.0, 2.0, 0.35], [0.05, 1.85, 4.3], 62], [[0.8, 1.95, 0.6], [0.05, 1.85, 4.3], 61]];
const still = (a) => [a, a];

const cuts = [
  { id: "hook", say: "Đập một cú, nhăn mặt một cái? Vai bạn đang kêu cứu đó!", title: "ĐẬP MỘT CÚ|VAI KÊU CỨU?", tint: 1, rally: 0, point: true,
    aim: [[1.7, 9, "near", "near"]], look: [[1.9, 9, "near", "cam"]], pain: [[1.5, 9, "near"]], roles: [[2.1, 4.1, "near", "Ui, cái vai!"]], ...staged(rallies[0], [[0, 0.85], [0.35, 1.1], [0.85, 1.56], [1.2, 1.9], [4.1, 4.6]], LOW) },
  { id: "hook2", say: "Đau vai thì nhiều lý do lắm. Nhưng coi thử ba thói quen này, bạn dính mấy cái!", titles: [[0, "ĐAU VAI|NHIỀU LÝ DO"], [2.3, "3 THÓI QUEN|BẠN DÍNH MẤY?"]], tint: 1, rally: 1, quiet: true, ...staged(rallies[1], [[0, 0.3], [5.4, 5.7]], HIGH) },

  { id: "k1", step: 1, plain: true, quiet: true, pointText: "", say: "Đầu tiên: đứng một cục, đập bằng mỗi cánh tay. Muốn mạnh là phải gồng cái vai!", title: "ĐỨNG MỘT CỤC|GỒNG VAI ĐẬP", rally: 2,
    pain: [[3.0, 9, "near"]], ...staged(rallies[2], [[0, 0.1], [2.3, 1.2], [3.1, 1.5], [3.7, 1.9], [5.4, 3.5]], SIDE) },
  { id: "k1b", step: 1, plain: true, quiet: true, pointText: "", say: "Thử đạp chân, xoay người, rồi tay mới vung. Có cả người phụ, vai đỡ phải gồng!", title: "ĐẠP CHÂN, XOAY|TAY VUNG SAU", rally: 3,
    ...staged(rallies[3], [[0, 0.3], [0.7, 0.75], [2.5, 1.3], [3.0, 1.6], [5.4, 3.75]], SIDE) },
  { id: "k2", step: 2, plain: true, quiet: true, pointText: "", say: "Thứ hai: cầu trôi ra sau đầu rồi mà vẫn ráng đập. Vừa mất lực, vừa khổ cái vai!", title: "CẦU SAU ĐẦU|VẪN RÁNG ĐẬP", rally: 4,
    pain: [[3.2, 9, "near"]], ...staged(rallies[4], [[0, 0.1], [2.0, 1.25], [3.2, 1.55], [3.8, 2.0], [5.4, 3.5]], PROF) },
  { id: "k2b", step: 2, plain: true, quiet: true, pointText: "", say: "Lùi sớm, đón cầu trên cao trước mặt rồi hãy đập. Lỡ trễ thì trả cầu qua thôi, đừng đập!", titles: [[0, "LÙI SỚM|ĐÓN TRƯỚC MẶT"], [3.4, "LỠ TRỄ RỒI|THÌ ĐỪNG ĐẬP"]], rally: 5,
    ...staged(rallies[5], [[0, -0.5], [1.7, 1.1], [2.4, 1.4], [2.9, 1.8], [5.8, 4.3]], PROF) },
  { id: "k3", step: 3, rage: [20, 100, 1.6], plain: true, quiet: true, pointText: "", say: "Thứ ba: nghỉ chơi cả tháng, vừa ra sân là đập bù cho đã. Vai chưa kịp quen mà!", title: "NGHỈ CẢ THÁNG|RA LÀ ĐẬP BÙ", rally: 6,
    pain: [[3.6, 9, "near"]], ...staged(rallies[6], [[0, 0.6], [5.5, 6.6]], BACK) },
  { id: "k3b", step: 3, rage: [20, 40, 1.6], plain: true, quiet: true, pointText: "", say: "Mấy buổi đầu đánh nhẹ thôi, rồi tăng từ từ. Nhớ chừa ngày cho vai nghỉ nữa!", title: "TĂNG TỪ TỪ|CHỪA NGÀY NGHỈ", rally: 1,
    ...staged(rallies[1], [[0, 0.6], [5.2, 5.6]], BACK) },

  { id: "k4", say: "Còn đang đau thì cất cú đập đi. Cử động nhẹ thôi, đừng cắn răng đánh tiếp!", title: "ĐANG ĐAU VAI|THÌ NGƯNG ĐẬP", tint: 1, quiet: true, pointText: "", rally: 7,
    aim: [[0, 9, "near", "near"]], look: [[1.2, 9, "near", "cam"]], pain: [[0, 9, "near"]], roles: [[1.3, 5.2, "near", "Thôi, mình nghỉ!"]], ...staged(rallies[7], [[0, 2.3], [5.2, 7.0]], FRONT) },
  { id: "k4b", say: "Đau dữ dội, hay nhấc tay không nổi, thì đi khám liền. Hai tuần chưa đỡ cũng nên đi khám!", title: "CÓ DẤU HIỆU NÀY|THÌ ĐI KHÁM", tint: 1, list: ["Đau dữ dội, đột ngột", "Không nhấc nổi tay", "Té xong rồi đau vai", "Hai tuần chưa đỡ"], quiet: true, pointText: "", rally: 7,
    pain: [[0, 9, "near"]], aim: [[0, 9, "near", "near"]], ...staged(rallies[7], [[0, 2.3], [5.8, 7.4]], still([[0.9, 3.0, 13.8], [-0.2, 3.52, -0.4], 55])) },
  { id: "outro", say: "Bớt đập một bữa, còn hơn nghỉ cả mùa! Bạn dính mấy cái, kể nghe coi!", title: "GIỮ CÁI VAI|CHƠI CÒN DÀI", tint: 1, list: ["Đập bằng cả người", "Cầu trước mặt mới đập", "Tăng từ từ, có ngày nghỉ"], ask: "Bạn dính mấy cái?",
    ...staged(rallies[1], [[0, 0.6], [5.6, 6.2]], still([[0.9, 3.0, 13.8], [-0.2, 3.3, -0.4], 55])), rally: 1 },
];

export default {
  title: "Đập cầu xong đau vai? Coi lại 3 thói quen này", stepWord: "THÓI QUEN", meterWord: "VAI", theme: "tim-chieu", rallies, cuts,
  cover: { rally: 0, at: 4, title: ["ĐẬP XONG", "ĐAU VAI?"], badge: ["3 THÓI", "QUEN"], quiet: true, point: false, pointText: "", aim: [[-1, 9, "near", "near"]], look: [[-1, 9, "near", "cam"]], pain: [[-0.5, 9, "near"]], cam: [[0.9, 1.75, 0.5], [0.1, 1.95, 3.7], 52] },
};
