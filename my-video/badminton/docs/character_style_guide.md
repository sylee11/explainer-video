# Quy chuẩn nhân vật

Dùng cho mọi video kỹ thuật cầu lông. Số đo khai báo một lần trong code; cảnh không được ghi đè.

## Khung xương (`lib/rig.json`)
| Đoạn | Dài (cm) | Đoạn | Dài (cm) |
|---|---|---|---|
| Thân (hông đến vai) | 50 | Nửa hông | 10 |
| Cổ đến tâm đầu | 24 | Đùi | 44 |
| Nửa vai | 19 | Cẳng chân | 43 |
| Cánh tay trên | 29 | Bàn chân | 17 |
| Cẳng tay | 28 | | |

Khớp: đầu, cổ, vai, khuỷu, cổ tay, hông, gối, cổ chân, mũi chân. Động tác mới viết bằng `trackClip()` trong `lib/strokes.js`; không vẽ tay từng pose. `solvePose()` tính khuỷu và gối nên chi không bao giờ dài ra hay hở khớp.

## Hình dáng (`lib/stickman-style.js`)
| Phần | Quy định |
|---|---|
| Tay, chân, thân | Ống đường kính 6,8 cm, đều nhau |
| Khớp | Bo tròn cùng cỡ ống, không vẽ cục khớp |
| Đầu | Đường kính 28,6 cm |
| Viền | Navy `#14213D`, 5 px ở mọi cỡ cảnh |
| Thân | Trắng; tay chân trái xám xanh `#AFC0DC` để không lẫn khi bắt chéo |
| Điểm nhấn | Băng đầu, băng tay, cán vợt: người tập cam `#F2542D`, đối thủ xanh `#3D7DD8` |
| Vợt | Khung vàng, bầu dục 1 : 1,25, đủ khung, thân, cán; luôn gắn vào bàn tay |

## Chuyển động
- Hông đi trước, rồi vai, khuỷu, đầu vợt.
- Chân trụ đứng yên khi đã chạm sàn. Khi bay, thân rơi theo trọng lực.
- Đầu vợt nhanh nhất đúng lúc chạm cầu. Mặt vợt vuông góc với hướng cầu đi.
- Kết thúc ở đúng tư thế chuẩn bị để lặp lại được.

## Chú thích
- Màu cam cho mũi tên, quỹ đạo, vòng tròn. Trắng kem chỉ dùng cho nhãn và đường chuẩn nét đứt.
- Tối đa 1 nhãn và 2 ký hiệu cùng lúc. Nhãn 2 hoặc 3 chữ.
- Ký hiệu nằm dưới lớp nhân vật. Nhãn không đè lên người, vợt hay cầu.
- Không dùng chớp sáng hay rung máy để báo chạm cầu.
- Tiêu đề Anton, chữ phụ và nhãn Be Vietnam Pro.
