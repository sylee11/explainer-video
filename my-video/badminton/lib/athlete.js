/** Vận động viên tối giản dựng từ vị trí khớp: khối bo tròn, viền mực, áo xoắn theo hông và vai. */
import * as THREE from "/node_modules/three/build/three.module.js";
import { V } from "./motion-clip.js";
import { STICKMAN as SM } from "./stickman-style.js";
import { createFace } from "./face.js";

const INK = 0x14213d;

/** Kiểu hiển thị từ cùng một cảnh: "3d" = khối đổ bóng, "2d" = mảng màu phẳng, "stickman" = người que 3D. */
export function createLook(mode, body = null) {
  const flat = mode === "2d";
  const ramp = new THREE.DataTexture(new Uint8Array([150, 205, 255]), 3, 1, THREE.RedFormat);
  ramp.minFilter = ramp.magFilter = THREE.NearestFilter;
  ramp.needsUpdate = true;
  const outline = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    uniforms: { ink: { value: new THREE.Color(body ? body.outline : INK) }, width: { value: 0.0026 } },
    // Nới lưới theo pháp tuyến trong không gian camera: nét dày đều dù gần hay xa.
    vertexShader: `uniform float width; void main(){
      vec4 p = modelViewMatrix * vec4(position,1.0);
      p.xyz += normalize(normalMatrix*normal) * width * -p.z * (2.0/projectionMatrix[1][1]);
      gl_Position = projectionMatrix * p; }`,
    fragmentShader: `uniform vec3 ink; void main(){ gl_FragColor = vec4(ink,1.0);
      #include <colorspace_fragment>
    }`,
  });
  // Vợt luôn viền mực, kể cả khi thân đen viền kem.
  const inkOutline = outline.clone();
  inkOutline.uniforms = { ink: { value: new THREE.Color(INK) }, width: outline.uniforms.width };
  return {
    flat, outline, inkOutline, stick: mode === "stickman", body,
    /** Giữ viền đúng số pixel ở mọi khổ hình. */
    setHeight(h) { outline.uniforms.width.value = (mode === "stickman" ? SM.outlinePx : flat ? 7 : 4) / h; },
    paint: (color, opts = {}) => flat
      ? new THREE.MeshBasicMaterial({ color, ...opts })
      : new THREE.MeshToonMaterial({ color, gradientMap: ramp, ...opts }),
  };
}

const UP = new THREE.Vector3(0, 1, 0);
const vec = (a) => new THREE.Vector3(...a);

export function createAthlete(look, kit) {
  const root = new THREE.Group();
  const stick = look.stick;
  const mats = Object.fromEntries(["skin", "hair", "shirt", "shorts", "shoe", "sock", "trim"].map((k) => [k, look.paint(kit[k])]));
  const inkMat = look.paint(INK), eyeMat = stick ? look.paint(look.body.eye) : inkMat;

  function part(geometry, material, outlined = true) {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.castShadow = true;
    if (outlined) mesh.add(new THREE.Mesh(geometry, look.outline));
    mesh.traverse((m) => { m.frustumCulled = false; });
    root.add(mesh);
    return mesh;
  }

  // Một đoạn chi thuôn, hai đầu tròn. Hình học đơn vị, kéo dài theo khoảng cách hai khớp.
  // cut < 1: đầu xa gần như phẳng (ống quần, tay áo).
  function limb(r0, r1, material, cut = 1) {
    const geo = new THREE.CapsuleGeometry(1, 1, 8, 20);
    const mesh = part(geo, material);
    const base = geo.attributes.position.array.slice();
    return (a, b) => {
      const A = vec(a), d = vec(b).sub(A), len = d.length();
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const y = base[i * 3 + 1], end = y > 0 ? 1 : 0, r = end ? r1 : r0;
        pos.setXYZ(i, base[i * 3] * r, end ? len + (y - 0.5) * r * cut : (y + 0.5) * r, base[i * 3 + 2] * r);
      }
      pos.needsUpdate = true;
      mesh.position.copy(A);
      mesh.quaternion.setFromUnitVectors(UP, d.normalize());
    };
  }

  // Thân áo/quần: các vòng elip nối từ hông tới cổ nên thấy được độ xoắn của thân.
  function loft(rings, material, seg = 32) {
    const geo = new THREE.BufferGeometry(), n = rings.length;
    geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * (seg + 1) * 3), 3));
    const uv = [], index = [];
    for (let i = 0; i < n; i++) for (let j = 0; j <= seg; j++) uv.push(j / seg, i / (n - 1));
    for (let i = 0; i < n - 1; i++) for (let j = 0; j < seg; j++) {
      const a = i * (seg + 1) + j, b = a + seg + 1;
      index.push(a, a + 1, b, b, a + 1, b + 1);
    }
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
    geo.setIndex(index);
    part(geo, material);
    return (frame) => {
      const pos = geo.attributes.position;
      rings.forEach(([h, w, d], i) => {
        const { c, r, f } = frame(h);
        for (let j = 0; j <= seg; j++) {
          const a = (j / seg) * Math.PI * 2, s = Math.sin(a) * w, k = -Math.cos(a) * d; // j=0: giữa lưng
          pos.setXYZ(i * (seg + 1) + j, c[0] + r[0] * s + f[0] * k, c[1] + r[1] * s + f[1] * k, c[2] + r[2] * s + f[2] * k);
        }
      });
      pos.needsUpdate = true;
      geo.computeVertexNormals();
      const nor = geo.attributes.normal; // khâu đường nối ở lưng
      for (let i = 0; i < n; i++) {
        const a = i * (seg + 1), b = a + seg;
        const m = new THREE.Vector3().fromBufferAttribute(nor, a).add(new THREE.Vector3().fromBufferAttribute(nor, b)).normalize();
        nor.setXYZ(a, m.x, m.y, m.z); nor.setXYZ(b, m.x, m.y, m.z);
      }
    };
  }

  // Người que: ống tròn đều nét, giữ thanh vai và thanh hông để vẫn thấy động tác xoay người.
  const bone = stick && look.paint(look.body.main), shade = stick && look.paint(look.body.shade);
  function stickBody() {
    const tube = (mat = bone) => limb(SM.limb, SM.limb, mat);
    const spine = tube(), shoulders = tube(), hips = tube();
    const sides = ["l", "r"].map((s) => {
      const m = s === "l" ? shade : bone;
      return { s, upper: tube(m), fore: tube(m), thigh: tube(m), shin: tube(m), foot: tube(m), band: limb(SM.band, SM.band, mats.trim) };
    });
    return (p, { pelvis, collar }) => {
      spine(pelvis, V.lerp(collar, p.head, 0.5)); shoulders(p.ls, p.rs); hips(p.lh, p.rh);
      for (const l of sides) {
        const at = (k) => p[l.s + k];
        l.upper(at("s"), at("e")); l.fore(at("e"), at("w")); l.band(V.lerp(at("e"), at("w"), 0.78), V.lerp(at("e"), at("w"), 0.9));
        l.thigh(at("h"), at("k")); l.shin(at("k"), at("a")); l.foot(at("a"), at("t"));
      }
    };
  }

  function fullBody() {
    const shirtTex = (() => {
      const c = document.createElement("canvas"); c.width = 1024; c.height = 512;
      const g = c.getContext("2d");
      g.fillStyle = kit.shirt; g.fillRect(0, 0, 1024, 512);
      g.fillStyle = kit.trim;
      for (const u of [0.25, 0.75]) g.fillRect(u * 1024 - 26, 0, 52, 512);
      g.fillStyle = kit.number || "#FFF8E7"; g.font = "210px Anton"; g.textAlign = "center"; g.textBaseline = "middle";
      // Lưng nằm ở mép ảnh nên vẽ hai lần; ngực nằm giữa ảnh.
      for (const x of [0, 1024]) g.fillText(kit.no, x, 235);
      g.font = "96px Anton"; g.fillText(kit.no, 512, 215);
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
      return t;
    })();

    const shorts = loft([[-0.1, 0.02, 0.02], [-0.1, 0.15, 0.115], [-0.02, 0.168, 0.128], [0.06, 0.155, 0.12], [0.1, 0.14, 0.11]], mats.shorts);
    const shirt = loft([[0.03, 0.05, 0.05], [0.03, 0.166, 0.128], [0.12, 0.155, 0.12], [0.24, 0.165, 0.122], [0.36, 0.188, 0.126],
      [0.44, 0.19, 0.115], [0.49, 0.15, 0.095], [0.525, 0.08, 0.07], [0.54, 0.03, 0.03]], look.paint("#FFFFFF", { map: shirtTex }));
    const neck = limb(0.052, 0.052, mats.skin);
    const arms = ["l", "r"].map((s) => ({ s, sleeve: limb(0.068, 0.072, mats.shirt, 0.12), upper: limb(0.05, 0.043, mats.skin),
      fore: limb(0.043, 0.035, mats.skin), band: limb(0.043, 0.043, mats.trim) }));
    const legs = ["l", "r"].map((s) => ({ s, short: limb(0.098, 0.106, mats.shorts, 0.12), thigh: limb(0.076, 0.058, mats.skin),
      shin: limb(0.058, 0.042, mats.skin), sock: limb(0.05, 0.047, mats.sock), shoe: limb(0.056, 0.048, mats.shoe) }));
    return (p, { pelvis, collar, up, frame }) => {
      shorts(frame); shirt(frame);
      neck(V.add(collar, V.mul(up, -0.02)), V.lerp(collar, p.head, 0.62));
      for (const a of arms) {
        const S = p[a.s + "s"], E = p[a.s + "e"], W = p[a.s + "w"];
        const inset = V.lerp(S, collar, 0.2);
        a.sleeve(V.add(inset, V.mul(up, -0.015)), V.lerp(S, E, 0.52));
        a.upper(V.lerp(S, E, 0.34), E); a.fore(E, W); a.band(V.lerp(E, W, 0.74), V.lerp(E, W, 0.86));
      }
      for (const l of legs) {
        const H = p[l.s + "h"], K = p[l.s + "k"], A = p[l.s + "a"], T = p[l.s + "t"];
        l.short(V.lerp(H, pelvis, 0.12), V.lerp(H, K, 0.46));
        l.thigh(H, K); l.shin(K, A); l.sock(V.lerp(K, A, 0.72), A);
        const toe = V.norm(V.sub(T, A));
        l.shoe(V.add(A, V.add(V.mul(toe, -0.035), [0, -0.018, 0])), V.add(T, [0, -0.026, 0]));
      }
    };
  }
  const body = stick ? stickBody() : fullBody();
  const hands = [shade, bone].map((m) => part(new THREE.SphereGeometry(stick ? SM.hand : 0.05, 20, 14), stick ? m : mats.skin));

  const head = new THREE.Group(); root.add(head);
  const add = (geo, mat, x, y, z, sx = 1, sy = 1, sz = 1, outlined = true) => {
    const m = part(geo, mat, outlined); head.add(m); m.position.set(x, y, z); m.scale.set(sx, sy, sz); return m;
  };
  const ball = new THREE.SphereGeometry(0.128, 36, 28);
  if (stick) add(new THREE.SphereGeometry(SM.head, 36, 28), bone, 0, 0, 0);
  else add(ball, mats.skin, 0, 0, 0, 0.94, 1.08, 0.98);
  if (!stick) {
    const cap = add(new THREE.SphereGeometry(0.137, 36, 18, 0, Math.PI * 2, 0, Math.PI * 0.5), mats.hair, 0, 0.022, -0.012, 0.98, 1.0, 1.0);
    cap.rotation.x = -0.34;
  }
  const headband = add(new THREE.TorusGeometry(0.127, 0.0125, 10, 48), mats.trim, 0, 0.034, 0, stick ? 1.11 : 0.985, stick ? 1.11 : 1.02, 1, false), eyes = [];
  headband.rotation.x = Math.PI / 2 - 0.22;
  for (const s of [-1, 1]) {
    if (!stick) add(new THREE.SphereGeometry(0.03, 14, 10), mats.skin, s * 0.121, -0.012, -0.006, 0.6, 1.1, 0.9);
    eyes[eyes.length] = add(new THREE.SphereGeometry(0.014, 14, 10), eyeMat, s * 0.044, -0.006, stick ? 0.132 : 0.117, 0.85, 1.35, 0.5, false);
  }
  if (!stick) add(new THREE.SphereGeometry(0.017, 14, 10), mats.skin, 0, -0.034, 0.124, 1, 1, 1, false);

  // Vợt: gốc ở lòng bàn tay, trục +Y là thân vợt, +Z là mặt lưới.
  const R = stick ? SM.racket : { hoop: 0.108, hoopTube: 0.0095, stretch: 1.25, shaft: 0.007, grip: 0.019 };
  const racket = new THREE.Group(); root.add(racket);
  const rack = (geo, mat, y, outlined = true) => { const m = part(geo, mat, outlined); if (outlined) m.children[0].material = look.inkOutline; racket.add(m); m.position.y = y; return m; };
  rack(new THREE.CylinderGeometry(R.grip * 0.9, R.grip, 0.17, 14), mats.trim, 0.0);
  rack(new THREE.CylinderGeometry(R.shaft * 0.9, R.shaft, 0.25, 10), inkMat, 0.2, false);
  const hoop = rack(new THREE.TorusGeometry(R.hoop, R.hoopTube, 12, 56), look.paint(kit.racket), 0.455, stick);
  hoop.scale.set(1, R.stretch, 1);
  const strings = (() => {
    const c = document.createElement("canvas"); c.width = c.height = 256;
    const g = c.getContext("2d"); g.strokeStyle = "#FFFFFF"; g.lineWidth = 3.4;
    for (let i = 8; i < 256; i += 17) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 256); g.moveTo(0, i); g.lineTo(256, i); g.stroke(); }
    const t = new THREE.CanvasTexture(c); t.anisotropy = 8;
    const m = new THREE.Mesh(new THREE.CircleGeometry(0.106, 40),
      new THREE.MeshBasicMaterial({ map: t, transparent: true, side: THREE.DoubleSide, depthWrite: false }));
    m.position.y = 0.455; m.scale.y = 1.25; return m;
  })();
  racket.add(strings);

  const basis = new THREE.Matrix4();
  const orient = (obj, z, yHint) => {
    const Z = vec(z).normalize(), Y = vec(yHint); Y.addScaledVector(Z, -Y.dot(Z)).normalize();
    obj.quaternion.setFromRotationMatrix(basis.makeBasis(new THREE.Vector3().crossVectors(Y, Z), Y, Z));
  };

  let face = null;
  return {
    root,
    /** Mặt có biểu cảm (lib/face.js), chỉ bật khi phim khai `face`: thay hai chấm mắt, băng đầu nhích lên trán chừa chỗ cho lông mày. */
    setFace(q) {
      if (!face) { face = createFace(SM.head); head.add(face.mesh); eyes.forEach((m) => { m.visible = false; }); headband.position.set(0, 0.078, -0.012); headband.scale.set(0.98, 0.98, 1); }
      face.draw(q);
    },
    /** Dấu vân tay hình dáng, để tools/check-style.mjs so giữa các nhân vật. */
    spec: JSON.stringify(stick ? { SM, body: look.body } : { full: look.flat }),
    /** `p` là khớp trong toạ độ thế giới (đã qua place()). */
    update(p) {
      const pelvis = V.lerp(p.lh, p.rh, 0.5), collar = V.lerp(p.ls, p.rs, 0.5);
      const spine = V.sub(collar, pelvis), len = V.len(spine), up = V.norm(spine);
      const hipR = V.norm(V.reject(V.sub(p.rh, p.lh), up)), chestR = V.norm(V.reject(V.sub(p.rs, p.ls), up));
      const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
      const angle = Math.atan2(V.dot(cross(hipR, chestR), up), V.dot(hipR, chestR));
      const hipF = cross(up, hipR);
      const frame = (h) => {
        const k = h / 0.5, tw = angle * Math.min(1, Math.max(0, k * 1.15));
        const r = V.add(V.mul(hipR, Math.cos(tw)), V.mul(cross(up, hipR), Math.sin(tw)));
        return { c: V.add(pelvis, V.mul(up, k * len)), r, f: cross(up, r) };
      };
      const headUp = V.norm(V.sub(p.head, collar));
      body(p, { pelvis, collar, up, frame });
      const tip = V.norm(p.racket);
      const palm = V.add(p.rw, V.mul(V.norm(V.sub(p.rw, p.re)), 0.045));
      hands[1].position.set(...palm);
      hands[0].position.set(...V.add(p.lw, V.mul(V.norm(V.sub(p.lw, p.le)), 0.045)));
      racket.position.set(...V.add(palm, V.mul(tip, 0.03)));
      orient(racket, p.face, tip);
      head.position.set(...p.head);
      orient(head, V.sub(p.nose, p.head), headUp);
    },
    /** Tâm mặt vợt, điểm chạm cầu. */
    sweetSpot(p) {
      const palm = V.add(p.rw, V.mul(V.norm(V.sub(p.rw, p.re)), 0.045));
      return V.add(palm, V.mul(V.norm(p.racket), 0.485));
    },
  };
}

/** Toạ độ người chơi -> sân. facing = -1: nhìn về -Z (nửa sân gần); +1: đối thủ. */
export function place(pose, origin, facing = -1) {
  const s = facing, out = {};
  for (const [k, v] of Object.entries(pose)) {
    const m = [-s * v[0], v[1], s * v[2]];
    out[k] = k === "racket" || k === "face" ? m : V.add(m, origin);
  }
  return out;
}

/** Vệt vợt: dải mờ dần nối các vị trí mặt vợt vừa đi qua. Nằm trong cảnh 3D nên thân người vẫn che được nó. */
export function createTrail(color, n = 28) {
  const geo = new THREE.BufferGeometry(), index = [], c = new THREE.Color(color);
  const pos = new Float32Array(n * 6), col = new Float32Array(n * 8);
  for (let i = 0; i < n - 1; i++) index.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 2, i * 2 + 1, i * 2 + 3);
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3)); geo.setAttribute("color", new THREE.BufferAttribute(col, 4)); geo.setIndex(index);
  const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, side: THREE.DoubleSide, depthWrite: false }));
  mesh.frustumCulled = false;
  return {
    mesh, n,
    /** edges[i] = [mép ngoài, mép trong]; i = 0 là cũ nhất. */
    update(edges, strength) {
      mesh.visible = strength > 0.01;
      if (!mesh.visible) return;
      edges.forEach(([a, b], i) => {
        const k = i / (n - 1);
        pos.set([...a, ...V.lerp(b, a, 0.75 * (1 - k))], i * 6);
        for (const o of [0, 4]) col.set([c.r, c.g, c.b, strength * k * k * (o ? 0.45 : 0.9)], i * 8 + o);
      });
      geo.attributes.position.needsUpdate = geo.attributes.color.needsUpdate = true;
    },
  };
}
