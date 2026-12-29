# cap-doi-hay-cai-nhau: SỬA
Vòng một, xem `video.mp4` (1080x1920, 62,2 giây). `studio check`: đạt cả bốn mục. Chuyện rõ, tắt tiếng vẫn hiểu, cú đụng ra cú đụng. Chỉ một cảnh phải sửa hình, không cần thu lại giọng. Ba cách sửa dưới đây đã dựng thử trên bản sao: `check` vẫn đạt, ảnh chụp đúng như mô tả.

## Phải sửa
1. **[k4, giây 35,9-42,9] Vàng đứng cứng 7 giây ở đúng bước ngoặt, và không thấy mặt ai.**
   - Bằng chứng: chụp dày 5 hình mỗi giây, Vàng giữ nguyên một dáng cả cảnh, kể cả lúc nói "Sợ bạn đau nữa". Cam hạ tay xong (khoảng 38,0) thì cũng đứng im tới khoảng 40,4 mới bước một bước nhỏ. Hai đầu quay ngang vào nhau nên mỗi mặt chỉ còn một chấm mắt sát mép. Máy đặt phía lưới để thấy mặt mà không thấy phản ứng.
   - Sửa `look` của k4: Vàng ngó ra người xem trước khi nói rồi quay lại Cam; Cam quay ra ở chữ "Ủa".
     `look: [[-1, 5.0, "near", "near2"], [5.0, 6.1, "near", "cam"], [6.1, 9, "near", "near2"], [-1, 2.2, "near2", "near"], [2.2, 3.4, "near2", "cam"], [3.4, 9, "near2", "near"]]`
   - Pha `khung-lai`, cho Vàng nhích một bước về phía Cam. Thay đoạn cuối `[2.0, -0.65, 3.95], [14.8, -0.65, 3.95]` bằng:
     `[2.0, -0.65, 3.95], [7.5, -0.65, 3.95], [8.5, -0.45, 3.95], [14.8, -0.45, 3.95]`
   - Dựng thử: thấy đủ hai mắt của Vàng ở 38,3-39,3 và của Cam ở 41,2-41,6. k3 không đổi.

## Nên sửa
2. **[k6, giây 54,4-55,5] Vàng chỉ lại mà không thấy mặt Cam phản ứng.** Cam mong Vàng nhận một lần, nên đây là lúc cần cái nhìn "thấy chưa". Trong `look` của k6, thay `[-1, 9, "near", "near2"]` bằng `[-1, 4.4, "near", "near2"], [4.4, 5.5, "near", "cam"], [5.5, 9, "near", "near2"]`. Dựng thử: thấy mặt Cam, sau đó hai đứa vẫn chỉ nhau như cũ.
3. **[outro, giây 59,5-60,4] "Haha!" của ghế chờ bị máy bỏ lại.** Nhãn đặt tới 60,7 nhưng máy tiến vào sớm, ghế chờ ra khỏi hình từ khoảng 60,3. Lời hứa "làm cả sân cười" chỉ được trả ở đây và ở "Haha!" của Xanh. Đổi `cam`: `[3.0, ...WIDE[1]], [4.4, ...ASK]` thành `[3.5, ...WIDE[1]], [4.6, ...ASK]`. Dựng thử: ở 60,4 vẫn đủ ba người chờ, 61,4 vẫn thấy mặt hai đứa.

## Điểm
| Mục | Điểm | Lý do |
|---|---|---|
| Mở đầu | 5 | Cầu rơi giữa hai đứa khoảng giây 0,75, Cam chỉ tay từ 1,5; tắt tiếng vẫn hiểu |
| Giữ chân | 4 | Ba quả giống nhau cho ba kết cục, kéo tốt; chùng ở k4 |
| Giá trị | 4 | Bước ngoặt được gài từ "KHÔNG AI HỎI ĐAU", câu lặp có dư vị; phản ứng ở k6 còn mờ (lỗi 2) |
| Lời đọc | 5 | Khớp từng chữ với kịch bản đã duyệt; chưa chấm được cách phát âm |
| Hình | 3 | Pha cầu rõ, nhưng cảnh bước ngoặt đứng cứng và giấu mặt (lỗi 1) |
| Kết và title | 5 | Câu hỏi dễ trả lời, title có "đánh đôi" và đúng nội dung |

## Đã tra
**Những chỗ được hỏi**
- **Câu lặp đổi nghĩa ba lần khi tắt tiếng: hiểu được.** Lần một có "-1" và hai đứa chỉ nhau. Lần hai cầu còn trên cao, Vàng chỉ Cam, rồi chữ "VÀNG TRÁNH RA / CAM BƯỚC VÔ". Lần ba có "Đập hay ghê!" đi trước, chữ "TỚI PHẦN KHEN", cùng góc máy với hook mà không có dấu tức giận.
- **k2b, giây 25,2-27,5: ra cảnh đụng.** Xem từng khung 25,7-27,7: hai đứa cùng nhảy, đầu chạm nhau trên hình, tay chéo nhau, cầu lọt xuống giữa, rồi mỗi đứa dạt một bên. Quay chậm lúc chạm khoảng một phần ba giây, không thấy khung nào nhảy vị trí. Tiếng "Cộp" trong file giọng rơi vào khoảng 26,3, đúng lúc nhãn hiện.
- **k3: rõ là cả hai cùng dừng.** Mỗi đứa bước một bước vào rồi đứng (khoảng 32,3), vợt vẫn giơ, cầu rơi giữa hai đứa ở 33,2, chữ đổi đúng lúc đó, rồi vợt buông và quay nhìn nhau.
- **k5: thấy được vì sao là của Cam.** Cam đã lùi vào dưới cầu, vợt giơ sẵn, trước khi Vàng la. Vàng còn cách cầu xa hơn. Vàng thuận tay trái nên quả giữa là trái tay của cả hai, không ai cãi được là "thuận tay Vàng".
- **Đứng cứng quá 3 giây lúc nói chuyện:** chỉ có Vàng ở k4 (lỗi 1). hook, k1b, k6, outro đều có chỉ tay hoặc quay đầu kịp lúc.
- **Mặt người nghe:** thấy rõ ở k1b (Cam nhìn người xem) và cuối outro; chưa thấy ở k4 và k6 (lỗi 1, 2).
- **Vàng thuận tay trái: nhất quán** ở mọi cảnh và ảnh bìa, kể cả khi nhìn từ phía lưới (k2, k4).

**Chỗ khác**
- `lines.md` khớp kịch bản, không thiếu ý. Câu "Bữa nào cũng cãi!" do wait3 nói thay wait1, không ảnh hưởng.
- `check` nhắc cầu bay ngang tiêu đề 2 khung ở 21,07: quá ngắn, bỏ qua.
- "-1" ở k1, k2b, k3 chạm chân hoặc vòng của Vàng, không che mặt, cầu hay vợt.
- Ảnh bìa đọc được khi thu còn 200 px. Khác `3-vi-tri-danh-doi`: ở đây hai đứa đứng chỉ nhau, có dấu tức giận, không vệt cầu.
- Không có khẳng định kỹ thuật mới so với kịch bản, nên không tra lại nguồn.

## Người dùng cần xem, nghe lại
Tôi không nghe được âm thanh, nhờ bạn nghe:
- Giây 26,3: chữ "Cộp!" có đủ gọn và mạnh không.
- Giây 4-5,4, khoảng 46 và khoảng 53-54: ba lần "quả đó của bạn". Lần đầu nên nghe như đổ lỗi, lần cuối nên nghe vui.
- Giây 38-42: "Vàng nói nhỏ: sợ bạn đau nữa. Ủa, Cam cũng vậy!" có ra giọng nhỏ lại và ngạc nhiên không, vì cùng một giọng đọc.
