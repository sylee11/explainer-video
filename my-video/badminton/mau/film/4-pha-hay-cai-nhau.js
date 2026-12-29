/** 4 pha hay cãi nhau: khung vợt, cầu trúng áo, vợt qua lưới, vợt chạm lưới. Đánh đơn, cam là "bạn". Cách viết: .agents/skills/badminton-tiktok/references/film-format.md */
import { staged } from "../../lib/film-kit.js";
const SMASH = { sag: 0.1, drag: 1.8 }, DROP = { apex: 2.95, bend: 0.62, drag: 1.6 };

const rallies = [
  { id: "quet-luoi-cau-con-bay", duration: 6.4, pace: 0.19, netShake: [[0.985, 0.0, 0.26]], // 0: pha A, cầu rơi lúc 1.5, vợt quẹt lưới lúc 0.985
    shots: [{ who: "far", t: -0.35, kind: "over", at: [0.4, -4.0], apex: 3.5 }, { who: "near", t: 0.9, kind: "over", at: [0.1, 1.43], name: "Đập", key: true, ...SMASH }, { t: 1.5, land: [1.3, -3.0] }],
    near: [[-1.6, 0.1, 2.4], [2.7, 0.2, 1.75], [7, 0.2, 1.75]], far: [[-1.6, 0.4, -4], [0.9, 0.5, -3.7], [3.1, -0.4, -2.1], [7, -0.4, -2.0]],
    miss: { who: "far", t: 1.72, kind: "lift", side: -1, at: [0.6, -3.6] }, relax: { near: [[1.8, 9]], far: [[2.3, 9]] } },
  { id: "phong-roi-bo-nho", duration: 6.4, pace: 0.19, // 1: hook2
    shots: [{ who: "far", t: -0.35, kind: "over", at: [0.8, -4.6], apex: 3.5 }, { who: "near", t: 1.1, kind: "over", at: [-1.2, 4.6], apex: 3.5 }, { who: "far", t: 2.5, kind: "over", at: [-1.0, -4.8], apex: 3.5 },
      { who: "near", t: 3.9, kind: "over", at: [1.0, 4.6], name: "Bỏ nhỏ", key: true, ...DROP }, { t: 4.95, land: [1.2, -1.2] }],
    near: [[-1.6, 0, 3.8], [2.5, 0, 3.7], [5.3, 0.4, 3.4], [7, 0.4, 3.3]], far: [[-1.6, 0.4, -4], [1.1, 0, -3.8], [3.9, -0.2, -4.0], [6.6, 0.9, -2.4], [7, 0.9, -2.4]],
    miss: { who: "far", t: 5.15, kind: "lift", side: -1, at: [0.6, -2.9] } },
  { id: "trung-khung", duration: 6.0, pace: 0.19, // 2: pha B
    shots: [{ who: "far", t: -0.35, kind: "over", at: [-0.3, -4.6], apex: 3.5 }, { who: "near", t: 1.1, kind: "over", at: [0.4, 4.4], rim: true, name: "Trúng khung", key: true, ...DROP }, { t: 2.2, land: [1.3, -1.4] }],
    near: [[-1.6, 0.2, 3.9], [2.8, 0.1, 3.6], [6.6, 0.1, 3.4]], far: [[-1.6, -0.3, -4.2], [1.15, -0.1, -4.2], [1.75, 0.0, -3.75], [3.9, 0.0, -2.8], [6.6, -0.3, -2.7]],
    miss: { who: "far", t: 2.42, kind: "lift", side: -1, at: [0.35, -3.2] }, relax: { near: [[2.4, 9]], far: [[3.1, 9]] } },
  { id: "trung-ao", duration: 7.4, pace: 0.17, touch: { who: "near", t: 3.95 }, out: true, // 3: pha C, cầu trúng ngực lúc 3.95 rồi rớt xuống chân
    shots: [{ who: "far", t: -0.35, kind: "over", at: [0.2, -4.2], apex: 3.5 }, { who: "near", t: 1.1, kind: "over", at: [0.2, 4.7], apex: 3.5 }, { who: "far", t: 2.5, kind: "over", at: [0.2, -4.5], name: "Phông", key: true, apex: 3.1 }, { t: 4.45, land: [0.45, 6.98] }],
    near: [[-1.6, 0.2, 4.2], [3.0, 0.2, 7.2], [8, 0.2, 7.2]], far: [[-1.6, 0.2, -4], [1.1, 0.2, -4], [4.6, 0.1, -2.6], [8, 0.1, -2.4]], relax: { near: [[2.7, 9]], far: [[3.6, 9]] } },
  { id: "ne-cau", duration: 6.4, pace: 0.17, out: true, // 4: pha D, như pha C nhưng cam né
    shots: [{ who: "far", t: -0.35, kind: "over", at: [0.2, -4.2], apex: 3.5 }, { who: "near", t: 1.1, kind: "over", at: [0.2, 4.7], apex: 3.5 }, { who: "far", t: 2.5, kind: "over", at: [0.2, -4.5], name: "Phông", key: true, apex: 3.1 }, { t: 4.1, land: [0.5, 7.3] }],
    near: [[-1.6, 0.2, 4.2], [3.0, 0.2, 7.2], [3.35, 0.2, 7.2], [4.0, -1.0, 7.2], [7, -1.0, 7.2]], far: [[-1.6, 0.2, -4], [1.1, 0.2, -4], [4.6, 0.1, -2.6], [7, 0.1, -2.4]], relax: { near: [[2.7, 9]], far: [[3.6, 9]] } },
  { id: "theo-da-qua-luoi", duration: 6.6, pace: 0.19, // 5: pha E, chạm cầu bên sân mình lúc 1.0, vợt ở trên lưới từ 1.05 tới 1.37
    shots: [{ who: "near", t: -0.95, kind: "net", side: 1, at: [0.2, 2.2], apex: 2.1, bend: 0.5, drag: 0.5 }, { who: "far", t: 0, kind: "net", side: 1, at: [0.3, -2.0], apex: 2.75, bend: 0.5, drag: 0.5 },
      { who: "near", t: 1.0, kind: "tap", at: [0.2, 0.82], name: "Gõ", key: true, sag: 0.1, drag: 1.4 }, { t: 1.6, land: [1.9, -3.1] }],
    near: [[-1.6, 0.2, 2.5], [0.2, 0.2, 1.6], [2.9, 0.2, 1.05], [7.2, 0.2, 1.05]], far: [[-1.6, 0.2, -2.4], [1.0, 0.0, -2.3], [3.4, 0.1, -2.1], [7.2, 0.1, -1.9]],
    miss: { who: "far", t: 1.78, kind: "lift", side: -1, at: [0.6, -2.95] }, relax: { near: [[1.9, 9]], far: [[2.3, 9]] } },
  { id: "cau-roi-roi-moi-quet", duration: 8.4, pace: 0.19, netShake: [[2.67, 0.42, 0.24]], // 6: pha F, cầu rơi lúc 1.45, vợt quẹt lưới lúc 2.67
    shots: [{ who: "far", t: -0.35, kind: "over", at: [0.4, -4.0], apex: 3.5 }, { who: "near", t: 0.9, kind: "over", at: [0.1, 1.8], name: "Đập", key: true, ...SMASH }, { t: 1.45, land: [1.3, -2.9] }],
    near: [[-1.6, 0.1, 2.7], [2.1, 0.1, 1.85], [4.3, 0.2, 1.7], [9, 0.2, 1.7]], far: [[-1.6, 0.4, -4], [0.9, 0.5, -3.7], [3.1, -0.4, -2.1], [9, -0.4, -2.0]],
    miss: [{ who: "far", t: 1.67, kind: "lift", side: -1, at: [0.6, -3.6] }, { who: "near", t: 2.9, kind: "net", side: 1, at: [0.0, 1.0] }], relax: { near: [[3.5, 12]], far: [[2.3, 12]] } },
  { id: "phong-qua-lai", duration: 9.6, // 7: nền cảnh kết
    shots: [{ who: "far", t: -0.35, kind: "over", at: [0.8, -4.6], apex: 3.5 }, { who: "near", t: 1.1, kind: "over", at: [-1.2, 4.6], apex: 3.5 }, { who: "far", t: 2.5, kind: "over", at: [-1.0, -4.8], apex: 3.5 },
      { who: "near", t: 3.9, kind: "over", at: [1.2, 4.7], apex: 3.5 }, { who: "far", t: 5.3, kind: "over", at: [1.1, -4.7], apex: 3.5 }, { who: "near", t: 6.7, kind: "over", at: [-1.1, 4.5], apex: 3.5, name: "Phông", key: true }, { t: 8.1, land: [-1.0, -5.8] }],
    near: [[-1.6, 0, 3.8], [2.5, 0, 3.7], [5.3, 0, 3.7], [10.2, 0, 3.7]], far: [[-1.6, 0.4, -4], [1.1, 0, -3.8], [3.9, 0, -3.8], [6.7, 0, -3.8], [10.2, 0, -3.8]] },
];

const NET = [[[-6.2, 3.3, 8.4], [0.2, 1.75, -0.5], 48], [[-5.9, 3.2, 8.0], [0.2, 1.7, -0.5], 48]]; // hook: chếch thấp, thấy mép lưới và cả hai người
const HIGH = [[[-0.4, 7.2, 13.8], [0, 1.9, -0.4], 50], [[0.4, 6.9, 13.3], [0, 1.8, -0.4], 50]];
const BACK = [[[1.7, 3.5, 11.4], [0.1, 1.95, 0.2], 48], [[1.5, 3.4, 11.0], [0.1, 1.85, -0.2], 48]];
const RIM = [[[2.4, 2.9, 6.6], [0.45, 2.75, 4.0], 46], [[2.2, 2.8, 6.3], [0.45, 2.7, 4.0], 44]]; // cận mặt vợt
const BEHIND_FAR = [[[3.6, 3.4, -9.7], [0.0, 1.8, 0], 51], [[3.5, 3.3, -9.4], [0.05, 1.6, -0.4], 51]];
const LINE = [[[-5.0, 3.4, 13.0], [0, 1.85, 4.4], 54], [[-4.9, 3.3, 12.8], [0, 1.8, 4.4], 54]]; // thấy vạch cuối sân và cam đứng ngoài
const NEAR_SIDE = [[[-5.2, 1.9, 5.9], [0.1, 1.55, 6.4], 50], [[-4.7, 1.8, 5.8], [0.1, 1.4, 6.5], 50]];
const CHEST = [[[5.0, 1.8, 6.4], [0.1, 1.5, 6.4], 50], [[4.5, 1.7, 6.3], [0.1, 1.4, 6.6], 50]];
const DODGE = [[[-3.2, 3.6, 13.4], [-0.1, 1.5, 5.2], 51], [[-3.0, 3.5, 13.0], [-0.1, 1.3, 5.4], 52]];
const EDGE = [[[-7.9, 2.3, 1.8], [0.2, 1.85, -0.6], 52], [[-7.7, 2.3, 1.6], [0.2, 1.8, -0.65], 52]]; // ngang lưới
const TOUCH = [[[-4.2, 2.15, 0.0], [0.2, 2.2, 0.0], 50], [[-4.0, 2.15, 0.0], [0.2, 2.15, 0.0], 48]];
const FAR_SIDE = [[[-5.4, 3.0, -6.6], [0.75, 1.45, -2.85], 46], [[-5.2, 2.9, -6.4], [0.75, 1.4, -2.85], 46]];
const SLOW = [[[-5.4, 2.7, 5.4], [0.2, 1.95, -0.25], 50], [[-6.0, 3.0, 7.0], [0.3, 1.75, -0.4], 50]];
const GRAZE = [[[-3.6, 2.1, 3.6], [0.35, 1.45, -0.5], 50], [[-3.4, 2.1, 3.4], [0.35, 1.4, -0.5], 50]];
const LATE = [[[-6.0, 3.0, 7.0], [0.2, 1.75, -0.4], 49], [[-5.7, 2.9, 6.6], [0.2, 1.7, -0.4], 49]];

const cuts = [
  { id: "hook", say: "Đập đẹp dữ thần, mà vợt quẹt trúng lưới! Điểm này của ai?", title: "VỢT CHẠM LƯỚI|ĐIỂM CỦA AI?", tint: 1, rally: 0,
    roles: [[1.45, 2.5, "near", "Ăn điểm!"], [2.6, 4.4, "far", "Chạm lưới kìa!"]], look: [[2.4, 5, "far", "near"], [2.8, 5, "near", "far"]], aim: [[2.6, 5, "far", "near"]],
    ...staged(rallies[0], [[0, 0.7], [0.2, 0.9], [0.55, 1.03], [1.3, 1.5], [1.7, 1.9], [4.4, 4.6]], NET) },
  { id: "hook2", say: "Khoan cãi! Đáp án ở số bốn. Ba pha kia cũng dễ cãi y chang!", title: "4 PHA HAY CÃI|LỖI HAY KHÔNG?", tint: 1, quiet: true, rally: 1, ...staged(rallies[1], [[0, 0.4], [5.4, 5.8]], HIGH) },

  { id: "k1", say: "Một: cầu trúng khung vợt cái cốc, rồi rớt qua bên kia. Cũng tính hả?", title: "TRÚNG KHUNG VỢT|CÓ TÍNH KHÔNG?", tint: 1, rally: 2,
    roles: [[1.35, 2.0, "near", "Cốc!", -170, -60], [2.95, 4.0, "far", "Trúng khung mà!"], [4.05, 5.1, "near", "Qua là được!", -230, 40]], look: [[2.9, 6, "far", "near"], [2.9, 6, "near", "far"]],
    ...staged(rallies[2], [[0, 0.1], [1.2, 1.05], [1.7, 1.17], [2.8, 2.2], [5.1, 4.5]], BACK) },
  { id: "k1b", say: "Tính! Khung cũng là vợt. Miễn là chạm vợt một lần, cầu qua lưới, rơi trong sân.", title: "KHÔNG LỖI|KHUNG LÀ VỢT MÀ", tint: 1, quiet: true, rally: 2, ...staged(rallies[2], [[0, 0.94], [0.9, 1.08], [1.5, 1.12], [2.3, 1.22]], RIM) },
  { id: "k1c", join: true, title: "KHÔNG LỖI|KHUNG LÀ VỢT MÀ", tint: 1, rally: 2, point: true, pointText: "KHÔNG LỖI", labels: { side: 0, point: [-40, 200] }, ...staged(rallies[2], [[0, 1.1], [3.0, 2.2], [4.1, 3.2]], BEHIND_FAR) },

  { id: "k2", say: "Hai: bạn đứng ngoài vạch, cầu đang bay ra, mà quẹt trúng áo. Cầu ngoài chứ?", title: "CẦU RA NGOÀI|MÀ TRÚNG ÁO", tint: 1, quiet: true, rally: 3,
    roles: [[2.05, 2.9, "near", "Ngoài mà!"]], ...staged(rallies[3], [[0, 0.65], [2.9, 3.4]], LINE) },
  { id: "k2s", join: true, title: "CẦU RA NGOÀI|MÀ TRÚNG ÁO", tint: 1, quiet: true, pointText: "", rally: 3, ...staged(rallies[3], [[0, 3.4], [0.6, 3.95], [1.15, 4.45], [1.4, 4.6]], NEAR_SIDE) }, // cắt cận lúc cầu chạm áo
  { id: "k2t", join: true, title: "CẦU RA NGOÀI|MÀ TRÚNG ÁO", tint: 1, quiet: true, pointText: "", rally: 3,
    roles: [[0.05, 1.7, "far", "Trúng áo rồi!"]], look: [[-1, 6, "far", "near"], [0.3, 6, "near", "far"]], aim: [[-0.1, 6, "far", "near"]], ...staged(rallies[3], [[0, 4.6], [1.6, 6.2]], LINE) },
  { id: "k2b", say: "Không! Cầu chưa chạm đất mà trúng người, là bạn mất điểm. Thấy cầu ra, né cho lẹ!", title: "LỖI! MẤT ĐIỂM|CẦU TRÚNG NGƯỜI", tint: 1, quiet: true, rally: 3, pointText: "", look: [[3.2, 5, "near", "cam"]], ...staged(rallies[3], [[0, 3.4], [2.3, 3.95], [3.2, 4.45], [4.2, 5.4]], CHEST) },
  { id: "k2c", join: true, title: "THẤY CẦU RA|NÉ LÀ ĂN ĐIỂM", tint: 1, rally: 4, point: true, pointText: "NGOÀI!", labels: { side: 1, point: [110, -120] }, ...staged(rallies[4], [[0, 3.0], [1.0, 3.45], [1.85, 4.1], [2.9, 5.1]], DODGE) },

  { id: "k3", say: "Ba: gõ sát lưới, vợt theo đà bay qua sân họ. Bên kia la: qua lưới rồi!", title: "VỢT QUA LƯỚI|CÓ MẤT ĐIỂM?", tint: 1, quiet: true, pointText: "", rally: 5,
    roles: [[3.9, 5.0, "far", "Qua lưới rồi!"], [5.05, 6.2, "near", "Theo đà mà!"]], look: [[3.3, 6, "far", "near"], [3.3, 6, "near", "far"]], aim: [[4.0, 5.1, "far", "near"]],
    ...staged(rallies[5], [[0, 0.05], [1.15, 0.97], [3.0, 1.36], [3.4, 1.6], [6.2, 4.3]], EDGE) },
  { id: "k3b", say: "Không lỗi! Miễn là chạm cầu bên sân mình trước, và đừng cản họ đánh. Còn lỡ quẹt lưới?", title: "KHÔNG LỖI|CHẠM BÊN MÌNH", tint: 1, quiet: true, rally: 5, ...staged(rallies[5], [[0, 0.6], [1.5, 0.97], [2.2, 1.02], [3.4, 1.2]], TOUCH) },
  { id: "k3c", join: true, title: "KHÔNG LỖI|CHẠM BÊN MÌNH", tint: 1, rally: 5, point: true, pointText: "KHÔNG LỖI", labels: { side: 0, point: [0, 200] }, ...staged(rallies[5], [[0, 1.12], [1.0, 1.6], [3.2, 3.4]], FAR_SIDE) },

  { id: "k4", say: "Thì tới số bốn! Vợt quẹt lưới, mà cầu còn đang bay: lỗi! Đập đẹp mấy cũng mất điểm.", titles: [[0, "SỐ BỐN|CẦU CÒN BAY"], [4.0, "CẦU CÒN BAY|QUẸT LƯỚI: LỖI"]], tint: 1, quiet: true, point: true, pointText: "LỖI", rally: 0,
    roles: [[2.1, 3.7, "near", "Quẹt rồi!"]], look: [[4.6, 8, "near", "cam"]],
    ...staged(rallies[0], [[0, 0.62], [1.75, 0.955], [2.05, 0.985], [2.6, 1.05], [3.75, 1.2], [4.1, 1.5], [6.9, 4.2]], SLOW) },
  { id: "k4b", say: "Cầu chạm đất trước, rồi mới quẹt lưới? Điểm của bạn! Nên đừng hỏi có chạm không, hỏi chạm lúc nào!", title: "CẦU CHẠM ĐẤT RỒI|MỚI QUẸT LƯỚI", tint: 1, quiet: true, point: true, rally: 6, ...staged(rallies[6], [[0, 0.7], [0.8, 1.45], [1.4, 2.05]], LATE) },
  { id: "k4c", join: true, title: "CẦU CHẠM ĐẤT RỒI|MỚI QUẸT LƯỚI", tint: 1, quiet: true, point: true, labels: { side: 0, point: [0, 300] }, rally: 6, ...staged(rallies[6], [[0, 2.25], [0.45, 2.64], [1.3, 2.92]], GRAZE) }, // cận lưới: cầu nằm đất rồi vợt mới quẹt
  { id: "k4d", join: true, title: "CẦU CHẠM ĐẤT RỒI|KHÔNG LỖI", tint: 1, quiet: true, point: true, rally: 6,
    roles: [[0.05, 1.5, "far", "Chạm lưới kìa!"], [1.6, 4.2, "near", "Cầu rơi rồi!"]], look: [[-1, 8, "far", "near"], [0.3, 2.9, "near", "far"], [2.9, 8, "near", "cam"]], aim: [[-0.1, 1.6, "far", "near"], [1.55, 3.4, "near", "far"]],
    ...staged(rallies[6], [[0, 2.95], [4.6, 7.4]], LATE) },

  { id: "outro", say: "Gửi vô nhóm cầu lông đi! Sân bạn hay cãi nhất pha số mấy?", title: "GỬI VÔ NHÓM|KHỎI CÃI NỮA", list: ["Trúng khung vợt: không lỗi", "Cầu trúng người: lỗi", "Qua lưới theo đà: không lỗi", "Quẹt lưới, cầu còn bay: lỗi"], ask: "Pha số mấy?",
    ...staged(rallies[7], [[0, 1.6], [5.4, 7.0]], [[[1.0, 3.2, 12.6], [-0.2, 2.8, -0.4], 54], [[0.8, 3.1, 12.2], [-0.2, 2.8, -0.5], 54]]), rally: 7 },
];

export default {
  title: "Vợt chạm lưới có mất điểm? 4 pha cầu lông hay cãi nhau 🏸", theme: "xanh-ngoc", rallies, cuts,
  cover: { rally: 0, at: 1.01, title: ["CHẠM LƯỚI", "CÓ MẤT ĐIỂM?"], point: false, quiet: true, cam: [[-4.6, 2.0, 3.0], [0, 2.3, -0.2], 50] },
};
