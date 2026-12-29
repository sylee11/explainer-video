# 4-pha-hay-cai-nhau: SỬA
Vòng một, xem `video.mp4` (66,7 giây). `studio check`: đạt cả bốn mục. Năm lời phán đều đúng luật, lời khớp kịch bản. Hai cảnh phán có hình chưa chứng minh được lời, và ảnh bìa dễ hiểu nhầm. Chỉ sửa hình, không phải thu lại giọng.

Mọi đoạn mã dưới đây đã dựng thử trên bản sao tạm, `check` đạt cả hai khổ, ảnh chụp đúng ý. File phim thật chưa đổi.

## Phải sửa
1. **[k3b, giây 41,9-43,0] "CHẠM BÊN MÌNH" nhưng hình trông như chạm bên sân họ.** Đây là điều kiện quyết định của cả pha ba.
   - Bằng chứng: lúc chạm, cầu ở z = 0,13, tức bên sân cam thật, nhưng chỉ cách mặt lưới 13 cm. Máy nhìn chéo nên quả cầu nằm bên trái cột lưới xa, là mốc duy nhất để so. Người biết chơi sẽ cãi lại "chạm qua lưới rồi". k3 (giây 35,5) cũng vậy, nhưng cảnh đó là câu hỏi nên chấp nhận được.
   - Sửa: đặt máy đúng mặt phẳng lưới, để lưới thành một vạch đứng:
     ```js
     const TOUCH = [[[-4.2, 2.15, 0.0], [0.2, 2.2, 0.0], 50], [[-4.0, 2.15, 0.0], [0.2, 2.15, 0.0], 48]];
     ```
     Bản thử thấy rõ thứ tự: cầu chạm vợt bên phải vạch, rồi vợt mới qua trái và nằm cao hơn mép lưới.
2. **[k1c, giây 17,2-21,2] Cầu như rơi trúng chân xanh mà xanh đứng nhìn.**
   - Bằng chứng: từ 17,2 đến 19,7 xanh gần như giữ nguyên thế thủ. Giây 19,7-20,2 cầu khuất sau đầu và thân xanh, rồi hiện ra sát hông. Thật ra cầu rơi cách chỗ xanh vung khoảng 2 mét, do góc máy làm chồng lên nhau. Chữ "KHÔNG LỖI" còn che chân xanh. Cảnh này phải cho thấy "qua lưới, rơi trong sân" mà lại không thấy rõ.
   - Sửa góc máy sang bên kia, dời chữ, cho xanh chạy lên sớm hơn:
     ```js
     const BEHIND_FAR = [[[3.6, 3.4, -9.7], [0.0, 1.8, 0], 51], [[3.5, 3.3, -9.4], [0.05, 1.6, -0.4], 51]];
     // pha 2, far:
     far: [[-1.6, -0.3, -4.2], [1.15, -0.1, -4.2], [1.75, 0.0, -3.75], [3.9, 0.0, -2.8], [6.6, -0.3, -2.7]]
     // k1c:
     labels: { side: 0, point: [-40, 200] }
     ```
     Bản thử: cầu, vòng đáp và xanh tách hẳn nhau, thấy xanh vươn tới mà thiếu tầm.
3. **[Ảnh bìa] Vệt cầu trông như cây gậy cắm vào quả cầu.**
   - Bằng chứng: thanh cam đặc, đầu tròn, viền đen, to hơn cả cán vợt thật. Thu còn 200 px thì nổi nhất là "cái búa", không phải vợt chạm lưới.
   - Sửa: thêm `quiet: true` vào `cover`. Bản thử mất thanh cam, còn vệt vung mờ dẫn mắt xuống chỗ vợt chạm lưới; các phần khác giữ nguyên.

## Nên sửa
4. **[k4 giây 47,1; k4b giây 54,1] Tiêu đề nói đáp án trước khi việc xảy ra.** Đây là đáp án người xem chờ từ giây đầu. "QUẸT LƯỚI: LỖI" hiện trước cú quẹt 2 giây và trước chữ "lỗi!" trong lời 4 giây. "KHÔNG LỖI" ở k4b hiện trước lúc vợt chạm lưới khoảng 1,9 giây, khi lời còn đang hỏi.
   - k4: thay `title` bằng `titles: [[0, "SỐ BỐN|CẦU CÒN BAY"], [4.0, "CẦU CÒN BAY|QUẸT LƯỚI: LỖI"]]`.
   - k4b và k4c: `"CẦU CHẠM ĐẤT RỒI|MỚI QUẸT LƯỚI"`. k4d giữ "KHÔNG LỖI", vừa khớp câu "Điểm của bạn!".
5. **[k1, giây 11,2-11,8] Nhãn "Cốc!" nằm cạnh xanh, đuôi chỉ vào lưới trống.** Màu cam giúp đoán được, nhưng lướt nhanh dễ tưởng xanh nói hoặc cầu trúng lưới. Đổi `330, 60` thành `-170, -60`: nhãn nằm bên trái đầu vợt cam, không che cầu hay xanh.
6. **[k2c, giây 33,3-34,3] Vệt cầu đè lên dòng "NÉ LÀ ĂN ĐIỂM".** Chữ vẫn đọc được nhưng trông như bị gạch.
   - `const DODGE = [[[-3.2, 3.6, 13.4], [-0.1, 1.5, 5.2], 51], [[-3.0, 3.5, 13.0], [-0.1, 1.3, 5.4], 52]];`
   - Đừng chỉ nâng điểm nhìn mà giữ độ rộng cũ: đã thử, điểm rơi xuống quá vùng an toàn và `check` báo lỗi.

## Điểm
| Mục | Điểm | Lý do |
|---|---|---|
| Mở đầu | 4 | Tắt tiếng vẫn thấy vợt quẹt, lưới rung, hai bên cãi. Cú quẹt đến sớm, trước lời khoảng 0,7 giây |
| Giữ chân | 4 | Hé số bốn và có trả; tiêu đề k4 lộ đáp án sớm (lỗi 4) |
| Giá trị | 5 | Mỗi pha có lời phán kèm điều kiện, câu "hỏi chạm lúc nào" dùng được ngay |
| Lời đọc | 5 | Khớp kịch bản, câu ngắn. Chưa chấm được cách phát âm |
| Hình | 3 | Hai cảnh phán chưa thấy rõ bằng chứng (lỗi 1, 2) |
| Kết và title | 3 | Danh sách đủ đáp án, title đúng; ảnh bìa dễ hiểu nhầm (lỗi 3) |

## Đã tra
**Luật** (xem ngày 24/12/2026). Đọc bản BWF 5/2023 [1] và bản hiệu lực 4/1/2027 [2]; trang [2] ghi trước ngày đó dùng luật 2025. Hai bản cùng nội dung ở các điều dưới đây và là một bộ luật, nên tính là một nguồn.
- Trúng khung, không lỗi: **đúng**. Đầu vợt là một phần của vợt (4.1); cầu chạm đầu vợt và mặt dây trong một cú không phải lỗi (13.3.7).
- Trúng người hoặc áo, lỗi của người bị trúng: **đúng**. 13.3.4 không trừ trường hợp đứng ngoài sân.
- Vợt theo đà qua lưới, không lỗi: **đúng**. 13.4.2 đòi điểm chạm đầu tiên ở bên sân mình; 13.4.4 cấm cản đối thủ. Lời đọc có đủ hai điều kiện.
- Quẹt lưới khi cầu còn bay, lỗi: **đúng**, 13.4.1.
- Quẹt lưới sau khi cầu chạm đất, không lỗi: **đúng**. Cầu chạm mặt sân là hết trong cuộc (15.2), mà 13.4 chỉ áp dụng khi cầu trong cuộc.

**Hình có cho thấy điều gây cãi trước lời phán không**
- Khung vợt: có. k1 thấy được, k1b giây 15,9-16,1 rất rõ cầu chạm mép trên của khung.
- Trúng ngực: có, giây 24,85. Cam đứng ngoài vạch cuối rõ ràng.
- Vợt qua lưới: thấy vợt qua, nhưng chưa rõ chạm cầu bên nào (lỗi 1).
- Quẹt lưới: phân biệt được. Hook và k4 có cầu lơ lửng khi lưới rung. k4c có cầu nằm đất và "+1" trước, khoảng giây 56 lưới mới rung.

**Chỗ khác**
- Đứng đờ: ở k2b cam đứng một dáng khoảng 3,6 giây, nhưng cầu vẫn bay chậm tới người và cam quay nhìn người xem ở cuối, hợp với ý "Ngoài mà!", nên bỏ qua. Nặng nhất là xanh ở k1c (lỗi 2).
- Mặt: không cảnh cãi nhau nào bị vợt hay nhãn che mặt.
- Ảnh bìa khác các bìa trước: cận lưới, có vạch va chạm, chưa bìa nào dùng. Hai dòng chữ đọc được ở 200 px.
- `title.md` đúng nội dung; phần bình luận ghim đang nằm chung trong file, nhớ tách ra trước khi dán phần mô tả.

Nguồn:
- [1] https://cob.org/wp-content/uploads/Section-4.1-Laws-of-Badminton-29-May-2023-V2.1.pdf
- [2] https://worldbadminton.com/rules

## Người dùng cần xem, nghe lại
Tôi không nghe được âm thanh, nhờ bạn nghe:
- Giây 10,4: "cái cốc" có ra tiếng va chạm không, hay nghe thành cái cốc uống nước.
- Giây 0-3: "dữ thần" và "quẹt" có rõ không.
- Giây 45,6-48,9: "Còn lỡ quẹt lưới?" sang "Thì tới số bốn!" có liền mạch không.
- Giây 58,4-61: "hỏi chạm lúc nào!" có được nhấn không, vì đây là câu cần nhớ nhất.
