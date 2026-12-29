# `film.js` mở rộng: diễn xuất và động tác đặc biệt

Phần nền (toạ độ, pha cầu, cảnh, góc máy, sửa lỗi `check`) ở [film-format.md](film-format.md). Mỗi mục dưới đây đứng riêng, chỉ đọc mục cần. `mau/film/` = `my-video/badminton/mau/film/`.

## Diễn xuất, thoại, kể chuyện
Diễn xuất (video hài, mẫu `mau/film/5-kieu-nguoi-vang-lai-v2.js`), giây tính theo cảnh, `ai` = `near`, `near2`, `far`, `far2`:

- `look: [[từ, đến, ai, nhìn ai hoặc "cam"]]` quay đầu; `"cam"` = nhìn thẳng người xem.
- `aim: [[từ, đến, ai, chỉ vào ai]]` giơ tay trái chỉ; đi kèm `look`. Nhìn từ sau lưng hoặc chính diện thì tay bị thân che: tách ra cảnh `join`, cắt máy sang góc chéo đúng lúc chỉ. Góc đã dùng tốt: hai người gần lưới `[[-8.2, 2.6, 4.4], [0, 1.75, 0.1], 46]`; cam chỉ sang xanh `[[-7.8, 3.3, 7.6], [-0.5, 1.7, -0.1], 50]`; xanh chỉ về cam `[[9.0, 3.5, 7.4], [0.1, 1.7, 0.45], 51]`.
- Cảnh kể chuyện: `import { staged } from "../../lib/film-kit.js"`, rồi `...staged(rallies[n], clock, [góc a, góc b], [[điểm trước], [điểm sau]])`: tự tính `length`, `cam`, và đổi bảng điểm đúng lúc cầu rơi. Cảnh vẫn phải ghi `rally: n`.
- Người đứng nói chuyện, đi lại: dùng đoạn sau khi cầu rơi của một pha ngắn, kéo dài `near`/`far` tới chỗ mới (đi vòng qua cột lưới: x khoảng -3,5, đổi dấu z). Cảnh tiếp sau khi cầu đã rơi: thêm `pointText: "", quiet: true` để "+1" và vệt cầu không hiện lại; cặp này cũng tắt lỗi điểm rơi ngoài vùng an toàn, nên tự xem lại bằng mắt.
- Có bảng điểm mà cầu bay cao qua đầu cam: góc `[[-1.7, 6.2, 14], [-0.1, 1.45, 0.6], 49]`, `apex` khoảng 3,45.
- `ghost` ở sân bên kia dễ bị lưới che: dùng góc cao `[[-1.7, 9.2, 12.7], [0, 2.0, 0.2], 50]`, nhãn lệch `[-225, 0]`.
- Pha chạy xa bị giật chân: thêm `pace: 0.17` tới `0.19` cho pha đó, dùng được ở mọi video.
- Chiếu lại một cú: chép pha cầu, chỉ để `name` và `key` ở cú cần xem (chỉ cú có `name` đầu và cuối pha mới có vệt; `quiet` thì không vệt). Mẫu: `replay()` trong `mau/film/thua-mai-ong-chu.js`.
- "+1", "-1" rơi gần người: `labels: { side: 0, point: [0, 250] }` đặt chữ dưới điểm rơi.
- Hai người mình chỉ nhau, nhìn từ sau lưng: tay chỉ (trái) phải nằm phía người kia, không thì thêm `lefty: ["near2"]` cho người đó suốt phim; đứng cách nhau từ 2,1 m. Nhãn không đè đối thủ phía xa: `[[0.1, 2.15, 11.0], [-0.06, 1.4, 2.6], 48]`.
- `rage` (thanh đo) chỉ hiện khi cảnh có `step`; video hài đặt `stepWord` hợp nội dung ("CÂU").
- `relax` phủ lên lúc đang đánh cầu sẽ làm hỏng cú đánh: bắt đầu sau khi vung xong, khoảng 0,6 giây.
- Máy lia sát người ngoài khung làm `check` báo "nhãn đè" hàng nghìn px: dời người đó ra sau ống kính.
- Góc cho cảnh diễn: trước mặt hai người mình, chếch phải `[[2.6, 2.1, 0.2], [-0.1, 1.55, 4.2], 62]`; cận mặt xanh thấy tay chỉ `[[-1.9, 2.4, 1.3], [0.35, 1.95, -3.6], 50]`; chéo cao thấy ghế chờ `[[7.6, 7.0, 10.6], [-1.0, 1.35, 0.3], 54]`.
- Quay mặt người mình từ gần lưới: cho cầu bay dọc hai biên, không thì cầu lao vào ống kính.
- Máy đặt trước mặt hai người mình (thấy mặt khi nói chuyện): `[[0.4, 1.8, 0.1], [0, 1.25, 4.9], 66]`, hai người ở x ±0,85, z khoảng 4,8. Phải đi với `relax`, không thì vợt che mặt. Cầu của họ có thể bay qua ống kính. Cận mặt một người bên kia lưới: `[[-0.9, 2.3, 2.2], [0.3, 1.7, -2.9], 50]`.
- Đứng bình thường: pha cầu thêm `relax: { near: [[từ, đến]], far: [[...]] }` theo giờ pha cầu: người thẳng, vợt buông xuống. Dùng cho mọi cảnh nói chuyện, nghỉ giữa hai quả; tránh khoảng có cú đánh. Kết hợp `aim`, `look`. Mẫu: pha `noi-chuyen` trong `mau/film/thua-mai-ong-chu.js`.
- Mỗi pha cầu phải có ít nhất một cú có `name`, không thì trang báo lỗi `t0`.
- `fume: [[từ, đến, ai, cỡ]]` dấu tức giận cạnh đầu.
- `rage: [từ %, đến %, giây bắt đầu tăng]` thay thanh tiến độ bằng thanh "BỰC", tăng dần qua từng ý.
- Người ngồi chờ ngoài biên: khai `bench: [{ id: "wait1", at: [-3.75, 2.15] }, ...]` và `benchEmpty: [[x, z]]` (ghế trống) ở cấp video, bật bằng `bench: true` ở cảnh. `id` dùng được trong `roles`, `look`, `fume`. Nhãn `ghost` bắt đầu bằng `~` sẽ bị gạch bỏ.
- `cover` nhận `look`, `aim`, `fume`, `roles`. Mặt chỉ thấy rõ khi góc máy gần (z khoảng 11-12), nên chuyển máy lại gần lúc phản ứng.

## Biểu cảm khuôn mặt, cử chỉ, hai giọng đối đáp
Mẫu: `mau/film/danh-cau-bang-mom.js`. Mặc định tắt; phim có `face` ở bất kỳ cảnh nào thì mọi nhân vật có mặt vẽ (lông mày, mắt, miệng), băng đầu nhích lên trán. Giây tính theo cảnh.

| Trường | Ở đâu | Ý nghĩa |
|---|---|---|
| `face: [[từ, đến, ai, tên]]` | cảnh, `cover` | vẻ mặt: `dac_y` nhếch mép, `thach` cười toe nháy mày, `gong` nghiến răng, `nghi` ngờ ngợ, `ngac` trợn mắt, `lo` toát mồ hôi, `bo_tay` cười bất lực, `kho_tin` nhăn mặt, `tinh_bo` tỉnh queo. Thêm mới trong `lib/face.js` |
| `talk: [[từ, đến, ai]]` | cảnh | miệng mấp máy; lấy mốc từ `source/moc-loi.md` |
| `pose: [[từ, đến, ai, tên]]` | cảnh, `cover` | `gai-dau`, `xua-tay`, `nhun-vai`, `vuot-cam`, `chong-nanh`; đi kèm `relax` |
| `hold: [[từ, đến, ai]]` | cảnh | cầm cầu ở tay trái |
| `by: "cam"` và `voices: { cam: { name, rate, pitch } }` | cảnh, cấp video | mỗi nhân vật một giọng Microsoft |
| `spin: true` | cú | cầu bay lộn vòng (bỏ nhỏ xoáy) |
| `own: { clip: dive, hit: 1, ground: true }` | cú | lao người cứu cầu (`lib/strokes.js`), nhìn ngang sân mới rõ |
| `kind: "over", own: { clip: aroundHead, hit: 1.5 }` | cú | choàng đầu góc trái cuối sân (thuận tay phải, `lib/strokes.js`); cầu chạm vợt cách chỗ đứng khoảng 0,45 m về bên trái; mẫu: `mau/film/cau-choang-dau.js` |
| `bars: true` | cảnh | sọc màu mất sóng, kèm tiếng nhiễu |

- Mặt đọc rõ khi máy cách khoảng 2,3 m (hàm `close` trong mẫu). Ở thế chờ, vợt che mặt: đặt máy lệch về phía tay trái của người đó (`near`: x âm, `far`: x dương).
- Microsoft nghỉ khoảng 0,9 giây sau "!" và "?", 0,25 giây sau dấu phẩy: muốn dồn nhịp thì dùng dấu phẩy.

## Vung nhử, đập vợt xuống sàn, tiếng "BỐP!"
Mẫu: `mau/film/kieu-nguoi-de-bi-ne.js`. Hai động tác nằm trong `lib/strokes.js`, khai ở `miss` bằng `own`.

| Trường | Ở đâu | Ý nghĩa |
|---|---|---|
| `{ who, t, at, own: { clip: feint, hit: 1, ground: true } }` | `miss` | vung nhử một nhịp, không chạm cầu; đặt trước cú thật 0,95 giây |
| `{ who, t, at, own: { clip: slam, hit: 1, ground: true } }` | `miss` | đập vợt xuống sàn, tay vẫn cầm vợt; `t` = lúc khung chạm sàn, cách cú trước ít nhất 1,1 giây. Nhìn từ bên hông sân của người đó mới rõ |
| `bang: [[giây cảnh, [x, y, z], "BỐP!", dx, dy]]` | cảnh, `cover` | bong bóng nổ, kèm tiếng và máy giật nhẹ |
| `stepText: "ĐÁNH DỞ"` | cảnh | thay chữ "KIỂU 4" cạnh thanh đo hoặc thanh tiến độ |
| giật mình | pha cầu | `low: { near: [[t, 0], [t + 0.14, 0.13], [t + 0.5, 0]] }` |

## Pha tranh cãi: chạm lưới, chạm người, chạm khung
Tất cả khai ở pha cầu, mặc định tắt, giờ tính theo pha cầu nên quay chậm hay chiếu lại đều khớp. Mẫu: `mau/film/4-pha-hay-cai-nhau.js`.

| Trường | Ý nghĩa |
|---|---|
| `netShake: [[giây, x, mét]]` | lưới bị đẩy và rung, có vạch va chạm vàng ở mép lưới; `mét` khoảng 0.22-0.26, dương = đẩy về phía sân đối thủ |
| `touch: { who: "near", t }` | cầu của cú cuối trúng ngực người đó lúc `t` rồi rớt xuống `land` (`land` ngay trước chân, `t` của `land` trễ hơn khoảng 0.5 giây); đứng ngoài sân thì thêm `out: true` |
| cú có `rim: true` | cầu chạm khung trên của vợt thay vì mặt dây |
| `kind: "tap"` | gõ cầu sát lưới, chân không rời sàn: `at` z khoảng 0.8, vợt theo đà qua phía trên mép lưới từ 0.05 tới 0.37 giây sau khi chạm rồi rút về, không chạm lưới |

- Vợt quẹt lưới lúc cầu còn bay: cú `over` ở z = 1.43, đầu vợt tới mép lưới 0.085 giây sau khi chạm cầu; đặt `netShake` đúng lúc đó.
- Quẹt lưới sau khi cầu rơi: cú `over` ở z = 1.8 (không tới lưới), rồi `miss` của chính người đó kiểu `net` ở z = 1.0, `netShake` khoảng 0.23 giây trước `miss.t`. Tìm lúc chạm: in `rw + 0.62 * racket` theo giờ, xem khi nào z đổi dấu.
- Góc thấy rõ mép lưới: `[[-6.2, 3.3, 8.4], [0.2, 1.75, -0.5], 48]`; cận chỗ quẹt: `[[-3.6, 2.1, 3.6], [0.35, 1.45, -0.5], 50]`; ngang lưới, thấy cả hai người: `[[-7.9, 2.3, 1.8], [0.2, 1.85, -0.6], 52]`.
- Nhìn từ sau lưng thì thân người che mất chỗ cầu chạm áo: cắt cảnh `join` sang góc ngang `[[-5.2, 1.9, 5.9], [0.1, 1.55, 6.4], 50]`.

## Cầu cao thấp trên mép lưới, chụp và chặn tại lưới
Mặc định tắt. Mẫu: `mau/film/bo-nho-hay-bi-chup.js`.

| Trường | Ở đâu | Ý nghĩa |
|---|---|---|
| `kind: "kill"` | cú | chụp cầu, đứng tại chỗ, vung ngắn, vợt không qua lưới. `high` 0 = chạm ở 1,8 m, 1 = 2,1 m (mặc định 0.5). `at` z khoảng -1.15, chạm cầu ở z khoảng -0.45; đi kèm `sag: 0.06, drag: 1.2`, cầu rơi sau 0,41 giây. Cặp sai/đúng: cho họ đứng ở z -2.17 tới lúc mình chạm cầu, rồi mới lao lên chụp |
| `kind: "block"` | cú | chặn nhẹ: cùng thế, gần như không vung; `apex` 1.86, cầu rơi sau 0,7 giây ở z khoảng 1 |
| `guard: { far: [[từ, đến]] }` | pha cầu | giơ vợt sẵn cao hơn mép lưới; mất 0,32 giây để giơ xong, tự nhường lúc đang đánh |
| `over: [{ shot, text, good, until, dx, dy }]` | cảnh | vẽ đường cầu của cú thứ `shot` (đếm từ 0), cột đo từ mép lưới tới cầu lúc qua lưới, và nhãn. Đỏ, hoặc xanh lá khi `good: true`. `until` = giờ pha cầu. Dùng với `quiet: true`; nhãn đặt lệch `dx` 95-200 để không che cầu |

- Cầu qua lưới nhìn phân biệt được: sát mép 1,65-1,7 m (`net`, `apex` 1.69), hở một chút 1,95 m (`apex` 1.98), bổng 2,6 m (`apex` 2.65), đều với `bend: 0.5, drag: 0.5`, bay 0,95 giây. Cú đứng của `net`: z ±1.8.
- Chỉ `far` đã thử với `kill`, `block`, `guard`.
- So độ cao: máy ngang lưới `[[-8.3, 2.0, 0], [0.1, 1.9, 0.1], 51]` (lưới là vạch đứng), hoặc chếch `[[-8.7, 2.7, 3.8], [0.1, 1.85, 0.68], 51]`.
- Cầu rơi quá vạch giao cầu trước: đặt máy dọc theo vạch `[[-7.2, 3.4, -2.2], [0.7, 0.95, -1.9], 50]`; nhìn từ sau lưng thì lưới che vạch.
- Chạy lùi gấp từ lưới về cuối sân bị giật chân: thêm `hop: { far: [] }` cho pha đó.

## Cú nhún (split-step) và so nhịp
Mặc định tắt. Mẫu: `mau/film/cu-nhun-xuat-phat.js`.

| Trường | Ở đâu | Ý nghĩa |
|---|---|---|
| `hop: { near: [[giây rời sàn, { air, wide, high, lead }]] }` | pha cầu | chùng gối từ 0,32 giây trước, rời sàn đúng giây đã ghi, đáp sau `air` (0.13) với hai chân cách tâm `wide` (0.4) mét, mũi chân nhấc `high` (0.06). `lead: "r"` = chân phải bước trước, tức chân trái đạp (cầu sang phải); `"l"` = ngược lại |
| `hop: { near: [] }` | pha cầu | không nhún nhưng chạy cùng kiểu chân với bản có nhún, để so sánh công bằng |
| `relax: { near: [[từ, đến, 0.4]] }` | pha cầu | số thứ ba = đứng thẳng bao nhiêu phần (mặc định 1) |
| `beat: { hit, span, good, text }` | cảnh | thanh nhịp dưới tiêu đề: vạch xanh dương = giây đối thủ chạm cầu, khối màu = lúc nhún, mũi tên = lúc này. `good: true` = khối xanh lá "NHÚN ĐÚNG LÚC". Tắt tiếng vẫn hiểu sớm, đúng, trễ |
| `spark: true` | cảnh | toé sáng ở vợt đối thủ lúc chạm cầu |
| `rec: "Quay chậm"` | cảnh | khung máy quay điện thoại |

- Đúng nhịp: `hop` = giây đối thủ chạm cầu. Trễ: +0.36. Sớm: -0.52. Muốn chạy: để chỗ đứng cũ tới 0,12 giây sau lúc rời sàn rồi mới tới cú kế tiếp.
- Cú nhún cần khoảng trống từ 0,34 giây trước tới 0,18 giây sau, và cách cú `over` của chính người đó: từ 0,7 giây sau khi đánh, và ít nhất 0,7 giây trước cú kế. Trùng thì trang báo lỗi.
- Pha có `hop` luôn kèm `pace` 0.14 tới 0.17.
- Hai pha phải cùng đường cầu mà một pha đỡ được, một pha rơi: dò `at`, `apex`, `bend`, `drag` của pha đỡ được cho cầu trùng pha rơi (lệch dưới 6 cm).
- Cảnh có `beat`: `y` điểm nhìn khoảng 1.45 thì thấy đủ thanh, vợt đối thủ và bàn chân mình trên mốc 1500. Góc `[[2.7, 3.7, 11.0], [0.05, 1.5, 0.4], 49]`. Cận hai chân, thấy mặt: `[[-1.0, 1.0, 0.35], [0.1, 0.8, 3.1], 70]` (z máy phải lớn hơn 0.2, không thì lưới che hết hình).

## Mô phỏng trận đấu thật

Chỉ dùng khi trận đấu là một cảnh trong video có lời đọc. Cả phim là một pha cầu thật, không lời: [phim-hanh-dong.md](phim-hanh-dong.md).

- Spec: `lefty: ["near"]` = người thuận tay trái. `pace: 0.215` = chạy nhanh như thi đấu (chân mềm hơn, giới hạn giật 4.5 thay vì 2.2). `top` (mét) = cao độ điểm điều khiển đường cầu, thay cho `apex`/`sag`. `low` = hạ trọng tâm khi chạy nhanh.
- Cảnh: `match: true` (kèm `quiet: true`) = vệt cầu theo màu người đánh, vòng màu dưới chân, số cú; `count: false` tắt số cú; `track: 0.42` = máy lia ngang theo hai người; `roles` dùng được cả đánh đơn.
- Đường cầu phải hợp vật lý: vận tốc rơi giới hạn khoảng 6,8 m/s, nên cầu bay 2 giây phải lên cao khoảng 7 m. Cầu ra khỏi khung hình gốc thì tính theo thời gian bay, đừng đoán.
- Hai cú `over` của cùng một người phải cách nhau từ 1 giây; gần hơn thì dùng `net` hoặc `lift`.
- Đối chiếu ảnh gốc và ảnh mô phỏng ở cùng giây trước khi giao. Không dùng tên tuyển thủ, logo tài trợ, hình hay tiếng của video gốc.
