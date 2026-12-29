# noi-doi-tren-san: SỬA
Vòng một. `pipeline lint`: ĐẠT, 10 cảnh, khoảng 58 giây (yêu cầu 45-62). Buồn cười thật: mỗi câu nói dối bị hình bóc ngay sau đó. Tăng dần được, vì người nói dối tiến từ bên kia lưới, qua đồng đội, tới chính mình. Hai lỗi phải sửa: cú lật bị lộ từ hook2, và k3b không cho thấy quả đó là của Cam.

## Phải sửa
1. **[hook2] Lộ cú lật trước khoảng 25 giây.**
   - Bằng chứng: tới "Riêng câu cuối", chữ hiện "AI NÓI KÌA!", hai người chờ cùng quay nhìn Cam, nhãn "Biết ai rồi nha!". Tắt tiếng cũng đoán ra là Cam. Tới k4, cũng những người đó lại quay nhìn Cam, nên câu "Ủa, ai nói vậy? Là mình!" hết bất ngờ.
   - Chữ: "4 CÂU NÓI DỐI / MỖI LÚC MỘT XẠO → CÂU CUỐI: ĐỐ / BIẾT AI NÓI?"
   - Lời: "Câu đó còn nhẹ! Có bốn câu, mỗi lúc một xạo. Riêng câu cuối, đố bạn biết ai nói!"
   - Hình: wait1 và wait2 quay nhìn **người xem**, giữ nhãn "Biết ai rồi nha!". Để dành việc cả sân nhìn Cam cho k4. Chữ "MÌNH NÓI CHỨ AI" ở k4 khi đó trả lời đúng câu đố.
2. **[k3b] Người biết chơi sẽ nói quả đó là của Vàng, và lời "đập luôn!" trễ hơn cú đập khoảng 1,2 giây.**
   - Bằng chứng về chỗ đứng: đo bằng mã máy dựng, người đứng ở x 0,4 chạm cầu ở x khoảng 0,5, không phải 0,9. Cam lại chờ ở x 1,5, xa cầu 1 m, cầu nằm bên trái tay Cam và bên thuận tay Vàng. Vậy là Vàng đánh đúng quả của mình, không phải giành.
   - Bằng chứng về lời: `pipeline time` cho phần lời tới hết "đập luôn!" là 4,7 giây; hình đập ở giây 3,2.
   - Sửa cột Hình, từ "Mở lúc" tới "+1": "Mở lúc cầu đang bay từ sân xanh sang Cam. Cam phông khoảng giây 1,3 ở x 1,2, far phông trả khoảng giây 2,7, cầu bay lại đúng chỗ Cam. Cam đứng yên ở x 1,2, vợt đưa lên. Cầu của Cam còn đang bay sang xanh (khoảng giây 1,6) là Vàng đã chạy từ x -1,2 sang x 0,8, z 3,4, chắn trước mặt Cam. Cam né sang x 2,0 từ khoảng giây 2,9 rồi dừng, không vung. Vàng đập khoảng giây 4,1, cầu cắm giữa hai người xanh khoảng giây 4,6, '+1'". Phần sau giữ nguyên, còn khoảng 3 giây cho phản ứng và nhãn.
   - Đã chạy thử pha này bằng `check-rally` trên bản sao tạm: đạt hết, hai người gần nhất 1,12 m. Bản cũ dựng thử thì vượt mức giật chân một chút (2,24, tối đa 2,2). Góc máy và nhãn chưa thử.

## Nên sửa
3. **[k3] Câu yếu nhất: "hết hơi rồi, bạn đánh giùm nha!"** Cảnh này không có cầu, lời chỉ là lời nhờ bình thường, nên lúc Vàng giành cầu chưa đủ trái ngược. Cho Vàng hứa quá tay:
   - Lời: "Ba, tới đồng đội: hết hơi rồi, bạn đánh hết giùm nha!"
   - Nhãn thứ hai: "Đánh hết giùm!". Đã nhường hết mà vẫn chạy qua đập thì mới xạo, và quả ở k3b càng rõ là của Cam.
4. **[hook] "Đánh lại quả đó!" dễ hiểu là đòi huỷ điểm để đánh lại,** tức là cãi điểm, không phải cay. Đổi thành thách đập nữa:
   - Chữ sau: "NÓI LÀ KHÔNG CAY / MÀ BẮT ĐẬP LẠI". Nhãn: "Đập lại coi!".
   - Lời: "Mất một điểm, họ nói: cay gì đâu! Rồi bắt mình đập lại quả nữa!"
5. **[k4c] Đọc kịp nhưng câu chốt bị chữ nói trước.** "LẠI VÁN CUỐI!" hiện trước khi Cam đáp; bảng điểm lại nhảy cùng lúc với nhãn Cam, mắt phải chọn một chỗ.
   - Chữ sau: "BÊN KIA ĐÒI GỠ / VỀ ĐƯỢC KHÔNG?", để nhãn Cam "Ừ, ván cuối!" trả lời.
   - Bảng điểm nhảy về 0-0 trong khoảng lặng 0,6 giây, sau nhãn Cam.
   - Lời đầu đổi thành "Thắng rồi, về thật nè!", vì "Ván này thắng" nghe như chưa đánh xong.
   - Mốc gợi ý: "Cay gì đâu!" giây 1,6-2,8; "Gỡ ván nữa!" 2,9-4,6; "Ừ, ván cuối!" từ 4,9 tới hết.

Sửa cả năm chỗ thì vẫn khoảng 58 giây (đã chạy `lint` trên bản sao tạm, đạt).

## Điểm
| Mục | Điểm | Lý do |
|---|---|---|
| Mở đầu | 4 | Cầu cắm sân ở giây 1, lời nói trái dấu tức giận, hiểu ngay; câu "đánh lại quả đó" dễ hiểu nhầm (lỗi 4) |
| Giữ chân | 3 | Bốn câu có thang tăng rõ, nhưng hook2 lộ người nói câu cuối (lỗi 1) |
| Giá trị | 4 | Cái cười ở k2b và k4b-k4c mạnh, có phản ứng; câu ba còn nhẹ (lỗi 3) |
| Lời đọc | 4 | Ngắn, đúng giọng sân; "Hên gì mà siêng dữ vậy?" là câu hay nhất |
| Hình | 3 | Pha lặp có vòng đánh dấu rất dễ hiểu; k3b sai chỗ đứng và lệch lời (lỗi 2) |
| Kết và title | 5 | Hỏi một con số, dễ tag bạn, không trùng câu mời cũ; title có "cầu lông" và đúng nội dung |

## Đã tra
Xem ngày 23/12/2026.
- **Tắt tiếng, cú lật: rõ.** k4 có nhãn Cam "Ván cuối nha!", cả sân quay nhìn, chữ "MÌNH NÓI CHỨ AI". k4b có 19-21, ghế trống, "THUA, ĐÒI GỠ". k4c có 21-19, bên xanh lặp "Cay gì đâu!" rồi "Gỡ ván nữa!", điểm về 0-0. Hiểu được là thua hay thắng cũng không ai về. Chỉ cần đừng lộ sớm.
- **Tỉ số: hợp lệ với ván 21.** 19-20 thành 19-21 và 20-19 thành 21-19 đều hết ván vì hơn hai điểm. Luật mới hiệu lực 4/1/2027 là ván 15 [1]; video `luat-15-diem` đã nói sân phong trào không bắt buộc đổi. Các số 13-15, 15-13 trong "Cần xác nhận" cũng đúng.
- **Lượt đánh: hợp lệ.** Bên thắng pha giao quả kế (luật 11.3) [1]. Xanh ăn điểm ở k2, k2b; các pha sau mở lúc cầu đang bay sang xanh, hiểu là Cam hoặc Vàng vừa trả giao cầu. Các pha k3b, k4b, k4c, hook2, outro đều luân phiên đúng. Cầu ở x 2,9 nằm trong biên sân đôi.
- **Nhịp:** hook2 có cú cuối ở giây 6,1, cầu còn bay khi hết cảnh 6,7-6,9 giây, vừa. k2b hai pha, mỗi pha khoảng 3,2 giây, vừa. k3b chỉ có hai tiêu đề và một nhãn, đọc kịp; vướng là lệch lời. k4c có ba nhãn, hai tiêu đề, ba lần đổi điểm, mỗi nhãn được từ 1,2 giây, đọc kịp nếu theo mốc ở lỗi 5.
- **"Xạo", "cay": hợp kênh** (nhận xét của người duyệt, không có nguồn). Cả hai là tiếng lóng nhẹ, không tục, đi cùng giọng "giùm", "nha", "coi" sẵn có. Giữ "xạo"; "dóc" nhẹ hơn nhưng kém vui.
- **Thói quen nói bốn câu này: chưa xác minh được.** Đã tìm tiếng Việt và tiếng Anh, không thấy nguồn; kịch bản đã ghi đúng như vậy.
- **Trùng: không.**
  - `5-kieu-nguoi-danh-cau`: gần nhất là k5 (nói lâu rồi không đánh, rồi đập). Cùng kiểu nói một đằng làm một nẻo, nhưng ở đây là đồng đội giành cầu. k4b cũng có cầu sát vạch, nhưng để cãi trong ngoài.
  - `5-kieu-nguoi-vang-lai-v2`: chỉ chung ghế chờ, thanh đo và dấu tức giận. Không có câu nào lặp.
  - `cap-doi-hay-cai-nhau`: bên đó đùn cầu cho nhau, ở đây giành cầu. Đừng dùng nhãn "Của bạn!" ở k3 vì đó là câu thoại chính của kịch bản kia.

Nguồn:
- [1] https://worldbadminton.com/rules

## Người dùng cần xác nhận
- Sân bạn có hay nghe "Hên thôi mà!" và "Hết hơi rồi!" không? Đây là hai câu dễ thay nhất nếu thấy lạ tai.
- Sân bạn đánh ván 21 hay 15? Bảng điểm k4b, k4c theo đó.
- Khi người chờ về hết, bốn người còn lại có được đánh tiếp không, hay hết giờ là tắt đèn?
- Ba câu đọc nên nghe thử khi có giọng: "cay gì đâu", "mỗi lúc một xạo", "hên gì mà siêng dữ vậy".
