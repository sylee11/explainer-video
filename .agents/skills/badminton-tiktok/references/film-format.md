# Cách viết `film.js`

Mẫu `film.js` hoàn chỉnh nằm ở `my-video/badminton/mau/film/<tên>.js` (dưới đây viết tắt `mau/film/`); `studio new <tên> --from <tên mẫu>` chép ra được. Thư mục `videos/` hay được dọn sau khi đăng, nên đừng trỏ mẫu vào đó.

Cảnh có một trong các thứ sau thì đọc thêm [film-mo-rong.md](film-mo-rong.md): lời thoại hoặc diễn xuất (`look`, `aim`, `relax`, `rage`), nét mặt và cử chỉ, hai giọng, vung nhử, đập vợt, "BỐP!", chạm lưới hay chạm người, chụp và chặn ở lưới, cú nhún, mô phỏng trận đấu.

```js
import { pace } from "../../lib/film-kit.js";
const rallies = [ /* pha cầu */ ];
const cuts = [ /* cảnh */ ];
export default { title: "...", stepWord: "CHIẾN THUẬT", rallies, cuts, cover: { ... } };
```
`stepWord` là chữ cạnh thanh tiến độ ("CHIẾN THUẬT", "LỖI", "BƯỚC"...). `meterWord` đổi chữ "BỰC" của thanh `rage`.
`theme`: màu sân và phòng, `"xanh-ngoc"` (mặc định), `"san-go"`, `"tim-chieu"`, `"xanh-la"`, hoặc `{ base: "san-go", court: "#..." }`; tên màu xem `COLORS` trong `lib/court.js`. Tường phải sáng vì chữ tiêu đề màu mực.

## Toạ độ
Mét. `x` sang phải nhìn từ sau lưng mình; `z > 0` là sân mình (`near`, cam), `z < 0` là sân đối thủ (`far`, xanh); lưới ở `z = 0`. Sân đơn: |x| < 2.59, |z| < 6.7. Hai người đều thuận tay phải.

## Pha cầu (`rallies`)
```js
{ id: "phong-bo-nho", duration: 5.4,           // giây cuối + khoảng 0.5
  shots: [
    { who: "far", t: -0.35, kind: "over", at: [0, -4.2], apex: 4.0 },                       // cú trước khi vào cảnh
    { who: "near", t: 0.95, kind: "over", at: [0.4, 4.7], apex: 4.0, name: "Phông sâu" },   // có name = được vẽ và gắn nhãn
    { who: "far", t: 2.4, kind: "over", at: [0.3, -5.6], apex: 4.0 },
    { who: "near", t: 3.8, kind: "over", at: [-0.5, 4.3], apex: 2.95, name: "Bỏ nhỏ", key: true, bend: 0.62, drag: 1.6 },
    { t: 4.85, land: [1.2, -1.15] } ],                                                       // cầu rơi
  near: [[-1.6, 0.2, 3.9], [2.2, 0, 3.8], [6, -0.2, 3.6]],   // chỗ đứng khi không đánh: [giây, x, z]
  far: [[-1.6, 0, -4], [0.5, 0.1, -4.0], [3.9, 0.3, -4.5]],
  miss: { who: "far", t: 5.0, kind: "lift", side: -1, at: [0.55, -3.1] } }                   // người thua với hụt
```
- Hai bên đánh luân phiên. `name` chỉ đặt cho cú mở (chấm trắng) và cú kết (vệt cam); cú kết có `key: true` để quay chậm. Có thể chỉ đặt tên cú kết.
- `at` là chỗ người đứng đánh, không phải chỗ cầu chạm vợt.
- `kind`: `over` = trên đầu (phông, đập, chém, bỏ nhỏ từ cuối sân, có bật nhảy); `net` = trước lưới, tầm cao; `lift` = múc từ dưới. `net`/`lift` cần `side`: 1 thuận tay, -1 trái tay.
- Lỗi đập cầu, chân không rời sàn: `arm` = đứng yên đập bằng mỗi cánh tay, `late` = ngả người với ra sau đầu; cả hai cần `apex` 2.7-2.9. Nhìn ngang mới thấy rõ: `[[-6.6, 2.2, 5.9], [0, 2.38, 3.75], 50]`.
- `apex` = độ cao đỉnh đường cầu (mét). Bỏ `apex` = cú đập thẳng, dùng `sag: 0.1, drag: 2.2`. `drag` lớn thì cầu ra nhanh rồi chậm dần; `bend` (0-1) dời đỉnh đường cầu về phía rơi.
- Đối thủ ăn điểm: để `far` có `key: true`, `land` ở `z > 0`, `miss.who: "near"`.

Con số hay dùng: phông `apex` 3.9-4.0 bay 1.4 giây; đánh thẳng/chéo sâu 3.15-3.2 bay 1.0-1.2; bỏ nhỏ từ cuối sân 2.95 bay 1.05; bỏ nhỏ trên lưới 2.0 bay 0.85; đập bay 0.45. `miss.t` khoảng 0.1-0.3 giây sau khi cầu rơi, `miss.at` thiếu một bước so với điểm rơi.

## Cảnh (`cuts`)
| Trường | Ý nghĩa |
|---|---|
| `id`, `rally` | tên cảnh, số thứ tự pha cầu (từ 0) |
| `say`, `sayAt` | lời đọc; trễ mấy giây (mặc định 0.1). Câu kéo qua các cảnh `join` phía sau |
| `title` | `"DÒNG 1\|DÒNG 2"` (viết một dấu gạch đứng) |
| `titles` | nhiều tiêu đề theo giờ: `[[0, "..."], [0.65, "..."]]`; thay cho `title` |
| `step` | số thứ tự ý: bật thanh tiến độ, vùng vàng và nhãn |
| `...pace(rallies[n], start, wide, zoom)` | tự tính `length`, `clock`, `cam` cho một ý; `start` 0.2-0.5 |
| `rally: n, ...beat(rallies[n], [wide, zoom], giây)` | như `pace` nhưng cảnh dài đúng số giây cho khớp lời đọc; nên dùng cho video có lời dài |
| `length`, `clock`, `cam` | tự đặt khi không dùng `pace`. `clock: [[giây cảnh, giây pha cầu], ...]`, `cam: [[giây, [vị trí], [điểm nhìn], fov], ...]` |
| `follow` | 0.35 = máy trôi theo người của mình |
| `quiet` | cận cảnh, không vẽ đường cầu |
| `join` | nối liền cảnh trước, không vệt chuyển cảnh |
| `point` | hiện "+1" khi không có `step` |
| `pointText` | chữ thay "+1", ví dụ `"-1"`; `""` = không hiện. Cảnh `quiet` có cầu rơi mà báo "điểm rơi ngoài vùng an toàn" thì thêm `pointText: ""` |
| `gapText` | chữ thay "Khoảng trống" |
| `labels` | `{ side, first: [dx, dy, u], gap: [dx, dy], last: [dx, dy] }`, pixel khổ dọc; `side: -1` đưa "+1" sang trái |
| `score` | bảng điểm dưới tiêu đề: `[[từ giây, điểm mình, điểm họ], ...]`; tên hai bên đổi bằng `scoreNames: ["MÌNH", "HỌ"]` ở cấp video. Bảng cao khoảng 96 px, nên hạ cảnh xuống (nâng `y` điểm nhìn) |
| `tint` | dòng hai màu cam khi không có `step` |
| `list`, `ask` | danh sách và câu hỏi ở cảnh kết |
| `week` | lịch bảy ngày dưới tiêu đề: `{ text: "Ví dụ một tuần:", days: [[giây hiện, "danh" hoặc "nghi"], ... bảy mục] }`. Máy lùi xa (`z` khoảng 14,5, `y` điểm nhìn 2.3) để cầu không chui sau lịch |
| `mark` | chữ thay số thứ tự trong `list`, ví dụ `"!"` |
| `pain` | dấu đau đỏ nhấp nháy ở vai phải: `[[từ, đến, "near"]]`; đi kèm `aim: [[từ, đến, "near", "near"]]` để ôm vai. Mẫu: `mau/film/dap-cau-dau-vai.js` |
| `card` | thẻ minh hoạ dưới tiêu đề: `[[từ, đến, "bua", 380, 682]]` = vợt nặng đầu giống cây búa, `"can"` = vợt nằm cân trên ngón tay; hai số cuối là tâm thẻ (khổ dọc) |

### Cảnh có lời dài
`import { beat, longer } from "../../lib/film-kit.js";`

- `beat` cần pha dài hơn thì giữ hình ở cuối. Giữ quá khoảng 1,2 giây là thấy đứng, khi đó dùng `longer(pha)`: thêm một lượt phông qua lại (2,8 giây) phía trước, hình vẫn chạy.
- Khai báo `const base = [...]` rồi `const rallies = [...base, longer(base[0]), ...]`, cảnh trỏ tới số thứ tự mới. Pha gốc phải mở bằng cú `over` của đối thủ ở giây -0.35.
- Thứ tự làm: ước lượng số giây, chạy `studio voice`, rồi sửa số giây theo độ dài giọng đo được.
- Mẫu đầy đủ: `mau/film/4-cach-len-trinh-v2.js`.

### Nhãn chỉ loé lên
Nhãn cú mở tắt trước cú kết 0,95 giây. Hai cú cách nhau dưới 1,6 giây thì nhãn chỉ loé: bỏ `name` của cú mở, giãn hai cú ra, hoặc quay chậm bằng `clock`. Nhãn cú kết hiện trước khi cầu rơi nên gọi tên cú đánh ("Bị đập"), không gọi tên kết quả ("Đỡ hụt").

### Góc máy đã dùng tốt
| Góc | `wide` | `zoom` |
|---|---|---|
| Sau lưng mình, lệch phải (cầu rơi sân đối thủ) | `[[1.4, 3.7, 11.2], [0, 1.2, -0.3], 48]` | `[[1.4, 3.6, 10.8], [0.4, 1.05, -1.2], 41]` |
| Sau lưng mình, lệch trái | `[[-3.3, 2.7, 10.4], [0.1, 1.1, 0], 48]` | `[[-3.1, 2.8, 9.8], [0.7, 0.95, -0.6], 41]` |
| Sau lưng đối thủ (mình đập xuống trước mắt) | `[[-2.9, 2.0, -10.6], [-0.4, 1.05, -1.0], 48]` | `[[-2.8, 1.8, -9.7], [-0.85, 0.85, -1.6], 46]` |
| Người bên trái, cầu rơi bên phải sân mình | `[[1.7, 2.6, 11.8], [0.2, 1.2, 0.6], 51]` | `[[1.7, 2.5, 11.5], [0.3, 1.0, 0.8], 50]` |
| Người bên phải, cầu rơi bên trái sân mình | `[[-1.7, 2.6, 11.8], [-0.2, 1.2, 0.6], 51]` | `[[-1.7, 2.5, 11.5], [-0.3, 1.0, 0.8], 50]` |
| Nhìn cao như truyền hình | `[[0, 7.4, 13.6], [0, 1.6, -0.6], 48]` | `[[0.2, 7.0, 12.6], [0.2, 1.2, -1.2], 43]` |
| Chếch cao, thấy bước chân của mình | `[[-2.6, 4.6, 12.6], [0, 1.6, 0.2], 48]` | `[[-2.4, 4.4, 12.0], [0.1, 1.3, 0], 46]` |
| Sau lưng mình, thấp (đối thủ đập xuống sân mình) | `[[2.9, 2.4, 11.4], [0.2, 1.3, 0.6], 50]` | `[[2.9, 2.2, 10.9], [0.5, 1.2, 1.0], 48]` |

Từ sau lưng đối thủ, trái phải trên hình ngược với `x`. Đổi góc ít nhất một lần trong video. Nâng `y` của điểm nhìn thì mọi thứ trong hình đi xuống; hạ thì đi lên.
Góc mở đầu và góc kết: xem `hook`, `hook2`, `outro` trong video mẫu.

## Đánh đôi
Thêm `near2` (đồng đội, băng vàng) và `far2` (đối thủ thứ hai) cạnh `near`, `far`; cả bốn đều dùng được trong `shots.who`. Sân đôi: |x| < 3.02.

| Trường | Ở đâu | Ý nghĩa |
|---|---|---|
| `near2`, `far2` | pha cầu | chỗ đứng, viết như `near` |
| `low: { near: [[0, 0.13], [7, 0.13]] }` | pha cầu | hạ thấp trọng tâm bao nhiêu mét, theo giờ pha cầu |
| `miss: [{...}, {...}]` | pha cầu | nhiều người cùng với hụt |
| `crash: true` | pha cầu | cố ý để hai đồng đội lao sát nhau (mặc định `check` báo lỗi khi gần hơn 0.95 m) |
| `roles: [[từ, đến, "near2", "Bạn lùi", dx, dy]]` | cảnh | nhãn trên đầu, chạy theo người; giờ tính theo cảnh; tối đa bốn chữ |
| `link: [[từ, đến, "Ngang hàng", "bad", [dx, dy]]]` | cảnh | vạch nối hai người mình trên mặt sân và chữ; `"bad"` = màu cam, báo sai |
| `labels.point: [dx, dy]` | cảnh | dời "+1"; `side: 0` = ngay trên điểm rơi |

- Người vắng mặt: cảnh `ghost: [[từ, đến, [x, z], "Đã tắt máy", [dx, dy]]]` = vòng đứt nét và nhãn trên sân; `dy` dương đặt nhãn dưới vòng (`[0, 106]`).
- Cố ý đánh ra ngoài: pha cầu `out: true`, `land` nằm ngoài vạch, cảnh `pointText: "NGOÀI!"`.
- So sánh hai đường cầu (nhanh/chậm, vồng/thẳng): quay chéo từ bên hông, `[[-7.6, 4.2, 10.4], [0.45, 2.1, 0.45], 52]`; nhìn từ sau lưng thì hai đường trông như nhau.
- Muốn thấy cầu chạm bên nào của lưới: đặt máy đúng mặt phẳng lưới (z = 0), `[[-4.2, 2.15, 0], [0.2, 2.2, 0], 50]`; lưới thành một vạch đứng.
- `cover` nhận `quiet: true`: bỏ vệt cầu, dùng khi thanh cam trông như cây gậy.
- Góc ngang sân: cầu rơi sâu quá z khoảng 2,5 m dễ ra ngoài vùng an toàn; chọn điểm rơi lệch về biên xa máy.
- Tua ngược: `clock` có giá trị giảm dần, `[[0, 1.9], [1.25, 0.75]]`; không phát tiếng cú đánh.
- Ôm vai: `aim: [[từ, đến, "near", "near"]]` (chỉ vào chính mình).
- Chạy nhẹ, chạy lùi: khai `near` đi tới đi lui theo z, kèm `relax` mức 0.55. Chạy tại chỗ: z dao động ±0,2 m mỗi nhịp 0,4 giây, `pace: 0.2`, máy nhìn ngang (hàm `spot` trong `mau/film/khoi-dong-truoc-tran.js`); nhích dưới 7 cm thì chân không nhấc.
- `rec: "Chữ bất kỳ"` đánh dấu cảnh xem lại; `check` không báo khi nhãn đè góc khung; đừng dùng chung với `list`, hai thứ đè nhau.
- Máy trước mặt hai người mình: cầu bay tới sẽ phóng to và đè tiêu đề, nên vào cảnh khoảng 0,25 giây trước lúc cầu rơi.
- Vung trễ: `miss` kiểu `over`, `t` trùng lúc cầu rơi hoặc sau tối đa 0,02 giây, cầu rơi lệch khoảng 0,65 m về phía tay cầm vợt.
- `plain` vẫn hiện "+1" khi cầu rơi; không muốn thì `pointText: ""` hoặc cắt cảnh trước lúc cầu rơi.
- `plain: true` = có `step` nhưng không vẽ vùng vàng và nhãn tự động; dùng khi `roles` là lời thoại (video hài). Mẫu: `mau/film/5-kieu-nguoi-vang-lai.js`, có hàm `sync` để khớp hình với từng chữ trong lời đọc (đo bằng `silencedetect`).
- Đội hình phải nhìn thấy trên mặt sân: dùng góc máy cao (`BACK`, `HIGH`, `DEEP`, `SIDE` trong file mẫu), không dùng góc thấp.
- Hai đối thủ cách nhau ít nhất 1.5 m theo `x`, không thì chồng lên nhau trên hình. Người trước và người sau của mình cũng lệch `x` khoảng 1 m.
- Người cần đổi chỗ trước-sau: một người đi đường `x` âm, một người đi đường `x` dương để không xuyên qua nhau; cho 1.1-1.9 giây.
- Nhãn vai trò tắt trước khi nhãn "Khoảng trống" hiện; `check` báo khi chữ đè lên nhau.

## Ảnh bìa (`cover`)
```js
cover: { rally: 3, at: 3.68, title: ["4 CHIÊU", "ĂN ĐIỂM"], badge: ["ĐÁNH", "ĐƠN"], cam: [[-2.2, 1.35, -9.3], [-1.0, 1.36, -2.6], 45] }
```
`at` = giây trong pha cầu, thường 0.13-0.15 sau khi cầu rơi. Thêm được `labels: { side: -1 }`, `pointText`, `point: false`, `badgeLeft: true`. Trong `thumbnail.png`, chữ chiếm nửa trên; người và vòng đáp nằm trong nửa dưới, không chạm mép và chữ STICKMAN BADMINTON ở góc trái dưới.

## Sửa lỗi `check`
| Báo lỗi | Cách sửa |
|---|---|
| Đổi vận tốc quá lớn, trượt chân | Người phải chạy quá xa hoặc quá gấp: chỗ đứng kế tiếp cách cú đánh ít nhất 1.1 giây; `miss.at` cách chỗ đứng trước đó không quá 0.6 m nếu chỉ có 0.7 giây (cách 0.9 m là giật); hoặc giãn thời gian cú |
| Cú đánh: qua lưới dưới 1.6 m hoặc mặt vợt lệch trên 40° | Tăng `apex`, chỉnh `bend`, dời `at` gần/xa lưới, đổi `kind` |
| Rơi ngoài sân đơn | Sửa `land` |
| Nhãn đè người/vợt | Dời `labels.gap`, `labels.last` hoặc `labels.first`; thử đổi dấu dx/dy. `check` lại cả hai khổ |
| Ngoài vùng an toàn TikTok | Hạ `y` điểm nhìn của `zoom` để điểm rơi đi lên; nhãn thì dùng dy âm (`[60, -150]`) |
| Người ra ngoài khung | Lùi máy hoặc tăng fov |
| Cầu ngoài khung, "cầu bay ngang tiêu đề" | Giảm `apex` (thấp nhất khoảng 3.1 với cú sâu) hoặc nâng `y` điểm nhìn của `wide` thêm 0.1-0.3 để cầu nằm dưới tiêu đề |
| DÀI (lời đọc) | Rút lời |
| "+1" đè lên người (chỉ thấy bằng mắt) | Đổi `labels.side` |
