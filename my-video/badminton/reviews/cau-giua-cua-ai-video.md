# cau-giua-cua-ai: SỬA

Vòng một, 28/12/2026, xem trên `video.mp4` (56,4 giây). `studio check` đạt cả bốn mục. Lời đủ và đúng kịch bản, lời phán hiện sau khi chạm cầu. Năm lỗi phải sửa đều là chỗ đứng, tư thế hoặc cử chỉ trong `film.js`, không phải tạo lại giọng. Cách sửa mục 1-5 đã dựng thử trên bản sao: `check` vẫn đạt, trừ phần kéo dài cảnh ở mục 4 chưa thử.

## Phải sửa
1. **[hook 2,5-4,4 và k1 11,8-13,0] "Quả vừa nãy" nhưng cầu bay đường khác.**
   - Bằng chứng: tính từ `rallies`, lúc 1,8 giây của pha, cầu ở bản hỏi có x = -0,25 (lệch về Vàng), ở bản đáp x = +0,34 (lệch về Cam), cách nhau 0,6 m. Khung 4,2 và 12,8 giây thấy rõ: một bên cầu nằm trái vạch giữa, một bên nằm phải. Hook nhìn ra ngay là của Vàng, tới k1 thì Vàng lại với sang phía Cam.
   - Cách sửa: `hoi-1` đổi quả cuối thành `{ t: 2.2, land: [0.5, 5.2] }`; `dap-1` đổi chỗ Vàng đánh thành `at: [-1.0, 3.9]`. Dựng thử: x = 0,09 và 0,14, cả hai sát vạch giữa.
2. **[k2b 29,0-30,5] Lời đọc "chưa kịp thủ thế!" đúng lúc Vàng giơ vợt vào thế thủ.**
   - Bằng chứng: khung 28,6 vợt Vàng còn buông; khung 29,0, 29,4, 30,2 Vàng đã khuỵu gối, vợt giơ cao. Đây là lý do quả này của Cam, hình đang nói ngược. Do `lo` hết hiệu lực ở giây 3,0 của pha.
   - Thêm ở k2q: khung 22,0 Vàng về thế thủ rồi khung 22,4 mới buông vợt, trông như thôi không chơi nữa.
   - Cách sửa: `lo = { near2: [[0.6, 40, 0.7]] }`.
3. **[k3 32,4-33,6] Cam nói "đứng sẵn rồi" nhưng trên sân đang buông vợt đứng chơi.**
   - Bằng chứng: khung 32,8-33,4 cầu đang bay tới, cả Cam và Vàng đứng thẳng, vợt chúc xuống dưới mép lưới. Cùng lúc đó ở k3c Cam đã giơ vợt. Người biết chơi sẽ cãi là Cam có sẵn đâu, và "Vẫn quả đó" không còn đúng.
   - Quả cầu cũng rơi nhanh hơn bản đáp: ở giây 1,85 của pha, cao 2,92 m so với 3,40 m.
   - Cách sửa: bỏ `relax` ở `hoi-3`; quả cuối đổi thành `{ t: 3.0, land: [0.5, 4.6] }` (dựng thử: 3,23 m). Cận mặt k3m giữ nguyên.
4. **[k3c 45,7-47,4] Đọc "Vàng né ra" mà gần như không thấy Vàng né.**
   - Bằng chứng: Vàng chỉ dịch tổng cộng 0,45 m ở xa máy, phần lớn xong trước khi đọc tới chữ "Vàng né ra" (46,4); từ đó tới lúc đập chỉ còn khoảng 0,1 m. Tắt tiếng thì không thấy nhường, mất luôn bài học "chốt rồi khỏi giành". Nhãn "Của mình!" còn che đầu vợt Cam (khung 46,0).
   - Cách sửa: `dap-3` cho Vàng đứng gần giữa hơn rồi né trễ và xa: `near2: [[-1.6, -0.9, Z], [1.7, -0.9, Z], [2.4, -2.0, Z], [10, -2.0, Z]]`; `hoi-3` cũng để Vàng ở `-0.9` cho khớp. Nhãn thêm `-150, 0` để lệch khỏi vợt.
   - Tiện thể kéo cảnh dài thêm khoảng 0,3 giây: chữ "ĂN ĐIỂM!" đọc được từ 48,1 tới khi vạch vàng che ở 48,8, chưa đủ 1 giây.
5. **[outro 49,2-56,4] Cam đứng cứng 7 giây ở cảnh kết.**
   - Bằng chứng: các khung 49,4, 51,0, 53,0, 55,0, 56,2 của Cam giống nhau: cùng mặt, cùng tay, chỉ lắc nhẹ. Cam còn là người nói "Tụi mình: ai sẵn". Từ 54,5 Vàng cũng hạ tay, 2 giây cuối không ai làm gì đúng lúc mời "Gửi đồng đội, chốt luôn đi!".
   - Cách sửa: thêm `pose: [[4.9, 9, "near", "chong-nanh"]]` (đã thử, thấy rõ) và cho Cam quay nhìn Vàng khoảng 2,2-3,6 giây trong cảnh, rồi nhìn lại người xem (chưa thử). Khác kiểu này cũng được, miễn không quá 3 giây đứng im.

## Nên sửa
6. **[outro, k3b] Chữ và khung đè nhau.** Dấu nặng của "THUẬN" dính vào dấu ngã của "SẴN" thành một cục (khung 55,0). Đổi dòng dưới thành `HAY AI ĐANG SẴN?` cho hai dấu lệch nhau (chưa thử), hoặc đảo hai dòng. Ở k3b, góc dưới của khung "TRƯỚC TRẬN" cắt ngang bàn tay Vàng và cán vợt Cam suốt cảnh; lùi máy một chút hoặc dời khung.
7. **[thumbnail] Cam nằm sau chữ STICKMAN BADMINTON và bàn tay trái ảnh bị cắt mép.** Chữ đè lên cổ tay và hông Cam. Cách sửa: dịch máy cho cả hai người sang phải và nhỏ lại một chút. Phần còn lại tốt: chữ to, cầu nằm giữa hai người, hai nét mặt khác nhau, đọc được khi thu nhỏ.

## Điểm
| Mục | Điểm | Lý do |
|---|---|---|
| Mở đầu | 4 | Tắt tiếng vẫn hiểu ngay câu hỏi; cầu đang lệch về Vàng (mục 1) |
| Giữ chân | 4 | Ba quả tăng dần, đáp án tới đúng lúc |
| Giá trị | 3 | Lý do của quả hai và quả ba bị hình nói ngược (mục 2, 3) |
| Lời đọc | 4 | Đúng kịch bản, câu ngắn |
| Hình | 3 | Pha chiếu lại không giống pha gốc, không thấy Vàng né (mục 1, 4) |
| Kết và title | 3 | Câu hỏi và title tốt, cảnh kết đứng cứng (mục 5) |

## Đã tra
- Khung hình quanh từng mốc lời, lấy từ `video.mp4`; toạ độ cầu và người tính từ `rallies` trong `film.js`.
- Quả hai: đường cầu bản hỏi và bản đáp khớp nhau (lệch 0,1 m). k2b lùi lại nửa giây sau vạch chuyển cảnh, chấp nhận được.
- Cam cầm vợt tay trái ở cả k2, k2q, k2b; về tay phải ở k3, có nhãn báo.
- Kỹ thuật: không có khẳng định mới so với bản kịch bản đã duyệt, không tra web lại.
- Vùng an toàn: không chữ nào ra ngoài. Vệt cầu ở k3 đi sát dưới "ĐOÁN LẸ!" nhưng không đè chữ.
- `title.md`: đúng nội dung, có từ khoá, có dòng nói là phần tiếp.
- Ảnh bìa đã so với 28 ảnh bìa cũ: không trùng. Gần nhất về ý là `cap-doi-hay-cai-nhau` ("QUẢ ĐÓ CỦA BẠN MÀ!"), nhưng khác màu, góc máy và hình.

## Người dùng cần xem, nghe lại (video)
- Tôi không nghe được âm thanh. Nên nghe: "Khoan!" (0,1), "vô giữa" (1,1 và 15,2), "chưa kịp thủ thế" (29,4), "Cam hô của mình, Vàng né ra, đập!" (45,3-47,4), xem có nghe ra câu hô không.
- `binh-luan-ghim.md` còn chỗ "(dán link video vào đây)", phải thay link thật trước khi đăng.
