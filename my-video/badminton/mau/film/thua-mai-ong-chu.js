/** Chuyện người que: đánh đơn, đập hết sức vẫn thua chú đứng yên. Cam = near, chú Xanh = far. Cách viết: .agents/skills/badminton-tiktok/references/film-format.md */
import { staged } from "../../lib/film-kit.js";
const SMASH = { sag: 0.1, drag: 2.2 }, DROP = { apex: 2.95, bend: 0.62, drag: 1.6 }, SOFT = { apex: 2.1, bend: 0.5, drag: 0.6 }; // SOFT = múc nhẹ, rơi ngắn
const HOME = [0.3, -3.6]; // vòng "Chỗ của chú"

const rallies = [
  { id: "dap-het-suc", duration: 6.4, pace: 0.19, // 0: hook
    shots: [{ who: "far", t: -0.35, kind: "over", at: HOME, apex: 3.6 }, { who: "near", t: 1.1, kind: "over", at: [0.7, 3.7], ...SMASH }, { who: "far", t: 1.55, kind: "lift", side: 1, at: HOME, name: "Múc nhẹ", key: true, ...SOFT }, { t: 2.42, land: [-1.2, 1.3] }],
    near: [[-1.6, 0.4, 3.6], [3.6, 0.0, 2.9], [4.8, 0.2, 3.2], [7, 0.2, 3.2]], far: [[-1.6, ...HOME], [7, ...HOME]],
    miss: { who: "near", t: 2.6, kind: "lift", side: -1, at: [0.1, 2.8] } },
  { id: "phong-qua-lai", duration: 11.0, // 1: hai người phông qua lại (hook2, outro)
    shots: [{ who: "far", t: -0.35, kind: "over", at: [-0.8, -4.6], apex: 3.5 }, { who: "near", t: 1.1, kind: "over", at: [1.1, 4.6], apex: 3.5 }, { who: "far", t: 2.5, kind: "over", at: [0.9, -4.7], apex: 3.5 },
      { who: "near", t: 3.9, kind: "over", at: [-1.1, 4.6], apex: 3.5 }, { who: "far", t: 5.3, kind: "over", at: [-0.9, -4.7], apex: 3.5 }, { who: "near", t: 6.7, kind: "over", at: [1.0, 4.5], apex: 3.5 },
      { who: "far", t: 8.1, kind: "over", at: [0.8, -4.7], apex: 3.5 }, { who: "near", t: 9.5, kind: "over", at: [-0.9, 4.6], apex: 3.5, name: "Phông", key: true }, { t: 10.9, land: [1.2, -5.8] }],
    near: [[-1.6, 0, 3.8], [2.5, 0, 3.7], [5.3, 0, 3.7], [8.1, 0, 3.7], [11.6, 0, 3.7]], far: [[-1.6, -0.4, -4], [1.1, 0, -3.8], [3.9, 0, -3.8], [6.7, 0, -3.8], [9.5, 0, -3.8], [11.6, 0, -3.9]] },
  { id: "chay-tu-phia", duration: 7.2, pace: 0.19, // 2: đập vào vòng, bị múc sâu góc trái, phông lại đúng vòng, bị bỏ nhỏ góc phải
    shots: [{ who: "far", t: -0.35, kind: "over", at: HOME, apex: 3.6 }, { who: "near", t: 1.1, kind: "over", at: [1.0, 3.7], ...SMASH }, { who: "far", t: 1.55, kind: "lift", side: 1, at: HOME, apex: 3.4 },
      { who: "near", t: 3.1, kind: "over", at: [-1.6, 4.5], apex: 3.4 }, { who: "far", t: 4.5, kind: "over", at: HOME, name: "Bỏ nhỏ", key: true, ...DROP }, { t: 5.55, land: [1.9, 1.3] }],
    near: [[-1.6, 0.7, 3.7], [4.3, -0.7, 3.9], [7.8, 0.6, 3.1]], far: [[-1.6, ...HOME], [3.0, ...HOME], [7.8, ...HOME]],
    miss: { who: "near", t: 5.72, kind: "lift", side: 1, at: [0.55, 2.7] } },
  { id: "dap-manh-hon", duration: 9.0, pace: 0.19, // 3: dồn sức, vẫn vào vòng
    shots: [{ who: "far", t: -0.35, kind: "over", at: HOME, apex: 3.5 }, { who: "near", t: 1.1, kind: "over", at: [0.4, 4.25], apex: 3.4 }, { who: "far", t: 2.5, kind: "over", at: HOME, apex: 3.6 },
      { who: "near", t: 4.0, kind: "over", at: [-0.9, 3.7], ...SMASH }, { who: "far", t: 4.42, kind: "lift", side: 1, at: HOME, name: "Múc nhẹ", key: true, ...SOFT }, { t: 5.3, land: [0.95, 1.2] }],
    near: [[-1.6, 0.1, 3.9], [2.5, 0.0, 3.9], [6.8, -0.4, 3.0], [9.6, -0.4, 3.1]], far: [[-1.6, ...HOME], [9.6, ...HOME]],
    miss: { who: "near", t: 5.48, kind: "lift", side: 1, at: [-0.35, 2.8] } },
  { id: "dap-hu", duration: 9.6, pace: 0.19, // 4: vung như đập mà cầu đi chậm, lệch ra biên phải; chú khựng rồi mới bước ra
    shots: [{ who: "far", t: -0.35, kind: "over", at: HOME, apex: 3.5 }, { who: "near", t: 1.1, kind: "over", at: [0.4, 4.5], apex: 3.4 }, { who: "far", t: 2.5, kind: "over", at: HOME, apex: 3.6 },
      { who: "near", t: 3.95, kind: "over", at: [-0.6, 4.1], name: "Lệch!", key: true, ...DROP }, { t: 5.05, land: [2.3, -1.25] }],
    near: [[-1.6, 0.1, 3.9], [2.5, 0.0, 3.9], [5.6, -0.5, 3.5], [10.2, -0.5, 3.4]], far: [[-1.6, ...HOME], [4.65, ...HOME], [6.6, 1.35, -2.6], [10.2, 1.4, -2.6]],
    miss: { who: "far", t: 5.5, kind: "lift", side: -1, at: [1.2, -2.75] } },
  { id: "goc-nay-goc-kia", duration: 8.4, pace: 0.17, // 5: phông góc trái, bỏ nhỏ chéo góc phải, chú vẫn tới kịp
    shots: [{ who: "near", t: 0, kind: "over", at: [0.3, 4.3], apex: 3.5 }, { who: "far", t: 1.6, kind: "over", at: [-1.7, -5.0], apex: 3.4 }, { who: "near", t: 3.1, kind: "over", at: [-1.4, 4.6], ...DROP },
      { who: "far", t: 4.25, kind: "net", side: -1, at: [1.3, -1.9], name: "Bỏ nhỏ lại", key: true, apex: 1.95, bend: 0.5, drag: 0.5 }, { t: 5.1, land: [1.6, 1.0] }],
    near: [[-1.6, 0.3, 4.2], [1.5, -0.2, 3.9], [4.35, -1.15, 4.3], [7.0, 0.3, 3.0], [9, 0.3, 3.0]], far: [[-1.6, ...HOME], [0.2, ...HOME], [2.8, -1.0, -4.4], [5.6, 1.0, -2.3], [9, 0.9, -2.4]],
    miss: { who: "near", t: 5.35, kind: "lift", side: 1, at: [0.0, 3.1] } },
  { id: "noi-chuyen", duration: 9.0, relax: { near: [[1.7, 12]], far: [[1.7, 12]] }, // 6: đứng gần lưới nói chuyện (chỉ dùng đoạn sau giây 3)
    shots: [{ who: "near", t: 0, kind: "lift", side: 1, at: [0.2, 3.2], apex: 3.4, name: "Tập", key: true }, { t: 1.4, land: [-1.5, -1.6] }],
    near: [[-1.6, 0, 3.4], [1.4, -0.1, 2.6], [2.8, -0.3, 1.8], [9.6, -0.3, 1.7]], far: [[-1.6, 0.4, -3.4], [1.4, 0.4, -2.4], [2.8, 0.4, -1.8], [9.6, 0.4, -1.7]] },
  { id: "vui-ghe", duration: 8.6, pace: 0.19, // 7: cả hai cùng chạy, chú thắng sát nút
    shots: [{ who: "far", t: -0.35, kind: "over", at: [0.6, -4.4], apex: 3.5 }, { who: "near", t: 1.1, kind: "over", at: [1.3, 4.6], apex: 3.4 }, { who: "far", t: 2.45, kind: "over", at: [-1.5, -4.8], name: "Bỏ nhỏ", key: true, ...DROP }, { t: 3.5, land: [-1.6, 1.4] }],
    near: [[-1.6, 0.5, 3.9], [2.5, 0.7, 3.8], [5.6, -0.4, 2.3], [9.2, -0.4, 2.1]], far: [[-1.6, 0.4, -4.2], [0.9, 0.2, -4.0], [5.4, 0.9, -2.7], [9.2, 1.0, -2.4]],
    miss: { who: "near", t: 3.68, kind: "lift", side: -1, at: [-0.3, 2.8] } },
];
/** Chiếu lại một cú: chỉ cú đó có tên, nên chỉ nó có vệt cam. */
const replay = (r, i) => ({ ...r, id: `${r.id}-lai-${i}`, shots: r.shots.map(({ name, key, ...s }, j) => (j === i ? { ...s, name: "Lại", key: true } : s)) });
rallies.push(replay(rallies[2], 1), replay(rallies[2], 3), replay(rallies[3], 3)); // 8, 9, 10

const HOOK = [[[-2.6, 2.5, 10.6], [0.1, 1.75, 0.2], 50], [[-2.4, 2.4, 10.0], [0.1, 1.7, 0.4], 50]];
const HIGH = [[[-0.4, 7.4, 13.8], [0, 1.7, -0.4], 50], [[0.4, 7.1, 13.3], [0, 1.6, -0.4], 50]];
const RING = [[[-1.7, 9.2, 12.7], [0, 2.0, 0.2], 50], [[-1.5, 9.0, 12.2], [0, 2.0, 0.2], 50]]; // chếch cao, thấy vòng của chú: k1, k3, k4, k5
const POWER = [[[3.6, 8.4, 11.4], [-0.3, 2.3, -0.3], 50.5], [[3.4, 8.2, 11.0], [-0.25, 2.25, -0.4], 50.5]];
const AGAIN = [[3.4, 5.6, -10.4], [0.2, 1.55, -1.2], 53];
const TALK = [[[7.9, 2.6, 4.6], [0, 1.8, 0.25], 53], [[7.3, 2.5, 4.2], [0, 1.75, 0.35], 50]];
const END = [[[0.4, 7.0, 13.8], [0, 1.6, -0.2], 50], [[0.3, 5.4, 12.2], [0, 1.6, 0], 48]];
const BENCH = [[[0.2, 7.6, 14.2], [-0.9, 1.6, 0.4], 55], [[0.0, 7.4, 13.9], [-0.95, 1.55, 0.4], 55]];
const ring = (at = [-225, 0], text = "Chỗ của chú") => ({ ghost: [[-1, 9, HOME, text, at]] }); // nhãn nằm cạnh vòng, không che lưới và đường cầu

const cuts = [
  { id: "hook", say: "Cam đập hết sức. Chú Xanh đứng yên, múc nhẹ, rồi nói: cảm ơn nha!", title: "ĐẬP HẾT SỨC|CHÚ ĐỨNG YÊN", tint: 1, point: true, pointText: "-1", labels: { side: -1 }, rally: 0,
    roles: [[4.1, 5.4, "far", "Cảm ơn nha!"]], look: [[2.8, 5.8, "near", "cam"]],
    ...staged(rallies[0], [[0, 0.9], [0.2, 1.1], [0.65, 1.55], [1.45, 2.42], [2.0, 2.9], [5.5, 5.8]], HOOK) },
  { id: "hook2", say: "Chiều nào hai người cũng tới sớm, đánh đơn. Mà chú cảm ơn cái gì vậy?", titles: [[0, "CHUYỆN NGƯỜI QUE|THUA MÃI MỘT CHÚ"], [3.15, "CẢM ƠN|CÁI GÌ?"]], tint: 1, quiet: true, rally: 1,
    roles: [[0.3, 1.6, "near", "Tới sớm", 0, -44], [1.7, 3.05, "far", "Cũng tới sớm"]], ...staged(rallies[1], [[0, 0.3], [5, 5.3]], HIGH) },
  { id: "k1", say: "Cam chạy tứ phía. Còn chú đứng một chỗ, thả cầu vô đúng chỗ trống.", title: "CAM CHẠY TỨ PHÍA|CHÚ ĐỨNG MỘT CHỖ", tint: 1, point: true, pointText: "-1", labels: { side: 0, point: [0, 250] }, rally: 2, ...ring(),
    ...staged(rallies[2], [[0, 0.85], [4.1, 5.55], [5.0, 6.5]], RING, [[12, 20], [12, 21]]) },
  { id: "k2", say: "Cam nghĩ, chắc đập chưa đủ mạnh. Bữa sau, dồn hết sức!", title: "TẠI ĐẬP YẾU?|BỮA SAU MẠNH HƠN", tint: 1, rally: 3, ...ring([190, 92]), roles: [[0.4, 2.6, "near", "Bữa nay đập chết!"]],
    ...staged(rallies[3], [[0, 1.0], [3.2, 3.92], [3.8, 4.06], [4.5, 4.4]], POWER, [[6, 20]]) },
  { id: "k2b", join: true, say: "Đập càng mạnh, cầu tới tay chú càng sớm, Cam đứng chưa vững! Cảm ơn nha!", title: "ĐẬP MẠNH HƠN|THUA ĐẬM HƠN", tint: 1, point: true, pointText: "-1", labels: { point: [20, 50] }, rally: 3, ...ring([190, 92]), roles: [[4.05, 5.3, "far", "Cảm ơn nha!"]], fume: [[4.3, 6, "near", 1]],
    ...staged(rallies[3], [[0, 4.4], [2.0, 5.3], [2.4, 5.55], [5.3, 8.0]], [POWER[1], POWER[1]], [[6, 20], [6, 21]]) },
  { id: "k3", say: "Bữa sau nữa, Cam mệt quá, đập hư. Cầu lệch ra góc, chú khựng lại, không kịp!", titles: [[0, "BỮA SAU NỮA|MỆT QUÁ, ĐẬP HƯ"], [4.85, "LẦN ĐẦU TIÊN|CHÚ RỜI CHỖ"]], tint: 1, point: true, labels: { side: 0, point: [0, 250] }, rally: 4, ...ring(), roles: [[3.1, 5.9, "far", "Ủa?"]],
    ...staged(rallies[4], [[0, 1.6], [2.3, 3.92], [2.8, 4.05], [4.9, 5.05], [6.1, 6.3]], RING, [[9, 14], [10, 14]]) },
  { id: "k4", join: true, say: "Cam nhìn chỗ chú vừa đứng. Trời ơi, nãy giờ quả nào cũng dâng tận tay chú!", title: "QUẢ NÀO CŨNG|ĐÁNH TẬN CHỖ CHÚ", tint: 1, quiet: true, pointText: "", rally: 4, ...ring(), look: [[0.1, 4, "near", "far"]],
    ...staged(rallies[4], [[0, 6.3], [2.9, 9.0]], [RING[1], [[-1.2, 8.3, 11.0], [0, 2.05, 0], 48.5]]) },
  ...[[8, 0.95, 1.55], [9, 3.6, 4.5], [10, 3.85, 4.42]].map(([n, a, b], i) => ({ id: `k4-lai-${i + 1}`, join: true, title: "QUẢ NÀO CŨNG|ĐÁNH TẬN CHỖ CHÚ", tint: 1, rally: n, ...ring([-280, -50], `Chỗ của chú ×${i + 1}`),
    ...staged(rallies[n], [[0, a], [0.65, b], [0.95, b + 0.03]], [AGAIN, AGAIN]) })),
  { id: "k5", say: "Hèn gì chú cảm ơn! Giờ thì góc này, rồi góc kia!", titles: [[0, "HÈN GÌ CHÚ|CẢM ƠN HOÀI!"], [2.05, "GIỜ THÌ GÓC NÀY|RỒI GÓC KIA"]], tint: 1, rally: 5, quiet: true, ...ring([225, 0]), roles: [[0.4, 1.9, "near", "Góc này!"]],
    ...staged(rallies[5], [[0, 0.1], [2.1, 1.6], [4.0, 3.2]], RING, [[10, 14]]) },
  { id: "k5b", join: true, say: "Ai dè chú chạy nhanh dữ thần! Tới kịp, rồi bỏ nhỏ lại luôn.", title: "KHOAN ĐÃ|CHÚ CHẠY KỊP?", tint: 1, rally: 5, point: true, pointText: "-1", labels: { side: 0, point: [0, 250] }, roles: [[0, 0.95, "near", "Góc kia!"]], look: [[4.0, 6, "near", "cam"]],
    ...staged(rallies[5], [[0, 3.2], [1.15, 4.18], [2.1, 4.4], [3.4, 5.1], [5.3, 7.0]], [RING[1], RING[1]], [[10, 14], [10, 15]]) },
  { id: "k6", say: "Cam hỏi: sao giờ chú mới chạy? Chú đáp: thì giờ mới có người bắt chạy!", title: "SAO GIỜ CHÚ|MỚI CHẠY?", tint: 1, quiet: true, pointText: "", rally: 6, roles: [[0.7, 2.6, "near", "Sao giờ mới chạy?"], [2.9, 5.7, "far", "Có ai bắt đâu!"]], look: [[0, 4.3, "near", "far"], [4.3, 9, "near", "cam"], [0, 9, "far", "near"]], aim: [[2.9, 4.5, "far", "near"]],
    ...staged(rallies[6], [[0, 1.6], [1.4, 2.8], [5.6, 7.0]], TALK) },
  { id: "k7", say: "Cam vẫn thua, sát nút. Chú lại nói: cảm ơn nha! Lần này, nghe khác hẳn.", title: "VẪN THUA|MÀ VUI GHÊ", tint: 1, rally: 7, point: true, pointText: "-1", labels: { side: -1 }, roles: [[3.1, 4.65, "far", "Cảm ơn nha!"], [4.75, 6.45, "near", "Ván nữa nha chú!", -50, 0]], look: [[2.8, 7, "near", "far"], [2.8, 7, "far", "near"]],
    ...staged(rallies[7], [[0, 1.0], [2.1, 3.5], [6.5, 7.8]], END, [[18, 20], [18, 21]]) },
  { id: "outro", say: "Sân bạn có ai đứng yên một chỗ, mà bạn chưa thắng nổi không?", title: "AI Ở SÂN BẠN|ĐỨNG YÊN VẪN ĂN?", tint: 1, quiet: true, bench: true, rally: 1, roles: [[0.9, 3.9, "wait1", "Tới lượt chưa?"]],
    ...staged(rallies[1], [[0, 4.2], [4.2, 8.4]], BENCH) },
];

export default {
  title: "Chuyện người que: đánh đơn, đập hết sức vẫn thua chú đứng yên", theme: "tim-chieu", scoreNames: ["CAM", "CHÚ XANH"], rallies, cuts,
  bench: [{ id: "wait1", at: [-3.75, 0.2], kit: { trim: "#2FA36B" } }, { id: "wait2", at: [-3.75, 1.6], kit: { trim: "#FFC21A" } }],
  cover: { rally: 0, at: 1.1, title: ["CÀNG ĐẬP MẠNH", "CÀNG THUA ĐẬM"], point: false, look: [[-1, 9, "far", "cam"]], roles: [[-1, 9, "far", "Cảm ơn nha!"]], cam: [[1.7, 1.9, -8.4], [0.4, 2.3, 0], 46] },
};
