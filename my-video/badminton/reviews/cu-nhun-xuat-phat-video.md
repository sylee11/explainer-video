# cu-nhun-xuat-phat: SỬA
Vòng một, xem `video.mp4` (1080x1920, 63,8 giây). `studio check`: đạt cả bốn mục. Kỹ thuật đúng, lời khớp kịch bản, tắt tiếng vẫn phân biệt được bốn kiểu nhún nhờ thanh nhịp. Ba chỗ phải sửa đều là hình và chữ, không phải thu lại giọng.

Các đoạn mã ở lỗi 1 tới 6 đã dựng thử trên bản sao tạm: `check` đạt cả bốn mục, đã xem ảnh. Chưa xuất video bản thử.

## Phải sửa
1. **[k3, giây 39,5-42,4] Lời nói "nhảy cao là còn lơ lửng", hình lại là cú nhún đúng với nhãn "Nhún!".**
   - Bằng chứng: câu "nhảy cao" bắt đầu ở giây 39,5; nhãn "Nhún!" thứ ba hiện từ 40,15 tới 40,75, đúng lúc đó cam nhún thấp rồi chạy ra phông. Hình nói ngược lời: người nghe dễ tưởng đó là cú nhảy cao bị chê, người tắt tiếng thì mất hẳn lời dặn.
   - Sửa: k3 dừng ở 5,6 giây, nối thêm cảnh `join` 3,1 giây. Tổng vẫn 8,7 giây, giữ nguyên giọng.
     - Pha mới, thêm ở cuối `rallies` (số 7): `late("nhay-cao", HIT + 0.6, { hop: { near: [[HIT, { air: 0.42, high: 0.28 }]] } })`
     - k3: `roles: [[0.75, 1.3, "near", "Nhún!", 0, -26], [3.5, 4.1, "near", "Nhún!", 0, -26]]`, `...scene(6, [[0, -0.7], [5.6, 4.9]], WARM)`
     - Góc mới: `const HIGH = [[[2.3, 2.1, 10.6], [0.15, 1.6, 0.8], 46], [[2.3, 2.1, 10.4], [0.15, 1.6, 0.8], 46]];`
     - Cảnh mới ngay sau k3: `{ id: "k3b", join: true, title: "NHẢY CAO|CÒN LƠ LỬNG", ...hint, roles: [[0.4, 2.0, "near", "Còn lơ lửng!"]], ...scene(7, [[0, 1.35], [0.4, 1.58], [1.9, 1.84], [2.4, 2.05], [3.1, 2.6]], HIGH) }`
   - Ảnh thử: hai chân tách khỏi bóng, cầu đang bay qua mà cam còn ở trên không. Góc thấp này thấy khoảng hở rõ hơn góc `SAME`.
2. **[k2c, giây 24,5-26,3] Chữ "ĐÁP BẰNG NỬA BÀN CHÂN TRƯỚC" nhưng hai bàn chân nằm trong vùng TikTok che.**
   - Bằng chứng: ở giây 25,8, mũi chân phải ở y khoảng 1650, mũi chân trái khoảng 1730, giới hạn là 1500. Đây là cảnh duy nhất dạy bàn chân. `check` không báo vì chỉ đo nhãn và điểm rơi.
   - Sửa: đổi `CLOSE` thành `[[[-1.0, 1.0, 0.35], [0.1, 0.8, 3.1], 70], [[-0.95, 0.95, 0.4], [0.1, 0.75, 3.1], 68]]`. Ảnh thử: mũi chân thấp nhất lên khoảng y = 1400, vợt không chạm tiêu đề, mặt vẫn thấy.
3. **[k4b, giây 50,4-53,7] Dòng cam "ĐÚNG NHỊP LÀ ĐÂY" nằm trên hình đang diễn nhún sớm.** Tắt tiếng thì tiêu đề và hình trái nhau hơn ba giây; writer.md cũng dặn hai lời phán trái nhau thì đổi tiêu đề giữa cảnh.
   - k4b: `title: "NHÚN SỚM|ĐỨNG CHỜ: HỎNG"`. k4c: `title: "ĐÚNG NHỊP|ĐÁP LÀ ĐI LIỀN"`.

## Nên sửa
4. **[hook, k1, k4, k4b] Bản sai khác bản đúng tới hai điều: không nhún, và còn buông vợt, đứng thẳng.** Người biết chơi có thể cãi: "trễ vì không thủ thế, đâu phải vì thiếu nhún". Dáng buông vợt không quá lố, người mới vẫn đứng vậy, nhưng làm yếu phép so sánh.
   - Sửa pha 0, 3, 4: số thứ ba của `relax` từ `0.8` xuống `0.4`. Ảnh thử: vợt ở trước bụng, gối gần thẳng, vẫn khác rõ với lúc chùng gối.
5. **[k1, giây 10,5-15,0] Cam đứng nguyên một dáng khoảng 4,5 giây.** Đứng im là nội dung của cảnh, và xanh, cầu, thanh nhịp vẫn chạy, nên không tính là phải sửa. Rút bớt bằng cách vào cảnh sớm hơn, lúc cam vừa hạ người xuống: mốc đầu của `clock` từ `[0, 0.95]` thành `[0, 0.35]`. Đổi lại, cầu mờ lướt dưới thanh nhịp chừng 0,2 giây đầu.
6. **[k1, k2, k2b] Bàn chân ở y khoảng 1535, dưới mốc 1500 một chút.** Đổi điểm nhìn của `SAME` từ `1.75` thành `1.62` ở cả hai góc: chân lên khoảng 1510, thanh nhịp không đè xanh.
7. **[hook2, giây 5,2-5,7; k3, giây 35,0-35,5] Nhãn "Nhún!" còn treo khi cam đã quay người chạy lùi**, dễ hiểu lầm động tác đó là nhún. hook2: `[0.25, 0.8, ...]` và `[3.0, 3.55, ...]`; k3 đã có ở lỗi 1.

## Điểm
| Mục | Điểm | Lý do |
|---|---|---|
| Mở đầu | 5 | Cầu rơi ở giây 1,35, cam với hụt rồi quay nhìn người xem; tắt tiếng vẫn hiểu |
| Giữ chân | 4 | Lời hé "tự soi" được trả ở k4, k4b; k1 đứng hình hơi lâu |
| Giá trị | 4 | Có mốc nhún, bài tập và cách tự soi; phép so sánh còn lẫn dáng đứng (lỗi 4) |
| Lời đọc | 5 | Khớp kịch bản, cụm "nhún" ở k3 và "chân vừa nhún" ở k4c rơi gần đúng lúc nhún. Chưa chấm được phát âm |
| Hình | 3 | Thanh nhịp rất được việc, nhưng k3 diễn ngược lời và k2c giấu bàn chân (lỗi 1, 2) |
| Kết và title | 4 | Ba lỗi tách bạch, trả lời bằng một con số; tiêu đề k4b trái hình (lỗi 3) |

## Đã tra
Xem ngày 24/12/2026.
- **Thời điểm nhún: đúng.** BWF cấp 1, trang 53 [1]: bật thấp ngay trước khi đối thủ đánh, đáp cùng lúc hoặc sau lúc họ chạm cầu. ISBS 2016 [2]: rời sàn 0,014-0,037 giây, đáp 0,117-0,138 giây sau lúc chạm cầu; kết luận của chính bài đó lại ghi đáp khoảng 0,18 giây. Trong phim: chùng gối trước 0,32 giây, rời sàn đúng lúc chạm, đáp sau 0,13 giây.
- **Có nguồn nói khác:** một học viện ở Malaysia [3] dạy đáp đúng lúc đối thủ chạm cầu, tức sớm hơn phim khoảng 0,13 giây (mới đọc đoạn trích, chưa mở cả bài). Mốc này vẫn nằm trong khoảng của BWF. Lời đọc "họ vung vợt tới cầu là nhún" hợp với cả hai cách, không cần đổi.
- **Nới rộng chân, chùng gối, bật thấp, đạp chân ngược hướng: đúng** [1][2]. BWF ghi chân trái đáp trước thì đi sang phải. BWF nói nới rộng chân đế, không nói con số "rộng hơn vai"; phim cũng không nói con số đó.
- **Đáp bằng nửa bàn chân trước:** đoạn BWF về nhún không nhắc tới. Review kịch bản dựa vào SP x SPORT; lần này không đọc lại được bài đó.
- **Cùng một quả cầu: đúng.** So đường cầu pha 0 và pha 1 từ giây 0 tới 2,34, lệch nhiều nhất 4,4 cm, mắt không thấy.
- **Thanh nhịp:** hiểu được. Chưa có nhãn lúc đầu, nhưng "HỌ ĐÁNH", "NHÚN" và màu đỏ, xanh lá hiện đúng lúc cần. Ở cỡ điện thoại, cú nhún thấp khó thấy bằng mắt nên thanh này gánh phần lớn việc phân biệt; nên giữ.
- **Vệt cầu đè tiêu đề, mặt bị che:** không thấy. Ở giây 9,4 quả cầu sát dưới chữ "NÀO?" nhưng không đè.
- **Ảnh bìa:** đọc được khi thu nhỏ, màu sân mới, không có vệt cầu. Không nhìn ra cú nhún, chỉ thấy với hụt, và dáng gần giống bìa `5-loi-phong-cau`. Chữ "THIẾU CÚ NHÚN" gánh được nên không bắt sửa; đã thử cận cảnh cam đang nhún, chân bị cắt và trông kém hơn.

Nguồn:
- [1] https://badminton.lv/faili/bwf_coach_education_coaches_manual_l1-2nd-edition-midres.pdf
- [2] https://ojs.ub.uni-konstanz.de/cpa/article/view/6891/6187
- [3] https://stbadmintonacademy.my/?p=101997 hoặc https://stbadmintonacademy.my/?p=102008 (kết quả tìm kiếm không ghi câu trích thuộc bài nào)

## Người dùng cần xem, nghe lại
- Nghe chữ "nhún" ở giây 37,5: có tách ra như đang tự nhắc mình không?
- Nghe "chùng gối" (23,8), "lơ lửng" (39,5), "đáp cái là đi liền" (55,9).
- Xem k2c sau khi sửa trên điện thoại thật: có nhận ra gót nhấc lên không? Người que không có hình bàn chân rõ.
- Bài tập nói nhỏ "nhún" và con số mười quả vẫn là mẹo tự soạn, cần bạn thử ở sân.
