/** 3 kiểu người dễ bị né trên sân cầu lông (hài, đánh đôi). Cam (near) = mình, bên phải; Vàng (near2) = đồng đội, bên trái; xanh = far, far2. Kịch bản: scripts/kieu-nguoi-de-bi-ne.md */
import { staged } from "../../lib/film-kit.js";
import { feint, slam } from "../../lib/strokes.js";
const SMASH = { sag: 0.1, drag: 2.2 };
const L = -1.2, R = 1.4, Z = 3.8;
const FEINT = { own: { clip: feint, hit: 1, ground: true } }, SLAM = { own: { clip: slam, hit: 1, ground: true } };

/** Pha "BỐP!": Cam bỏ nhỏ ăn điểm, xanh thứ hai với hụt rồi đập vợt ở giây 3,3. Mở đầu, k3 và k3b dùng chung. */
const BANG = 3.3, start = (h) => [[-1.6, 0], [BANG + 0.02, 0], [BANG + 0.16, h], [BANG + 0.5, 0], [14, 0]]; // giật mình: chùng gối một cái
const angry = { duration: 13, pace: 0.19,
  shots: [{ who: "far2", t: -0.35, kind: "over", at: [-0.9, -4.2], apex: 3.3 }, { who: "near", t: 1.0, kind: "over", at: [1.1, 4.2], apex: 2.95, bend: 0.62, drag: 1.6, name: "Bỏ nhỏ", key: true }, { t: 2.05, land: [-1.1, -1.2] }],
  near: [[-1.6, 1.1, Z], [2.6, 1.1, Z], [14, 1.1, Z]], near2: [[-1.6, -1.1, 3.5], [14, -1.1, 3.5]],
  far: [[-1.6, 1.3, -3.8], [14, 1.3, -3.8]], far2: [[-1.6, -0.9, -3.9], [0.7, -0.9, -3.9], [2.6, -0.7, -2.7], [14, -0.7, -2.7]],
  miss: [{ who: "far2", t: 2.18, kind: "lift", side: 1, at: [-0.75, -2.65] }, { who: "far2", t: BANG, at: [-0.7, -2.7], ...SLAM }],
  low: { near: start(0.13), near2: start(0.15), far: start(0.13) }, relax: { near: [[BANG + 0.5, 40]], near2: [[BANG + 0.5, 40]], far: [[BANG + 0.5, 40]], far2: [[BANG + 1.5, 40]] } };

const rallies = [
  { ...angry, id: "dap-vot" }, // 0: hook, k3
  { id: "phong-qua-lai", duration: 9.6, // 1: hook2
    shots: [{ who: "near", t: -0.7, kind: "over", at: [R, 4.1], apex: 3.4 }, { who: "far2", t: 0.7, kind: "over", at: [-1.2, -4.2], apex: 3.4 }, { who: "near2", t: 2.1, kind: "over", at: [L, 4.1], apex: 3.4 }, { who: "far", t: 3.5, kind: "over", at: [1.1, -4.2], apex: 3.4 },
      { who: "near", t: 4.9, kind: "over", at: [R, 4.1], apex: 3.4 }, { who: "far2", t: 6.3, kind: "over", at: [-1.2, -4.2], apex: 3.4, name: "Phông", key: true }, { t: 7.75, land: [-1.2, 5.0] }],
    near: [[-1.6, R, Z], [0.8, R, Z], [3.4, R, Z], [6.4, R, Z], [10.6, R, Z]], near2: [[-1.6, L, Z], [0.6, L, Z], [3.7, L, Z], [10.6, L, Z]],
    far: [[-1.6, 1.1, -3.8], [2, 1.1, -3.8], [5, 1.1, -3.8], [10.6, 1.1, -3.8]], far2: [[-1.6, -1.2, -3.8], [2.2, -1.2, -3.8], [4.8, -1.2, -3.8], [10.6, -1.2, -3.8]] },
  { id: "mua-vot", duration: 10, pace: 0.19, relax: { near: [[7.1, 40]], near2: [[6.4, 40]], far: [[7.2, 40]], far2: [[7.0, 40]] }, // 2: k1, k1b. Vàng nhử rồi mới đánh, hai lần
    shots: [{ who: "far", t: -0.3, kind: "over", at: [-0.9, -4.3], apex: 3.6 }, { who: "near2", t: 1.4, kind: "over", at: [-1.1, 4.2], apex: 3.4 }, { who: "far", t: 2.8, kind: "over", at: [-0.9, -4.3], apex: 3.6 },
      { who: "near2", t: 4.5, kind: "over", at: [-1.1, 4.2], apex: 3.35, name: "Cầu ngắn" }, { who: "far2", t: 5.85, kind: "over", at: [0.9, -2.5], ...SMASH, name: "Đập", key: true }, { t: 6.28, land: [0.95, 2.35] }],
    near: [[-1.6, 1.3, 2.3], [11, 1.3, 2.3]], near2: [[-1.6, -1.1, 3.9], [2.2, -1.1, 3.9], [3, -1.1, 3.9], [5.4, -1.1, 3.9], [11, -1.1, 3.9]],
    far: [[-1.6, -0.9, -4.0], [1, -0.9, -4.0], [4, -0.9, -4.0], [11, -0.9, -4.0]], far2: [[-1.6, 1.0, -3.4], [4.4, 1.0, -3.4], [7.2, 0.9, -2.5], [11, 0.9, -2.5]],
    miss: [{ who: "near2", t: 0.45, at: [-1.1, 3.95], ...FEINT }, { who: "near2", t: 3.55, at: [-1.1, 3.95], ...FEINT }, { who: "near", t: 6.45, kind: "lift", side: -1, at: [1.4, 2.4] }] },
  { id: "minh-hut", duration: 10, lefty: ["near2"], relax: { near: [[4.0, 40]], near2: [[3.3, 40]], far: [[3.6, 40]], far2: [[2.0, 40]] }, // 3: k2. Cam hụt, Vàng la liền
    shots: [{ who: "near2", t: 0.35, kind: "over", at: [-1.3, 4.1], apex: 3.3 }, { who: "far", t: 1.75, kind: "over", at: [0.3, -4.2], apex: 3.3, name: "Hụt", key: true }, { t: 3.15, land: [1.75, 4.5] }],
    near: [[-1.6, 1.2, Z], [1.5, 1.2, Z], [4.2, 1.15, Z], [11, 1.15, Z]], near2: [[-1.6, -1.3, Z], [2.4, -1.2, Z], [11, -1.1, Z]], far: [[-1.6, 0.3, -4], [11, 0.3, -3.9]], far2: [[-1.6, -1.4, -3.0], [11, -1.4, -3.0]],
    miss: { who: "near", t: 2.85, kind: "over", at: [1.3, 4.2] } },
  { ...angry, id: "ai-cung-ve", // 4: k3b
    near: [[-1.6, 1.1, Z], [8.9, 1.1, Z], [11.2, 5.0, 3.6], [14, 5.0, 3.6]], near2: [[-1.6, -1.1, 3.5], [6.8, -1.1, 3.5], [10.4, -7.4, 3.0], [14, -7.4, 3.0]], far: [[-1.6, 1.3, -3.8], [7.8, 1.3, -3.8], [10.2, 3.9, -3.4], [14, 3.9, -3.4]] },
  { id: "hut-ma-vui", duration: 9, relax: { near: [[4.0, 40]], near2: [[3.4, 40]], far: [[3.6, 40]], far2: [[2.0, 40]] }, // 5: k4
    shots: [{ who: "near2", t: 0.35, kind: "over", at: [-1.3, 4.1], apex: 3.3 }, { who: "far", t: 1.75, kind: "over", at: [0.3, -4.2], apex: 3.3, name: "Hụt", key: true }, { t: 3.15, land: [1.75, 4.5] }],
    near: [[-1.6, 1.2, Z], [1.5, 1.2, Z], [4.2, 1.15, Z], [10, 1.15, Z]], near2: [[-1.6, -1.3, Z], [2.4, -1.25, Z], [10, -1.2, Z]], far: [[-1.6, 0.3, -4], [10, 0.3, -3.9]], far2: [[-1.6, -1.1, -3.0], [10, -1.1, -3.0]],
    miss: { who: "near", t: 2.85, kind: "over", at: [1.3, 4.2] } },
  { id: "trung-roi", duration: 9, // 6: outro. Cam đánh trúng
    shots: [{ who: "near2", t: -0.9, kind: "over", at: [L, 4.1], apex: 3.4 }, { who: "far", t: 0.5, kind: "over", at: [1.1, -4.2], apex: 3.4 }, { who: "near", t: 1.9, kind: "over", at: [R, 4.1], apex: 3.4 }, { who: "far2", t: 3.3, kind: "over", at: [-1.2, -4.2], apex: 3.4 }, { who: "near", t: 4.7, kind: "over", at: [R, 4.1], apex: 3.4, name: "Phông", key: true }, { t: 6.1, land: [-1.2, -5.2] }],
    near: [[-1.6, R, Z], [0.5, R, Z], [3.4, R, Z], [6.4, R, Z], [10, R, Z]], near2: [[-1.6, L, Z], [0.6, L, Z], [10, L, Z]], far: [[-1.6, 1.1, -3.8], [2, 1.1, -3.8], [10, 1.1, -3.8]], far2: [[-1.6, -1.2, -3.8], [1.8, -1.2, -3.8], [4.8, -1.2, -3.8], [10, -1.2, -3.8]] },
  { id: "no-hut", duration: 10, lefty: ["near2"], relax: { near: [[2.0, 40]], near2: [[2.6, 40]], far: [[2.2, 40]], far2: [[0.8, 40]] }, // 7: k2b. Tới lượt Vàng hụt, vẫn tại Cam
    shots: [{ who: "far", t: 0.35, kind: "over", at: [0.3, -4.2], apex: 3.3, name: "Hụt", key: true }, { t: 1.75, land: [-1.75, 4.5] }],
    near: [[-1.6, 1.15, Z], [11, 1.15, Z]], near2: [[-1.6, -1.2, Z], [0.2, -1.2, Z], [2.8, -1.1, Z], [11, -1.1, Z]], far: [[-1.6, 0.3, -4], [11, 0.3, -3.9]], far2: [[-1.6, -1.4, -3.0], [11, -1.4, -3.0]],
    miss: { who: "near2", t: 1.45, kind: "over", at: [-1.3, 4.2] } },
];

// Góc máy
const FRONT = [[[2.3, 2.35, -1.0], [-0.12, 1.6, 4.2], 61], [[2.1, 2.25, -0.8], [-0.12, 1.55, 4.2], 61]]; // trước mặt hai người mình
const CROSS = [[[7.6, 7.0, 10.6], [-1.0, 1.35, 0.3], 54], [[7.2, 6.8, 10.2], [-1.05, 1.3, 0.4], 54]]; // chéo cao, thấy ghế chờ
const TWO = [[[0.2, 3.0, 11.9], [0.1, 1.75, 3.2], 53], [[0.2, 2.9, 11.5], [0.1, 1.7, 3.2], 53]]; // sau lưng hai người mình
const BACK = [[0.3, 6.0, 12.8], [0.1, 1.5, 0.4], 51];
const RIVALSIDE = [[[-6.0, 3.2, -8.6], [-0.25, 1.25, -0.6], 53], [[-5.6, 2.95, -8.0], [-0.3, 1.0, -0.8], 52]]; // bên hông sân xanh: thấy nghiêng cú đập vợt, hai người mình sau lưới
const LONELY = [[[1.6, 4.6, -11.2], [-0.9, 1.5, 0.2], 53], [[1.4, 4.4, -10.8], [-0.9, 1.45, 0.2], 53]]; // sau lưng sân xanh: người đập vợt đứng lại một mình
const WIDE = [[[-0.2, 7.6, 14.0], [-1.25, 1.35, 0.9], 54], [[-0.3, 7.4, 13.7], [-1.3, 1.3, 1.0], 54]];
const fake = { quiet: true, pointText: "" };
const step = (n, rage) => ({ step: n, rage, plain: true, tint: 1 });

const cuts = [
  { id: "hook", say: "Bốp! Đang đánh mà đứng hình luôn. Không phải tiếng đập cầu đâu nha!", sayAt: 1.32, titles: [[0, "VỪA ĂN ĐIỂM|THÌ NGHE..."], [1.4, "TIẾNG GÌ VẬY?|ĐỨNG HÌNH LUÔN"]], tint: 1, ...fake, rally: 0,
    bang: [[1.4, [0.0, 1.7, 3.8], "BỐP!", 0, -190]], look: [[1.45, 3.2, "near", "far2"], [1.45, 9, "near2", "far2"], [3.2, 4.5, "near", "near2"], [4.5, 9, "near", "cam"]], roles: [[2.5, 6, "near", "Gì vậy trời?"]],
    ...staged(rallies[0], [[0, 0.75], [0.25, 1.0], [0.9, 2.05], [1.4, BANG], [6.1, 8.0]], FRONT) },
  { id: "hook2", say: "Có ba kiểu người, đánh chung một bữa là bữa sau ai cũng né. Tiếng bốp hồi nãy là kiểu số ba!", titles: [[0, "3 KIỂU NGƯỜI|DỄ BỊ NÉ NHẤT"]], tint: 1, quiet: true, bench: true, rally: 1,
    ...staged(rallies[1], [[0, 0.2], [6.3, 6.5]], CROSS) },
  { id: "k1", say: "Một: nghệ sĩ múa vợt. Cú nào cũng phải nhử một nhịp, rồi mới chịu đánh!", title: "NGHỆ SĨ|MÚA VỢT", ...step(1, [0, 30, 2.9]), quiet: true, rally: 2,
    roles: [[0.5, 2.6, "near2", "Coi nè!", 0, -60]], look: [[1.8, 5, "near", "near2"]], ...staged(rallies[2], [[0, 0], [3.85, 4.5], [5.1, 4.9]], TWO) },
  { id: "k1b", say: "Cầu tới giữa sân là hết hơi, bên kia đập liền! Nó múa cho đã, mình ở trên lãnh đủ!", title: "NÓ MÚA CHO ĐÃ|MÌNH LÃNH ĐỦ", ...step(1, [30, 40, 2.8]), pointText: "-1", labels: { side: -1, point: [-60, 40] }, rally: 2,
    look: [[4.3, 9, "near", "cam"], [3.4, 9, "near2", "near"]], ...staged(rallies[2], [[0, 4.9], [2.3, 5.85], [2.75, 6.28], [6.1, 9.4]], [BACK, BACK]) },
  { id: "k2", say: "Hai: chuyên gia trách đồng đội. Mình hụt một quả, nó quay qua liền: đánh gì kỳ vậy!", title: "CHUYÊN GIA|TRÁCH ĐỒNG ĐỘI", ...step(2, [40, 40, 9]), pointText: "-1", labels: { side: 0, point: [-30, -60] }, rally: 3,
    ...staged(rallies[3], [[0, 0.1], [2.75, 2.85], [3.05, 3.15], [3.6, 3.7]], TWO) },
  { id: "k2-mat", join: true, title: "CHUYÊN GIA|TRÁCH ĐỒNG ĐỘI", ...step(2, [40, 55, 0.4]), ...fake, rally: 3,
    roles: [[1.1, 9, "near2", "Đánh gì kỳ vậy!"]], aim: [[0.1, 9, "near2", "near"]], look: [[-0.3, 9, "near2", "near"], [0.4, 9, "near", "near2"]], fume: [[0.3, 9, "near2", 1]], ...staged(rallies[3], [[0, 4.6], [2.2, 6.8]], FRONT) },
  { id: "k2b", say: "Tới lượt nó hụt, cũng tại mình! Đánh cả buổi, không nghe nổi một câu: không sao đâu!", title: "NÓ HỤT CŨNG|TẠI MÌNH LUÔN", ...step(2, [55, 55, 9]), pointText: "-1", labels: { side: 0, point: [330, -60] }, rally: 7,
    ...staged(rallies[7], [[0, 0.7], [0.75, 1.45], [1.05, 1.75], [1.45, 2.15]], TWO) },
  { id: "k2b-mat", join: true, title: "NÓ HỤT CŨNG|TẠI MÌNH LUÔN", ...step(2, [55, 70, 0.4]), ...fake, rally: 7,
    roles: [[0.15, 1.9, "near2", "Tại bạn đó!"], [2.0, 9, "near", "Một câu thôi mà!"]], aim: [[0.05, 1.9, "near2", "near"]], look: [[-0.3, 2.0, "near2", "near"], [0.3, 1.7, "near", "near2"], [1.9, 9, "near", "cam"]], fume: [[0.2, 1.9, "near2", 1]], ...staged(rallies[7], [[0, 3.4], [4.2, 7.6]], FRONT) },
  { id: "k3", say: "Và số ba, tiếng bốp hồi nãy nè. Thua có một điểm, đập luôn cây vợt xuống sân!", titles: [[0, "THUA MỘT ĐIỂM|CÓ GÌ ĐÂU MÀ..."], [4.1, "SỐ 3: THUA LÀ|ĐẬP VỢT"]], ...step(3, [70, 100, 4.1]), quiet: true, pointText: "", rally: 0,
    fume: [[3.3, 9, "far2", 1.1]], bang: [[4.1, [-0.6, 0.2, -1.7], "BỐP!", 330, 112]], look: [[4.2, 9, "near", "far2"], [4.2, 9, "near2", "far2"], [4.2, 9, "far", "far2"]],
    ...staged(rallies[0], [[0, -0.2], [1.8, 1.0], [2.8, 2.05], [4.1, BANG], [6.4, 5.6]], RIVALSIDE) },
  { id: "k3b", say: "Vợt của nó, mà ai cũng hết hồn! Rồi tự nhiên, cả sân có việc phải về.", title: "TỰ NHIÊN AI|CŨNG BẬN VỀ", ...step(3, [100, 100, 9]), ...fake, rally: 4,
    roles: [[2.3, 3.6, "near2", "Mình bận rồi!"], [3.7, 4.5, "near", "Mình cũng vậy!"]], look: [[-1, 3.2, "near", "far2"], [-1, 2.2, "near2", "far2"], [3.0, 7, "far2", "near2"]], fume: [[0, 2.6, "far2", 1]], ...staged(rallies[4], [[0, 4.9], [6.0, 11.4]], LONELY) },
  { id: "k4", say: "Còn đánh dở mà vui thì sao? Hụt một cái, cười hề hề, rồi đánh tiếp. Ai nỡ né!", titles: [[0, "CÒN ĐÁNH DỞ?|CÓ BỊ NÉ KHÔNG?"], [5.6, "HỤT MÀ CƯỜI|AI NỠ NÉ!"]], ...step(4, [100, 0, 3.4]), stepText: "ĐÁNH DỞ", ...fake, rally: 5,
    roles: [[3.3, 4.25, "near", "Haha, hụt nữa!", 40, -60], [4.3, 8, "near2", "Không sao đâu!", 0, -75]], look: [[3.2, 4.6, "near", "cam"], [4.6, 8, "near", "near2"], [3.4, 8, "near2", "near"]], ...staged(rallies[5], [[0, 0.1], [7.1, 7.2]], TWO) },
  { id: "outro", say: "Đứa nào đánh hụt hoài, mà đi sân nào bạn cũng rủ? Gửi cho nó coi!", title: "ĐÁNH DỞ MÀ VUI|VẪN CÓ NGƯỜI RỦ", tint: 1, quiet: true, bench: true, rally: 6,
    roles: [[2.2, 6, "near2", "Mai đi nữa nha!", 90, -10]], look: [[2.0, 6, "near2", "near"]], ...staged(rallies[6], [[0, 0.9], [5, 5.9]], WIDE) },
];

export default {
  title: "3 kiểu người dễ bị né trên sân cầu lông, đánh chung 1 bữa là đủ 🏸", theme: "san-go", stepWord: "KIỂU", meterWord: "NÉ", rallies, cuts,
  bench: [{ id: "wait1", at: [-3.75, 2.6], kit: { trim: "#2FA36B" } }, { id: "wait2", at: [-3.75, 1.2], kit: { trim: "#2FA36B" } }, { id: "wait3", at: [-3.75, -0.2], kit: { trim: "#2FA36B" } }],
  cover: { rally: 0, at: BANG + 0.03, title: ["ĐÁNH CHUNG", "1 BỮA LÀ NÉ"], point: false, quiet: true, fume: [[-1, 9, "far2", 1.2]], bang: [[0.2, [-0.6, 0.2, -1.7], "BỐP!", 290, 128]], cam: [[-5.6, 2.95, -8.0], [-0.3, 1.6, -0.8], 52] },
};
