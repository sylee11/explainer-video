/**
 * QUY CHUẨN STICKMAN: nguồn duy nhất cho hình dáng nhân vật. Không cảnh nào được ghi đè.
 * Độ dài xương nằm trong rig.json. Đơn vị: mét, riêng nét viền tính bằng pixel.
 */
export const STICKMAN = Object.freeze({
  limb: 0.034,        // bán kính mọi ống: tay, chân, thân, thanh vai, thanh hông
  joint: 0.034,       // khớp bo tròn cùng bán kính ống, không vẽ cục khớp riêng
  hand: 0.046,        // bàn tay là khối cầu
  head: 0.143,        // bán kính đầu
  band: 0.044,        // băng cổ tay
  outlinePx: 5,       // viền, không đổi theo khoảng cách máy hay khổ hình
  racket: Object.freeze({ hoop: 0.108, hoopTube: 0.014, stretch: 1.25, shaft: 0.0095, grip: 0.019 }),
});

/** main = thân, đầu, tay chân phải (bên cầm vợt). shade = tay chân trái, để không lẫn khi bắt chéo. */
export const BODIES = Object.freeze({
  white: Object.freeze({ main: "#FFFFFF", shade: "#AFC0DC", eye: "#14213D", outline: "#14213D" }),
  black: Object.freeze({ main: "#1B2A4A", shade: "#56709F", eye: "#FFFFFF", outline: "#FFF8E7" }),
});
/** Màu nhấn duy nhất để phân vai. */
export const ROLES = Object.freeze({ player: "#F2542D", rival: "#3D7DD8" });

/** Ký hiệu chú thích: một bộ nét cho mọi cảnh. */
export const MARKS = Object.freeze({ line: 9, guide: 6, edge: 8, ring: 58, maxLabels: 1, maxMarks: 2 });
