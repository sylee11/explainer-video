# buoi-dau-ra-san: SỬA
Vòng một, xem `video.mp4` (1080x1920, 64,7 giây). `studio check`: đạt cả bốn mục, có một lưu ý nhỏ về cầu ở k3b. Chuyện dễ theo, lời khớp từng chữ với kịch bản, các quả hụt đều rõ. Hai cảnh tình cảm nhất lại đứng im và bị vợt che mặt. Chỉ cần sửa hình, không phải thu lại giọng.

Các đoạn mã ở lỗi 1, 2, 3 tôi đã dựng thử trên bản sao tạm: `check` đạt, ảnh chụp đúng ý. File phim thật chưa đổi.

## Phải sửa
1. **[k4b giây 33,8-38,4; outro 58,8-64,7; nhẹ hơn ở hook, k3, k3b] Đứng thủ thế cứng đờ, vợt che mặt lúc nói chuyện.**
   - Bằng chứng: k4b có 4,6 giây mà tám khung liền cùng một dáng, không ai quay đầu, chỉ đổi nhãn. Outro đứng cùng dáng 5,9 giây, chỉ quay đầu một lần ở khoảng 62,5. Ở góc trước mặt, vợt che khoảng nửa mặt của cả hai, nên câu "Haha!" không ra vẻ hết sợ.
   - Thêm `relax`, giây tính theo pha cầu:

     | Pha | Cảnh | Ai | Thêm |
     |---|---|---|---|
     | 0 | hook | Cam, Vàng | `near: [[2.3, 9]], near2: [[-2, 9]]` |
     | 3 | k3 | Cam | `near: [[2.7, 9.5]]` |
     | 6 | k3b | Cam, Vàng | `near: [[-2, 9]], near2: [[2.0, 9]]` |
     | 7 | cuối k4, k4b | Cam, Vàng | `near: [[2.2, 9]], near2: [[2.5, 9]]` |
     | 11 | k8b, outro | Cam, Vàng, người mới | `near: [[2.5, 13]], near2: [[2.4, 13]], far2: [[2.0, 13]]` |

   - `relax` chỉ sửa dáng, vẫn cần cử động. k4b: Cam nhìn người xem trước, nghe Vàng nói mới quay sang, `look: [[0.4, 9, "near2", "near"], [0, 1.5, "near", "cam"], [1.5, 9, "near", "near2"]]`. Lúc "Haha!" Cam bước lại gần Vàng: ba mốc cuối `near` của pha 7 đổi thành `[5.5, -0.85, 4.9], [6.7, -0.45, 4.9], [9, -0.45, 4.9]`.
   - outro: Cam cũng quay sang sau câu "Nghe quen ghê!": đổi `[0, 3.8, "near", "near2"]` thành `[0, 1.3, "near", "cam"], [1.3, 3.8, "near", "near2"]`.
2. **[k8b, giây 57,7-58,8] Người mới cười mà không thấy mặt, nên cái kết chưa tới.**
   - Bằng chứng: phóng to giây 58,2, vợt đỏ nằm dọc giữa mặt người mới. Người này nhỏ, đứng sau lưới, cạnh một người xanh giống hệt. Nhãn "Người mới" đã tắt từ 52,4, tức hơn 5 giây trước. Đây là lúc Cam làm lại điều Vàng từng làm, mà người được giúp chỉ còn một chữ "Haha!". Tiêu đề cũng vẫn là "CAM VUNG THẬT MẠNH..." dù cú vung đã xong gần 4 giây.
   - Cho k8b dừng ở 2,1 giây (`[[0, 2.5], [2.1, 4.6]]`, bỏ nhãn "Haha!"), rồi thêm cảnh `join` 1,2 giây quay cận người mới:
     ```js
     { id: "k8c", join: true, title: "CAM CŨNG|HỤT LUÔN!", tint: 1, rally: 11, quiet: true, pointText: "",
       look: [[0, 9, "far2", "near"]], roles: [[0.1, 1.2, "far2", "Haha!"]],
       ...staged(rallies[11], [[0, 4.6], [1.2, 5.8]], [[[-0.9, 2.3, 2.2], [0.3, 1.7, -2.9], 50], [[-0.8, 2.25, 1.9], [0.3, 1.7, -2.9], 50]]) },
     ```
     Tổng thời gian không đổi. Bản thử thấy rõ mặt người mới, tiêu đề mới nhắc lại "VÀNG CŨNG HỤT LUÔN!". Cái nhìn của Vàng sang Cam ở cuối k8b sẽ mất, nhưng "Nghe quen ghê!" ở outro đã thay được. Cần `relax` cho `far2` ở lỗi 1.

## Nên sửa
3. **[k5, giây 38,4-40,9] Chữ báo kết quả trước hình.** "ĐÁNH TRÚNG RỒI! / MÀ RA NGOÀI" hiện từ đầu cảnh, trong khi Cam đánh ở 39,5 và cầu rơi ở 40,9. Đây là lần đầu Cam đánh trúng, nên để người xem hồi hộp một chút. Thay `title` bằng `titles: [[0, "QUẢ SAU|TỚI CAM"], [2.5, "ĐÁNH TRÚNG RỒI!|MÀ RA NGOÀI"]]`.
4. **[k7, giây 48,8-50,0] Nhãn "Người mới" che vợt đúng lúc người đó vung hụt.** Vẫn hiểu nhờ cầu rơi ngang người và lời "hụt hoài", nhưng cú hụt mờ đi. Dời nhãn sang trái 110 px không hết, tôi đã thử. Nên cho nhãn tắt lúc vung rồi hiện lại: `[[0.6, 1.6, "far2", "Người mới"], [2.6, 3.8, "far2", "Người mới"]]`. Cách này tôi chưa dựng thử.

## Điểm
| Mục | Điểm | Lý do |
|---|---|---|
| Mở đầu | 4 | Vung ở 0,75, cầu rơi ở 1,2, tắt tiếng vẫn hiểu và buồn cười; sau đó dáng còn cứng |
| Giữ chân | 3 | Lời hé "suýt là lần cuối" tốt, nhưng k4b và outro đứng im 4,6 và 5,9 giây (lỗi 1) |
| Giá trị | 4 | Gài và trả đủ: Vàng nghe Cam than, hụt, rồi Cam làm lại y vậy |
| Lời đọc | 5 | Khớp kịch bản; chữ "Hụt!" ở k2, k4, k8 rơi gần đúng lúc cầu chạm sàn. Chưa chấm được cách phát âm |
| Hình | 3 | Pha cầu rõ, nhưng phản ứng của người mới không thấy mặt (lỗi 2) |
| Kết và title | 4 | Câu hỏi dễ trả lời, chi tiết để ngỏ đã lên chữ, title đúng nội dung |

## Đã tra
**Những chỗ được hỏi**
- **Góc trước mặt hai người:** hiểu được ai là ai nhờ băng đầu và nhãn cùng màu. Nhìn từ trước thì Cam ở bên phải, từ sau lưng thì ở bên trái, nên có đổi bên ở k3b-k4 và k4-k4b; màu giữ được mạch, chấp nhận được. Vợt có che mặt, xem lỗi 1.
- **Vì sao hụt:** rõ. Ở hook, k2, k4, k8 đều thấy vợt còn trên cao mà cầu đã rơi ngang người: vung trễ. Cầu rơi ngay cạnh chân, không phải quả của người khác. Quả của người mới ở k7 yếu hơn, xem lỗi 4.
- **Người mới:** nhận ra được ở k7 và k7b nhờ nhãn. Ở k8 thì phải tự nhớ vị trí, xem lỗi 2.
- **Cảm xúc cái kết:** ý đã đủ, hình chưa tới. Sửa lỗi 1 và 2 là phần lớn đạt.

**Chỗ khác**
- k3: ở góc gần đọc được ba người chờ nhìn về phía Cam, rồi người ngoài cùng quay sang người giữa; câu "Lát ăn bún không?" hiện khoảng một giây, đủ đọc.
- k3b: Vàng quay nhìn Cam gần một giây ở cuối cảnh, thấy được, nên bước ngoặt đã được gài. Cầu bay ngang sau tiêu đề khoảng 0,3 giây (26,1-26,4), bỏ qua được.
- k6: "+1" và "Tưởng bán rồi?" không che ai.
- Ảnh bìa: thu còn 200 px vẫn đọc được hai dòng, màu và góc máy khác các bìa trước.
- `title.md` đúng nội dung và nói rõ là chuyện người que.
- Không có khẳng định kỹ thuật mới so với kịch bản, nên không tra lại nguồn.

## Người dùng cần xem, nghe lại
Tôi không nghe được âm thanh, nhờ bạn nghe:
- Giây 0-3,7: "Trúng! Trúng không khí." có ra câu đùa không, khoảng nghỉ gần một giây giữa hai chữ "trúng" có vừa không.
- Giây 35 và khoảng 56,7: hai lần "mình cũng hụt nè!" có nghe tỉnh bơ không.
- Giây 27,9: "về bán vợt!" và giây 59-62: "hụt giùm", đọc có rõ không.
