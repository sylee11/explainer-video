# Review V3

Đo bằng `tools/check-motion.mjs` (240 mẫu mỗi giây) trên cú đập của v2 và v3.

## Trước và sau
| Mục | v2 | v3 | Ngưỡng |
|---|---|---|---|
| Độ dài xương lệch | 0 mm | 0 mm | 1 mm |
| Giật khớp trong 1/60 giây | 6,62 m/s | 1,77 m/s | 2,2 m/s |
| Trượt chân trụ | 2,22 m/s | 0 m/s | 0,35 m/s |
| Góc gập vợt và cẳng tay | 170° | 101° | 125° |
| Thứ tự hông, vai, khuỷu, vợt | Sai | Đúng | Đúng |
| Đầu vợt nhanh nhất so với lúc chạm | Sớm 337 ms | Sớm 8 ms | 20 ms |
| Tốc độ đầu vợt từ lấy đà đến chạm | Giảm 45 xuống 11 m/s | Tăng 4,9 lên 26,1 m/s | Tăng trên 3 lần |
| Mặt vợt so với hướng cầu | Chưa định nghĩa | Lệch 1,8° | 8° |
| Gia tốc rơi khi bay | -3,5 ± 43,3 | -9,7 ± 3,5 m/s² | -9,8 ± 4 |

## Kết quả audit và cách xử lý
| Hệ thống | Vấn đề ở v2 | Sửa ở v3 |
|---|---|---|
| Rig | Bàn chân không được neo xuống sàn | Điều khiển từ mũi chân, neo khi chạm sàn |
| Pose | Ghép ít pose chung một mốc thời gian | Mỗi bộ phận có mốc riêng trong một clip 2,9 giây |
| Chuyển động | Đổi tốc độ đột ngột giữa các cảnh | Thời gian nội suy mượt, không đứng hình |
| Vợt | Vung sớm rồi chậm lại khi chạm | Tăng tốc tới điểm chạm |
| Cầu | Đường bay vẽ độc lập với mặt vợt | Rời vợt theo hướng mặt vợt, chậm dần, lật núm |
| Chú thích | Vàng, vẽ đè lên người, có chớp lúc chạm | Cam, nằm dưới người, bỏ chớp và rung máy |
| Cảnh và máy | Chưa có phần nêu lỗi sai, xem lại chậm | Mở đầu, lỗi sai, 4 bước, liền mạch, xem chậm, tổng kết |

## Còn lại
- Tốc độ và góc khớp do tay dựng theo nguyên lý, chưa đối chiếu với huấn luyện viên hay video vận động viên.
- Khi bay vào, cầu lướt qua sát hoặc sau dòng chữ phụ trong chốc lát ở vài cảnh.
- Clip `lunge` (lao cứu cầu, không có trong phim này) còn trượt chân 1,24 m/s và lún sàn khoảng 2,7 cm. Cần viết lại bằng `trackClip()` trước khi dùng.
- Phim có nhạc và hiệu ứng, chưa có lời đọc.
