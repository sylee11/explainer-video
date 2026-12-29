# 4-pha-hay-cai-nhau: SỬA
Vòng một. `pipeline lint`: ĐẠT, 11 cảnh, khoảng 64 giây. Cả năm lời phán đều đúng luật, không trùng video hay kịch bản khác. Lỗi nằm ở câu mở đầu, hình của vài cảnh và danh sách kết; vá được, không phải viết lại.

## Phải sửa
1. **[hook] Lời mở đầu ngược với lời phán ở k4.** "Đập ăn điểm rồi, mà vợt quẹt trúng lưới" nghe như cầu đã rơi xong mới quẹt. Theo k4b, trường hợp đó là điểm của bạn; nhưng k4 chiếu lại đúng pha này và phán lỗi. Cả video dựa vào chuyện trước hay sau, nên câu đầu không được nói sai thứ tự.
   - Lời thay (4,0 giây): "Đập đẹp dữ thần, mà vợt quẹt trúng lưới! Điểm này của ai?" Câu này còn gài sẵn cho "Đập đẹp mấy cũng mất điểm" ở k4. Hình và nhãn "Ăn điểm!" giữ nguyên, vì đó là lời cam tự nhận.
2. **[k2b] Tắt tiếng thì nửa sau tự mâu thuẫn.** Chữ "LỖI! MẤT ĐIỂM" vẫn nằm trên hình khi pha D cho cam né và được điểm. Ngoài ra, chữ "LỖI" ở pha C không hiện được bằng `pointText`: máy dựng chỉ bật chữ này khi cầu chạm đất (`rally.html`, hàm `point`), mà pha C dừng trước đó.
   - Chữ thay: "LỖI! MẤT ĐIỂM / CẦU TRÚNG NGƯỜI → THẤY CẦU RA / NÉ LÀ ĂN ĐIỂM". Đổi chữ đúng lúc cắt sang pha D. Lời giữ nguyên.
   - Pha C: chữ "LỖI" chỉ nằm ở tiêu đề. Pha D: tách thành cảnh nối riêng, `pointText` "NGOÀI!".
3. **[k2 sang k2b] Hình đứng quá lâu.** k2 dừng hình lúc cầu chạm thân để hai nhãn hiện lần lượt, rồi nửa đầu k2b lại giữ đúng khoảnh khắc đó. Cộng lại ước chừng 5-6 giây, trong khi giữ quá khoảng 1,2 giây là đã thấy đứng.
   - k2: "Mở bằng một lượt phông qua lại, rồi xanh đánh sâu. Nhãn trên cam 'Ngoài mà!' hiện khi cầu đang bay tới. Cầu chạm thân đúng chữ 'quẹt trúng áo', dừng khoảng 1 giây, xanh chỉ tay, nhãn 'Trúng áo rồi!'."
   - k2b nửa đầu: "Chiếu chậm lại từ góc khác, cầu bay tới chạm thân cam, chỉ dừng ở cuối."
4. **[k3b] Hình có thể cho thấy vợt quẹt lưới trong khi phán "không lỗi".** Phần "Cần xác nhận" ghi: từ 0,1 giây sau khi chạm cầu, vợt hạ xuống xuyên qua lưới. Cắt sang góc khác mà còn thấy cam thì vẫn lộ, và cầu lúc đó đang bay nên theo 13.4.1 là lỗi thật.
   - Hình thay cho nửa sau: "Cắt sang cận sân xanh, cam và lưới nằm ngoài khung, cầu rơi trong sân, hiện 'KHÔNG LỖI'."
   - k3: trước khi giữ hình thì quay chậm đoạn vợt đi qua lưới, để không đứng hình suốt hai nhãn.
5. **[outro] Khung chụp màn hình thiếu đáp án quan trọng nhất.** Dòng bốn là câu hỏi "cầu rơi chưa?", người mở ra để phân xử không biết phán sao. Dòng ba "Vợt theo đà" không khớp chữ "VỢT QUA LƯỚI" ở k3.
   - Danh sách thay: "Trúng khung vợt: không lỗi", "Cầu trúng người: lỗi", "Qua lưới theo đà: không lỗi", "Quẹt lưới, cầu còn bay: lỗi".

## Nên sửa
6. **[k1b] "Miễn là một cú vung" khó hiểu khi chỉ nghe một lần.** Lời thay (6,0 giây): "Tính! Khung cũng là vợt. Miễn là chạm vợt một lần, cầu qua lưới, rơi trong sân."
   - Đây là cách nói gọn. Luật vẫn cho cầu chạm cả khung lẫn dây trong cùng một cú, nên ghi thêm ý này ở bình luận ghim.
7. **[k4b] Pha F dùng `miss` nên cam trông như vung hụt thêm một cú sau khi đã ăn điểm.** Cho "+1" hiện xong rồi cam mới chồm lên, máy lấy gần lưới và tay vợt, không lấy trọn cú vung. Dựng xong phải xem lại chỗ này.

## Điểm
| Mục | Điểm | Lý do |
|---|---|---|
| Mở đầu | 3 | Tình huống rõ, câu hỏi hay, nhưng lời nói sai thứ tự (lỗi 1) |
| Giữ chân | 4 | Hé số bốn và trả đúng; k3b nối sang k4 tốt. hook2 chỉ là một pha phông bình thường |
| Giá trị | 5 | Mỗi pha có lời phán và điều kiện; "hỏi chạm lúc nào" dễ nhớ, dùng được ngay |
| Lời đọc | 4 | Có giọng sân cầu, câu ngắn; vướng ở k1b (lỗi 6) |
| Hình | 3 | Chữ trái với hình, đứng hình lâu, nguy cơ lộ vợt chạm lưới (lỗi 2, 3, 4) |
| Kết và title | 3 | Title, ảnh bìa có từ khoá và đúng nội dung; danh sách kết thiếu đáp án (lỗi 5) |

## Đã tra
Xem ngày 23/12/2026. [1], [2], [3] là cùng một bộ luật BWF nên tính là một nguồn. Hai bản tiếng Anh [1][2] giống nhau ở các điều dưới đây; bản Na Uy [3] khớp ở các điều 13.3.4, 13.3.7, 13.4.1, 13.4.2, 13.4.4 và 15.
- Trúng khung vợt, không lỗi: **đúng**. Điều 4.1 tính đầu vợt là một phần của vợt; 13.3.7 cho chạm đầu vợt và mặt dây trong một cú [1][2]. Trang giải thích [5] cùng ý.
- Cầu trúng người hoặc áo khi đứng ngoài sân, lỗi của người bị trúng: **đúng**. 13.3.4 không có ngoại lệ [1][2]; [4] nói thẳng là vẫn lỗi dù đứng ngoài sân và cầu đang bay ra.
- Vợt theo đà qua lưới, không lỗi: **đúng**, với hai điều kiện đã có trong lời: chạm cầu bên sân mình trước (13.4.2) và không cản đối thủ (13.4.4) [1][2][4][5].
- Quẹt lưới khi cầu còn bay, lỗi: **đúng**, 13.4.1 [1][2].
- Quẹt lưới sau khi cầu chạm đất, không lỗi: **đúng**, điều 15 kết hợp 13.4.1 [1][2]; [4] và [5] nói rõ. "Điểm của bạn" đúng vì hình cho cầu rơi trong sân xanh.
- Bản luật [1] có hiệu lực từ 4/1/2027. Bản 5/2023 [2] cùng nội dung ở các điều này.
- Chưa xác minh được: bản luật tiếng Việt của liên đoàn Việt Nam, và việc bốn pha này có thật sự hay gây cãi ở sân Việt Nam. Một lượt tìm tiếng Việt không ra.

Nguồn:
- [1] https://worldbadminton.com/rules
- [2] https://cob.org/wp-content/uploads/Section-4.1-Laws-of-Badminton-29-May-2023-V2.1.pdf
- [3] https://www.badminton.no/contentassets/c0b5fd676d9a4a10bd7a14c673a7bad0/spilleregler-norsk-oppdatert-101025.pdf
- [4] https://www.shuttledraw.com/blog/can-you-touch-the-net-in-badminton (blog, không ghi tên người viết)
- [5] https://dearbadminton.com/badminton-faults/ (blog)

## Người dùng cần xác nhận
- Sân bạn có hay cãi bốn pha này không, nhất là pha trúng khung vợt? Nếu không, thay bằng cầu chạm mép lưới rồi rơi sang.
- Sân bạn nói "quẹt lưới" hay "chạm lưới", "trúng khung" hay "trúng cạnh vợt"?
- Lưới không rung khi bị quẹt: bạn chấp nhận, hay muốn thêm vào máy dựng? Đây là hình chính của hook và k4, có rung sẽ dễ hiểu hơn khi tắt tiếng.
