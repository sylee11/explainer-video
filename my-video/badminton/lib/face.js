/**
 * Biểu cảm khuôn mặt người que: mắt, lông mày, miệng vẽ lên mặt trước của đầu. Mặc định tắt; phim bật bằng shot.face.
 *   shot.face = [[từ, đến, ai, "ten"]]  đổi vẻ mặt, chuyển mềm 0,14 giây
 *   shot.talk = [[từ, đến, ai]]         miệng mấp máy khi nói
 * Đơn vị trên mặt: radian tính từ giữa mặt, x sang phải người xem, y xuống dưới.
 */
import * as THREE from "/node_modules/three/build/three.module.js";

const INK = "#14213D";
/**
 * open = mắt mở (1 thường), lid = mí sụp 0-1, pop = mắt trợn trắng 0-1, squint = nhắm tít cười 0-1, gx gy = liếc,
 * bl br = lông mày trái/phải (theo người xem) [y = cao, a = nghiêng]; nghiêng dương = đầu trong chúi xuống (dữ), âm = đầu trong nhếch lên (lo).
 * w = rộng miệng, mo = há, curve = cười(+)/mếu(-), skew = nhếch một bên, teeth = nghiến răng 0-1, wave = miệng lượn sóng, sweat = mồ hôi, blush = má hồng, wag = nháy lông mày.
 */
const BASE = { open: 1, lid: 0, pop: 0, squint: 0, gx: 0, gy: 0, bly: 0, bla: 0, bry: 0, bra: 0, w: 0.3, mo: 0, curve: 0.05, skew: 0, teeth: 0, wave: 0, sweat: 0, blush: 0, wag: 0 };
export const FACES = {
  thuong: {},
  dac_y: { lid: 0.42, bly: 0.02, bla: 0.12, bry: -0.17, bra: -0.22, w: 0.36, curve: 0.13, skew: 0.12, blush: 0.5 }, // nhếch mép, một bên mày nhướn
  thach: { open: 1.1, bly: -0.13, bla: -0.1, bry: -0.13, bra: -0.1, w: 0.42, mo: 0.16, curve: 0.16, blush: 0.6, wag: 1 }, // hất mặt cười toe
  gong: { open: 0.85, bly: 0.09, bla: 0.42, bry: 0.09, bra: 0.42, w: 0.36, mo: 0.15, curve: -0.02, teeth: 1 }, // nghiến răng dồn sức
  nghi: { open: 0.95, lid: 0.15, gx: 0.09, gy: -0.05, bly: 0.07, bla: 0.3, bry: -0.16, bra: -0.12, w: 0.22, curve: -0.05, skew: -0.05, wave: 0.35 }, // ngờ ngợ
  ngac: { open: 1.25, pop: 1, bly: -0.2, bla: -0.15, bry: -0.2, bra: -0.15, w: 0.17, mo: 0.24, curve: 0 }, // trợn mắt há mồm
  lo: { open: 1.1, pop: 0.6, bly: -0.08, bla: -0.45, bry: -0.08, bra: -0.45, w: 0.34, curve: -0.08, wave: 1, sweat: 1 },
  bo_tay: { squint: 1, bly: -0.05, bla: -0.45, bry: -0.05, bra: -0.45, w: 0.44, mo: 0.27, curve: 0.12, sweat: 1 }, // cười ra nước mắt
  kho_tin: { open: 1.05, lid: 0.12, bly: 0.09, bla: 0.36, bry: -0.17, bra: -0.3, w: 0.38, mo: 0.15, curve: -0.09, skew: 0.07, sweat: 0.6 }, // nhăn mặt không tin nổi
  tinh_bo: { lid: 0.62, bly: -0.12, bla: -0.12, bry: -0.12, bra: -0.12, w: 0.24, curve: -0.02, skew: 0.03 }, // mặt tỉnh queo
};

const ease = (a, b, x) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
/** Vẻ mặt của một người ở giây u của cảnh. */
export function faceAt(shot, who, u) {
  const q = { ...BASE };
  for (const [a, b, id, name] of shot.face || []) {
    if (id !== who) continue; if (!FACES[name]) throw new Error(`Chưa có vẻ mặt "${name}" (lib/face.js)`);
    const k = (a <= 0 ? 1 : ease(a, a + 0.14, u)) * (1 - ease(b, b + 0.14, u)), goal = { ...BASE, ...FACES[name] };
    if (k > 0) for (const key of Object.keys(q)) q[key] += (goal[key] - q[key]) * k;
  }
  const say = (shot.talk || []).reduce((m, [a, b, id]) => (id === who ? Math.max(m, ease(a, a + 0.06, u) * (1 - ease(b - 0.06, b, u))) : m), 0);
  if (say > 0) { const beat = 0.5 + 0.32 * Math.sin(u * 25) + 0.3 * Math.sin(u * 15.3 + 1); q.mo = q.mo * (1 - 0.75 * say) + say * (0.03 + 0.2 * Math.max(0, beat)); q.w *= 1 - 0.18 * say * Math.sin(u * 11); q.teeth *= 1 - say; }
  const seed = { near: 0.3, far: 1.7, near2: 0.9, far2: 2.4 }[who] || 0, blink = Math.abs(((u + seed) % 2.9) - 0.09); // chớp mắt
  if (blink < 0.09 && q.pop < 0.5) q.open *= Math.max(0.08, blink / 0.09);
  if (q.wag > 0) { const up = 0.075 * q.wag * Math.max(0, Math.sin(u * 13)); q.bly -= up; q.bry -= up; } // nháy lông mày trêu
  q.time = u; return q;
}

const SPAN = [2.5, 2.3], PX = 512;
export function createFace(radius) {
  const canvas = document.createElement("canvas"); canvas.width = PX; canvas.height = Math.round(PX * SPAN[1] / SPAN[0]);
  const c = canvas.getContext("2d"), map = new THREE.CanvasTexture(canvas); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8;
  const geo = new THREE.SphereGeometry(radius * 1.02, 48, 36, Math.PI / 2 - SPAN[0] / 2, SPAN[0], Math.PI / 2 - SPAN[1] / 2, SPAN[1]);
  const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false })); mesh.frustumCulled = false; mesh.renderOrder = 4;
  const line = (path, width, color = INK) => { c.beginPath(); path(); c.strokeStyle = color; c.lineWidth = width; c.stroke(); };
  function eye(s, q) {
    const x = s * 0.34 + q.gx, y = 0.0 + q.gy;
    if (q.squint > 0.5) { line(() => { c.moveTo(s * 0.34 - 0.14, 0.05); c.quadraticCurveTo(s * 0.34, -0.17, s * 0.34 + 0.14, 0.05); }, 0.07); return; }
    const white = q.pop > 0.05, rx = 0.095 + 0.075 * q.pop, ry = Math.max(0.012, (0.15 + 0.05 * q.pop) * q.open);
    c.save();
    if (q.lid > 0.02) { c.beginPath(); c.rect(x - 0.4, y - ry + 2 * ry * q.lid, 0.8, 1); c.clip(); }
    c.beginPath(); c.ellipse(white ? s * 0.34 : x, y, rx, ry, 0, 0, 7); c.fillStyle = white ? "#FFFFFF" : INK; c.fill(); if (white) { c.strokeStyle = INK; c.lineWidth = 0.05; c.stroke(); }
    if (white) { c.beginPath(); c.arc(s * 0.34 + q.gx, y, 0.062, 0, 7); c.fillStyle = INK; c.fill(); }
    else if (ry > 0.08) { c.beginPath(); c.arc(x + 0.03, y - ry * 0.4 + (q.lid > 0.3 ? 0.09 : 0), 0.03, 0, 7); c.fillStyle = "#FFFFFF"; c.fill(); }
    c.restore();
    if (q.lid > 0.1) line(() => { const top = y - ry + 2 * ry * q.lid; c.moveTo(x - 0.15, top); c.lineTo(x + 0.15, top); }, 0.055); // mí mắt
  }
  function brow(s, y, a) {
    c.save(); c.translate(s * 0.35, -0.31 + y); c.rotate(-s * a); // a > 0: đầu trong thấp hơn
    line(() => { c.moveTo(-0.17, 0.02); c.quadraticCurveTo(0, -0.05, 0.17, 0.02); }, 0.085); c.restore();
  }
  function mouth(q) {
    const y = 0.43, w = q.w / 2 * 1.25, l = [-w, y - q.curve * 0.55 + q.skew * 0.5], r = [w, y - q.curve * 0.55 - q.skew * 0.8], mid = y + q.curve * 0.6;
    if (q.mo < 0.035) {
      line(() => { c.moveTo(...l); if (q.wave > 0.1) for (let i = 1; i <= 24; i++) { const k = i / 24; c.lineTo(l[0] + (r[0] - l[0]) * k, l[1] + (r[1] - l[1]) * k + (mid - y) * 4 * k * (1 - k) + 0.035 * q.wave * Math.sin(k * 14 + q.time * 9)); } else c.quadraticCurveTo(0, 2 * mid - (l[1] + r[1]) / 2, ...r); }, 0.07); return;
    }
    const top = mid - q.mo * 0.35, low = mid + q.mo * 1.15, shape = () => { c.beginPath(); c.moveTo(...l); c.quadraticCurveTo(0, top * 2 - (l[1] + r[1]) / 2, ...r); c.bezierCurveTo(r[0] * 0.95, low + q.mo * 0.35, l[0] * 0.95, low + q.mo * 0.35, ...l); c.closePath(); };
    shape(); c.fillStyle = q.teeth > 0.5 ? "#FFFFFF" : "#7A1F2B"; c.fill(); c.save(); shape(); c.clip();
    if (q.teeth > 0.5) { for (let i = -3; i <= 3; i++) line(() => { c.moveTo(i * w / 3.2, y - 0.4); c.lineTo(i * w / 3.2, y + 0.5); }, 0.025); line(() => { c.moveTo(-1, (top + low) / 2); c.lineTo(1, (top + low) / 2); }, 0.03); }
    else { c.fillStyle = "#FFFFFF"; c.fillRect(-1, top - 0.3, 2, 0.3 + q.mo * 0.34); c.beginPath(); c.ellipse(0, low + q.mo * 0.12, w * 0.6, q.mo * 0.5, 0, 0, 7); c.fillStyle = "#F0705F"; c.fill(); }
    c.restore(); shape(); c.strokeStyle = INK; c.lineWidth = 0.06; c.stroke();
  }
  return { mesh, draw(q) {
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, canvas.width, canvas.height);
    const k = PX / SPAN[0] * 1.14; c.setTransform(k, 0, 0, k, canvas.width / 2, canvas.height / 2); c.lineCap = "round"; c.lineJoin = "round";
    if (q.blush > 0.05) for (const s of [-1, 1]) { c.globalAlpha = 0.55 * q.blush; c.beginPath(); c.ellipse(s * 0.62, 0.25, 0.15, 0.09, 0, 0, 7); c.fillStyle = "#FF8E7A"; c.fill(); c.globalAlpha = 1; }
    eye(-1, q); eye(1, q); brow(-1, q.bly, q.bla); brow(1, q.bry, q.bra); mouth(q);
    if (q.sweat > 0.2) { const f = (q.time * 0.75) % 1, x = 0.8, y = -0.3 + 0.35 * f * f; c.globalAlpha = Math.min(1, (1 - f) * 3) * q.sweat; c.beginPath(); c.moveTo(x, y - 0.17); c.quadraticCurveTo(x + 0.13, y + 0.02, x, y + 0.08); c.quadraticCurveTo(x - 0.13, y + 0.02, x, y - 0.17); c.closePath(); c.fillStyle = "#6EC6FF"; c.fill(); c.strokeStyle = INK; c.lineWidth = 0.035; c.stroke(); c.globalAlpha = 1; }
    map.needsUpdate = true;
  } };
}
