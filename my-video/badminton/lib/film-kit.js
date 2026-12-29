/** Đồ nghề viết kịch bản phim pha cầu. Dùng được cả trong trình duyệt lẫn Node. */

const FPS = 30, round = (t) => Math.round(t * FPS) / FPS;

/**
 * Nhịp của một chiến thuật: vào nhanh, quay chậm lúc chạm cầu quyết định (cú có key: true), cắt ngay sau khi cầu rơi.
 * start = bắt đầu từ giây nào của pha cầu. wide / zoom = [vị trí máy, điểm nhìn, fov] lúc đánh qua lại / lúc cầu rơi.
 */
export function pace(rally, start, wide, zoom) {
  const key = rally.shots.find((s) => s.key)?.t, land = rally.shots.at(-1).t;
  if (key === undefined) throw new Error(`${rally.id}: chưa có cú nào đánh dấu key: true`);
  const a = (key - 0.08 - start) / 1.12, b = a + 0.5, c = b + (land - key - 0.12) / 0.95, d = Math.ceil((c + 0.65) * FPS) / FPS;
  return { length: d, clock: [[0, start], [a, key - 0.08], [b, key + 0.12], [c, land], [d, land + 0.45]], cam: [[0, ...wide], [b, ...wide], [c + 0.12, ...zoom], [d, ...zoom]] };
}

/**
 * Cảnh dài đúng `total` giây, để khớp lời đọc: ngắn hơn nhịp gốc thì vào pha cầu trễ hơn, dài hơn thì giữ hình thêm ở cuối.
 * Phải giữ hình quá khoảng 1,2 giây thì dùng longer() cho pha cầu đó.
 */
export function beat(rally, [wide, zoom], total) {
  const full = pace(rally, 0, wide, zoom).length, p = pace(rally, Math.max(0, (full - total) * 1.12), wide, zoom), hold = total - p.length;
  const add = ([a, ...rest], d) => [a + hold, ...rest.map((v) => (d ? v + hold : v))];
  return { length: total, clock: [...p.clock.slice(0, -1), add(p.clock.at(-1), true)], cam: [...p.cam.slice(0, -1), add(p.cam.at(-1), false)] };
}

/**
 * Cảnh kể chuyện: clock viết tay, máy đi từ góc a sang góc b. score = [điểm trước, điểm sau]: bảng điểm đổi đúng lúc cầu rơi
 * (mốc cầu rơi phải có trong clock); chỉ có điểm trước thì bảng giữ nguyên.
 */
export function staged(rally, clock, [a, b], score) {
  const length = clock.at(-1)[0], land = rally.shots.at(-1).t, hit = clock.find(([, t]) => t === land)?.[0], [before, after] = score || [];
  if (after && hit === undefined) throw new Error(`${rally.id}: clock thiếu mốc cầu rơi ${land}`);
  return { length, clock, cam: [[0, ...a], [length, ...b]], ...(score ? { score: [[0, ...before], ...(after ? [[hit, ...after]] : [])] } : {}) };
}

/** Thêm một lượt phông qua lại (2,8 giây) phía trước pha cầu, cho cảnh có lời dài. Pha gốc phải mở bằng cú "over" của đối thủ ở giây -0.35. */
export function longer(r, lead = 2.8) {
  const feed = r.shots[0]; if (feed.who !== "far" || feed.kind !== "over") throw new Error(`${r.id}: longer() cần cú mở của đối thủ (over)`);
  const shift = (stops) => stops.slice(1).map(([t, x, z]) => [t + lead, x, z]);
  return { ...r, id: `${r.id}-dai`, duration: r.duration + lead,
    shots: [feed, { who: "near", t: 1.1, kind: "over", at: [0, 4.6], apex: 3.5 }, ...r.shots.map((q) => ({ ...q, t: q.t + lead }))],
    near: [[-1.6, 0, 3.9], [2.4, 0.1, 3.9], ...shift(r.near)], far: [[-1.6, 0, -4], [1.1, 0, -3.9], ...shift(r.far)],
    ...(r.miss ? { miss: { ...r.miss, t: r.miss.t + lead } } : {}) };
}

/** Xếp các cảnh nối nhau, tính giây bắt đầu và kết thúc. */
export function layout(cuts) {
  let end = 0;
  return cuts.map((q) => { const start = end; end = round(start + q.length); return { ...q, title: q.title || q.titles.at(-1)[1], start, end }; });
}

/** Lời đọc: câu ở cảnh nào vang lên từ đầu cảnh đó, kéo dài qua các cảnh nối liền (join) phía sau. */
export function voiceLines(film) {
  const shots = layout(film.cuts);
  return shots.flatMap((s, i) => {
    if (!s.say) return [];
    let j = i; while (shots[j + 1]?.join && !shots[j + 1].say) j++;
    return [{ id: s.id, start: +(s.start + (s.sayAt ?? 0.1)).toFixed(3), end: +(shots[j].end - 0.05).toFixed(3), text: s.say, ...(film.voices?.[s.by] ? { voice: film.voices[s.by] } : {}) }]; // film.voices = { cam: { name, rate, pitch } }, cảnh có by: "cam" = ai đang nói
  });
}
