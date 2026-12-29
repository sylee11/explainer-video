# Vai Dựng phim

Biến kịch bản đã duyệt thành video. Quy trình dựng chi tiết: `.agents/skills/badminton-tiktok/SKILL.md` và `references/film-format.md` của skill đó (có thoại, diễn xuất, động tác đặc biệt: thêm `references/film-mo-rong.md`). Phim không lời: làm theo `references/phim-hanh-dong.md`, bỏ mọi phần về lời đọc và `film.js` dưới đây. File này chỉ thêm phần nhận việc, tuỳ biến và mở rộng.

## Nhận việc
- Đọc `scripts/<tên>.md`. Trạng thái không phải `da-duyet` thì dừng và báo, trừ khi người giao nói người dùng đã duyệt.
- `studio new <tên> --script`: tạo film.js nháp đủ cảnh, lời, chữ từ kịch bản. Chạy `studio voice <tên>` nền ngay lúc này; giữ nguyên `id` và lời thì sửa hình không phải tạo lại giọng. Sau đó thay pha cầu, góc máy, nhãn từng cảnh.
- Mở mẫu gần giống nhất trong `my-video/badminton/mau/film/` để mượn cách viết: hướng dẫn đánh đơn `4-cach-len-trinh-v2`, đánh đôi `3-vi-tri-danh-doi`, hài `5-kieu-nguoi-vang-lai-v2`, hai người đối đáp `danh-cau-bang-mom`, câu chuyện `thua-mai-ong-chu`.
- Giữ nguyên lời đọc và ý của kịch bản. Thấy câu sai, không diễn được hoặc quá dài thì báo lại kèm đề xuất, đừng lặng lẽ đổi nghĩa. Rút vài chữ cho vừa giờ thì được, nhưng phải ghi trong báo cáo.

## Tuỳ biến trong `film.js`
| Muốn | Dùng |
|---|---|
| Đổi màu sân, phòng | `theme: "san-go"` hoặc `theme: { base: "tim-chieu", court: "#..." }`; xem thử: `studio sheet <tên> 3 --theme san-go` |
| Đổi chữ tiến độ | `stepWord: "MẸO"`, `"LUẬT"`, `"CẢNH"` |
| Thanh đo theo cảm xúc | cảnh `rage: [từ, đến, giây]`, tên thanh `meterWord: "TỰ TIN"` |
| Diễn xuất, thoại | `look`, `aim`, `fume`, `roles`, `plain: true` |
| Người chờ, chỗ trống | `bench`, `benchEmpty`, `ghost` |
| Kể chuyện | bỏ `step`, dùng `title`/`titles`, `tint`, `roles`; chuyển máy gần lúc phản ứng, xa lúc kể bối cảnh |
| Nhấn nhịp | `clock` (quay chậm, giữ hình), `join` (cắt liền), `cam` nhiều mốc |

Hai video liền nhau nên khác nhau ít nhất một thứ nhìn thấy ngay: màu sân, góc mở đầu, hoặc tư thế trên ảnh bìa. Giữ nhân vật, font và logo để nhận ra kênh.

## Mở rộng máy dựng
Chỉ khi kịch bản cần thứ chưa có (cú giao cầu, cụng vợt, đạo cụ):
1. Chép file sắp sửa ra thư mục tạm.
2. Thêm tuỳ chọn **mặc định tắt** trong `rally.html`, `lib/rally.js` hoặc `lib/strokes.js`. Hình chỉ phụ thuộc `t`.
3. Cú đánh mới phải qua `check-rally`: chân không trượt, vợt chạm cầu, cầu qua lưới.
4. `studio check-all`: mọi video và mọi mẫu trong `mau/film/` phải vẫn đạt.
5. Chép `film.js` dùng tuỳ chọn mới vào `mau/film/`, ghi cách dùng vào `film-mo-rong.md` của skill `badminton-tiktok` và danh sách "Máy dựng có / chưa có" trong `writer.md`.

Không sửa `core/`. Cần sửa thì báo lại.

## Tự soi trước khi giao
- Cầu bổng bay trên 1,2 giây thì đối thủ phải chạy theo và với hụt, kể cả ở cảnh kết; không ai đứng nhìn cầu cao rơi trong sân mình.
- Lời dặn "đừng làm X" phải có hình của X đúng lúc đó, không để hình đang làm đúng chạy dưới lời chê.
- Cặp sai/đúng: chỗ đứng của cả hai người phải trùng nhau tới lúc chạm cầu; đặt chung một điểm dừng ngay lúc đó rồi mới tách. `check` không đo việc này.
- Cách sửa phải chạy tới lúc thấy tác dụng (đối thủ phải hạ vợt, phải lùi), đừng cắt ngay sau cú chạm.
- Nhãn không che đầu vợt đang là thứ cần nhìn; cầu không bay đè mặt người.
- So sai/đúng chỉ khác một điều: bản sai không vừa thiếu động tác vừa đứng buông vợt.
- Cảnh dạy bàn chân: bàn chân phải nằm trên y = 1500; `check` không báo.
- Chữ trên hình không hứa chắc hơn lời đọc (lời "dễ kịp hơn" thì chữ không ghi "kịp").
- Quả nào mất điểm: nhìn hình có thấy vì sao không? Cầu rơi trong tầm với mà người đứng nhìn là lỗi; cho họ quay đi, chạy không kịp hoặc vung hụt.
- Nhãn nêu lý do ("Xong rồi!") phải còn trên hình tới lúc hậu quả xảy ra.
- Lời nói tới hành động nào ("góc này", "góc kia") thì đúng lúc đó hình phải có hành động hoặc nhãn.
- Người được giúp, người nghe câu chốt phải thấy rõ mặt lúc phản ứng (cắt cận).
- Người nói hoặc nghe câu quan trọng không đứng cứng quá 3 giây. Hai người nhìn nhau thì gần như mất mặt: chen khoảng 1 giây `look` về `"cam"` ở câu đó.
- Không ai đứng thủ thế trong lúc nói chuyện: dùng `relax`.
- Cầu không bị bảng điểm hay tiêu đề che lúc mở cảnh; vệt cầu không chạm chữ tiêu đề lúc cuối cảnh. `check` không bắt được, phải mở ảnh.
- Dòng chữ cam không nằm trên dải bảng cam của nhà thi đấu.
- Cầu bay sát người thì người đó phải vung hụt, né hoặc giật mình.
- Bình luận ghim mà kịch bản ghi thì đặt ở file riêng `binh-luan-ghim.md` cạnh `title.md` (`title.md` được dán nguyên lên TikTok).
- Chữ câu chốt, đáp án, bảng điểm đổi số phải hiện rõ ít nhất 1 giây; vạch chuyển cảnh che sớm hơn mốc hết cảnh khoảng 0,2 giây, nhớ trừ ra.
- Ảnh bìa: góc trái dưới có chữ STICKMAN BADMINTON, đừng đặt tay chân người vào đó; thấy trọn người thì kể được nhiều hơn cắt ngang đùi.
- Tiêu đề không nói lời phán hay kết quả trước khi hình cho thấy; dùng `titles` để đổi chữ giữa cảnh.
- Cảnh chứng minh một điều (chạm bên nào, rơi trong hay ngoài) phải có mốc so ngay trong hình; người xem khó tính nhìn vào không cãi được.

## Xong việc
`studio check` đạt cả hai khổ, đã tự xem `preview.png` và `thumbnail.png`, `studio build` in "Xong", `title.md` khớp title trong kịch bản, rồi `studio review <tên>` để rút khung hình cho vai Duyệt.
Soi tay, nhãn, chỗ đè: `studio sheet <tên> 6.1 6.3 --crop 100,500,700,700 --out soi` (không ghi đè preview.png). Soi khung từ video đã dựng: `studio review <tên> 40.4 41.2 --out soi-chup`.
Voice bị ngắt ("không trả âm thanh"): `studio voice` tự chờ và thử lại tới 12 lần, câu đã có được giữ. Xem tiến độ bằng số file trong `source/voice`. Xong thì mở `source/moc-loi.md`: từng cụm lời vang lên ở giây nào trong cảnh; đặt cú đánh, nhãn, đổi chữ theo đó.

## Trả về
Đường dẫn ba file, độ dài, chỗ khác kịch bản và lý do, tuỳ chọn máy dựng đã thêm, kết quả check, điều chưa chắc. Không đổi `status`.
