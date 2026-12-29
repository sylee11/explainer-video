# Phim hành động không lời

Mô phỏng một pha cầu thật thành phim hoạt hình hành động: nhạc, tiếng động, chữ và hiệu ứng, không giọng đọc. Dài 35-70 giây, khổ chính 9:16.
`phim` = `node my-video/badminton/tools/phim.mjs`. Lệnh chạy từ gốc repo; `phim` không tham số in ra mọi tuỳ chọn.

Mỗi phim là thư mục `my-video/badminton/videos/<tên>/phim/`:

| File | Chứa gì |
|---|---|
| `kich-ban.js` | Bảng cú đánh, chỗ đứng, dòng thời gian, `FILM`. Hình và tiếng cùng đọc file này |
| `goc-may.js` | Các cảnh và góc máy |
| `dong-tac.js` | Động tác riêng (`own`): trái tay trên đầu, xoạc cứu cầu, đứng khựng (mẫu đơn); đổ người, ăn mừng (mẫu đôi) |
| `am-thanh.mjs` | Nhạc và tiếng động tự tổng hợp |
| `index.html` | Nhân vật, hiệu ứng, chữ (`TEXTS`), màu sân, ý tưởng hình |

## 1. Xem video gốc
Tải bằng `studio ref <tên> <link>`. Ra ảnh cách nhau khoảng 0,13 giây, có ghi giây, và đỉnh âm thanh để tìm lúc chạm cầu.
- Tìm **chỗ nối vòng lặp** trước tiên: Shorts hay cắt cho giây cuối nối vào giây đầu. Bỏ sót thì đọc sai cả pha cầu. Có vòng lặp thì khai ở `FILM.source`.
- Chỉ lấy đường cầu và nhịp. Tên tuyển thủ, logo tài trợ, hình và tiếng của video gốc ở lại ngoài phim.

**Xong khi:** mỗi cú có giây chạm cầu, ai đánh, loại cú, thuận hay trái tay, và quả cuối rơi ở đâu; hai bên luân phiên từ đầu tới cuối, không thiếu cú nào.

## 2. Đo vị trí
`my-video/badminton/.venv/bin/python my-video/badminton/tools/do-san.py` khớp vạch sân rồi kẻ lưới mét lên từng khung. Chấm 6-9 giao điểm vạch ở một khung cho mỗi góc máy, `track`, rồi `grid` đúng các giây chạm cầu và đọc toạ độ bàn chân. Cách viết `moc.json` ở đầu file đó.
- `z` đáng tin. `x` có khung lệch tới khoảng 1 m, nên đọc `x` theo vạch giữa và vạch biên thật trong hình, không theo số trên lưới.
- Cầu bay ra khỏi khung thì tính độ cao theo thời gian bay.

## 3. Chọn câu chuyện, trình người dùng
Trước khi dựng, đưa bảng: ý chính, mở đầu, các pha được zoom, ý tưởng hình, kết, title. Người dùng thường muốn xem hướng làm trước, và bản thử 6-8 giây khi phong cách còn mới.
- **Một điều hiểu ra về cầu lông**, nói bằng câu người chơi hay nói. "Phòng thủ tuyệt đối, đôi khi còn hay hơn tấn công" được chọn; "Ăn điểm nhờ quả không đỡ" bị chê không tự nhiên. Chữ trong phim, ảnh bìa và `title.md` dùng chung một ý; đổi title là đổi cả ba.
- **Một ý tưởng hình riêng, rút từ nội dung**: bức tường gạch xây dần cho phim phòng thủ; bong bóng đoán của đối thủ và hai đường cầu tưởng/thật cho phim đánh lừa. Phim mới cần ý tưởng mới, màu sân mới, kiểu mở và kiểu kết khác hai phim gần nhất.
- **Zoom 2-4 pha quyết định hoặc đẹp nhất** (đập nhảy, trái tay cuối sân, cứu cầu sát sàn, quả cuối). Phần còn lại là góc toàn sân thấy trọn đường cầu: người dùng xem để thấy pha cầu.

## 4. Dựng
`phim new <tên> --from don` hoặc `--from doi`. Mẫu là phim hoàn chỉnh: thay hết nội dung, giữ bộ máy.

**Pha cầu** (`P` trong `kich-ban.js`): `[giây gốc, ai, loại, bên, x, z, { apex | sag | drag | own }, phách trên phim, tên cú]`. Chạy `phim motion <tên>` tới khi đạt rồi mới làm hình.
- Mỗi lần chạm cầu rơi đúng một phách 0,46 giây. `CLOCK` đổi giây phim sang giây gốc; `HOLD` giữ hình ở cú lớn. Muốn giữ lâu hơn thì **chèn thêm phách** và đẩy phần sau ra, để cú kế không bị dồn. Chèn phách phải dời cùng lúc `kich-ban.js`, `goc-may.js`, `TEXTS`, `WIPES`, `am-thanh.mjs` và `FILM.cover`.
- `STOPS` là chỗ đứng giữa hai cú, tốc độ tối đa 4,4 m/s; đường cầu tự nâng cho qua lưới từ 1,68 m.

**Hình**
- Sân, tường và hai đội mỗi thứ một tông. Cam và xanh dương chỉ dành cho người chơi.
- Pha đáng nhớ được làm nổi đủ bộ: máy vào gần và thấp, chậm lại lúc lấy đà, khung mực, khựng, tiếng nổ, một chữ hô.
- Hình phụ trợ phải tự hiểu trong nửa giây. Cột chấm nối quả cầu xuống sàn làm người dùng hỏi "vì sao có nét đứt" và đã bị bỏ; vòng tròn dưới sàn thì ổn.
- Chữ đọc được từ giây đầu, mỗi chữ ở lại ít nhất 1 giây, tránh cầu, vợt, mặt. Một từ chỉ hiện một chỗ: có chữ hô thì ẩn thẻ tên cú. Khổ ngang cần vị trí riêng (`flat`).
- Cảnh kết: nhân vật còn cử động, tối đa khoảng 3 giây sau khi chữ cuối hiện, và nên nối được về cảnh mở. Mẫu đơn kết đứng yên 4,5 giây và mở không có chữ lớn, đừng giữ hai chỗ đó.

**Tiếng**
- Tiếng vợt phải nổi: giữa các cú từ 10 dB trên nền là tốt, dưới 8 `check` báo lỗi. Nhạc nép xuống ở mỗi cú chạm.
- Nhạc theo nội dung phim: rón rén cho phim đánh lừa, dồn dập cho phim phòng thủ. Im bặt đúng lúc là hiệu ứng mạnh nhất, dành cho một chỗ.

## 5. Kiểm tra
1. `phim check <tên>`: phải ra ĐẠT. Dòng LƯU Ý về khớp nhanh thì mở hình quanh giây đó xem có giật không (giây in ra là giờ pha cầu).
2. `phim compare <tên> <video gốc> 0 8`, rồi 8 16...: **mọi cú** đúng người, đúng bên tay, đúng vùng sân.
3. `phim sheet <tên>` và `phim sheet <tên> --wide`: xem từng cú; rồi `--every 0.2 --start .. --end ..` quanh mỗi cảnh zoom và mỗi chữ.
4. Tự hỏi: tắt tiếng có hiểu ai thắng, vì sao không? Có hình nào phải giải thích không?

Soát thêm phần "Phim không lời" của [checklist.md](checklist.md).

## 6. Xuất
`phim thumbnail <tên>`, viết `title.md` theo [content.md](content.md), `phim build <tên>` (khoảng 1,5 phút). Mở `source/tu-video.png`, ảnh rút từ chính `video.mp4`.
**Xong khi:** `build` in ĐẠT (1080x1920, khoảng -16 LUFS, đỉnh dưới -1 dBFS) và đã xem ảnh đó. Báo người dùng rằng bạn không nghe được tiếng, chỉ đo.
Người dùng góp ý trên bản đã giao thì sửa rồi `build` lại; chép bản cũ ra thư mục tạm trước.

## Động tác và engine dùng lại
Động tác mới viết trong `dong-tac.js` của phim. Thứ phim sau cũng cần thì đưa vào `my-video/badminton/mau/phim-don/` hoặc `phim-doi/`, vì `videos/` hay được dọn sau khi đăng. Sửa `lib/` thì mặc định tắt và chạy `studio check-all`.
