# chon-vot-dau-tien: SỬA
Vòng một, xem `video.mp4` (1080x1920, 61,7 giây). `studio check`: đạt cả bốn mục. Bốn cặp sai/đúng đều hiểu được khi tắt tiếng, kiến thức không sai, bảng cuối chụp được. Chỉ một chỗ phải sửa: ở k5, xanh đứng nhìn quả cầu cao rơi xuống sân mình. Không phải thu lại giọng.

Các đoạn mã ở lỗi 1, 2, 3 đã dựng thử trên bản sao tạm: `check` đạt, ảnh chụp đúng ý.

## Phải sửa
1. **[k5, giây 51,3-53,5] Xanh gần như đứng yên khi cầu bay cao qua đầu rồi rơi trong sân.**
   - Bằng chứng: cầu bay khoảng hai giây, xanh chỉ nhích khoảng một mét. Cầu rơi ở `[-1.7, -6.1]`, cách xanh khoảng 2,4 m, rồi xanh mới vung tại chỗ. Kịch bản ghi "xanh quay chạy theo". Người biết chơi sẽ hỏi sao quả bổng vậy mà không đỡ. Cảnh này lại đang nói "vợt chỉ giúp", nên trông như đổi vợt xong là đối thủ tự thua.
   - Sửa pha 10 (`ket-kip`): cầu bay 1,5 giây, xanh chạy theo và với hụt.
     - `{ t: 5.0, land: [-1.7, -6.1] }` thành `{ t: 4.5, land: [-1.7, -6.1] }`
     - bốn mốc cuối của `far` thành `[3.1, 0.4, -2.9], [4.5, -0.9, -4.7], [6.4, -0.9, -4.7], [8.2, -0.8, -4.6]`
     - `miss: { who: "far", t: 4.68, kind: "lift", side: 1, at: [-1.0, -4.9] }`
   - Cùng cảnh, cam giữ nguyên một dáng từ 53,0 tới hết (3,3 giây). Cho cam nhìn theo cầu trước, quay sang người xem đúng lúc chữ "VỢT CHỈ GIÚP" hiện: `look: [[2.9, 3.8, "near", "far"], [3.8, 9, "near", "cam"]]`.

## Nên sửa
2. **[k2b, giây 27,3-29,3] "+1" che quả cầu và một phần vòng đáp; xanh đứng yên tới khi cầu rơi mới với.**
   - Dời chữ: `labels: { side: 0, point: [-110, 290] }`.
   - Pha 5 (`luoi-kip`), cho xanh lao tới sớm hơn: ba mốc cuối của `far` thành `[2.95, 0.0, -2.6], [4.6, 0.6, -2.0], [7, 0.5, -2.2]`, và `miss: { who: "far", t: 3.85, kind: "lift", side: -1, at: [0.6, -1.9] }`.
3. **[k1b] Chữ "TÌM VỢT 4U / VUNG KỊP" hứa chắc hơn lời đọc.** Lời nói "dễ vung kịp hơn"; người tắt tiếng chỉ thấy "vung kịp". Nghiên cứu ở mục "Đã tra" cho thấy mức khác biệt nhỏ. Thay bằng "TÌM VỢT 4U / DỄ VUNG KỊP", cùng kiểu với "CẦU DỄ SÂU HƠN" ở k4b.

## Điểm
| Mục | Điểm | Lý do |
|---|---|---|
| Mở đầu | 4 | Khung đầu xanh đã bật nhảy, cầu rơi trước giây 1; sau đó cam đứng yên khoảng hai giây |
| Giữ chân | 4 | Bốn cặp cùng khuôn nhưng mỗi cặp một góc máy và một kiểu hỏng; lời hé thứ tư đã lên hình |
| Giá trị | 4 | Mỗi mục có một việc hỏi được ngay ở tiệm, có câu giới hạn; chữ k1b còn chắc quá (lỗi 3) |
| Lời đọc | 5 | Khớp kịch bản; k2 và k4 rơi đúng lúc cầu rơi và lúc đập. Chưa chấm được cách phát âm |
| Hình | 3 | Tám cảnh sai/đúng rõ, nhưng k5 có quả cầu không ai đuổi (lỗi 1) |
| Kết và title | 4 | Bảng gọn, câu hỏi trả lời bằng một con số, title đúng nội dung |

## Đã tra
**Kiến thức** (tra lại ngày 24/12/2026)
- 4U là 80-84 g, chưa chắc thì chọn 4U: **đúng** theo Badminton HQ [1]. Đây là cửa hàng; không tìm được bảng chính thức của Yonex.
- Nặng đầu khó xoay hơn khi thủ và trên lưới: **đúng** theo Central Sports [2]. Cân bằng đều là mức ở giữa [1][2], nên "xoay lẹ hơn" chỉ đúng khi so với nặng đầu, như video đang so.
- Thân cứng cần tay nhanh hoặc kỹ thuật tốt [2]; thân dẻo hợp người khó đánh sâu, khó ra lực [1]: **đúng**.
- Dây thấp giúp ra lực, dễ đánh hơn với người mới: **đúng** [1][2].
- Vợt khó vung hơn thì đầu vợt chậm hơn, mức nhỏ [3], và dây thấp cho cầu nhanh hơn một chút [4]: lấy từ vòng duyệt kịch bản, lần này không mở lại.
- Có nói quá không: các câu dùng "dễ", "hơn", k3b chỉ làm đối thủ vội chứ không ăn điểm, k5 có "VẪN PHẢI TẬP" bằng cả lời lẫn chữ. Chỉ còn chữ k1b (lỗi 3).

**Từng cặp khi tắt tiếng**
- k1/k1b: rõ. Cầu ngang gối mà vợt còn sau lưng, vung khi cầu chạm sàn; lần sau vung trúng trên cao.
- k2/k2b: rõ là đưa vợt trễ. Vệt cam đè lên mặt xanh ở k2 khoảng hai giây, không hại ý chính.
- k3/k3b: rõ nhất. một đường vồng bay khoảng 1,5 giây, một đường thẳng bay khoảng nửa giây; góc bên hông giúp thấy ngay.
- k4/k4b: hiểu nhờ hậu quả, xanh bước lên đập hay phải lùi. Độ ngắn, sâu của đường cầu thì khó thấy ở góc này. Đã thử tô cam cú phông ngắn, không rõ hơn mà mất vệt cú đập, nên giữ như cũ.

**Chỗ khác**
- Mở đầu: hiểu được "vợt xịn mà vẫn trễ". Cam vung sau khi cầu rơi, có "-1", rồi quay lại nói "Vợt xịn mà!".
- Bảng cuối: đọc được trên điện thoại, chữ 48 px. Đủ bốn dòng từ giây 57,3, còn 4,4 giây để chụp. Cầu chạm mép khung vàng ở vài khung hình, bỏ qua được.
- Ảnh bìa: vợt và cầu to, gợi đúng chuyện chọn vợt, thu nhỏ vẫn đọc được. Cùng màu nền với `buoi-dau-ra-san` nhưng khác bố cục: một người cận cảnh, không phải hai người đứng.
- Nhãn không che mặt, không đè tiêu đề. Ngoài k2b và k5, không thấy ai bỏ cầu mà không phản ứng.
- `title.md` đúng nội dung; bình luận ghim đã được tách ra file riêng trong lúc tôi duyệt.

Nguồn:
- [1] https://badmintonhq.co.uk/pages/badminton-rackets-buying-guide
- [2] https://centralsports.co.uk/blogs/faq/which-badminton-racket
- [3] https://doi.org/10.1038/s41598-023-37108-x
- [4] https://ojs.ub.uni-konstanz.de/cpa/article/view/5682/5173

## Người dùng cần xem, nghe lại
Tôi không nghe được âm thanh, nhờ bạn nghe:
- Giây 9,5-15: "số U", "U càng nhỏ" có rõ là chữ U không.
- Giây 16-18: "bốn U", và giây 59: "mấy U".
- Giây 32,8: "cho cầu đi dạo" có ra câu đùa không.
- Giây 45,8: "dặn thợ căng thấp thôi" có dễ nghe không.
