/** Đánh cầu bằng mồm (hài, đối thoại hai người). Cam (near) và Xanh (far) đấu miệng, mỗi câu một chiêu cao tay hơn. Mỗi chiêu: cảnh đánh thật, rồi cận mặt hỏi "Ông đỡ được không?". */
import { staged } from "../../lib/film-kit.js";
import { dive } from "../../lib/strokes.js";
const SMASH = { sag: 0.1, drag: 2.2 };

const rallies = [
  { id: "sat-luoi", duration: 9, pace: 0.18, // 0: hook, c1. Xanh bước lên sát lưới, Cam phông qua đầu
    shots: [{ who: "near", t: 3.0, kind: "over", at: [0, 3.9], apex: 4.2, name: "Phông", key: true }, { t: 4.6, land: [0.5, -5.9] }],
    near: [[-1.6, 0, 3.6], [2, 0, 3.6], [4.6, 0, 3.6], [10, 0, 3.6]], far: [[-1.6, 0.2, -3.7], [0.0, 0.2, -3.7], [1.0, 0.2, -1.8], [10, 0.2, -1.8]],
    relax: { near: [[-1.6, 2.35], [3.75, 40]], far: [[0.75, 40]] } },
  { id: "nhay-dap", duration: 9, pace: 0.17, // 1: x1
    shots: [{ who: "near", t: -0.4, kind: "over", at: [0, 3.9], apex: 4.4 }, { who: "far", t: 1.6, kind: "over", at: [0.1, -3.9], ...SMASH, name: "Đập", key: true }, { t: 2.05, land: [1.0, 3.6] }],
    near: [[-1.6, 0, 3.6], [1, 0, 3.6], [10, 0, 3.6]], far: [[-1.6, 0.2, -1.8], [-0.1, 0.2, -1.8], [3.2, 0.1, -3.9], [10, 0.1, -3.9]], relax: { far: [[2.4, 40]] } },
  { id: "cuu-bo-nho", duration: 9, pace: 0.17, // 2: c2, c3a
    shots: [{ who: "far", t: 0, kind: "over", at: [0.1, -3.9], ...SMASH }, { who: "near", t: 0.5, kind: "low", side: 1, at: [0.4, 3.4], apex: 2.1, bend: 0.6, drag: 0.8, name: "Bỏ nhỏ", key: true }, { t: 1.75, land: [-0.2, -1.0] }],
    near: [[-1.6, 0, 3.6], [-0.3, 0, 3.6], [2, 0.2, 3.5], [10, 0.2, 3.5]], far: [[-1.6, 0.1, -3.9], [2, 0.1, -3.7], [10, 0.1, -3.7]], relax: { near: [[1.4, 40]] } },
  { id: "bo-nho-xoay", duration: 9, pace: 0.17, // 3: x2
    shots: [{ who: "near", t: -0.2, kind: "low", side: 1, at: [0.4, 3.4], apex: 2.1, bend: 0.6, drag: 0.8 }, { who: "far", t: 0.95, kind: "net", side: 1, at: [0, -1.7], apex: 1.8, bend: 0.5, drag: 0.5, spin: true, name: "Bỏ nhỏ xoáy", key: true }, { t: 1.95, land: [-0.4, 0.95] }],
    near: [[-1.6, 0.2, 3.5], [10, 0.2, 3.5]], far: [[-1.6, 0.1, -3.4], [0.1, 0.1, -3.2], [2.9, 0, -2.7], [10, 0, -2.7]], relax: { far: [[1.9, 40]] } },
  { id: "moc-luoi", duration: 9, pace: 0.17, // 4: c3
    shots: [{ who: "far", t: -0.2, kind: "net", side: 1, at: [0, -1.7], apex: 1.8, bend: 0.5, drag: 0.5, spin: true }, { who: "near", t: 1.15, kind: "net", side: 1, at: [0.2, 1.7], apex: 1.85, bend: 0.5, drag: 0.5, name: "Móc cầu", key: true }, { t: 2.15, land: [-1.6, -0.9] }],
    near: [[-1.6, 0.2, 3.1], [-0.1, 0.2, 3.1], [3.0, 0.1, 2.9], [10, 0.1, 2.9]], far: [[-1.6, 0, -2.0], [2, 0, -2.7], [10, 0, -2.7]],
    low: { near: [[-0.2, 0], [0.9, 0.2], [1.35, 0.2], [2.1, 0], [10, 0]] }, relax: { near: [[2.0, 40]] } },
  { id: "lao-nguoi", duration: 14, pace: 0.17, // 5: x3, c4, x4
    shots: [{ who: "near", t: -0.3, kind: "net", side: 1, at: [0.2, 1.7], apex: 1.85, bend: 0.5, drag: 0.5 }, { who: "far", t: 1.0, own: { clip: dive, hit: 1, ground: true }, at: [-0.6, -3.3], apex: 3.2, name: "Cứu cầu", key: true }, { t: 2.5, land: [0.9, 5.5] }],
    near: [[-1.6, 0.1, 2.9], [1.5, 0.1, 3.2], [15, 0.1, 3.2]], far: [[-1.6, 0.3, -3.6], [0.0, 0.3, -3.5], [3.6, -0.3, -3.2], [15, -0.3, -3.2]], relax: { near: [[1.4, 40]], far: [[2.6, 40]] } },
];

/** Cận mặt: người đứng ở (x, z), máy đứng phía lưới, cách d mét, lệch dx. */
const close = (x, z, dx = 0.5, d = 2.3, push = 0.22, y = 1.6) => { const s = z > 0 ? -1 : 1, at = (k) => [[x + dx * k, y + 0.05, z + s * d * k], [x, y - 0.06, z], 47]; return [at(1), at(1 - push)]; };
const fake = { quiet: true, pointText: "" };
const step = (n, rage) => ({ step: n, rage, plain: true, tint: 1, ...fake });
const ASK = "Ông đỡ được không?";

const cuts = [
  { id: "hook", title: "ĐÁNH CẦU VỚI|THẰNG BẠN THÂN", tint: 1, ...fake, rally: 0, roles: [[0.6, 2, "far", "Đứng sát lưới nè!"]], pose: [[0.7, 5, "far", "chong-nanh"]], face: [[0, 0.7, "far", "gong"], [0.7, 9, "far", "dac_y"]],
    ...staged(rallies[0], [[0, 0.1], [1.7, 1.8]], [[[1.3, 2.1, 2.3], [0.15, 1.45, -1.9], 48], [[1.0, 2.05, 1.9], [0.15, 1.5, -1.9], 48]]) },
  { id: "c1", by: "cam", say: "Ông đứng sát lưới vậy, tôi phông ra cuối sân! Ông đỡ được không?", title: "PHÔNG CẦU|RA CUỐI SÂN", ...step(1, [0, 0, 9]), rally: 0,
    hold: [[0, 9, "near"]], face: [[0, 9, "near", "dac_y"]], talk: [[0.1, 1.05, "near"]], ...staged(rallies[0], [[0, 0.3], [1.25, 1.55]], close(0, 3.6)) },
  { id: "c1b", join: true, title: "PHÔNG CẦU|RA CUỐI SÂN", ...step(1, [0, 0, 9]), rally: 0, face: [[0, 9, "near", "gong"], [0.6, 9, "far", "ngac"]], look: [[0.7, 9, "far", "near"]],
    ...staged(rallies[0], [[0, 2.3], [0.75, 3.0], [1.65, 3.9]], [[[1.5, 2.5, -5.6], [0.1, 2.25, 1.0], 47], [[1.4, 2.5, -5.4], [0.1, 2.25, 1.0], 47]]) },
  { id: "c1c", join: true, title: "PHÔNG CẦU|RA CUỐI SÂN", ...step(1, [0, 20, 0.2]), rally: 0, face: [[0, 9, "near", "thach"]], talk: [[0.1, 0.9, "near"]], roles: [[0.05, 9, "near", ASK]], pose: [[0, 9, "near", "nhun-vai"]],
    ...staged(rallies[0], [[0, 4.8], [1.2, 6.0]], close(0, 3.6, -0.5, 2.2)) },
  { id: "x1", by: "xanh", say: "Tôi lùi lại, bật nhảy đập! Ông đỡ được không?", title: "LÙI LẠI|BẬT NHẢY ĐẬP", ...step(2, [20, 20, 9]), rally: 1, face: [[0, 9, "far", "gong"]], talk: [[0.1, 0.72, "far"], [0.94, 1.5, "far"]],
    ...staged(rallies[1], [[0, -0.1], [1.55, 1.6], [2.35, 2.5]], [[[1.5, 2.0, 0.9], [0.1, 1.75, -3.8], 50], [[1.4, 2.0, 0.7], [0.1, 1.75, -3.8], 50]]) },
  { id: "x1b", join: true, title: "LÙI LẠI|BẬT NHẢY ĐẬP", ...step(2, [20, 40, 0.2]), rally: 1, face: [[0, 9, "far", "thach"]], talk: [[0.1, 0.9, "far"]], roles: [[0.05, 9, "far", ASK]], pose: [[0, 9, "far", "chong-nanh"]],
    ...staged(rallies[1], [[0, 3.6], [1.2, 4.8]], close(0.1, -3.9)) },
  { id: "c2", by: "cam", say: "Tôi cứu được, bỏ nhỏ sát lưới! Ông đỡ được không?", title: "CỨU CẦU|BỎ NHỎ LẠI", ...step(3, [40, 40, 9]), rally: 2, face: [[0, 0.7, "near", "ngac"], [0.75, 9, "near", "gong"]], talk: [[0.1, 0.7, "near"], [0.85, 1.65, "near"]],
    ...staged(rallies[2], [[0, -0.15], [0.95, 0.5], [2.4, 1.7]], [[[-1.7, 1.9, -0.6], [1.0, 1.4, 3.3], 53], [[-1.6, 1.9, -0.5], [0.8, 1.4, 3.3], 52]]) },
  { id: "c2b", join: true, title: "CỨU CẦU|BỎ NHỎ LẠI", ...step(3, [40, 55, 0.2]), rally: 2, face: [[0, 9, "near", "dac_y"]], talk: [[0.1, 0.9, "near"]], roles: [[0.05, 9, "near", ASK]], pose: [[0, 9, "near", "chong-nanh"]],
    ...staged(rallies[2], [[0, 2.8], [1.2, 4.0]], close(0.2, 3.5)) },
  { id: "x2", by: "xanh", say: "Dân chuyên mà, một bước tới, bỏ nhỏ xoáy! Ông đỡ được không?", title: "MỘT BƯỚC TỚI|BỎ NHỎ XOÁY", ...step(4, [55, 55, 9]), rally: 3, face: [[0, 1.0, "far", "tinh_bo"], [1.0, 9, "far", "gong"]], talk: [[0.1, 0.75, "far"], [0.95, 1.6, "far"], [1.8, 2.45, "far"]],
    ...staged(rallies[3], [[0, -0.9], [1.95, 0.95], [3.4, 2.3]], [[[1.9, 2.25, 1.4], [-0.1, 1.5, -2.7], 50], [[1.9, 2.2, 1.4], [-1.0, 1.45, -1.7], 56]]) },
  { id: "x2b", join: true, title: "MỘT BƯỚC TỚI|BỎ NHỎ XOÁY", ...step(4, [55, 70, 0.2]), rally: 3, face: [[0, 9, "far", "dac_y"]], talk: [[0.1, 0.9, "far"]], roles: [[0.05, 9, "far", ASK]], pose: [[0, 9, "far", "nhun-vai"]],
    ...staged(rallies[3], [[0, 3.3], [1.2, 4.5]], close(0, -2.7, -0.5)) },
  { id: "c3a", titles: [[0, "ỦA KHOAN...|CÒN CHIÊU NÀY?"]], ...step(4, [70, 70, 9]), rally: 2, face: [[0, 1.2, "near", "nghi"], [1.2, 9, "near", "gong"]], roles: [[0.25, 1.3, "near", "Còn chiêu này hả?"]], pose: [[0, 1.5, "near", "vuot-cam"]],
    ...staged(rallies[2], [[0, 5.0], [1.7, 6.7]], close(0.2, 3.5, -0.35, 2.2, 0.3)) },
  { id: "c3", by: "cam", say: "Để tôi chạy tới, hạ trọng tâm, móc sát lưới! Ông đỡ được không?", title: "HẠ TRỌNG TÂM|MÓC SÁT LƯỚI", ...step(5, [70, 70, 9]), rally: 4, face: [[0, 9, "near", "gong"]], talk: [[0.1, 0.88, "near"], [1.08, 1.7, "near"], [1.94, 2.55, "near"]],
    ...staged(rallies[4], [[0, -0.9], [2.25, 1.15], [3.3, 2.1]], [[[-2.6, 1.5, 0.3], [0.2, 1.2, 2.4], 60], [[-2.9, 1.35, 0.35], [0.1, 1.1, 0.85], 61]]) },
  { id: "c3b", join: true, title: "HẠ TRỌNG TÂM|MÓC SÁT LƯỚI", ...step(5, [70, 85, 0.2]), rally: 4, face: [[0, 9, "near", "thach"]], talk: [[0.1, 0.9, "near"]], roles: [[0.05, 9, "near", ASK]], pose: [[0, 9, "near", "nhun-vai"]],
    ...staged(rallies[4], [[0, 3.6], [1.2, 4.8]], close(0.1, 2.9, -0.5)) },
  { id: "x3", by: "xanh", say: "Thôi, tôi lao người cứu luôn! Giờ ông đỡ nổi không?", title: "LAO NGƯỜI|CỨU CẦU", ...step(6, [85, 85, 9]), rally: 5, face: [[0, 0.5, "far", "ngac"], [0.5, 9, "far", "gong"]], talk: [[0.55, 1.6, "far"]],
    ...staged(rallies[5], [[0, -0.5], [1.4, 1.0], [2.4, 1.7]], [[[-3.6, 1.35, -0.5], [-0.2, 1.15, -3.0], 54], [[-3.6, 1.1, -0.5], [-0.6, 0.8, -2.2], 54]]) },
  { id: "x3b", join: true, title: "LAO NGƯỜI|CỨU CẦU", ...step(6, [85, 100, 0.2]), rally: 5, face: [[0, 9, "far", "thach"]], talk: [[0.1, 1.05, "far"]], roles: [[0.05, 9, "far", "Giờ ông đỡ nổi không?"]], aim: [[0, 9, "far", "near"]],
    ...staged(rallies[5], [[0, 3.9], [1.4, 5.3]], close(-0.2, -3.2, 1.5, 1.8)) },
  { id: "c4", by: "cam", say: "Trời đất! Tưởng mình là Lin Dan chắc?", title: "TƯỞNG MÌNH|LÀ LIN DAN?", ...step(6, [100, 100, 0]), rally: 5, face: [[0, 1.1, "near", "bo_tay"], [1.1, 2.35, "near", "kho_tin"], [2.35, 9, "near", "bo_tay"]], talk: [[0.1, 0.45, "near"], [1.25, 2.3, "near"]], pose: [[0.1, 9, "near", "gai-dau"]],
    ...staged(rallies[5], [[0, 4.2], [2.9, 7.1]], close(0.1, 3.2, 0.4, 2.1, 0.3)) },
  { id: "x4", by: "xanh", say: "Đâu có yếu đến thế!", title: "ĐÂU CÓ YẾU|ĐẾN THẾ!", tint: 1, ...fake, rally: 5, face: [[0, 9, "far", "tinh_bo"]], talk: [[0.4, 1.35, "far"]], pose: [[0.3, 1.8, "far", "xua-tay"]], look: [[0, 9, "far", "cam"]],
    sayAt: 0.4, ...staged(rallies[5], [[0, 6.0], [2.1, 8.1]], close(-0.3, -3.2, 0.3, 2.2, 0.25)) },
  { id: "het", bars: true, title: "HẾT|PHIM", ...fake, rally: 5, ...staged(rallies[5], [[0, 8], [0.8, 8.8]], close(-0.3, -3.2)) },
];

export default {
  title: "Đánh cầu bằng mồm với thằng bạn thân 🏸", theme: "xanh-ngoc", stepWord: "CHIÊU", meterWord: "KHÓ", rallies, cuts,
  voices: { cam: { name: "vi-VN-NamMinhNeural", rate: "+18%", pitch: "+14Hz" }, xanh: { name: "vi-VN-NamMinhNeural", rate: "+12%", pitch: "-14Hz" } },
  cover: { rally: 5, at: 4.6, title: ["ĐÁNH CẦU", "BẰNG MỒM"], point: false, quiet: true, face: [[0, 9, "near", "bo_tay"], [0, 9, "far", "thach"]], pose: [[0, 9, "near", "gai-dau"]], cam: [[-0.6, 1.7, 0.9], [0.1, 1.9, 3.2], 50] },
};
