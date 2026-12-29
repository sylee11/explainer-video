# thua-mai-ong-chu: SỬA
Vòng một, xem `video.mp4` (1080x1920, 62,8 giây). `studio check`: đạt cả bốn mục. Chuyện rõ, bảng điểm đúng, ba lần chiếu lại hiểu ngay. Một cảnh phải sửa hình, không cần thu lại giọng.

## Phải sửa
1. **[k6, giây 46,5-52,1] Hai người đứng im suốt 5,6 giây, đúng câu thoại hay nhất.** Các khung 46,7 / 48,0 / 49,8 / 51,9 cùng một dáng: Cam khuỵu gối, chú cầm vợt ngang mặt. Chỉ có nhãn đổi và máy tiến chậm. Nhìn như hai người đang thủ thế, chưa giống nói chuyện.
   - Mở cảnh sớm hơn để thấy cả hai đi lên lưới. Pha `noi-chuyen` có sẵn đoạn đi ở giây 1,4-2,8, nhưng cảnh đang bắt đầu từ giây 3,0. Thử `[[0, 1.5], [1.3, 2.8], [5.6, 7.1]]`.
   - Lúc hiện "Có ai bắt đâu!", cho chú giơ tay chỉ Cam: `aim: [[2.9, 4.6, "far", "near"]]`.
   - Sau câu của chú, cho Cam quay nhìn người xem khoảng một giây (đổi `look` của Cam từ khoảng giây 4,4).
   - Chụp lại đầu cảnh: Cam đang sát mép trái, lúc còn đứng xa lưới có thể lọt ra ngoài hình.

## Nên sửa
2. **[k5, giây 37,2-41,2] Nói "góc này" mà không thấy Cam đánh vào góc đó.** Cú phông góc trái xảy ra ngay lúc dải vàng chuyển cảnh, dưới chữ "HÈN GÌ CHÚ". Tới lời "góc này" (39,4-40,3) thì cầu đang bay ngược về Cam. Thêm nhãn cho Cam: "Góc này!" ở giây 0,4-1,9 của k5, "Góc kia!" ở giây 0-0,9 của k5b.
3. **[k3, giây 27,9-30,0] Chữ "CHÚ RỜI CHỖ" hiện trước khi chú nhúc nhích khoảng 2 giây.** Suốt lúc đó chú vẫn đứng trong vòng, chữ trái với hình và lộ trước cú bất ngờ. Dời mốc đổi chữ từ 2,6 sang khoảng 4,7. Cho "Ủa?" hiện sớm hơn, khoảng 3,1, để cả đoạn khựng đọc ra là bất ngờ.
4. **[k2b giây 21,5; k5 giây 38,0-40,3] Nhãn "Chỗ của chú" che cầu và che chân chú.** Ở k2b, cầu chui sau mép trái nhãn đúng lúc qua lưới. Ở k5, chú chạy ra góc trái thì hai chân nằm sau nhãn. k2 và k2b: dời nhãn sang phải, thử `[190, 92]`. Riêng k5: đặt nhãn bên phải vòng, thử `[225, 0]`.
5. **[k4, giây 31,6-34,3] Hình đứng hẳn 2,7 giây, máy cũng không nhích.** Lời nói "Cam nhìn chỗ chú vừa đứng", nhưng nhìn từ sau lưng không thấy Cam quay đầu. Cho máy tiến chậm về phía vòng trống trong đoạn này. Giữ nguyên mốc cắt 34,3 vì đang khớp chữ "nãy giờ".
6. **[hook, giây 2,3-4,1] Sau khi cầu rơi có gần 2 giây không ai cử động.** Chưa quá ngưỡng 3 giây, nhưng nằm ở chỗ dễ bị lướt nhất. Cho Cam quay nhìn người xem từ khoảng 2,9 thay vì 4,3; nhãn "Cảm ơn nha!" giữ ở 4,1 vì khớp giọng.

## Điểm
| Mục | Điểm | Lý do |
|---|---|---|
| Mở đầu | 4 | Cú đập ở giây 0,2, cầu rơi khoảng 1,5, tắt tiếng vẫn hiểu; rồi đứng gần 2 giây (lỗi 6) |
| Giữ chân | 3 | Câu hỏi "cảm ơn cái gì" kéo tốt tới k5, nhưng k6 đứng im 5,6 giây (lỗi 1) |
| Giá trị | 5 | Gài và trả đủ, chú chạy là cú lật thật, lần cảm ơn cuối có dư vị |
| Lời đọc | 5 | Khớp từng chữ với kịch bản đã duyệt; chưa chấm được cách phát âm |
| Hình | 4 | Vòng của chú và ba lần chiếu lại kể được chuyện; vướng lỗi 2, 3, 4, 5 |
| Kết và title | 5 | Câu hỏi dễ trả lời, "Tới lượt chưa?" buồn cười, title đúng và có từ khoá |

## Đã tra
**Những chỗ được hỏi**
- **Vòng "Chỗ của chú":** thấy được. Ở k1, k3, k5 vòng nhỏ và mảnh, nhưng nhãn vàng kéo mắt tới. Ở ba lần chiếu lại thì to, rất rõ.
- **k4 chiếu lại ba lần:** hiểu ngay. Mỗi lần khoảng một giây, cùng góc sau lưng chú, vệt cam chạy thẳng tới người trong vòng, đếm ×1, ×2, ×3. Góc này khác kịch bản (cùng góc k3) nhưng rõ hơn, nên giữ.
- **k3 chú khựng:** đọc ra được là bất ngờ, nhờ Cam vung mạnh mà cầu đi chậm, và nhờ "Ủa?". Chú đứng tới 30,0 mới bước, cầu chạm đất khoảng 30,3. Chữ đổi sớm làm yếu đi (lỗi 3).
- **k5b chú chạy:** nhanh và hợp lý. Chú băng từ góc trái cuối sân lên góc phải trước lưới trong khoảng 1,2 giây trên hình, thấy trọn đường chạy, tới nơi mới quay chậm. Không trái với k3, vì ở k3 chú đứng khựng trước.
- **Bảng điểm (Cam–chú):** đúng ở mọi cảnh có bảng, chỉ đổi khi cầu chạm đất: 12–20 thành 12–21; 6–20 thành 6–21; 9–14 thành 10–14; 10–14 thành 10–15; 18–20 thành 18–21.
- **Ảnh bìa:** cùng nền tím và khung chữ với `luat-15-diem` nhưng không lẫn. Bìa này nhìn từ phía chú, chú to ở góc phải nhìn người xem, Cam bật nhảy sau lưới, không huy hiệu, không vệt cầu. Thu còn 200 px vẫn đọc được hai dòng và "Cảm ơn nha!".

**Chỗ khác**
- k7: giữa hai câu thoại dáng người ít đổi, nhưng máy tiến rõ và nhãn đổi người nói, chấp nhận được.
- "-1", "+1" ở k1, k3, k5b chạm mép vòng đáp, vẫn thấy cầu.
- title.md đúng nội dung video.
- Không có khẳng định kỹ thuật mới so với kịch bản, nên không tra lại nguồn.

## Người dùng cần xem, nghe lại
Tôi không nghe được âm thanh, nhờ bạn nghe:
- Giây 4,4, khoảng 24-25 và khoảng 55-56: ba lần "cảm ơn nha!". Lần cuối có nghe ấm hơn không, hay y hệt hai lần đầu? Lời nói "nghe khác hẳn" nên chỗ này quan trọng.
- Giây 41-44: "Ai dè chú chạy nhanh dữ thần!", chữ "dữ thần" có tự nhiên không.
- Giây 46-52: câu hỏi của Cam và câu đáp của chú có tách nhau rõ không, vì cùng một giọng đọc.
