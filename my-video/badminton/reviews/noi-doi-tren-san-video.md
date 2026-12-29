# noi-doi-tren-san: SỬA
Vòng một. Dài 58,3 giây, `studio check` đạt cả bốn mục. Tắt tiếng vẫn theo được và buồn cười, nhất là vòng "Chỗ hồi nãy" ở k2b và "Cay gì đâu!" lặp lại ở k4c. Chỉ một lỗi phải sửa, nhưng nằm đúng cú lật ở k4.

## Phải sửa
1. **[k4, giây 36,3-40,4] Cam đứng cứng khi nói câu xạo nhất, và chữ trả lời câu đố hiện quá ngắn.**
   - Đứng cứng: Cam dừng bước ở giây 36,3, tới khoảng 39,7 mới quay đầu, tức 3,3 giây chỉ có máy tiến gần và Vàng quay đầu.
   - Chữ "MÌNH NÓI CHỨ AI" hiện rõ khoảng giây 39,9, tới 40,4 đã bị vạch vàng che: đọc được khoảng 0,5 giây. Đây là đáp án của câu đố ở hook2, tắt tiếng dễ lỡ.
   - Người chờ thứ ba chỉ còn nửa người ở mép phải và bị cột lưới che, nên không thấy đủ ba người cùng nhìn Cam.
   - Sửa, đã dựng thử, `check` đạt cả hai khổ:
     - Thêm `aim: [[1.5, 3.4, "near", "near2"]]`: Cam giơ tay về phía Vàng lúc nói.
     - Kéo cảnh từ 5,8 lên 6,4 giây: `staged(rallies[5], [[0, 2.0], [6.4, 8.4]], FRONT)` và mốc `cam` cuối thành 6.4. Chữ đọc được khoảng 1,1 giây.
     - Hai mốc `cam` đầu (giây 0 và 2.6) đổi thành `[5.4, 5.2, -4.6], [-1.15, 1.45, 1.9], 65`: thấy trọn ba người chờ.
     - Nhãn Cam thêm độ lệch `0, -34` để không che mặt Vàng.
     - Trong `truoc-van`, dời `far` ra (5.5, -11), `far2` ra (4.0, -11). Để chỗ cũ thì với góc mới `check` báo nhãn đè lên far2.

## Nên sửa
2. **[Ảnh bìa] Chữ STICKMAN BADMINTON đè lên hai bàn tay và chân Cam, trông như lỗi; Cam còn bị cắt ngang đùi.** Đổi `cover.cam` thành `[[2.9, 2.1, 0.1], [1.2, 2.3, 3.8], 90]` (đã dựng thử): thấy trọn hai người, chữ kênh chỉ còn chạm nhẹ bàn chân Cam, sân tím hiện rõ hơn. Khối cam che một phần đầu vợt, chấp nhận được.
3. **[k4c2, giây 52,6-53,2] Bảng điểm về 0-0 chỉ hiện khoảng 0,6 giây.** Đây là cái cười cuối, mắt còn đang ở nhãn "Ừ, ván cuối!". Kéo cảnh từ 3,3 lên 3,7 giây, giữ mốc nhảy điểm 2,6.
4. **[k4b2, giây 44,5-45,3] "THUA, ĐÒI GỠ: / VÁN CUỐI THẬT!" đọc được khoảng 0,7 giây.** Nhãn Cam nói cùng ý nên chưa mất nghĩa, nhưng phần "thua, đòi gỡ" dễ lỡ. Cho chữ đổi từ giây 0,6 của cảnh, giữ nguyên mốc nhãn.
5. **[k3, giây 24,3-26,9] Cam quay hẳn về phía Vàng, mặt trống trơn không thấy mắt** trong khi đứng to nhất hình. Thêm `[2.9, 9, "near", "cam"]` vào `look` và cho dòng nhìn Vàng kết thúc ở 2.9, để Cam liếc người xem sau "Đánh hết giùm!". Chưa dựng thử.

Sửa mục 1 và 3 thì video khoảng 59,3 giây, vẫn trong mức 45-62.

## Điểm
| Mục | Điểm | Lý do |
|---|---|---|
| Mở đầu | 5 | Cầu cắm sân trong 1,5 giây, rồi cận mặt bên xanh vừa bốc tức vừa nói "Cay gì đâu!" |
| Giữ chân | 4 | Thang XẠO tăng đều, câu đố không lộ đáp án; góc trước mặt Cam và Vàng lặp lại nhiều lần |
| Giá trị | 4 | Câu nào cũng bị hình bóc ngay; 0-0 lướt hơi nhanh (lỗi 3) |
| Lời đọc | 4 | Đúng kịch bản, khớp hình; riêng "Thắng rồi" ở k4c nói trước khi cầu rơi khoảng 0,9 giây |
| Hình | 3 | Pha cầu rõ và đúng; cú lật k4 đứng cứng, chữ trả lời quá ngắn (lỗi 1) |
| Kết và title | 5 | Hỏi một con số, danh sách khớp nhãn, title đúng nội dung và có "cầu lông" |

## Đã tra
- **Tắt tiếng:** nhãn đúng màu người nói (xanh, vàng, cam), nên biết ai nói, ai bị lừa. Câu 1 có dấu tức giận và tay chỉ; câu 2 cầu rơi ba lần một chỗ; câu 3 Vàng xin nghỉ rồi chạy qua đập; câu 4 thua hay thắng cũng đánh tiếp.
- **Đủ người:** các pha cầu luôn 2-2. k4 chỉ thấy Cam, Vàng và ghế chờ vì hai người xanh ở ngoài khung; đang nghỉ trước ván nên hợp lý.
- **Tỉ số:** 19-20 thành 19-21, rồi ván khác 20-19 thành 21-19, đều hết ván hợp lệ với ván 21. Về 0-0 hiểu là mở ván mới.
- **Cầu rơi:** không ai đứng nhìn cầu trong tầm với. Cam vung hụt ở k2, k2b, k4b; far vung hụt ở hook, k3b, k4c. Quả k2 rơi cách Cam khoảng 1,4 m, sát trong vạch.
- **k3b:** tự nhiên. Cam vừa phông, cầu trả về đúng bên Cam, Vàng chạy sang chắn trước, Cam né ra. "Đập luôn!" (31,2) khớp cú đập.
- **"Về hết rồi!":** hiểu được nhờ tiêu đề "NGƯỜI CHỜ ĐÃ VỀ HẾT" và cùng góc với hook2. Vòng đứt nét chỉ đánh dấu một chỗ, cạnh cột lưới; đã thử dời về ghế giữa thì bị Vàng che, nên giữ chỗ cũ.
- **Thanh XẠO:** 15-30-40-50 (câu 2), 60-72-75 (câu 3), 88-95-97-100 (câu 4), tăng đúng lúc bị lật tẩy hoặc lúc nói; không che gì.
- **Chữ:** tiêu đề không lộ câu chốt, vệt cầu không đè tiêu đề. "+1" ở k3b chạm đầu far một nhịp, không hại.
- **Ảnh bìa:** khác `5-kieu-nguoi-vang-lai-v2` (sân xanh, nhìn từ sau) và `thua-mai-ong-chu` (cùng màu nhưng Cam đập ở xa, xanh ở gần). Thu còn 270 px vẫn đọc được "Hết hơi rồi!" và thấy Vàng đang đập, Cam bực.

## Người dùng cần xem, nghe lại
Người duyệt không nghe được âm thanh. Nên nghe:
- "cay gì đâu!" (giây 1,7), "mỗi lúc một xạo" (7,9).
- "Hên gì mà siêng dữ vậy?" (21,5): có ra giọng mỉa không.
- "Vù!" (29,0): có bị đọc cụt không.
- "Ủa, ai nói vậy? Là mình!" (37,7-40,2) và "ừ, ván cuối nha!" (50,9): có đủ nhịp hài không.
