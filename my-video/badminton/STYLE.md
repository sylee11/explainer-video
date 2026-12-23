# Badminton Coach: style video cầu lông cho TikTok

Vận động viên tối giản 3D viền mực, sân cầu lông đúng kích thước, chữ tiếng Việt lớn. Khổ chính 9:16, dùng được 16:9.

## Các kiểu hiển thị
- `index.html`: 3D, khối đổ bóng.
- `index.html?look=2d`: 2D, mảng màu phẳng, viền đậm.
- `index.html?look=stickman`: người que 3D thân trắng. Thêm `&body=black` để đổi sang thân đen.

## Quy chuẩn stickman
Bản đầy đủ: `docs/character_style_guide.md`. Kiểm tra cơ học: `node my-video/badminton/tools/check-motion.mjs smash`.

Kiểm tra tự động: `node my-video/badminton/tools/check-style.mjs` (thêm `"index.html?look=stickman&body=black"`, `--aspect 16:9`). Bảng mẫu để so tư thế: `model-sheet.html`.

**1. Rig.** Khớp vai, khuỷu, cổ tay, hông, gối, cổ chân; độ dài xương chỉ khai báo ở `lib/rig.json`. Cú viết tay, video thật và mọi nhân vật đều dùng file này; `conform()` ép dữ liệu video về đúng tỷ lệ.

**2. Silhouette.** Tại khung giữ hình, ít nhất 80% chiều dài tay chân không bị đè, mỗi chi từ 55%.
- Trên không: chân phải đưa trước, chân trái gập sau. Không để hai chân song song khi nhìn ngang.
- Tay không cầm vợt luôn rời thân để giữ thăng bằng.
- Tay chân trái dùng màu `shade`, tay chân phải dùng màu `main`.

**3. Chú thích.** Viết bằng `cue(u, từ, đến, vẽ)` trong `notes`.
- Mỗi lượt một ý: tối đa 1 nhãn và 2 ký hiệu cùng lúc, hiện dưới 60% thời lượng. Nhãn 2-3 chữ.
- Mũi tên = hướng chuyển động. Đường đứt = đường chuẩn để so. Vòng tròn = điểm cần nhìn.
- Vệt vợt chỉ hiện quanh cú vung và tự tan khi dừng hình.

**4. Nhất quán.** Mọi thông số ở `lib/stickman-style.js`; không ghi đè trong cảnh.

| Phần | Giá trị |
|---|---|
| Ống tay, chân, thân | đường kính 6,8 cm, đều nhau |
| Khớp | bo tròn cùng cỡ ống, không vẽ cục khớp |
| Đầu | đường kính 28,6 cm; cả người cao khoảng 6,4 đầu |
| Viền | 5 px ở mọi cỡ cảnh |
| Vợt | khung bầu dục 1 : 1,25, viền mực |
| Màu phân vai | người tập cam `#F2542D`, đối thủ xanh `#3D7DD8` (chỉ băng đô, băng tay, cán vợt) |

## Cấu trúc
| File | Vai trò |
|---|---|
| `index.html` | Video "Đập cầu 4 bước". Chữ, thời lượng, góc máy nằm trong `FILM` ở đầu file; bản xem trước 10 giây là `PREVIEW` (`?cut=preview`) |
| `lib/strokes.js` | Cú đánh viết tay (`smash`, `weak`, `lunge`, `defend`). Thêm cú mới tại đây |
| `lib/motion-clip.js` | Khung xương, nội suy, đọc chuyển động từ video thật |
| `lib/athlete.js` | Nhân vật và vợt; màu áo, tóc, số áo truyền từ `PLAYER`/`RIVAL` |
| `lib/rig.json`, `lib/stickman-style.js` | Tỷ lệ xương và quy chuẩn hình dáng |
| `lib/court.js` | Sân, lưới, quả cầu, bảng màu `COLORS` |
| `tools/pose_from_video.py` | Video người thật -> JSON chuyển động |

## Từ video người thật
```bash
pip install -r my-video/badminton/tools/requirements.txt
python3 my-video/badminton/tools/pose_from_video.py goc.mp4 \
  --out my-video/badminton/clips/dap.json --start 3.2 --end 6 --contact 4.85 --preview out/kiem-tra.mp4
# xem trước hoặc xuất: thêm ?pose=...
node core/build-film.mjs "my-video/badminton/index.html?pose=/my-video/badminton/clips/dap.json" \
  --aspect 9:16 --no-voice --out out/dap.mp4
```
Bốn mốc `setup`, `load`, `contact`, `land` khớp chuyển động gốc với lời hướng dẫn. Máy tự đoán; nếu lệch thì đặt tay (`--contact 4.85`).

**Quay video gốc:** máy cố định, thấy cả người từ đầu đến chân, một người trong khung, từ 60 fps, sáng rõ, quay chéo sau lưng hoặc ngang thân.

**Giới hạn:** máy không nhận ra vợt và cầu. Hướng vợt mượn của cú mẫu `smash`, đường cầu do cảnh vẽ. Xoay cẳng tay vì vậy không đo được từ video. Khoảng cách tiến/lùi theo chiều sâu máy quay không được khôi phục.

## Quy tắc hình ảnh
- Tiêu đề Anton, chữ phụ Be Vietnam Pro (đều OFL, có trong `fonts/`). Một ý mỗi cảnh, tối đa một nhãn.
- Khi 9:16, nội dung quan trọng nằm trên y = 1500 vì TikTok che phần dưới.
- Cam = người đang được hướng dẫn và mọi chú thích. Xanh = đối thủ. Vàng = vợt.
- Hình chỉ phụ thuộc `t`; không dùng `Math.random()` hay `Date.now()`.
- Logo trên sân chỉnh ở `LOGO` trong `lib/court.js`.

## Lời đọc
Lời thoại từng cảnh ở `voiceover.json`. Đặt file giọng vào `out/voice/` (tên theo `id`) rồi chạy `node my-video/badminton/tools/voiceover.mjs`. Thêm `--edge vi-VN-HoaiMyNeural --rate +10%` để tạo giọng Microsoft, hoặc `--voice <ID>` để dùng ElevenLabs (gửi lời thoại ra ngoài, tốn credit).

## Phim pha cầu hai người
Mỗi video một thư mục `videos/<tên>/` (`video.mp4`, `thumbnail.png` 3:4, `title.md`, `film.js`). Mọi việc chạy qua `tools/studio.mjs`: `setup`, `new`, `ref`, `check`, `sheet`, `voice`, `thumbnail`, `build`.
Quy trình và cách viết `film.js`: `.agents/skills/badminton-tiktok/`.
Máy dựng: `rally.html?video=<tên>` (hình, chữ, ảnh bìa) + `lib/film-kit.js` (nhịp, lời đọc) + `lib/rally.js` (di chuyển, bước chân, đường cầu).
Vùng an toàn TikTok (ước lượng, khổ 1080x1920): nhãn và điểm rơi nằm trong x < 940, y < 1500.
