# kieu-nguoi-de-bi-ne: SỬA
Vòng một, xem từ `video.mp4` (59,9 giây). `studio check`: đạt cả bốn mục. Lời khớp kịch bản, không thiếu ý. Ý chính đứng vững; bốn chỗ phải sửa đều sửa được trong `film.js`, không phải đọc lại giọng.

## Phải sửa
1. **[k3b, 44,4-47,8] Không thấy ai bỏ về.**
   - Bằng chứng: Vàng đi tới cạnh cột lưới (khoảng 46,1) rồi đứng lại tới hết cảnh. Cam đi ngang về phía Vàng, tới 47,6 vẫn ở trong khung. Cả hai vẫn quay mặt vào lưới, trông như dồn lại một góc. Lời là "cả sân có việc phải về", nhưng chỉ người xanh kia ra khỏi khung.
   - Sửa pha `ai-cung-ve`, cho hai người ra hai phía:
     - `near: [[-1.6, 1.1, Z], [8.9, 1.1, Z], [11.2, 5.0, 3.6], [14, 5.0, 3.6]]`
     - `near2: [[-1.6, -1.1, 3.5], [6.8, -1.1, 3.5], [10.4, -7.4, 3.0], [14, -7.4, 3.0]]`
     - `roles`: "Mình bận rồi!" 2.3-3.6, "Mình cũng vậy!" 3.7-4.7
   - Đã dựng thử: từ 47,0 chỉ còn người đập vợt đứng một mình. Nhãn của Cam còn sót khoảng 0,2 giây sau khi Cam ra khỏi khung, nên cho tắt ở 4.5.
2. **[k1, 14,7-17,5] Hình trễ hơn lời một nhịp.**
   - Bằng chứng: lời "nhử một nhịp" ở 14,7-16,0 thì Vàng chỉ giơ vợt chờ. Cú nhử rơi vào 16,2, đúng chữ "rồi mới chịu đánh". Cú đánh thật ở khoảng 17,25, ngay sau đó vạch chuyển cảnh che mất (17,4). Người xem dễ tưởng cú nhử là cú đánh. Lần nhử đầu (12,8) cũng nằm sát vạch chuyển cảnh.
   - Sửa: k1 `[[0, 0], [3.85, 4.5], [5.1, 4.9]]`; k1b mở ở `[0, 4.9]`, các mốc sau giữ nguyên. Nhãn "Coi nè!" nâng lên `0, -60` để khỏi đè vợt.
   - Đã dựng thử: nhử ở khoảng 15,4, chạm cầu ở 16,3, khớp cả hai cụm lời. Cú đập ở k1b vẫn đúng 19,8.
3. **[k3, 39,5-40,4, và ảnh bìa] Bong bóng "BỐP!" che đầu vợt và quả cầu đúng lúc vợt chạm sàn.**
   - Bằng chứng: phần vung (39,2-39,45) đọc được. Từ 39,5 chỉ còn thấy mép vợt; bong bóng tắt thì vợt đã nhấc lên. Đây là câu trả lời được hé từ giây 1. Trên ảnh bìa vợt gần như mất hẳn, trông như người đang khuỵu gối.
   - Sửa: `RIVALSIDE` hạ điểm nhìn, `1.7` thành `1.25` và `1.6` thành `1.0`; `bang` của k3 `330, 130`. Ảnh bìa giữ góc cũ (`[[-5.6, 2.95, -8.0], [-0.3, 1.6, -0.8], 52]`), `bang` `290, 170`.
   - Đã dựng thử: thấy trọn đầu vợt, `check` đạt cả bốn mục.
4. **[k4, 47,9-54,9] Người xanh đứng đúng sau lưng Vàng, nên nhãn "Đánh tiếp nha!" thành lời của người xanh.**
   - Bằng chứng: từ 52,1 tới hết cảnh, mũi nhãn chỉ vào đầu người xanh, cách đầu Vàng một quãng. Đây là câu cho thấy đồng đội không né, sai người nói là mất ý.
   - Sửa pha `hut-ma-vui`: `far` sang x 0.3 (cú đánh `at: [0.3, -4.2]`), `far2` sang x -1.1. Nhãn "Haha, hụt nữa!" đổi thành `40, -60`.
   - Đã dựng thử: hai người xanh đứng ở khoảng giữa Cam và Vàng, nhãn chỉ đúng Vàng.

## Nên sửa
5. **[hook, 1,4-2,4] "BỐP!" nằm ngay trên đầu Vàng**, tắt tiếng thì dễ tưởng Vàng gây ra tiếng. Lời ở 10,2 và 36,4 có nối lại nên vẫn hiểu. Nên đặt giữa hai người. Chỉ đổi `dx` không đủ (đã thử tới -480, bong bóng vẫn bị kẹp ở mép phải); phải đổi điểm gốc về giữa hai người, ví dụ `[0, 1.7, 3.8]` (chưa dựng thử). Đừng hạ xuống chân: đã thử, bị che người hoặc ra ngoài vùng an toàn.
6. **[hook, 2,6-6,1] Đứng yên khoảng 3,5 giây.** Đứng hình là ý của cảnh nên không bắt buộc, nhưng đây là đoạn dễ bị lướt nhất. Cam quay nhìn người xem ở 3,9 gần như không thấy vì máy đã ở trước mặt. Cho Cam quay sang Vàng ở 3,2, rồi nhìn thẳng lại ở 4,5, đúng câu "Không phải tiếng đập cầu".
7. **[k2, 28,8] Nhãn "Mới chơi" tắt 0,2 giây trước cú đập**, đúng lúc cần biết ai bị đập. Kéo dài tới 6.2 (đã dựng thử, không đè ai).

## Điểm
| Mục | Điểm | Lý do |
|---|---|---|
| Mở đầu | 4 | Cú đánh ngay giây 0,2, tiếng động lạ, chữ rõ; đứng yên hơi lâu |
| Giữ chân | 4 | Tiếng đầu video được trả lời ở kiểu ba bằng đúng pha cầu cũ nhìn từ phía kia |
| Giá trị | 3 | Tăng dần tốt, nhưng cú chốt "ai cũng bận về" chưa thành hình (lỗi 1) |
| Lời đọc | 4 | Câu ngắn, giọng sân; ngữ điệu phải nghe |
| Hình | 3 | Lỗi 2, 3, 4 |
| Kết và title | 4 | Gửi cho bạn đánh dở, không lặp câu "bạn kiểu số mấy"; title đúng nội dung, có từ khoá |

## Đã tra
- **3 giây đầu tắt tiếng:** hiểu là vừa ăn điểm thì có tiếng lạ, hai người khựng lại.
- **Nhử một nhịp:** đọc ra là vung hụt rồi vung lại, cầu còn ở xa; chỉ sai thời điểm.
- **Cùng một chuyện:** k3 lặp đúng cú bỏ nhỏ của Cam, cùng bong bóng, lời nói thẳng "tiếng bốp hồi nãy". Hiểu được.
- **Khớp lời còn lại:** k1b đập ở 19,8, lời 19,4; k2 cầu rơi 29,5, bảng lên 21 cùng lúc; k3 vợt chạm sàn 39,5, lời 39,4; k4 hụt ở khoảng 50,6, lời 50,3. Đạt.
- **Thanh NÉ:** 0, 30, 40, 65, 70, 100, rồi về 0 lúc Cam cười. Đọc được, không còn chữ "KIỂU 4".
- **Thực tế sân:** 20-3 lên 21-3 đúng luật ván 21; cầu của k2 rơi sát Vàng, đúng là quả của Vàng.
- **Ảnh bìa:** chữ đọc được khi thu còn 240 px, khác 15 ảnh bìa gần nhất. Chỉ vướng lỗi 3.
- **Khuôn:** thanh đo và đánh số giống các video "kiểu người" trước, nhưng cách mở và cách kết khác.

## Người dùng cần xem, nghe lại
Tôi không nghe được âm thanh.
- 1,3: giọng đọc "Bốp!" và tiếng động ở 1,4 gần như chồng nhau, xem có rối không.
- 39,4: tiếng "BỐP!" có át chữ "đập luôn" không.
- 51,2 "cười hề hề" và 53,6 "Ai nỡ né!": có vui không, hay nghe máy móc.
- 58,6 "Gửi cho nó coi!": có bị cụt ở cuối không.
- Sân bạn đánh ván 21 hay 15? Video đang theo ván 21.
