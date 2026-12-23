# Kế hoạch V3

Giữ nguyên hình thức v2: nền kem, sân teal, stickman trắng viền navy, băng cam, vợt vàng, chữ đậm. Không thêm hiệu ứng 3D hay texture.

| Thứ tự | Việc | Cách làm | Điều kiện đạt |
|---|---|---|---|
| 1 | Character Rig | Mọi cú đánh đi qua `solvePose()` và `rig.json`; bàn chân điều khiển từ mũi chân để trụ không trượt | Xương lệch dưới 1 mm, trượt dưới 0,35 m/s |
| 2 | Body Mechanics | Mỗi bộ phận có đường thời gian riêng (`trackClip`): hông đi trước, vai, khuỷu, rồi vợt | Đỉnh tốc độ đúng thứ tự, dồn trọng tâm trên 55% |
| 3 | Smash liên tục | Một clip 2,9 giây gồm 8 giai đoạn, không ghép pose rời; pha bay theo trọng lực | Không giật khớp, rơi đúng 9,8 m/s² |
| 4 | Vợt và cầu | Hướng mặt vợt và đường cầu dùng chung `SMASH_OUT`; cầu lật núm sau khi chạm | Lệch mặt vợt dưới 8°, vợt nhanh nhất lúc chạm |
| 5 | Chú thích | Màu cam, vẽ dưới lớp nhân vật; nhãn đặt ngoài người, vợt và cầu | Tối đa 2 thành phần, nhãn không đè |
| 6 | Dựng phim | 35 giây theo `smash_animation_storyboard.md` | Mỗi cảnh có chuyển động |

Kiểm tra: `tools/check-motion.mjs` (cơ học) và `tools/check-style.mjs` (hình ảnh). Preview 10 giây: `index.html?look=stickman&cut=preview`.
