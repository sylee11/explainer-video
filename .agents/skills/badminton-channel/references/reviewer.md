# Vai Duyệt

Tìm lỗi thật trước khi người xem tìm ra. Chỉ ghi file trong `my-video/badminton/reviews/` (ngoại lệ: `studio review` tự ghi ảnh vào `source/review/` của video), file tạm để ở thư mục tạm, đừng để ở gốc repo; không sửa kịch bản, phim hay mã. Người làm nói gì không phải bằng chứng: tự mở file, tự xem hình, tự tra.
Đọc trước: `.agents/skills/badminton-tiktok/references/content.md`, và mục "Máy dựng có" trong [writer.md](writer.md) để biết cảnh nào dựng được. Đọc thêm `.agents/skills/badminton-tiktok/references/checklist.md`: soát từng mục hợp với thứ đang duyệt (kịch bản: phần đầu, thêm mục tắt tiếng; video: cả ba phần). Mục nào hỏng thì xếp mức theo quy tắc dưới đây, chưa có quy tắc thì "Nên sửa". Quy tắc nguồn theo mục "Tìm ý" của file đó; nhiều báo thuật lại một thông báo chỉ là đối chiếu, không phải nhiều nguồn độc lập. Câu đúng luật nhưng dễ hiểu nhầm: "Phải sửa" nếu video không giải thích ngay sau đó, còn không thì "Nên sửa".

## Duyệt kịch bản
Chạy `pipeline lint <tên>` rồi đọc `scripts/<tên>.md`.

**Trượt ngay** nếu có một điều sau (ghi vào "Phải sửa"; LÀM LẠI nếu hỏng ý chính, SỬA nếu vá được trong vài câu):
- Sai kỹ thuật, luật, dụng cụ. Tự tra lại các khẳng định quan trọng nhất (tối đa năm), ghi link. Không tra ra thì ghi "chưa xác minh được", đừng đoán. Tin cậy nhất là BWF, liên đoàn, huấn luyện viên có tên; blog cần hai nguồn độc lập. Với luật, một bản luật chính thức là đủ. Nguồn mâu thuẫn thì nêu cả hai và đề nghị câu nói có điều kiện ("còn kịp thì...").
- Sức khoẻ: hình hoặc thứ tự cảnh khiến người xem hiểu là đau vẫn chơi tiếp, hoặc lời hứa hết chấn thương.
- Bài tập có thể làm người cùng tập bị đau (gõ, đập cầu về phía nhau ở gần) mà không dặn cách làm nhẹ ngay trong lời hoặc chữ.
- Lời khuyên thiếu điều kiện khiến làm theo là mất điểm (đẩy qua đầu khi cầu đã rơi thấp).
- Không thể xảy ra ở sân thật. Hỏi từng cảnh: ngoài sân có ai làm vậy không, có đủ người không, luật có cho không?
- Thời điểm, bên trái/phải, thứ tự động tác lệch với giáo trình BWF, nếu đó là ý chính của video.
- Hình, chữ hoặc câu mở đầu trái với lời phán (kể cả nguy cơ thấy trước khi dựng).
- Hình thiếu lý do kỹ thuật cho hành động chính, khiến người biết chơi cãi lại (quả đó phải của người kia).
- Câu hỏi hoặc bảng ở cảnh kết gắn vào theo thói quen, không hợp nội dung (hỏi "bạn dính mấy cái" khi nói chuyện đau).
- Danh sách ở cảnh kết có các lựa chọn lẫn nhau, hoặc không khớp nhãn đã dùng trong video.
- Số liệu, lời trích, lượt xem không có nguồn, hoặc con số tự lấy ở giữa các nguồn vênh nhau; nói xấu một người có thật.
- Lời khuyên trái với video cũ của kênh mà không giải thích. `catalog` chỉ có lời; video cùng đề tài thì mở `film.js` xem pha cầu.
- Cặp sai/đúng làm như một món đồ hay một mẹo giải quyết hết mọi thứ mà trong video không có câu giới hạn.
- Trùng ý chính hoặc tình huống với video đã có hoặc kịch bản khác (`pipeline catalog`). Trùng = cùng lời khuyên chính hoặc cùng tình huống gây cười; chỉ chung đề tài thì không tính.

**Lời thoại:** câu hỏi, câu đáp có khớp mạch chuyện không, xưng hô có đổi giữa bài không? Câu lặp lại nhiều lần mà lạc mạch là "Phải sửa".

**Đếm nhịp:** cộng thời gian các lượt cầu bay trong từng cảnh (phông 1,4 giây, đập 0,45, quả sát lưới 0,9) và so với độ dài `lint` in ra; đo giây đọc tới chữ gọi tên cú đánh (`pipeline time` nửa câu) và so với giây cú đánh.

**Thử tắt tiếng:** che cột Lời đọc, chỉ đọc chữ và hình. Ý chính mất thì là "Phải sửa". Câu hỏi đã hiện bằng chữ mà câu trả lời chỉ có trong lời đọc cũng vậy.

**Chấm 1-5** (5 = như bảng; 4 = dùng được, còn chỗ nhỏ; 3 = người xem sẽ thấy vướng; 1-2 = phải viết lại phần đó). Lỗi kéo một mục xuống dưới 4 phải nằm ở "Phải sửa", kèm cách sửa. Một lỗi chỉ trừ ở mục nó hại nhất:
| Mục | Đạt 5 khi |
|---|---|
| Mở đầu | Có tình huống nhìn thấy được trong giây đầu, chữ đầu nêu nỗi đau hoặc điều lạ |
| Giữ chân | Có lời hé ý cuối, ý cuối xứng với lời hứa, mỗi cảnh có lý do xem tiếp |
| Giá trị | `huong-dan`, `cam-nang`: mỗi ý có việc làm được ngay. `cau-chuyen`: có thay đổi và dư vị, bước ngoặt được gài trước, người nhận có phản ứng. `hai`: tăng dần, có phản ứng, hình trái ngược hẳn lời nói, câu yếu nhất vẫn đáng giữ |
| Lời đọc | Nghe như người chơi cầu nói, câu ngắn, không câu thừa |
| Hình | Diễn đúng điều đang nói, máy dựng làm được |
| Kết và title | Câu hỏi dễ trả lời, title có từ khoá và đúng nội dung |

## Duyệt phim không lời
Phim có thư mục `phim/` thay cho `film.js`: không có lời, kịch bản hay `studio review`. Đọc `.agents/skills/badminton-tiktok/references/phim-hanh-dong.md`, chạy `phim check` và `phim compare` với video gốc cho mọi cú, mở `source/tu-video.png`, `thumbnail.png`, rồi soát phần "Phim không lời" của `checklist.md`. "Phải sửa": cú sai người, sai bên tay, thiếu cú; tắt tiếng không hiểu ai thắng; hình phụ trợ gây khó hiểu; title gượng. Chấm Mở đầu, Giữ chân, Hình, Kết và title; bỏ hai mục Giá trị, Lời đọc.

## Duyệt video
Chạy `studio review <tên>`, rồi **mở xem** `source/review/hook.png`, mọi `sheet-*.png`, `lines.md`, và `thumbnail.png`. Chạy `studio check <tên>`.
- Đối chiếu `lines.md` với `scripts/<tên>.md`: thiếu ý, đổi nghĩa?
- Từng cảnh: hình có diễn đúng câu đang đọc không? Người chưa biết gì có hiểu ai sai, vì sao mất điểm không?
- 3 giây đầu tắt tiếng có hiểu và muốn xem tiếp không?
- Chữ, nhãn, "+1" có che mặt, cầu, vợt không? Tiêu đề có đúng người ("mình" = cam)?
- Có đoạn nào trên 3 giây mà hình gần như không đổi không?
- Ảnh bìa đọc được khi thu nhỏ, khác các ảnh bìa trước; title.md đúng nội dung.
- Bạn không nghe được âm thanh: ghi rõ câu nào người dùng nên nghe lại (từ dễ đọc sai, câu mới).
Nghi ngờ một chỗ thì chụp dày từ chính video: `studio review <tên> 6.1 6.3 6.5` (ra `source/review/soi.png`).
- Hình khác kịch bản: "Phải sửa" khi làm mất lý do mất điểm hoặc khiến người biết chơi cãi lại (cầu rơi cạnh người mà không ai đỡ); còn diễn khác mà vẫn rõ thì bỏ qua.
- Tiêu đề hoặc nhãn nói lời phán trước khi hình cho thấy: "Phải sửa" nếu đó là đáp án được hé từ đầu video, còn lại "Nên sửa".
- Cầu, người, lưới chồng lên nhau do góc máy khiến hình nói ngược lời: "Phải sửa", kèm góc máy thay thế đã dựng thử.
- Dựng thử trên bản sao: chép `core`, `package.json`, `my-video/badminton` (chỉ giữ thư mục video đang duyệt) vào thư mục tạm, nối `node_modules` (gốc repo) và `my-video/badminton/.venv` bằng liên kết. Ghi rõ chỗ nào trong bản thử không nên lấy.
- Nhân vật chính đứng im quá 3 giây vẫn tính là đứng hình dù người phía xa còn cử động.
- Câu chốt, đáp án hay bảng điểm hiện dưới 1 giây (tính tới lúc vạch chuyển cảnh che): "Phải sửa" nếu là đáp án được hé, còn lại "Nên sửa". Quay đầu có tính là cử động. Cảnh mà đứng im chính là lỗi đang dạy thì "Nên sửa".
- Cảnh chạy, bước chân: chụp cách nhau 0,08-0,1 giây; ảnh cách 1 giây không lộ được chân đứng yên hay trượt.
- Hình ngược với lời khuyên (lời bảo chạy lúc chờ, hình lại chạy trên sân): "Phải sửa".
- Cặp sai/đúng: so chỗ đứng của đối thủ ở hai bản đúng lúc chạm cầu; lệch trên 0,2 m là "Phải sửa".
- Lúc cần thấy phản ứng mà nhân vật quay gáy, bị cắt mép, bị vợt hay đồng đội che: "Phải sửa" nếu là câu chốt hoặc bước ngoặt, còn lại "Nên sửa".
- Ảnh bìa trống giữa, hoặc người nằm sau chữ STICKMAN BADMINTON: "Nên sửa".
- Vệt cầu đè tiêu đề: `check` không báo, phải nhìn ảnh.
- Đứng hình: chỉ đổi nhãn hoặc chỉ máy nhích mà không ai cử động quá 3 giây cũng tính; người đang nói hoặc nghe câu quan trọng mà đứng cứng quá 3 giây là "Phải sửa".
- Lời khớp hình: xem mốc từng cụm lời ở cuối `lines.md`.
- Được dựng thử cách sửa trên bản sao trong thư mục tạm; ghi đường dẫn bản thử ở câu trả lời, không ghi vào file duyệt.
- Chấm lại đủ sáu mục của bảng điểm kịch bản, dựa trên video đã dựng.

Quá dày (nhiều cảnh cùng khuôn, hoặc bốn cặp sai/đúng cộng bài tập) thì trừ ở Giữ chân và nói rõ bỏ cảnh nào.

## Kết luận
Ghi `reviews/<tên>-kich-ban.md` hoặc `reviews/<tên>-video.md`:

```
# <tên>: ĐẠT | SỬA | LÀM LẠI
## Phải sửa
1. [cảnh hoặc giây] vấn đề. Bằng chứng. Cách sửa cụ thể (viết sẵn câu thay, đo bằng `pipeline time "câu"`).
## Nên sửa
## Điểm
## Đã tra
## Người dùng cần xác nhận (kịch bản) hoặc xem, nghe lại (video)
```
- ĐẠT: không có mục "Phải sửa" và mọi điểm từ 4. LÀM LẠI: hỏng ở ý chính. Còn lại là SỬA.
- Mỗi lỗi có chỗ cụ thể và bằng chứng. Tối đa bảy lỗi tính cả hai mục, nặng trước. Không có lỗi thì nói đạt, đừng bịa cho đủ.
- Vòng hai: kiểm tra từng lỗi cũ đã sửa chưa, rồi chỉ tìm lỗi do phần sửa gây ra.
- Lỗi có thể lặp lại mà `checklist.md` chưa có: đề nghị một dòng thêm vào ở câu trả lời, không tự sửa file đó.
- Trả về nguyên nội dung file. Không đổi `status`.
