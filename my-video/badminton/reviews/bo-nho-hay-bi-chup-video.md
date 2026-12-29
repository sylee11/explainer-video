# bo-nho-hay-bi-chup: SỬA
Vòng một, video 59,7 giây. `studio check`: ĐẠT cả bốn mục. Kỹ thuật, lời và cú chụp đều ổn, không phải đổi lời câu nào. Ba lỗi phải sửa đều nằm ở hình. Đã dựng thử toàn bộ cách sửa dưới đây trên bản sao: `check` đạt cả hai khổ, độ dài video không đổi.

## Phải sửa
1. **[k1b 14,3-19,9 so với k1; k2b so với k2] Cặp sai/đúng khác nhau hai điều: người xanh ở bản đúng đứng xa lưới hơn.**
   - Đo bằng `lib/rally.js`, lúc cam chạm cầu xanh cách lưới 1,80 m ở k1 nhưng 2,17 m ở k1b. Lúc cầu qua lưới là khoảng 1,3 m so với 1,9 m. Cặp k2/k2b cũng vậy: lúc giây 1,0 của pha, 1,97 m so với 2,17 m.
   - Nhìn thấy được: giây 10,9 xanh đứng trọn trong khung, giây 15,8 chỉ còn nửa người ở mép trái. Người biết chơi cãi được: "không chụp vì nó lên chậm, đâu phải vì cầu sát lưới".
   - Sửa: cho hai bản đứng giống nhau tới lúc cam chạm cầu, sau đó xanh mới lao lên chụp. Pha 0: `far: [...farA, [1.0, 0.28, -2.17], [3.2, 0.1, -1.4], ...]`. Pha 2: `far: [...farB, [1.0, -0.18, -2.17], [3.5, -0.5, -1.4], ...]`. Đã thử: lúc giây 1,0 hai bản trùng nhau, chân không trượt, cú chụp ở hook và k1 vẫn đúng chỗ.
2. **[k2b, 27,7-28,3] Cách sửa của lỗi 2 bị cắt trước khi thấy có tác dụng.**
   - Nhãn "Sát mép" chỉ hiện khoảng 0,6 giây. Cầu vừa rơi dưới mép lưới, ngang tầm vợt xanh, thì hết cảnh. Tắt tiếng thì không biết xanh có chụp được không, trong khi k2 cho thấy trọn cú chụp.
   - Sửa clock, giữ nguyên độ dài: `[[0, 0.1], [1.6, 0.97], [1.95, 1.08], [2.45, 1.45], [3.65, 1.93]]`, nhãn `[1.4, 2.4, "near", "Đón cao"]`. Đã thử: nhãn "Sát mép" hiện khoảng 1,2 giây, thấy xanh phải hạ vợt xuống thấp đỡ cầu. Lúc cam chạm cầu vẫn sát chữ "chạm cầu".
3. **[k4s, 47,2-47,8] Cầu bay đè lên mặt rồi ngang thân người xanh, mà xanh đứng im.**
   - Giây 47,35 cầu che đúng mặt, giây 47,5 cầu ở ngang ngực, rồi "HỎNG!" hiện lên: trông như cầu trúng người. Không chỉ do góc máy: lúc cầu qua cạnh xanh nó chỉ cách đầu khoảng 0,6 m, cao 2,0 m, vừa tầm vợt, nên người biết chơi sẽ hỏi sao không đỡ.
   - Tiêu đề vẫn là "SÂN ĐÔNG? / TẬP NỬA LƯỚI", nên tắt tiếng thì không có câu nào nói vì sao hỏng. "HỎNG!" còn che nửa vòng đánh dấu vạch.
   - Sửa: cho xanh nhích lên gần lưới, cầu bay qua trên đầu rồi rơi sau lưng: `far: [..., [2.75, 1.6, -1.5], [3.3, 1.8, -1.35], [6, 1.8, -1.35]]`. Tiêu đề k4s: "QUÁ VẠCH TRƯỚC / LÀ HỎNG". `labels.point: [-110, 310]`, nhãn vạch lệch `[200, 105]`. Đã thử: cầu tách hẳn khỏi mặt và thân, giữ nguyên góc máy.

## Nên sửa
4. **[k3, 32,8-34,5] Nhãn "Vợt giơ sẵn" che đúng đầu vợt đang giơ**, là thứ cần nhìn nhất của lỗi 3. Vợt chỉ lộ ra sau khi nhãn tắt. Sửa: thêm `0, -80` vào nhãn để nó nằm trên đầu vợt. Đã thử, thấy trọn vợt.
5. **[k3b, 41,6-42,35] "+1" chỉ hiện khoảng 0,7 giây** trước vạch chuyển cảnh. Cách sửa (đẩy sâu) đã thấy rõ từ giây 39,6 nên không tính là phải sửa. Sửa: clock `[3.3, 2.35], [4.4, 3.55], [5.6, 4.4]`, vòng "Trống" tắt ở 4.38, máy tới góc sau ở 3.8. Cầu rơi trùng chữ "ra cuối sân", "+1" được khoảng 1 giây.
6. **[13,4; 24,3; 36,4] "-1" đè lên bàn chân, ống chân cam ở cả ba lỗi**, không chỉ lỗi 2 và 3. Sửa `labels.point`: k1 `[-330, 215]`, k2 `[-320, 215]`, k3 `[310, 215]`. Đã thử, cả ba tách khỏi chân.

## Điểm
| Mục | Điểm | Lý do |
|---|---|---|
| Mở đầu | 5 | Xanh chụp ở giây 0,9, cầu rơi giây 1,35, "-1" ngay sau; chiếu lại chậm cho thấy cầu hở bao nhiêu |
| Giữ chân | 4 | Lời hé lỗi cuối có trả ở k3; ba cặp cùng khuôn nhưng đổi góc máy và kết quả, chưa cần bỏ cảnh nào |
| Giá trị | 4 | Ba cách sửa và bài tập làm được ngay, có điều kiện độ cao và lời dặn chặn nhẹ |
| Lời đọc | 5 | Đúng kịch bản, ngắn, giống người chơi nói |
| Hình | 3 | Cặp so sánh chưa công bằng, k2b cắt sớm, cầu đè mặt ở k4s (lỗi 1, 2, 3) |
| Kết và title | 5 | Danh sách khớp ba lỗi, câu hỏi dễ trả lời, title.md và bình luận ghim đúng nội dung |

## Đã tra
Xem ngày 24/12/2026.
- **Lời và chữ:** `lines.md` khớp kịch bản, không thiếu ý, không đổi nghĩa.
- **Bỏ nhỏ sát lưới:** đúng. Special Olympics, trang file 47 [1]: bỏ nhỏ đi sát mép trên lưới hết mức có thể, dùng khi cầu đã dưới mép lưới, để ép đối thủ nâng cầu. Badminton House [2]: cầu bổng thường do dùng lực thừa; nên qua mép lưới 3-6 cm. Cầu trong video qua trên mép khoảng 12-16 cm, cao hơn mức đó nhưng hình vẫn đọc là sát mép.
- **Đón sớm; trễ thì nâng cao; đẩy sâu:** đúng. [1] trang 47: cầu vừa dưới mép lưới thì nâng tấn công, vừa đủ qua vợt đối thủ; cầu rơi sâu thì có thể phải nâng phòng thủ, cao hơn. [2]: tới trễ thì phải múc từ dưới lên. [3]: đối thủ chực sẵn trên lưới thì đẩy phẳng hoặc nâng ra cuối sân. [2] và [3] cùng một trang, không tính là hai nguồn độc lập.
- **Độ cao chạm cầu:** cam đón ở 1,06 m (k2b) so với 0,67 m (k2), thấy rõ khác nhau. Ở k3b cầu bay cao hơn đầu vợt xanh khoảng 0,9 m.
- **Luật ở lưới:** đúng. Điều 13.4 [4]: chạm lưới là lỗi; vợt chỉ được theo cầu qua lưới khi đã chạm cầu bên sân mình. Đo được: xanh chạm cầu cách lưới 0,4-0,6 m bên sân mình, đầu vợt dừng cách mặt lưới ít nhất 11 cm.
- **Cú chụp và cú chặn:** vợt chạm đúng cầu, chân trụ yên (trượt tối đa 0,14 m/s, ngưỡng 0,35), cú chặn gần như không vung và cầu rơi lệch khỏi người cam.
- **Độ cao cầu trên mép lưới:** ở cỡ điện thoại thấy ngay bổng (2,6 m), hở chút xíu (1,95 m) và sát mép (1,65-1,7 m) khác nhau. Cột đo đỏ tự hiểu được; cột xanh "Sát mép" quá ngắn nên trông như chữ H, nhưng nhãn và màu đủ nói thay. Nhiều nhất hai nhãn cùng lúc, không rối.
- **Không thấy** vệt cầu đè tiêu đề, người đứng đờ quá 3 giây, hay tiêu đề lộ đáp án được hé.
- **Ảnh bìa:** thu còn 190 px vẫn đọc được chữ và hiểu là bị chụp trên lưới. Cùng màu với `chon-vot-dau-tien`, cùng cận lưới với `4-pha-hay-cai-nhau`, nhưng khác chữ, khác thế người, có hai người hai bên lưới nên không lẫn.
- **Chưa xác minh lại được:** giáo trình BWF cấp 1 mà kịch bản dẫn (badminton.lv không kết nối được, thử ba lần). Thay bằng nguồn [1].

Nguồn:
- [1] Special Olympics, Badminton Coaching Guide 2026: https://media.specialolympics.org/resources/sports-essentials/coaching-guides/Sports-Essentials-Badminton-Coaching-Guide-2026-EN.pdf
- [2] https://badmintonhouse.ca/blogs/news/badminton-net-shots-technique
- [3] https://badmintonhouse.ca/blogs/news/badminton-net-play-shot-selection
- [4] Bản luật chép lại: https://worldbadminton.com/rules

## Người dùng cần xem, nghe lại
Người duyệt không nghe được âm thanh.
- Nghe giây 9,7 "Một: hất tay", 20,0 "Hai: đón trễ", 31,0 "Ba: họ áp sát lưới": chỗ ngắt sau số có tự nhiên không.
- Nghe giây 22,0-24,5 "phải múc lên, lại bổng" và 46,9 "Quá vạch giao cầu trước là hỏng": có rõ từng chữ không.
- Sân bạn nói "chụp", "gõ" hay "vồ"; "vạch giao cầu trước" hay "vạch giao cầu ngắn"?
