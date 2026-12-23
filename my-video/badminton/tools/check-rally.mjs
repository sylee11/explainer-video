#!/usr/bin/env node
/** Kiểm tra cơ học các pha cầu: node my-video/badminton/tools/check-rally.mjs <tên video> */
import { createRally, sweetSpot } from "../lib/rally.js";
import { V } from "../lib/motion-clip.js";
import { boneError } from "../lib/audit.js";
const { default: film } = await import(`../videos/${process.argv[2]}/film.js`);
let bad = 0; const say = (ok, label, value) => { if (!ok) bad++; console.log(`${ok ? "ĐẠT " : "LỖI "}  ${label}: ${value}`); };
for (const spec of film.rallies) {
  const r = createRally(spec), dt = 1 / 120, N = Math.round(spec.duration / dt); console.log(`\n${spec.id}`);
  let bone = 0, slip = [0, 0, ""], jerk = [0, 0, ""], low = 9, stretch = 0;
  for (const who of r.cast) {
    const P = Array.from({ length: N + 1 }, (_, i) => r[who](i * dt));
    P.forEach((p, i) => {
      bone = Math.max(bone, boneError(p)); low = Math.min(low, p.lt[1], p.rt[1]);
      if (i < 2 || i > N - 2) return;
      for (const j of ["lt", "rt"]) if (P[i - 1][j][1] < 0.042 && p[j][1] < 0.042) { const s = Math.hypot(p[j][0] - P[i - 1][j][0], p[j][2] - P[i - 1][j][2]) / dt; if (s > slip[0]) slip = [s, i * dt, who + " " + j]; }
      for (const j of ["head", "lh", "rh", "lk", "rk", "lt", "rt"]) { const a = V.len(V.sub(V.sub(P[i + 1][j], p[j]), V.sub(p[j], P[i - 1][j]))) / dt; if (a > jerk[0]) jerk = [a, i * dt, who + " " + j]; }
    });
  }
  say(bone < 0.001, "Độ dài xương lệch", `${(bone * 1000).toFixed(2)} mm`);
  say(slip[0] < 0.35, "Trượt chân (tối đa 0.35 m/s)", `${slip[0].toFixed(2)} lúc ${slip[1].toFixed(2)}s ${slip[2]}`);
  const brisk = spec.pace ? 4.5 : 2.2; // tốc độ thi đấu thật: chân vung nhanh hơn
  say(jerk[0] < brisk, `Đổi vận tốc trong 1/120 giây (tối đa ${brisk} m/s)`, `${jerk[0].toFixed(2)} lúc ${jerk[1].toFixed(2)}s ${jerk[2]}`);
  say(low > 0.022, "Chân không lún sàn", `${(low * 100).toFixed(1)} cm`);
  for (const f of r.flights) {
    let y = null, top = 0; for (let i = 0; i < 400; i++) { const p = r.along(f, i / 400), q = r.along(f, (i + 1) / 400); top = Math.max(top, p[1]); if (p[2] * q[2] <= 0) y = p[1]; }
    const p = r[f.shot.who](f.shot.t), gap = V.len(V.sub(f.a, sweetSpot(p)));
    const off = Math.acos(Math.min(1, V.dot(p.face, V.norm(V.sub(f.c, f.a))))) * 57.3;
    say(y > 1.6 && gap < 0.06 && off < 40, `${f.shot.who} ${f.shot.name || f.shot.kind} ${f.shot.t}s`, `qua lưới ${y?.toFixed(2)} m, chạm cao ${f.a[1].toFixed(2)} m tại (${f.a[0].toFixed(1)}, ${f.a[2].toFixed(1)}), đỉnh ${top.toFixed(1)} m, mặt vợt lệch ${off.toFixed(0)}°`);
  }
  for (const [a, b] of [["near", "near2"], ["far", "far2"]]) if (spec[b]) { // đồng đội không được chạy xuyên qua nhau
    let gap = [9, 0]; for (let t = 0; t <= spec.duration; t += 1 / 30) { const p = r[a](t), q = r[b](t), d = Math.hypot(p.lh[0] + p.rh[0] - q.lh[0] - q.rh[0], p.lh[2] + p.rh[2] - q.lh[2] - q.rh[2]) / 2; if (d < gap[0]) gap = [d, t]; }
    say(gap[0] > (spec.crash ? 0.5 : 0.95), `${a} và ${b} không chạm nhau`, `gần nhất ${gap[0].toFixed(2)} m lúc ${gap[1].toFixed(2)}s`);
  }
  const l = spec.shots.at(-1).land, inside = Math.abs(l[0]) < (spec.near2 ? 3.05 : 2.59) && Math.abs(l[1]) < 6.7;
  if (spec.out) say(!inside && Math.abs(l[0]) < 4.5 && Math.abs(l[1]) < 8.2, "Cố ý rơi ngoài sân", l.join(", "));
  else say(Math.abs(l[0]) < (spec.near2 ? 3.02 : 2.59) && Math.abs(l[1]) < 6.7 && l[1] * (r.hits.at(-1).who.startsWith("near") ? -1 : 1) > 0, spec.near2 ? "Rơi trong sân đôi" : "Rơi trong sân đơn", l.join(", "));
}
process.exit(bad ? 1 : 0);
