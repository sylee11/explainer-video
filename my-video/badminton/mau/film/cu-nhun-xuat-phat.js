/** Cú nhún (split-step): cùng một quả bỏ nhỏ, chỉ khác lúc nhún. Đánh đơn. Cách viết: .agents/skills/badminton-tiktok/references/film-format.md, mục "Cú nhún". */

// PHA A: cam phông, về giữa sân, xanh bỏ nhỏ ở giây HIT. Mọi bản dùng chung chỗ đứng, đường cầu, tốc độ chạy; chỉ khác lúc nhún và lúc bắt đầu chạy.
const HIT = 1.5, LAND = 2.65, HOME = [0.1, 3.1], RUN = 0.62;
const farStops = [[-1.6, 0, -4.2], [0.3, 0, -4.1], [2.7, -0.2, -4.3], [5.4, -0.2, -4.1]];
const dropA = { who: "far", t: HIT, kind: "over", at: [-0.3, -4.9], apex: 3.1, bend: 0.62, drag: 1.5, name: "Bỏ nhỏ", key: true };
/** Cam không kịp: go = giây bắt đầu chạy. */
const late = (id, go, extra, open = -0.4) => ({ id, duration: 4.2, pace: 0.17,
  shots: [{ who: "near", t: open, kind: "over", at: [0, 4.6], apex: 3.7 }, dropA, { t: LAND, land: [1.75, 1.3] }],
  near: [[-1.6, 0, 3.9], [open + 1.05, ...HOME], [go, ...HOME], [4.8, 0.6, 2.2]], far: farStops,
  miss: { who: "near", t: go + RUN + 0.05, kind: "lift", side: 1, at: [0.7, 1.85] }, ...extra });
/** Cam kịp: đáp xong là chạy, đỡ đúng quả đó trên lưới. s = 1 góc phải, -1 góc trái. */
const good = (id, s, at, drop) => ({ id, duration: 4.6, pace: s > 0 ? 0.17 : 0.14,
  shots: [{ who: "near", t: -0.4, kind: "over", at: [0, 4.6], apex: 3.7 }, { ...dropA, at: [-0.3 * s, -4.9], name: undefined, key: undefined, ...drop },
    { who: "near", t: 2.36, kind: "net", side: s, at, apex: 1.95, bend: 0.5, drag: 0.5, name: "Kịp rồi!", key: true }, { t: 3.2, land: [-1.3 * s, -0.95] }],
  near: [[-1.6, 0, 3.9], [0.65, ...HOME], [HIT + 0.12, ...HOME], [3.6, 0.5 * s, 2.3], [5.2, 0.4 * s, 2.4]], far: [[-1.6, 0, -4.2], [0.3, 0, -4.1], [2.6, -0.1 * s, -4.2], [5.2, -0.1 * s, -3.6]],
  hop: { near: [[HIT, { lead: s > 0 ? "r" : "l" }]] }, miss: { who: "far", t: 3.45, kind: "lift", side: s, at: [-0.3 * s, -3.3] } });

const ALL = [0.3, 3.05, 5.8, 8.55];
const rallies = [
  late("khong-nhun", HIT + 0.55, { hop: { near: [] }, relax: { near: [[0.75, 2.2, 0.8]] } }), // 0
  good("nhun-dung", 1, [0.83, 1.71], { apex: 3.1, bend: 0.65, drag: 0.7 }), // 1
  good("nhun-dung-trai", -1, [-1.11, 1.77], { apex: 3.1, bend: 0.65, drag: 0.7 }), // 2
  late("nhun-tre", HIT + 0.55, { hop: { near: [[HIT + 0.36]] }, relax: { near: [[0.75, 1.75, 0.8]] } }), // 3
  late("nhun-som", HIT + 0.55, { hop: { near: [[0.98]] }, relax: { near: [[1.1, 2.2, 0.8]] } }), // 4
  { id: "nhun-lien-tuc", duration: 9.8, pace: 0.17, // 5: mỗi lần xanh chạm cầu là cam nhún
    shots: [{ who: "far", t: 0.3, kind: "over", at: [0.3, -4.8], apex: 3.5 }, { who: "near", t: 1.65, kind: "over", at: [-0.7, 4.5], apex: 3.5 }, { who: "far", t: 3.05, kind: "over", at: [-0.5, -4.8], apex: 3.5 },
      { who: "near", t: 4.4, kind: "over", at: [0.9, 4.5], apex: 3.5 }, { who: "far", t: 5.8, kind: "over", at: [0.4, -4.8], apex: 3.5 }, { who: "near", t: 7.15, kind: "over", at: [-0.8, 4.5], apex: 3.5 },
      { who: "far", t: 8.55, kind: "over", at: [0, -4.8], apex: 3.5, name: "Phông", key: true }, { t: 9.95, land: [1.2, 5.6] }],
    near: [[-1.6, 0, 3.5], [0.5, 0, 3.5], [2.65, 0, 3.5], [3.25, 0, 3.5], [5.4, 0, 3.5], [6.0, 0, 3.5], [8.15, 0, 3.5], [8.75, 0, 3.5], [10.4, 0.5, 4]], far: [[-1.6, 0.2, -4.2], [1.65, 0, -4.0], [4.4, 0, -4.0], [7.15, 0, -4.0], [10.4, 0, -4.0]],
    hop: { near: ALL.map((t, i) => [t, { lead: i % 2 ? "r" : "l" }]) } },
  { id: "phong-khoi-dong", duration: 9.8, pace: 0.17, // 6: hai người đứng gần cuối sân, phông qua lại
    shots: [{ who: "far", t: 0.3, kind: "over", at: [0.4, -5.1], apex: 3.6 }, { who: "near", t: 1.65, kind: "over", at: [-0.65, 5.2], apex: 3.6 }, { who: "far", t: 3.05, kind: "over", at: [-0.3, -5.1], apex: 3.6 },
      { who: "near", t: 4.4, kind: "over", at: [0.65, 5.2], apex: 3.6 }, { who: "far", t: 5.8, kind: "over", at: [0.3, -5.1], apex: 3.6 }, { who: "near", t: 7.15, kind: "over", at: [-0.6, 5.2], apex: 3.6 },
      { who: "far", t: 8.55, kind: "over", at: [0, -5.1], apex: 3.6, name: "Phông", key: true }, { t: 9.95, land: [0.5, 6.0] }],
    near: [[-1.6, 0, 4.6], [0.5, 0, 4.6], [2.65, 0, 4.6], [3.25, 0, 4.6], [5.4, 0, 4.6], [6.0, 0, 4.6], [8.15, 0, 4.6], [8.75, 0, 4.6], [10.4, 0.3, 4.7]], far: [[-1.6, 0.2, -4.6], [1.65, 0, -4.5], [4.4, 0, -4.5], [7.15, 0, -4.5], [10.4, 0, -4.5]],
    hop: { near: ALL.map((t, i) => [t, { lead: i % 2 ? "r" : "l" }]) } },
];

// Góc máy
const SIDE = [[[6.9, 4.4, 9.6], [-0.1, 1.9, 0.0], 52], [[6.7, 4.2, 9.2], [0.1, 1.75, 0.3], 50]]; // hook: chếch cao từ bên phải, cầu rơi về phía ống kính
const FEET = [[[2.2, 3.4, 11.8], [-0.25, 1.45, 1.0], 48], [[1.8, 2.8, 10.4], [-0.2, 1.35, 1.8], 48]]; // hook2: tiến lại gần chân cam
const SAME = [[[-1.7, 6.0, 12.6], [0.2, 1.75, 0.1], 47], [[-1.7, 6.0, 12.6], [0.2, 1.75, 0.1], 47]]; // k1, k2, k2b: cùng một góc
const CLOSE = [[[-0.9, 1.1, 0.35], [0.1, 1.25, 3.1], 66], [[-0.75, 1.0, 0.45], [0.1, 1.2, 3.1], 64]]; // trước mặt cam, thấp, thấy hai bàn chân
const WARM = [[[-2.6, 4.8, 14.2], [0.1, 1.45, 0.9], 48], [[-2.2, 4.6, 13.8], [0.1, 1.4, 0.9], 48]];
const PHONE = [[[2.7, 3.7, 11.0], [0.05, 1.5, 0.4], 49], [[2.7, 3.6, 10.8], [0.05, 1.45, 0.4], 49]]; // k4, k4b: góc người quay giùm
const END = [[[2.4, 5.0, 13.4], [-0.1, 2.9, 0.4], 54], [[2.1, 4.8, 13.0], [-0.1, 2.9, 0.4], 54]];

const scene = (n, clock, [a, b]) => ({ rally: n, length: clock.at(-1)[0], clock, cam: [[0, ...a], [clock.at(-1)[0], ...b]] });
const hint = { quiet: true, pointText: "", tint: 1, spark: true };

const cuts = [
  { id: "hook", say: "Về giữa sân rồi, mà vẫn trễ cầu? Khoan đổ tại chân chậm!", title: "VỀ GIỮA SÂN RỒI|VẪN TRỄ CẦU?", tint: 1, quiet: true, point: true, pointText: "-1", spark: true,
    look: [[2.4, 4.6, "near", "cam"]], roles: [[2.5, 4.2, "near", "Lại trễ!"]], ...scene(0, [[0, 1.25], [0.25, 1.5], [1.35, 2.65], [1.6, 2.9], [4.4, 4.1]], SIDE) },
  { id: "hook2", say: "Bạn thiếu một cú nhún nhỏ xíu. Nhún sai lúc thì cũng như không, nên cuối video có cách tự soi!", title: "THIẾU CÚ NHÚN|NHÚN LÚC NÀO?", ...hint,
    roles: [[0.5, 1.25, "near", "Nhún!", -30, -34], [3.2, 3.8, "near", "Nhún!", -60, -34]], ...scene(5, [[0, -0.2], [6.1, 5.9]], FEET) },
  { id: "k1", say: "Lỗi đây: họ đánh rồi, chân bạn vẫn đứng thẳng, không nhún gì hết. Thấy cầu bay đi đâu mới chạy, là trễ mất rồi!", title: "HỌ ĐÁNH RỒI|CHÂN KHÔNG NHÚN", ...hint, point: true, pointText: "-1", beat: { hit: HIT },
    roles: [[1.7, 4.5, "near", "Không nhún"]], ...scene(0, [[0, 0.95], [1.1, 1.5], [4.5, 2.02], [6.3, 2.65], [6.6, 2.8], [7.8, 3.6]], SAME) },
  { id: "k2", say: "Sửa nè: họ vung vợt tới cầu là nhún, đừng đợi thấy cầu bay! Hai chân mở rộng, chùng gối, đáp bằng nửa bàn chân trước.", title: "HỌ VUNG TỚI CẦU|MÌNH NHÚN", ...hint, beat: { hit: HIT, good: true },
    roles: [[1.3, 4.3, "near", "Nhún!"]], ...scene(1, [[0, 0.95], [0.9, 1.22], [2.2, 1.5], [3.3, 1.63], [4.3, 1.72]], SAME) },
  { id: "k2c", join: true, titles: [[0, "HAI CHÂN RỘNG|CHÙNG GỐI"], [1.9, "ĐÁP BẰNG NỬA|BÀN CHÂN TRƯỚC"]], ...hint, spark: false, ...scene(1, [[0, 1.42], [0.8, 1.6], [1.3, 1.66], [3.7, 1.74]], CLOSE) },
  { id: "k2b", say: "Cầu sang phải, đạp chân trái. Sang trái thì ngược lại! Vẫn quả đó, mà giờ bạn tới kịp!", title: "CẦU SANG PHẢI|ĐẠP CHÂN TRÁI", ...hint,
    roles: [[0.9, 2.5, "near", "Đạp trái!"]], ...scene(1, [[0, 1.45], [1.0, 1.66], [2.6, 2.0]], SAME) },
  { id: "k2l", join: true, title: "CẦU SANG TRÁI|ĐẠP CHÂN PHẢI", ...hint, roles: [[0.6, 1.9, "near", "Đạp phải!"]], ...scene(2, [[0, 1.4], [0.6, 1.64], [1.9, 2.3]], SAME) },
  { id: "k2d", join: true, title: "VẪN QUẢ ĐÓ|GIỜ TỚI KỊP!", ...hint, point: true, pointText: "+1", labels: { side: -1 }, roles: [[0.95, 1.9, "near", "Kịp rồi!"]], ...scene(1, [[0, 1.3], [1.05, 2.36], [1.95, 3.2], [2.9, 4.0]], SAME) },
  { id: "k3", say: "Buổi tới, lúc phông khởi động, họ vung tới cầu là bạn nói nhỏ: nhún! Nhún thấp thôi, nhảy cao là còn lơ lửng, chưa đạp đi được.", title: "PHÔNG KHỞI ĐỘNG|TẬP LUÔN CÚ NHÚN", ...hint,
    roles: [[0.95, 1.8, "near", "Nhún!", 0, -26], [3.7, 4.5, "near", "Nhún!", 0, -26], [6.45, 7.05, "near", "Nhún!", 0, -18]], ...scene(6, [[0, -0.7], [8.7, 8.0]], WARM) },
  { id: "k4", say: "Giờ tự soi nè: nhờ bạn quay video, tua chậm lúc vợt họ chạm cầu. Cầu bay đi rồi mà chân mới bắt đầu nhún, là trễ!", title: "QUAY VIDEO LẠI|TUA THẬT CHẬM", ...hint, beat: { hit: HIT }, rec: "Quay chậm",
    roles: [[5.6, 8, "near", "Nhún trễ"]], ...scene(3, [[0, 0.7], [2.7, 1.32], [3.9, 1.5], [5.0, 1.66], [6.3, 1.88], [7.0, 2.0], [8.0, 2.3]], PHONE) },
  { id: "k4b", say: "Chân đáp xong, đứng chờ họ đánh, là nhún sớm. Họ chạm cầu, chân vừa nhún, đáp cái là đi liền, vậy mới đúng nhịp!", title: "NHÚN SỚM: HỎNG|ĐÚNG NHỊP LÀ ĐÂY", ...hint, beat: { hit: HIT }, rec: "Quay chậm",
    roles: [[0.5, 3.3, "near", "Nhún sớm"]], ...scene(4, [[0, 0.8], [0.8, 1.12], [2.1, 1.5], [3.3, 1.85]], PHONE) },
  { id: "k4c", join: true, title: "NHÚN SỚM: HỎNG|ĐÚNG NHỊP LÀ ĐÂY", ...hint, beat: { hit: HIT, good: true }, rec: "Quay chậm",
    roles: [[1.0, 3.6, "near", "Đúng nhịp!", -190, 0]], ...scene(1, [[0, 1.15], [0.7, 1.45], [1.3, 1.55], [2.2, 1.68], [3.5, 2.2], [4.9, 2.9]], PHONE) },
  { id: "outro", say: "Lưu lại, buổi tới thử ngay mười quả phông đầu nha! Bạn đang dính số mấy?", title: "BẠN ĐANG DÍNH|LỖI SỐ MẤY?", list: ["Không nhún", "Nhún trễ", "Nhún sớm"], ask: "Số 1, 2 hay 3?", ...scene(5, [[0, 2.3], [5.2, 7.5]], END) },
];

export default {
  title: "Đánh cầu lông chạy nhanh mà vẫn trễ? Thiếu một cú nhún 🏸", theme: "xanh-la", rallies, cuts,
  cover: { rally: 0, at: 2.72, title: ["LUÔN TRỄ CẦU", "THIẾU CÚ NHÚN"], point: false, quiet: true, cam: [[3.9, 2.6, 7.2], [0.65, 1.56, 1.0], 49.5], look: [[-1, 9, "near", "cam"]] },
};
