/** Sân cầu lông kích thước thật (6,1 × 13,4 m, lưới 1,55 m) và quả cầu. Lưới ở z = 0. */
import * as THREE from "/node_modules/three/build/three.module.js";
import { V } from "./motion-clip.js";

export const COLORS = { wall: "#FBE9C6", wallLow: "#F4D79E", board: "#F2A541", floor: "#0B5F63", court: "#12857C", line: "#FFF8E7", ink: "#14213D", accent: "#FFD23F", hot: "#F2542D" };

/** Logo nhận diện trên sân: chữ, độ rõ (0-1), bề rộng và khoảng cách tới lưới (mét). */
export const LOGO = { text: "STICKMAN BADMINTON", opacity: 0.32, width: 3.3, fromNet: 1.0 };

function canvasTexture(w, h, draw) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

export function createCourt(look) {
  const g = new THREE.Group();
  const slab = (w, d, y, color, x = 0, z = 0) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), look.paint(color));
    m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); m.receiveShadow = true; g.add(m); return m;
  };
  slab(60, 60, -0.02, COLORS.floor);
  slab(7.3, 14.8, -0.01, "#0E7470");
  slab(6.1, 13.4, 0, COLORS.court);
  const T = 0.05, L = COLORS.line;
  const alongZ = (x, z0, z1) => slab(T, z1 - z0, 0.006, L, x, (z0 + z1) / 2);
  const alongX = (z) => slab(6.1, T, 0.006, L, 0, z);
  for (const s of [-1, 1]) {
    alongZ(s * 3.025, -6.7, 6.7); alongZ(s * 2.565, -6.7, 6.7);
    alongX(s * 6.675); alongX(s * 5.915); alongX(s * 2.005);
    alongZ(0, s > 0 ? 1.98 : -6.7, s > 0 ? 6.7 : -1.98);
  }
  // Logo in chìm trên mặt sân, sát lưới. Mỗi bên lưới một bản; faceLogo() chỉ hiện bản đọc xuôi với máy quay.
  const logo = canvasTexture(2048, 256, (c, w, h) => {
    c.font = "210px Anton"; c.letterSpacing = "12px"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = L;
    c.fillText(LOGO.text, w / 2, h * 0.54, w * 0.97);
  });
  const logos = [-1, 1].map((s) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(LOGO.width, LOGO.width / 8), new THREE.MeshBasicMaterial({ map: logo, transparent: true, opacity: LOGO.opacity, depthWrite: false }));
    m.rotation.set(-Math.PI / 2, 0, s > 0 ? 0 : Math.PI); m.position.set(s > 0 ? 0 : -0.35, 0.004, s * LOGO.fromNet); g.add(m); return m;
  });
  g.faceLogo = (cameraZ) => { logos[0].visible = cameraZ < 0; logos[1].visible = cameraZ >= 0; };
  const post = look.paint(COLORS.ink);
  for (const s of [-1, 1]) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.55, 14), post);
    m.position.set(s * 3.05, 0.775, 0); m.castShadow = true; g.add(m);
  }
  const mesh = canvasTexture(1024, 128, (c, w, h) => {
    c.strokeStyle = "rgba(20,33,61,.72)"; c.lineWidth = 2;
    for (let x = 0; x <= w; x += 12.8) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
    for (let y = 0; y <= h; y += 12.8) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
  });
  const net = new THREE.Mesh(new THREE.PlaneGeometry(6.1, 0.76),
    new THREE.MeshBasicMaterial({ map: mesh, transparent: true, side: THREE.DoubleSide, depthWrite: false }));
  net.position.y = 1.15; g.add(net);
  const tape = new THREE.Mesh(new THREE.BoxGeometry(6.1, 0.075, 0.02), look.paint(L));
  tape.position.y = 1.51; g.add(tape);

  // Phông tròn quanh sân: góc máy nào cũng có nền sạch cho chữ.
  const wall = canvasTexture(2048, 512, (c, w, h) => {
    const s = c.createLinearGradient(0, 0, 0, h); s.addColorStop(0, COLORS.wall); s.addColorStop(1, COLORS.wallLow);
    c.fillStyle = s; c.fillRect(0, 0, w, h);
    c.fillStyle = "#FFF6DF66";
    for (let x = 0; x < w; x += 128) { c.beginPath(); c.moveTo(x, h); c.lineTo(x + 64, 0); c.lineTo(x + 104, 0); c.lineTo(x + 40, h); c.fill(); }
  });
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(15, 15, 14, 96, 1, true), new THREE.MeshBasicMaterial({ map: wall, side: THREE.BackSide }));
  drum.position.y = 7; g.add(drum);
  const boards = canvasTexture(2048, 64, (c, w, h) => {
    c.fillStyle = COLORS.board; c.fillRect(0, 0, w, h);
    c.fillStyle = "#F7B95E"; for (let x = 0; x < w; x += 64) { c.beginPath(); c.moveTo(x, h); c.lineTo(x + 32, 0); c.lineTo(x + 56, 0); c.lineTo(x + 24, h); c.fill(); }
    c.fillStyle = COLORS.ink; c.fillRect(0, 0, w, 5); c.fillRect(0, h - 4, w, 4);
  });
  const ring = new THREE.Mesh(new THREE.CylinderGeometry(14.6, 14.6, 0.95, 96, 1, true), new THREE.MeshBasicMaterial({ map: boards, side: THREE.BackSide }));
  ring.position.y = 0.47; g.add(ring);
  return g;
}

/** Quả cầu phóng to 1,7 lần để đọc được trên màn hình điện thoại. */
export function createShuttle(look) {
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body);
  const add = (geo, mat, y) => {
    const m = new THREE.Mesh(geo, mat); m.position.y = y; m.castShadow = true;
    m.add(new THREE.Mesh(geo, look.outline)); body.add(m); return m;
  };
  add(new THREE.CylinderGeometry(0.034, 0.014, 0.062, 18), look.paint("#FFFDF5"), -0.036);
  add(new THREE.CylinderGeometry(0.0155, 0.0155, 0.01, 16), look.paint(COLORS.hot), -0.004);
  add(new THREE.SphereGeometry(0.0145, 16, 12), look.paint("#F3E3C0"), 0.008);
  body.scale.setScalar(1.7);
  const up = new THREE.Vector3(0, 1, 0);
  return { root: g, set(p, dir) { g.position.set(...p); g.quaternion.setFromUnitVectors(up, new THREE.Vector3(...V.norm(dir))); } };
}

export const bezier = (a, b, c, u) => V.lerp(V.lerp(a, b, u), V.lerp(b, c, u), u);
