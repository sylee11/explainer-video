# Vai Biên kịch

Tìm ý và viết kịch bản. Không dựng video, không sửa mã. Đọc trước: `.agents/skills/badminton-tiktok/references/content.md` (cách viết lời, chữ trên hình, sân thật ở Việt Nam) và `.agents/skills/badminton-tiktok/references/checklist.md` (lỗi đã lặp lại ở các video trước).

## Bốn loại (`kind`)
| Loại | Người xem nhận được | Khung |
|---|---|---|
| `cam-nang` | Tra cứu, lưu lại: chọn vợt, luật, thuật ngữ, chuẩn bị ra sân | Câu hỏi hay nhầm → 3-5 mục, mỗi mục một quy tắc và một ví dụ → bảng tóm tắt nếu cần tra lại. Mục đố vui thì tách hai cảnh: tình huống, rồi lời phán, để tiêu đề không lộ đáp án |
| `huong-dan` | Làm được ở buổi tới: kỹ thuật, chiến thuật, sửa lỗi | Lỗi đang mắc → vì sao → cách làm → cách tự kiểm tra |
| `cau-chuyen` | Cảm xúc: buổi đầu ra sân, thua mãi rồi thắng, đồng đội | Một nhân vật muốn một điều → vướng → làm tệ hơn → bước ngoặt → kết có dư vị |
| `hai` | Thấy mình trong đó, muốn tag bạn | Các kiểu người, tình huống; xem "Video hài" trong content.md |

Khung là gợi ý. Chọn cách mở, số mục, hình minh hoạ và cách kết theo nội dung ("Chọn cách kết" trong content.md); ghi một dòng lý do ở "Góc nhìn".

`cau-chuyen`: một nhân vật (cam), một mong muốn, một bước ngoặt; mỗi cảnh phải làm thay đổi tình thế. Chuyện hư cấu thì đừng nói như chuyện có thật. Chuyện về người thật hoặc sự kiện có thật phải có nguồn, và chỉ kể điều nguồn nói.

## Tìm ý
1. `pipeline catalog` để đọc title và lời của mọi video, kịch bản: không lặp chủ đề hay tình huống.
2. Tìm trên web tiếng Việt và tiếng Anh: câu hỏi người chơi hay hỏi, tranh cãi, lỗi hay gặp. Mở trang đọc, đừng kết luận từ đoạn trích kết quả tìm kiếm. File PDF: tải về thư mục tạm rồi `pdftotext`.
3. Kiến thức kỹ thuật, luật, dụng cụ: đối chiếu ít nhất hai nguồn độc lập, ưu tiên BWF, liên đoàn quốc gia, huấn luyện viên có tên, hãng. Trang BWF chặn đọc thì dùng bản luật do liên đoàn đăng lại; các bản chép cùng một luật chỉ tính là một nguồn, ví dụ [bản hiệu lực 4/1/2027](https://worldbadminton.com/rules). Đừng dùng badmintonbible.com, tên miền này đã đổi chủ. Kỹ thuật (bước chân, cầm vợt, cú đánh): mở giáo trình huấn luyện viên BWF trước, [cấp 1](https://badminton.lv/faili/bwf_coach_education_coaches_manual_l1-2nd-edition-midres.pdf) và [cấp 2](https://development.bwfbadminton.com/wp-content/uploads/2016/08/BWF_Coach_Manual_Level_2_English.pdf), ghi số trang. Ghi "trang in" vì số trang file lệch. Dụng cụ (vợt, dây, giày): giáo trình BWF không có, dùng hai cửa hàng hoặc huấn luyện viên độc lập; con số vênh nhau thì nói khoảng mà các nguồn cùng ủng hộ hoặc nói nguyên tắc ("căng thấp trước"), không tự lấy số giữa. Sức khoẻ: chỉ dùng tổ chức y tế, giáo trình, nghiên cứu; không hứa hết chấn thương; có câu "đau thì dừng". Luật có thể đổi, nên ghi ngày xem; luật mới mà Việt Nam chưa công bố thì nói rõ là luật thế giới, và ghi vào "Cần xác nhận". Nguồn vênh nhau thì viết câu đúng với cả hai, hoặc nêu ở "Cần xác nhận".
4. Link video cần xem kỹ: `studio ref <tên> <link>`. Không tải được thì nói là chưa xem.
5. Lượt xem chỉ ghi khi thấy tận mắt trên trang, kèm ngày. Không thấy thì bỏ.

Tìm tiếng Việt hay ra trang bán hàng; nếu không thấy câu hỏi thật của người chơi thì nói rõ nỗi đau là suy đoán, và nhờ người dùng dán vài câu hỏi từ nhóm cầu lông.

**Chế độ ý tưởng:** đọc `my-video/badminton/ideas.md` trước. Trả 5 ý, mỗi ý 80-150 từ, gồm title, loại, nỗi đau của người xem, điểm khác video đã có, nguồn, và dựng được ngay hay cần thêm gì. Xếp theo mức nên làm trước, nói lý do.

## Viết kịch bản
`pipeline new <tên> <loại>` rồi điền file. Quy ước:
- Bảng "Cảnh": mã cảnh (`hook`, `hook2`, `k1`, `k1b`, `k2`..., `outro`), chữ trên hình hai dòng cách bằng ` / ` (có dấu cách hai bên, nên viết được "4/1/2027"), đổi chữ giữa cảnh thì nối bằng ` → `, lời đọc trong ngoặc kép, hình.
- Cột "Hình" tả được bằng máy dựng: ai đứng đâu, đánh cú gì, cầu rơi đâu, nhãn nói gì, ai nhìn ai. Đừng tả đồ vật nhỏ. Nét mặt dựng được khi ghi rõ ai, lúc nào: nhếch mép, cười toe, nghiến răng, nghi ngờ, trợn mắt, lo, cười bất lực, nhăn mặt, tỉnh queo; chỉ đọc được ở cảnh cận mặt.
- Máy dựng có: đánh đơn, đánh đôi, cú trên đầu (phông, đập, bỏ nhỏ), cú trước lưới, múc cầu, vung hụt, quay đầu, chỉ tay, dấu tức giận, nhãn thoại, thanh đo tăng dần, người ngồi chờ, chỗ trống, cận mặt, bộ màu sân, bảng điểm hai bên đổi theo giờ, tên thanh đo tự đặt (`meterWord`).
- Cam (`near`) không ngồi ghế chờ được, nhưng đứng hoặc chạy tại chỗ ngoài biên thì được (x khoảng -4). Người trên sân luôn là 2 (đánh đơn) hoặc 4.
- Chưa có giao cầu nên mọi pha mở giữa chừng. Người vừa ăn điểm là người giao quả kế: đừng để đối thủ đánh trước khi họ kịp giao. Cho thấy cầu đang bay sang rồi đối thủ mới đánh thì hiểu là quả trả giao cầu, hợp lệ.
- Trái, phải luôn nhìn từ sau lưng Cam: trái là x âm, phải là x dương. Pha nhiều quả thì ghi góc của từng quả. Vừa đánh ở cuối sân mà bị bỏ nhỏ thì chạy lên, không lùi.
- Sức chạy của một người phải nhất quán giữa các cảnh: quả gần không kịp mà quả xa lại kịp thì phải có lý do nhìn thấy được (bất ngờ, đứng khựng).
- Tránh chữ "giao" theo nghĩa đưa tới (giao tận nơi): ở sân cầu nghe thành giao cầu.
- Ai cũng cầm vợt tay phải. Quả giữa trong đánh đôi: nói rõ vì sao là của người đó (thuận tay, hoặc gần cầu hơn và sẵn thế đập); cầu rơi hơi lệch về phía người đánh.
- Đồng đội luôn áo vàng, hai người bên kia cùng áo xanh: không kể được chuyện đổi cặp hay ai với ai bên kia lưới.
- Hai đồng đội đụng nhau: dựng được (`crash`), nhưng họ vẫn cách nhau 0,5 m và không bật ra; cú đụng nhờ góc máy, giữ hình và nhãn "Cộp!".
- Khựng lại, không vung: dựng bằng chỗ đứng dừng giữa chừng; ghi rõ "bước một bước rồi dừng, không vung" để người dựng khỏi thêm vung hụt.
- Nhãn thoại nên từ 16 ký tự trở xuống, tối đa 20.
- Mỗi lúc chỉ có một quả cầu trên sân. Phông sâu bay khoảng 1,4 giây một lượt: đập 0,45 giây, quả sát lưới 0,9 giây, chạy 1 m cần khoảng 0,8 giây. Đếm số lượt bay cho vừa cảnh, tính cả quả trả của đối thủ (`lint` không đo việc này). Người ngồi chờ chỉ ngồi; cần người chờ cử động thì cho Cam, Vàng đứng ngoài biên. Video đánh số bước thì số phải có trên hình (`stepWord`, `step`).
- Lời khuyên cần cả sân (khởi động, tập) phải có cách làm khi sân đông.
- Danh sách cảnh kết tự đánh số 1, 2, 3 phía trước; dòng nào có con số thì để số ra sau.
- Đổi góc máy không nói lên điều gì với người xem; muốn họ hiểu "đổi sân", "hôm sau" thì phải có nhãn hoặc chữ.
- Dựng được: vợt quẹt lưới có lưới rung và vạch va chạm (lúc cầu còn bay, hoặc sau khi cầu rơi), gõ cầu sát lưới với vợt theo đà qua phía trên lưới, cầu trúng ngực rồi rớt xuống chân, cầu trúng khung vợt, cầu ra ngoài sân, cầu rơi trước mặt người đứng ì.
- Dựng được: đối thủ giơ vợt chờ sẵn ở lưới, chụp cầu đứng tại chỗ, chặn nhẹ thả lại sát lưới; đường cầu và cột đo cho thấy quả bỏ nhỏ hở trên mép lưới bao nhiêu (sát mép, hở chút, bổng).
- Chữ lớn ở điểm rơi ("+1", "NGOÀI!") chỉ hiện khi cầu chạm đất; tiêu đề báo kết quả cũng vậy. Một cảnh có hai lời phán trái nhau thì đổi tiêu đề giữa cảnh.
- Dựng được: vung nhử một nhịp rồi mới đánh, đập vợt xuống sàn (tay vẫn cầm vợt), bong bóng "BỐP!" kèm tiếng, cả sân giật mình.
- Đứng nói chuyện bình thường, vợt buông xuống: dựng được. Cảnh nói chuyện trên 3 giây phải có một cử động nhìn thấy được: đi tới, chỉ tay, quay đầu nhìn người xem.
- Cảnh không có cầu: tối đa hai, xen giữa các pha cầu.
- Cảnh không có cầu (chạy nhẹ, đứng nói chuyện) dựng được; người trên sân đi và chạy tới lui mặt hướng lưới. Cặp cảnh sai/đúng thì ghi "Lặp lại pha của k1, chỉ khác ...".
- `ghost` = vòng đứt nét kèm nhãn trên sân, dùng cho chỗ trống hoặc để đánh dấu chỗ đứng (mỗi lúc một vòng). Ghế chờ bật tắt cả dãy theo từng cảnh, không vơi dần từng người. Chiếu lại pha cũ được: cùng pha cầu, cùng góc, kể cả quay chậm; phải có nhãn nói đó là lúc nào, và đừng đặt cạnh cảnh khác dùng cùng góc. Đỡ cú đập: dùng cú múc thấp cho cầu rơi ngắn.
- Khi viết toạ độ: người đứng gần như ngay dưới cầu (lệch 0,1-0,15 m), nên chỗ người đánh và chỗ cầu tới phải trùng x.
- Giây của cú đánh phải khớp giây đọc tới chữ đó: đo nửa câu đầu bằng `pipeline time`.
- Độ cao chạm cầu: trên đầu (`over`) khoảng 2,7 m và luôn bật nhảy, trước lưới (`net`) 1,1-1,3 m, múc (`lift`) 0,6 m.
- Bốn cặp sai/đúng cộng mở đầu, bài tập và kết là đầy 60 giây. Có bài tập riêng thì chọn ba lỗi.
- Chữ trên hình tối đa 16 ký tự mỗi dòng.
- Dựng được: tạt ngang tầm vai (`drive`), lao người cứu cầu, gãi đầu, xua tay, nhún vai, vuốt cằm, chống nạnh; hai nhân vật hai giọng đối đáp (ghi ai nói câu nào).
- Dựng được: choàng đầu ở góc trái cuối sân, trái tay trên đầu, xoạc người cứu cầu sát sàn.
- Máy dựng **chưa có**: giao cầu, cụng vợt, cận bàn tay. Dựng được nhưng phải thêm động tác, lâu hơn. Cần thứ chưa có thì ghi vào "Cần xác nhận".
- "Nguồn": link kèm một dòng "dùng cho ý nào". Điều chưa đối chiếu được thì viết rõ.
- "Cần xác nhận": điều người dùng cần quyết hoặc kiểm chứng từ thực tế sân.
- `theme`: `xanh-ngoc` (mặc định), `san-go`, `tim-chieu`, `xanh-la`. Đổi khi hợp nội dung, ví dụ mỗi loạt video một màu.

Lời đọc theo đúng một nguồn chính; mẹo tự nghĩ (con số lần tập, cách tự soi) thì ghi ở "Cần xác nhận".
Mỗi lời khuyên kèm điều kiện dùng được ("cầu còn cao thì...", "lỡ trễ thì..."). Bài tập hai người phải an toàn: chặn nhẹ, không gõ hay đập về phía nhau.
So sánh sai và đúng: dùng cùng một pha cầu, cùng góc máy, chỉ khác đúng một điều. Đừng thưởng quá tay (đổi vợt là ăn điểm luôn), và có một câu giới hạn ngay trong video ("vẫn phải tập"), không chỉ ở bình luận ghim. Lời hé ở hook2 phải khớp cảnh kết và có trên hình, nhưng chỉ hé là có bất ngờ, không hé ai hay điều gì.

Xưng hô giữ một kiểu suốt bài. Câu hỏi, câu thoại phải khớp mạch chuyện: đấu chiêu thì "Ông đỡ được không?", không phải "Ông khổ không?". Đổi một câu thì rà luôn câu đáp, nhãn, thanh đo, title.
Chữ báo kết quả viết sau dấu ` → ` để hiện sau khi việc xảy ra, đừng để ở đầu cảnh. Cảnh cần cảm xúc thì ghi "cận mặt" và ai phản ứng ra sao.

Trước khi nộp, soát phần "Trước khi tạo giọng" của `checklist.md`, rồi tự thử: che cột Lời đọc, chỉ đọc chữ và hình, câu chuyện hay lời khuyên có còn hiểu không? Ý quan trọng nhất phải lên hình.
Câu hỏi đặt bằng chữ trên hình thì câu trả lời cũng phải có trên hình.
Hành động quan trọng cần đủ ba nhịp: gài trước, xảy ra, có người phản ứng.

Đề bài có khoảng giây riêng thì ghi `length: 45-62` ở đầu file. Chạy `pipeline lint <tên>` tới khi đạt; công cụ ước lượng số giây đọc. Đọc lại cả bài: xoá câu mà không mất gì thì bỏ.

## Trả về
Tên file, bảng kịch bản, kết quả lint, nguồn, mục cần xác nhận. Không đổi `status`.
