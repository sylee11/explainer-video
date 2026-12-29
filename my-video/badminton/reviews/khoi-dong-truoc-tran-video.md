# khoi-dong-truoc-tran: SỬA
Vòng một. `studio check`: ĐẠT cả bốn mục. Dài 62,2 giây. Phần sức khoẻ đúng và rõ, bốn bước đi từ nhẹ tới mạnh. Chỉ vướng đoạn "Sân đông?": không ra chạy, và hình ngược với lời.

## Phải sửa
1. **[k1-cho, 18,6-22,2 giây] "Chạy tại chỗ, lúc chờ lượt" nhưng hình là người trên sân chạy, người chờ ngồi yên.**
   - Bằng chứng: chụp dày 18,65-22,1 giây. Cam và Vàng vẫn đứng giữa sân. Ba người ngồi ghế nói "Tụi mình chờ nè!". Tắt tiếng thì hiểu là bốn người chiếm sân, bắt người khác chờ, đúng điều kịch bản muốn tránh.
   - Từ khoảng 20 giây, hai chân giữ gần nguyên một thế, người chỉ lắc nhẹ sang hai bên. Nhãn ghi "Chạy tại chỗ!" mà không thấy chạy. Lý do: mỗi bước dưới 7 cm bị máy dựng bỏ qua, nên lắc ngang ±0,12 m hầu như không nhấc chân.
   - Sửa bằng tuỳ chọn đã có, đã dựng thử và `check` đạt cả hai khổ: đưa Cam và Vàng ra ngoài biên, cạnh ghế chờ; nhích tới lui theo hướng chạy ±0,2 m, mỗi nhịp 0,4 giây; máy nhìn ngang để thấy hai chân đổi nhau. Ghế, nhãn và lời giữ nguyên. Không cần thêm tuỳ chọn máy dựng.
   - Thêm một pha cầu riêng cho cảnh này:
     ```js
     const spot = (x, z, d) => [[-1.6, x, z], ...Array.from({ length: 24 }, (_, i) => [1.6 + d + i * 0.4, x, z + (i % 2 ? 0.2 : -0.2)])];
     { id: "cho-luot", duration: 9, out: true, pace: 0.2, relax: { near: EASY, near2: EASY, far: [[1.2, 40]], far2: LOOSE },
       shots: [{ who: "far", t: 0, kind: "lift", side: 1, at: [1.3, -5.0], apex: 3.6, name: "x", key: true }, { t: 1.5, land: [4.3, 8.1] }],
       near: spot(-4.0, 1.1, 0), near2: spot(-4.0, 2.7, 0.2), far: still(1.3, -5), far2: still(-1.0, -5.4) }
     const QUEUE = [[[2.6, 3.0, 4.6], [-3.9, 1.6, 0.9], 58], [[2.4, 2.9, 4.5], [-3.9, 1.6, 0.9], 58]];
     ```
     Cảnh `k1-cho` trỏ tới pha này, đồng hồ `[[0, 2.8], [3.6, 6.4]]`.

## Nên sửa
2. **[k1 tới k4] Tắt tiếng không biết đây là bước mấy trong bốn bước.** Lời có "Một, Hai, Ba, Bốn", còn trên hình số thứ tự chỉ hiện ở cảnh kết (56 giây). Thêm `stepWord: "BƯỚC"` ở cấp video và `step: 1..4, plain: true` cho k1, k1-cho, k2, k3, k4, k4-manh. Đã dựng thử: thanh "BƯỚC 1" nằm trên tiêu đề, không đè gì.
3. **[outro, 56 giây] Cam vừa đi nghỉ vì đau, cắt cái là chạy lại.** Nhãn "Chưa khởi động" mất và không có gì báo đã sang buổi khác, nên tắt tiếng có thể hiểu là nghỉ một chút rồi chạy tiếp. Thêm nhãn Cam `[0.2, 1.6, "near", "Buổi sau nè!", -135, 0]`, khớp lời "buổi tới làm thử". Đã dựng thử, `check` đạt cả hai khổ. Giữ nhãn lâu hơn hoặc không lệch trái thì đè người xanh.
4. **[thumbnail] Vợt và hai chân Vàng nằm đúng sau chữ STICKMAN BADMINTON.** Chữ kênh khó đọc ở đoạn "MAN BAD". Dùng một pha riêng cho ảnh bìa, Vàng đứng `[0.3, 4.7]` thay vì `[1.1, 4.3]`: chân ra khỏi chữ, chỉ còn vợt chạm chữ cuối. Đã dựng thử.

## Điểm
| Mục | Điểm | Lý do |
|---|---|---|
| Mở đầu | 5 | Cú đập và cầu ngoài vạch xong trong khoảng 1,1 giây, tắt tiếng vẫn hiểu. Tua ngược rõ |
| Giữ chân | 4 | Trò hối vô trận nối các bước và có cú lật; thiếu số bước trên hình (lỗi 2) |
| Giá trị | 4 | Bốn bước làm được ngay, có câu giới hạn; cách làm khi sân đông chưa thấy được bằng hình |
| Lời đọc | 5 | Khớp kịch bản, câu ngắn, tự nhiên |
| Hình | 3 | Cảnh chạy tại chỗ ngược lời (lỗi 1); các cảnh khác diễn đúng |
| Kết và title | 4 | Danh sách khớp, câu hỏi dễ trả lời, title đúng; chỗ nối từ cảnh đau chưa rõ (lỗi 3) |

## Đã tra
- **Sức khoẻ: đạt.** Lời và chữ chỉ nói "giảm nguy cơ, không phải bùa". "Thấy đau là dừng liền" có đủ lời, tiêu đề (hiện gần 5 giây), nhãn và hành động: Cam không vung, rồi đi ra. MedlinePlus ghi "If you feel pain, stop right away" và khuyên tập chậm vài phút đầu ([trang](https://medlineplus.gov/ency/patientinstructions/000859.htm), xem lại 24/12/2026). Babolat cũng để đập sau cùng ([trang](https://www.babolat.com/us/news-articles-blog-badminton-warm-up/badminton-warm-up.html), xem lại 24/12/2026). Phần BWF dựa vào lần tra ở vòng kịch bản, lần này không mở lại. "Chạy tại chỗ" không có trong hai trang vừa xem; đây là cách thay cho sân đông, không thấy gì hại.
- **k1, đoạn chạy lên và chạy lùi (13,8-18,4 giây): đạt.** Hai chân đổi nhau, mặt luôn hướng lưới, không thấy trượt; `check` cũng đạt.
- **k4: khác nhau rõ.** Nửa sức bay cầu vồng 0,95 giây, rơi gần; mạnh dần bay thẳng 0,44 giây, rơi sâu hơn. Động tác vung giống nhau, nhưng đường cầu và nhãn đủ phân biệt.
- **k6: không hiểu nhầm là khởi động xong vẫn đau**, nhờ góc máy của hook, chữ "như lúc đầu" và nhãn "Chưa khởi động". Chỉ chỗ nối sang outro cần thêm nhãn.
- **Outro nền chạy khởi động: tốt hơn phông như kịch bản.** Đúng với "buổi tới làm thử", và để Vàng tự hô "Khởi động đi!". Nên giữ.
- **Trò hối vô trận: có cú lật**, vui nhẹ. Vàng hối ba lần, k5 Cam trả lại đúng câu đó, Vàng "Ủa, ấm rồi nè!", rồi cuối cùng chính Vàng hô khởi động.
- **Ôm vai: hiểu được nhờ nhãn và lời.** Tay trái duỗi ngang qua ngực, bàn tay vượt quá vai phải, nên nhìn riêng thì hơi giống chỉ sang bên. Không cần thêm động tác mới.
- Luôn đủ 2-2. Không thấy cầu đè tiêu đề, mặt bị che, hay nhân vật chính đứng cứng quá 3 giây. Chữ "GIẢM NGUY CƠ / KHÔNG PHẢI BÙA" hiện khoảng 2,5 giây. Tiêu đề không lộ sớm đáp án nào được hé.
- Thumbnail khác `cu-nhun-xuat-phat` dù cùng màu: nhìn chính diện, hai người, vợt giơ cao, không thấy lưới. Thu còn 210 px vẫn đọc được chữ và thấy cú đập.

## Người dùng cần xem, nghe lại
Người duyệt không nghe được âm thanh.
- 0-5 giây: "cái vai đòi về" có ra giọng đùa không.
- 6,5-13,7 giây: "vô trận luôn đi! Khoan, bốn bước đã" có nghe ra hai người nói không.
- 35-41 giây: "Bốn, món khoái nhất: đập!" có ngắt đúng, và cú chạm cầu có khớp tiếng không.
- 48-56 giây: "đừng ráng", "không phải bùa" có rõ không.
- Sau khi sửa: xem lại 18,6-22,2 giây ở tốc độ thật, hai người chạy có tự nhiên không.
