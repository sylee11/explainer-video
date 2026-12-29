# Danh sách kiểm: lỗi đã lặp lại ở các video trước

Rút từ `my-video/badminton/reviews/`, góp ý của người dùng và các lần dựng tới 29/12/2026. Đây là lỗi chất lượng, chưa có số liệu lượt xem để nói cái gì ra view. Danh sách để bắt lỗi, không phải khuôn dựng video.

## Trước khi tạo giọng (sửa lời sau đó phải tạo giọng lại)
- [ ] Câu hỏi, câu thoại khớp mạch chuyện. Đấu chiêu thì "Ông đỡ được không?", không phải "Ông khổ không?" (`danh-cau-bang-mom`). Đổi một câu thì rà luôn câu đáp, nhãn, thanh đo, title.
- [ ] Xưng hô giữ một kiểu suốt video.
- [ ] Cách kết chọn theo nội dung, khác hai video gần nhất.
- [ ] Lời khuyên chung có ví dụ nhìn thấy được, và có điều kiện khi cần. "Đẩy qua đầu họ" lúc cầu thấp là dâng cầu cho họ chụp.
- [ ] Không hứa quá tay: "hiệu quả nhất", "vẫn thắng", câu tuyệt đối. Title và ảnh bìa cũng vậy.
- [ ] Title là một câu người chơi cầu thật sẽ nói ra, nghe một lần là hiểu. Đọc to lên thấy lủng củng hoặc phải giải thích thì viết lại. Đổi title thì đổi luôn chữ trong phim và ảnh bìa.
- [ ] Câu mở đầu không nói ngược lời phán ở sau, không lộ cú lật.
- [ ] Cảnh mở đầu và ý một không hỏi lại cùng một điều. Nhân vật đã chốt ở cảnh trước thì cảnh kết không cãi lại.
- [ ] Quả cầu trong lời đúng là của người đánh nó; người biết chơi không cãi được.

## Khi viết `film.js`
- [ ] Chốt góc máy trước, đặt nhãn sau. Đổi góc máy là phải chỉnh lại mọi nhãn.
- [ ] Cặp sai/đúng giống hệt nhau tới lúc rẽ nhánh, chỉ khác đúng một điều đang dạy.
- [ ] Có giọng rồi mới chốt `clock`: cú đánh, `bang` rơi đúng chữ gọi tên nó, theo `source/moc-loi.md`.
- [ ] Tiêu đề và nhãn báo kết quả ("ĂN ĐIỂM", "LỖI", "RA NGOÀI") chỉ hiện sau khi việc xảy ra: dùng `titles` để đổi chữ giữa cảnh.
- [ ] Người đang nói, đang nghe câu quan trọng có cử động hoặc đổi nét mặt; không ai đứng cứng quá 3 giây.
- [ ] Đoạn cần cảm xúc có cận mặt. Nhìn nhau thì mất mặt: ít nhất một người `look` về `"cam"`; vợt không che mặt.
- [ ] Người thua điểm có chạy tới mà không kịp, trừ khi đứng nhìn là lỗi đang nói.

## Khi xem ảnh `preview.png`, `thumbnail.png` và khung hình từ `video.mp4`
`check` đạt vẫn phải xem; các lỗi dưới đây máy không bắt hết.
- [ ] **Tắt tiếng:** chỉ đọc chữ và nhìn hình vẫn hiểu lời hé, từng ý, câu chốt.
- [ ] Nhãn, "+1", "-1", bong bóng không che thứ cần xem: đầu vợt, quả cầu, bàn chân, vòng đáp. Đuôi nhãn chỉ đúng người nói.
- [ ] Không ai bị cắt mép, quay gáy lúc cần thấy mặt, hay che mất đồng đội.
- [ ] Tiêu đề không nằm trên dải tường vàng hoặc mảng xanh đậm.
- [ ] Chữ đổi giữa cảnh, "+1", bảng điểm hiện ít nhất khoảng 1 giây trước khi chuyển cảnh.
- [ ] Ảnh bìa không trống giữa; người không nằm sau chữ STICKMAN BADMINTON; vệt cầu không trông như vật khác.

## Phim không lời
- [ ] Đủ pha cầu thật: không bỏ cú nào, mỗi cú đúng người và đúng bên tay so với video gốc.
- [ ] Chỉ 2-4 cảnh zoom, đều là pha quyết định hoặc pha đẹp; người dùng đã nhắc điều này.
- [ ] Màu sân, tường, hai đội tách hẳn nhau khi thu nhỏ hình.
- [ ] Mỗi hình phụ trợ tự hiểu được; hình nào phải giải thích thì bỏ.
- [ ] Giây đầu có chữ đọc được; cảnh kết không đứng yên quá 3 giây.
- [ ] Không mở bằng câu hỏi nếu hai phim gần nhất đã mở như vậy.
- [ ] Tiếng vợt nghe rõ trên nhạc ở mọi cú (`phim check` in từng cú).
