# buoi-dau-ra-san: SỬA
Vòng một. `pipeline lint`: ĐẠT, 13 cảnh, khoảng 64 giây. Sườn truyện tốt: một mong muốn, một hành động nhỏ làm đổi tình thế, rồi Cam làm lại đúng hành động đó. Hai chỗ yếu là bước ngoặt chưa được gài, và người tắt tiếng mất ý hay nhất.

## Phải sửa
1. **[k3b, k4, k6] Bước ngoặt thấy được nhưng chưa rõ nghĩa, và lệch logic.**
   - Bằng chứng: trước cú hụt của Vàng, không hình nào cho thấy Vàng nhận ra Cam đang buồn, nên câu "hụt thật hay giả" ở cuối không có gì để đoán. Ngoài ra k3b viết "Cam tính" (nghĩ thầm) và nói với người xem, vậy mà k6 Vàng hỏi "Tưởng bán rồi?" như đã nghe.
   - Lời k3b thay bằng (2,7 giây): "Cam lầm bầm: đánh nốt trận này, về bán vợt!"
   - Hình k3b: "Vàng vừa phông xong. Cam cúi nhìn xuống sân, nhãn Cam 'Về bán vợt!'. Vàng quay nhìn Cam, không nói gì (lặng 0,5 giây)." Nếu chưa làm được cúi đầu thì để Cam nhìn người xem.
   - Hình k4: xanh phông về phía Vàng ở đầu k4, không phải trong k3b. Cầu phông chỉ bay khoảng 1,4 giây, còn chữ "Hụt!" tới sau hơn 3 giây; đánh từ k3b thì cầu phải treo quá lâu.
2. **[k7, k8] Cú trả ở cuối thiếu người nhận.**
   - Bằng chứng: ở k4b Cam cười, còn ở k8 người mới không phản ứng; chỉ có Vàng "Ủa...?", dễ hiểu thành Vàng chê Cam. `far` và `far2` dùng chung một bộ màu trong `rally.html`, nên hết nhãn là không biết ai là người mới. k8 vừa "nối liền" k7 vừa đổi sang góc k4 cũng không khớp nhau.
   - Lời k8 (4,7 giây): "Cam vung thật mạnh. Hụt! Rồi tỉnh bơ: mình cũng hụt nè!" Chữ "tỉnh bơ" nhắc lại k4b.
   - Hình k7: "Pha hai đổi sang góc của k4, thấy cả `far2` bên kia lưới; giữ nhãn 'Người mới' tới lúc cầu bay về Cam."
   - Hình k8: "Nối liền, giữ góc đó. Cam hụt, nhìn `far2`, nhãn 'Mình cũng hụt nè!'. Nhãn này tắt thì `far2` nhìn Cam, nhãn 'Haha!'. Vàng quay nhìn Cam, không nhãn (lặng 1 giây)." Bỏ "Ủa...?"; đầu outro cho Vàng nhãn "Nghe quen ghê!".
3. **[hook2, k4, outro] Tắt tiếng thì mất lời hé và câu để ngỏ; câu hỏi cuối bị trùng.**
   - Bằng chứng: "suýt là lần cuối" và "Vàng hụt thật hay giả" chỉ có trong lời đọc. Chữ k4 báo "VÀNG CŨNG HỤT!" trước khi Vàng vung. "Ai dẫn bạn ra sân... Tag người đó nha!" gần như câu kết của `chung-doi-nguoi-moi` ("ai từng gánh bạn? Tag người đó vào đây!").
   - Máy dựng đổi được chữ giữa cảnh (`titles`). Bảng chỉ nhận một cặp dòng, nên ghi cặp thứ hai vào cột Hình:
     - hook2: "CHUYỆN NGƯỜI QUE / MỚI TẬP CẦU", tới câu hai đổi thành "SUÝT LÀ / LẦN CUỐI".
     - k4: "QUẢ KẾ / TỚI VÀNG", đúng lúc hụt đổi thành "VÀNG CŨNG / HỤT LUÔN!".
     - outro: "VÀNG HỤT THẬT / HAY HỤT GIÙM?", tới câu hỏi đổi thành "BUỔI ĐẦU BẠN / HỤT MẤY QUẢ?".
   - Lời outro (5,8 giây): "Hôm đó Vàng hụt thật hay hụt giùm, Cam chưa bao giờ hỏi. Còn bạn, buổi đầu hụt mấy quả?" Lời mời tag chuyển sang bình luận ghim.
4. **[k3] Góc rộng không thấy được ai nhìn ai.**
   - Bằng chứng: tôi xem khung ghế chờ trong `5-kieu-nguoi-vang-lai-v2`: người ngồi chờ rất nhỏ, gần chồng lên nhau, không đọc được hướng mặt. Cả trò hiểu lầm nằm ở cái nhìn này.
   - Hình thay: "Góc rộng khoảng 1 giây, rồi máy tiến gần ghế chờ, vẫn giữ Cam trong khung. Ba người chờ quay nhìn Cam, Cam nhìn lại. Hết câu, `wait1` và `wait2` quay sang nhau, nhãn `wait2` 'Lát ăn bún không?' (lặng 1,3 giây)." Viết đúng dạng trong ngoặc thì lint mới cộng; câu "chừa thêm khoảng 1,3 giây" hiện không được tính.

## Nên sửa
5. **[hook] Tiếng trễ hơn hình, và lặp video cũ.** Cầu rơi trước giây 1,5 nhưng "Trúng!" tới khoảng giây 2,9, nên cú lật đã lộ. "Cầu tới ngay mặt" cũng gần giống "cầu tới tận mặt, vung hụt!" trong `5-kieu-nguoi-vang-lai-v2`. Câu thay (3,5 giây), chữ "Trúng!" rơi vào khoảng giây 1,9: "Cam vung hết sức. Trúng! Trúng không khí."

Sửa hết thì video dài khoảng 66 giây, vẫn trong mức 75 của lint.

## Điểm
| Mục | Điểm | Lý do |
|---|---|---|
| Mở đầu | 4 | Hụt ngay giây đầu, chữ hiểu được khi tắt tiếng; tiếng còn trễ (lỗi 5) |
| Giữ chân | 4 | "Một quả hụt khác" là lời hé tốt và được trả xứng đáng; người tắt tiếng chưa thấy (lỗi 3) |
| Giá trị | 3 | Có thay đổi và dư vị, nhưng bước ngoặt chưa gài, người mới chưa phản ứng (lỗi 1, 2) |
| Lời đọc | 4 | Câu ngắn, vui, đúng giọng; k8 chưa rõ ai nói |
| Hình | 3 | k3 không đọc được, k7 sang k8 lệch góc (lỗi 2, 4). Các động tác còn lại máy dựng có |
| Kết và title | 3 | Title tốt, nói rõ là chuyện người que; câu hỏi cuối trùng và chi tiết để ngỏ không lên hình (lỗi 3) |

**Tắt tiếng có theo được không:** theo được từ hook tới k6, trừ k3. Từ k7 tới outro thì yếu: khó biết ai là người mới, cú hụt của Cam giúp được ai, và không biết có chuyện "hụt giùm".

## Đã tra
Xem ngày 2026-12-23.
- Người ngoài sân ít để ý lỗi của người mới (k3): **có cơ sở**. Trang [1] ghi "Nobody watching cares about your mistakes." Hướng này hợp với nghiên cứu "hiệu ứng đèn sân khấu" của Gilovich và cộng sự, năm 2000 [2]: người ta hay tưởng người khác chú ý mình nhiều hơn thực tế. Tôi chỉ đọc phần tóm tắt và trích dẫn, chưa đọc bài gốc; nghiên cứu không nói về cầu lông.
- Số người và luật: **hợp lý**. Bốn người đánh, ba người chờ. Vung hụt để cầu rơi trong sân, hoặc đánh ra ngoài, đều mất điểm; k5 vẫn mất điểm và kịch bản nói đúng.
- Người mới ngại đi vãng lai vì sợ bị chê: **chưa xác minh được**, tìm tiếng Việt không thấy câu hỏi thật của người chơi. Kịch bản đã ghi là suy đoán.
- Trùng ý: không. Các video vãng lai trước nói về đồng đội gây bực; `chung-doi-nguoi-moi` là lời khuyên. Chỉ trùng câu hỏi cuối và một câu ở hook.

Nguồn:
- [1] https://justbeginning.pages.dev/badminton/start
- [2] https://en.wikipedia.org/wiki/Spotlight_effect (dẫn bài gốc https://doi.org/10.1037/0022-3514.78.2.211)

## Người dùng cần xác nhận
- Vàng nghe Cam lầm bầm rồi mới hụt, nhưng video không nói Vàng cố ý: để ngỏ mức này có vừa không?
- Kết bằng "buổi đầu hụt mấy quả?" hay vẫn muốn mời tag người dẫn mình ra sân? Nếu muốn tag thì đừng đăng sát `chung-doi-nguoi-moi`.
- Sân bạn chơi có nhận người mới tinh vào nhóm vãng lai không, và rủ nhau "ăn bún" có quen không?
