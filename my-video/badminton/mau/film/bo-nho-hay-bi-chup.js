/** Bỏ nhỏ hay bị chụp: 3 lỗi, mỗi lỗi một cặp sai/đúng dùng chung cú mở và góc máy, chỉ khác một điều. Kịch bản: scripts/bo-nho-hay-bi-chup.md */
import { staged } from "../../lib/film-kit.js";
const SOFT = { bend: 0.5, drag: 0.5 }, KILL = { sag: 0.06, drag: 1.2 };

// PHA A (hook, k1, k1b): xanh thả từ giữa sân, cam đón trước mặt lúc 1.0. Chỉ khác độ cao đường cầu.
const openA = { who: "far", t: -0.35, kind: "over", at: [0.5, -3.4], apex: 2.9, bend: 0.62, drag: 1.2 };
const nearA = [[-1.6, 0.3, 3.0]], farA = [[-1.6, 0.5, -3.6]];
// PHA B (k2, k2b): cầu sang bên trái cam. Đón sớm lúc 1.0, trễ lúc 1.28.
const openB = { who: "far", t: -0.35, kind: "over", at: [0.2, -3.4], apex: 2.95, bend: 0.66, drag: 1.3 };
const nearB = [[-1.6, 0.4, 3.0]], farB = [[-1.6, 0.2, -3.6]];
// PHA D (hook2, k3, k3b): bỏ nhỏ qua lại, rồi xanh áp lưới, giơ vợt từ 1.3; cam đánh quả quyết định lúc 1.9. Chỉ khác chỗ cầu tới.
const openD = [{ who: "far", t: -0.9, kind: "net", side: 1, at: [0.1, -1.9], apex: 1.8, ...SOFT }, { who: "near", t: 0, kind: "net", side: 1, at: [0.2, 1.8], apex: 1.69, ...SOFT }, { who: "far", t: 0.95, kind: "net", side: 1, at: [0.1, -1.75], apex: 1.8, ...SOFT }];
const nearD = [[-1.6, 0.2, 2.2], [1.0, 0.2, 2.3]], farD = [[-1.6, 0.1, -2.2], [0, 0.1, -2.2], [1.55, 0.05, -1.2]];

const rallies = [
  { id: "A-hat-tay", duration: 5.2, pace: 0.17, // 0: hook, k1
    shots: [openA, { who: "near", t: 1.0, kind: "net", side: 1, at: [0.2, 1.8], apex: 2.65, ...SOFT, name: "Hất" }, { who: "far", t: 1.95, kind: "kill", high: 1, at: [0.1, -1.15], ...KILL, name: "Chụp", key: true }, { t: 2.36, land: [1.75, 2.42] }],
    near: [...nearA, [3.9, 0.2, 2.6], [6, 0.2, 2.6]], far: [...farA, [3.2, 0.1, -1.4], [6, 0.1, -1.7]], miss: { who: "near", t: 2.56, kind: "lift", side: 1, at: [0.3, 2.4] } },
  { id: "A-day-nhe", duration: 5.2, pace: 0.17, // 1: k1b
    shots: [openA, { who: "near", t: 1.0, kind: "net", side: 1, at: [0.2, 1.8], apex: 1.69, ...SOFT, name: "Nhẹ" }, { who: "far", t: 1.95, kind: "lift", side: 1, at: [0.1, -1.8], apex: 3.7, bend: 0.42, drag: 1.0, name: "Hất lên", key: true }, { t: 3.6, land: [0.3, 5.6] }],
    near: [...nearA, [3.1, 0.2, 3.9], [6, 0.2, 4.6]], far: [...farA, [3.4, 0.1, -2.8], [6, 0.1, -3.2]] },
  { id: "B-don-tre", duration: 5.2, pace: 0.17, // 2: k2
    shots: [openB, { who: "near", t: 1.3, kind: "lift", side: -1, at: [-0.5, 1.85], apex: 2.65, ...SOFT, name: "Múc" }, { who: "far", t: 2.3, kind: "kill", high: 1, at: [-0.6, -1.15], ...KILL, name: "Chụp", key: true }, { t: 2.71, land: [0.75, 2.4] }],
    near: [...nearB, [4.2, -0.2, 2.6], [6, -0.2, 2.6]], far: [...farB, [3.5, -0.5, -1.4], [6, -0.4, -1.7]], miss: { who: "near", t: 2.92, kind: "lift", side: 1, at: [-0.1, 2.4] } },
  { id: "B-don-cao", duration: 5.2, pace: 0.17, // 3: k2b đoạn một
    shots: [openB, { who: "near", t: 1.0, kind: "net", side: -1, at: [-0.5, 1.85], apex: 1.69, ...SOFT, name: "Nhẹ", key: true }, { who: "far", t: 1.95, kind: "lift", side: 1, at: [-0.5, -1.8], apex: 4.0, bend: 0.5, drag: 1.0 }, { t: 3.6, land: [0.3, 5.6] }],
    near: [...nearB, [3.1, 0, 3.9], [6, 0, 4.6]], far: [...farB, [3.4, -0.3, -2.8], [6, -0.3, -3.2]] },
  { id: "B-nang-cao", duration: 5.2, pace: 0.17, // 4: k2b đoạn hai
    shots: [openB, { who: "near", t: 1.3, kind: "lift", side: -1, at: [-0.5, 1.85], apex: 4.3, bend: 0.5, drag: 1.0, name: "Nâng", key: true }, { who: "far", t: 3.15, kind: "over", at: [0.3, -5.3], apex: 3.6 }, { t: 4.6, land: [0, 5] }],
    near: [...nearB, [3.0, 0, 3.6], [6, 0, 3.8]], far: [...farB, [0.6, 0.1, -2.9], [1.4, 0.1, -2.9], [4.8, 0.2, -4.2], [6, 0.2, -4]] },
  { id: "D-vot-cho", duration: 5.4, pace: 0.17, guard: { far: [[1.2, 5]] }, // 5: hook2, k3
    shots: [...openD, { who: "near", t: 1.9, kind: "net", side: 1, at: [0.2, 1.8], apex: 1.98, ...SOFT, name: "Bỏ nhỏ" }, { who: "far", t: 2.62, kind: "kill", high: 0, at: [0.05, -1.2], ...KILL, name: "Chụp", key: true }, { t: 3.03, land: [-1.4, 2.5] }],
    near: [...nearD, [4.6, 0.2, 2.6], [6, 0.2, 2.6]], far: [...farD, [4.2, 0.05, -1.3], [6, 0.05, -1.5]], miss: { who: "near", t: 3.24, kind: "lift", side: -1, at: [-0.1, 2.35] } },
  { id: "D-day-sau", duration: 5.4, pace: 0.17, hop: { far: [] }, guard: { far: [[1.2, 2.5]] }, // 6: k3b
    shots: [...openD, { who: "near", t: 1.9, kind: "net", side: 1, at: [0.2, 1.8], apex: 3.5, bend: 0.35, drag: 1.0, name: "Đẩy sâu", key: true }, { t: 3.55, land: [0.5, -6.1] }],
    near: [...nearD, [3.6, 0.1, 3.2], [6, 0.1, 3.4]], far: [...farD, [2.05, 0.05, -1.25]], miss: { who: "far", t: 3.62, kind: "over", at: [0.0, -4.2] } },
  { id: "tap-nua-luoi", duration: 5.4, pace: 0.17, // 7: k4
    shots: [{ who: "far", t: -0.35, kind: "net", side: 1, at: [1.3, -1.8], apex: 1.8, ...SOFT }, { who: "near", t: 0.55, kind: "net", side: 1, at: [1.3, 1.8], apex: 1.69, ...SOFT }, { who: "far", t: 1.45, kind: "net", side: 1, at: [1.4, -1.8], apex: 1.8, ...SOFT },
      { who: "near", t: 2.35, kind: "net", side: 1, at: [1.3, 1.8], apex: 2.4, bend: 0.5, drag: 0.8, name: "Dài", key: true }, { t: 3.45, land: [0.75, -3.0] }],
    near: [[-1.6, 1.3, 2.3], [1.45, 1.3, 2.3], [3.6, 1.3, 2.3], [6, 1.3, 2.3]], far: [[-1.6, 1.4, -2.2], [0.55, 1.4, -2.2], [2.75, 1.5, -2.1], [3.3, 2.0, -2.2], [6, 2.0, -2.2]], relax: { near: [[2.9, 6]] } },
  { id: "tap-chan-nhe", duration: 6.4, pace: 0.17, guard: { far: [[0.15, 1.8], [2.2, 6]] }, // 8: k4b
    shots: [{ who: "far", t: -0.35, kind: "net", side: 1, at: [0.1, -1.8], apex: 1.8, ...SOFT }, { who: "near", t: 0.65, kind: "net", side: 1, at: [0.2, 1.8], apex: 1.69, ...SOFT }, { who: "far", t: 1.6, kind: "net", side: 1, at: [0.1, -1.75], apex: 1.8, ...SOFT },
      { who: "near", t: 2.6, kind: "net", side: 1, at: [0.2, 1.8], apex: 1.98, ...SOFT, name: "Bổng" }, { who: "far", t: 3.35, kind: "block", high: 0, at: [0.05, -1.2], apex: 1.86, bend: 0.5, drag: 0.6, name: "Chặn", key: true }, { t: 4.05, land: [1.1, 0.95] }],
    near: [[-1.6, 0.2, 2.2], [1.6, 0.2, 2.3], [3.6, 0.2, 2.2], [5.4, 0.2, 2.2], [7, 0.2, 2.3]], miss: { who: "near", t: 4.22, kind: "lift", side: 1, at: [0.35, 2.15] }, far: [[-1.6, 0.1, -2.1], [0.6, 0.1, -1.5], [2.3, 0.05, -1.25], [4.2, 0.05, -1.25], [7, 0.05, -1.3]] },
  { id: "qua-lai", duration: 8.4, pace: 0.17, // 9: nền cảnh kết
    shots: [...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => ({ who: i % 2 ? "near" : "far", t: +(-0.35 + i * 0.98).toFixed(2), kind: "net", side: 1, at: [i % 2 ? 0.2 : 0.1, i % 2 ? 1.8 : -1.8], apex: 1.78, ...SOFT, ...(i === 7 ? { name: "Bỏ nhỏ", key: true } : {}) })), { t: 7.5, land: [0.2, -0.8] }],
    near: [[-1.6, 0.2, 2.2], ...[1.6, 3.55, 5.5].map((t) => [t, 0.2, 2.25]), [9, 0.2, 2.2]], far: [[-1.6, 0.1, -2.2], ...[0.6, 2.6, 4.55].map((t) => [t, 0.1, -2.25]), [9, 0.1, -2.2]] },
];

const still = (a) => [a, a];
const BEHIND = [[[2.5, 2.9, -7.2], [0.2, 1.55, 0.4], 50], [[2.4, 2.8, -6.9], [0.2, 1.5, 0.6], 50]]; // sau lưng xanh: thấy xanh chụp thẳng xuống sân mình
const REPLAY = [[[-6.2, 2.1, 0.5], [0, 2.0, 0.05], 50], [[-5.9, 2.1, 0.45], [0, 2.0, 0.05], 50]]; // gần ngang mặt lưới: thấy cầu hở trên mép bao nhiêu
const DUEL = [[[6.6, 3.0, 6.0], [0.1, 1.75, 0.1], 48], [[6.0, 2.9, 5.4], [0.1, 1.75, 0.0], 48]];
const A = still([[-8.7, 2.7, 3.8], [0.1, 1.85, 0.68], 51]), B = still([[-6.6, 2.3, 6.3], [-0.05, 1.85, 0.85], 54]), LONG = [[-6.4, 4.6, 9.4], [0.1, 2.3, -2.2], 52];
const D = still([[8.6, 2.4, 1.7], [0.2, 1.85, 0.6], 53]), DEEP = [[8.0, 4.2, 5.6], [0.2, 2.0, -2.9], 54];
const HALF = still([[-0.5, 6.7, 9.2], [0.2, 2.05, -0.7], 50]);
const LINE = still([[-7.2, 3.4, -2.2], [0.7, 0.95, -1.9], 50]);
const EDGE = still([[-8.3, 2.0, 0.0], [0.1, 1.9, 0.1], 51]);

const cuts = [
  { id: "hook", say: "Bỏ nhỏ quả nào, bị chụp quả đó? Khoan đổ tại thiếu cảm giác tay!", title: "BỎ NHỎ QUẢ NÀO|BỊ CHỤP QUẢ ĐÓ?", tint: 1, quiet: true, point: true, pointText: "-1", labels: { side: 0, point: [-190, 60] }, rally: 0,
    ...staged(rallies[0], [[0, 0.9], [0.1, 1.0], [0.95, 1.95], [1.35, 2.36], [2.0, 2.9]], BEHIND) },
  { id: "hook-lai", join: true, title: "BỎ NHỎ QUẢ NÀO|BỊ CHỤP QUẢ ĐÓ?", tint: 1, quiet: true, rally: 0, roles: [[0.1, 1.2, "far", "Xem lại nè", 0, -45]], over: [{ shot: 1, text: "Hở quá!", good: false, dx: 190 }],
    ...staged(rallies[0], [[0, 1.15], [1.0, 1.55], [2.1, 1.95], [2.8, 2.15]], REPLAY) },
  { id: "hook2", say: "Thường do ba lỗi này. Dính lỗi cuối, tay khéo mấy cũng dễ bị chụp!", title: "3 LỖI HAY GẶP|LỖI CUỐI DỄ QUÊN", tint: 1, quiet: true, rally: 5, ...staged(rallies[5], [[0, -0.5], [2.1, 1.2], [3.9, 1.95], [4.8, 2.25]], DUEL) },
  { id: "k1", step: 1, plain: true, say: "Một: hất tay. Cầu bổng lên khỏi lưới, họ chỉ việc gõ xuống!", title: "LỖI 1: HẤT TAY|CẦU BỔNG", rally: 0, quiet: true, pointText: "-1", labels: { side: 0, point: [-215, 225] }, roles: [[0.75, 1.9, "near", "Hất tay"]], over: [{ shot: 1, text: "Bổng", good: false, dx: 150 }],
    ...staged(rallies[0], [[0, 0.2], [0.85, 0.97], [1.25, 1.07], [2.2, 1.5], [3.1, 1.95], [3.6, 2.36], [4.7, 3.1]], A) },
  { id: "k1b", step: 1, plain: true, say: "Sửa nè: thả lỏng tay, đẩy nhẹ sát mép lưới. Họ hết chụp, phải hất lên!", title: "SỬA: ĐẨY NHẸ|SÁT MÉP LƯỚI", rally: 1, quiet: true, pointText: "", roles: [[1.4, 2.5, "near", "Đẩy nhẹ"], [4.5, 5.6, "far", "Phải hất lên"]], over: [{ shot: 1, text: "Sát mép", good: true, dx: 95, dy: -80, until: 1.94 }],
    ...staged(rallies[1], [[0, 0.2], [1.5, 0.98], [1.9, 1.08], [2.7, 1.48], [4.4, 1.95], [5.6, 2.9]], A) },
  { id: "k2", step: 2, plain: true, say: "Hai: đón trễ. Cầu rơi ngang gối, phải múc lên, lại bổng!", title: "LỖI 2: ĐÓN THẤP|PHẢI MÚC LÊN", rally: 2, quiet: true, pointText: "-1", labels: { side: 0, point: [-170, 200] }, roles: [[1.8, 3.1, "near", "Đón quá thấp"]], over: [{ shot: 1, text: "Lại bổng", good: false, dx: 180 }],
    ...staged(rallies[2], [[0, 0.2], [1.9, 1.24], [2.65, 1.36], [3.25, 1.85], [3.8, 2.3], [4.1, 2.71], [4.8, 3.2]], B) },
  { id: "k2b", step: 2, plain: true, say: "Vẫn quả đó, lên sớm, chạm cầu lúc còn cao. Lỡ trễ thì đừng bỏ nhỏ, nâng thật cao!", title: "LÊN SỚM|ĐÓN CAO", rally: 3, quiet: true, pointText: "", roles: [[1.5, 2.8, "near", "Đón cao"]], over: [{ shot: 1, text: "Sát mép", good: true, dx: 95, dy: -80 }],
    ...staged(rallies[3], [[0, 0.1], [1.7, 0.96], [2.3, 1.08], [3.0, 1.45], [3.65, 1.72]], B) },
  { id: "k2c", join: true, step: 2, plain: true, title: "LỠ TRỄ RỒI?|NÂNG THẬT CAO", rally: 4, quiet: true, pointText: "", roles: [[0.55, 1.7, "near", "Trễ thì nâng", 0, -20]], ...staged(rallies[4], [[0, 0.7], [0.8, 1.26], [1.2, 1.36], [2.55, 2.75]], B), cam: [[0, ...B[0]], [0.95, ...B[0]], [2.1, ...LONG], [2.55, ...LONG]] },
  { id: "k3", step: 3, plain: true, say: "Ba: họ áp sát lưới, vợt giơ sẵn, mà vẫn bỏ nhỏ. Hở một chút là bị chụp!", title: "LỖI 3: BỎ NHỎ|VÀO VỢT CHỜ SẴN", rally: 5, quiet: true, pointText: "-1", labels: { side: 0, point: [60, 230] }, roles: [[1.7, 3.6, "far", "Vợt giơ sẵn"]], over: [{ shot: 3, text: "Hở chút xíu", good: false, dx: -200, dy: -70 }],
    ...staged(rallies[5], [[0, 0.5], [1.8, 1.5], [3.0, 1.88], [3.4, 1.98], [4.3, 2.29], [4.9, 2.62], [5.25, 3.03], [6, 3.6]], D) },
  { id: "k3b", step: 3, plain: true, say: "Cầu còn gần mép lưới thì giơ vợt y như bỏ nhỏ, rồi đẩy qua khỏi tầm vợt họ, ra cuối sân.", title: "CẦU CÒN CAO:|ĐẨY RA CUỐI SÂN", rally: 6, quiet: true, ghost: [[3.2, 4.68, [0.5, -6.1], "Trống"]], over: [{ shot: 3, text: "", good: true }],
    ...staged(rallies[6], [[0, 0.7], [2.1, 1.88], [2.7, 1.98], [3.4, 2.35], [4.7, 3.55], [5.6, 4.3]], D), cam: [[0, ...D[0]], [2.7, ...D[0]], [4.0, ...DEEP], [5.6, ...DEEP]] },
  { id: "k4", say: "Buổi tới, hai người bỏ nhỏ qua lại, sân đông thì xin nửa lưới. Quá vạch giao cầu trước là hỏng!", titles: [[0, "TẬP: BỎ NHỎ|QUA LẠI"], [2.3, "SÂN ĐÔNG?|TẬP NỬA LƯỚI"]], tint: 1, quiet: true, rally: 7, ghost: [[2.3, 4.6, [-1.4, 1.1], "Nhóm khác tập"]],
    ...staged(rallies[7], [[0, -0.45], [3.7, 2.35], [4.6, 2.9]], HALF) },
  { id: "k4s", join: true, title: "SÂN ĐÔNG?|TẬP NỬA LƯỚI", tint: 1, quiet: true, point: true, pointText: "HỎNG!", labels: { side: 0, point: [-70, 285] }, look: [[0.35, 3, "far", "cam"]], rally: 7, ghost: [[-1, 1.8, [-0.5, -2.0], "Vạch giao cầu trước", [110, 105]]], // cắt sang ngang: thấy cầu rơi quá vạch
    ...staged(rallies[7], [[0, 2.9], [0.8, 3.45], [1.8, 4.1]], LINE) },
  { id: "k4b", say: "Rồi bạn tập giơ vợt sẵn, chặn nhẹ thôi, đừng gõ. Chạm được lúc cầu còn cao hơn lưới là hỏng!", title: "TỰ KIỂM TRA:|CHẠM CAO LÀ HỎNG", tint: 1, quiet: true, point: true, pointText: "HỎNG!", labels: { side: 0, point: [60, 290] }, rally: 8, roles: [[1.75, 2.8, "far", "Thấp: được", 45, -20], [4.2, 5.4, "far", "Chặn nhẹ thôi", -15, -30]], over: [{ shot: 1, text: "Sát mép", good: true, dx: 95, dy: -80, until: 1.55 }, { shot: 3, text: "Hở", good: false, dx: 175, dy: -40 }],
    ...staged(rallies[8], [[0, 0.5], [1.7, 1.6], [2.9, 2.6], [3.8, 2.97], [4.6, 3.35], [5.5, 4.05], [6.4, 4.7]], EDGE) },
  { id: "outro", say: "Tự chấm mười quả nha. Trong ba lỗi, bạn sửa lỗi nào trước?", title: "LƯU 3 CÁCH SỬA|CHẤM 10 QUẢ", tint: 1, list: ["Đẩy nhẹ, đừng hất", "Đón lúc cầu còn cao", "Vợt chờ sẵn: đẩy sâu"], ask: "Sửa lỗi nào trước?", rally: 9, ...staged(rallies[9], [[0, 0.2], [4.4, 4.6]], still([[3.4, 3.1, 8.9], [0, 2.6, -0.3], 54])) },
];

export default {
  title: "Bỏ nhỏ cầu lông hay bị chụp? Sửa 3 lỗi này 🏸", stepWord: "LỖI", theme: "san-go", rallies, cuts,
  cover: { rally: 0, at: 1.93, title: ["BỎ NHỎ", "BỊ CHỤP?"], quiet: true, point: false, cam: [[-6.5, 1.9, 2.4], [0.1, 2.5, 0.5], 51] },
};
