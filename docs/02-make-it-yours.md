# Chương 2: Đổi tên, màu sắc và hình ảnh / Chapter 2: Change the name, colours and pictures

[Tiếng Việt](#tiếng-việt) | [English](#english)

## Tiếng Việt

Thời gian: khoảng 15 phút. Cần trước: [chương 1](01-run-locally.md). Từ vựng kỹ thuật của chương này: [xem bảng ở cuối phần tiếng Việt](#từ-vựng-kỹ-thuật).

Mọi thứ bạn cần đổi đều nằm trong `src/config.ts` và thư mục `public`. Giữ nội dung bên trong **dấu ngoặc kép** `"như thế này"`.

### Nội dung và màu sắc

Mở `src/config.ts` và đổi:

| Trường | Là gì | Ví dụ |
|---|---|---|
| `APP.name` | Tên app (ứng dụng) | `"Quán Cà Phê Hội An"` |
| `APP.shortName` | Tên ngắn, hiện dưới biểu tượng trên điện thoại | `"Cà Phê"` |
| `APP.color` | Màu chính (nút, nhãn) | `"#E30B2E"` |
| `APP.background` | Màu nền trang | `"#0E0E14"` |
| `MY_TOKEN`, `MY_NFT` | Tên, symbol (ký hiệu) và mô tả của token và NFT | `symbol: "CAFE"` |

Lưu file. Trang trong trình duyệt tự cập nhật.

Tên dài tối đa 32 byte, ký hiệu tối đa 10 byte. Mỗi ký tự không dấu chiếm 1 byte; mỗi ký tự có dấu như `ồ` chiếm 2 hoặc 3 byte.

### Màu hex là gì?

`#9945FF` là một màu viết dạng **hex**: dấu `#` và sáu ký tự, chia làm ba cặp **đỏ, xanh lá, xanh dương**. Mỗi cặp đi từ `00` (không có) đến `FF` (nhiều nhất).

| Hex | Màu |
|---|---|
| `#FF0000` | Đỏ |
| `#00FF00` | Xanh lá |
| `#0000FF` | Xanh dương |
| `#FFFFFF` | Trắng |
| `#000000` | Đen |

Cách dễ nhất để chọn màu: gõ "color picker" vào Google. Một bảng chọn màu hiện ra: kéo đến màu bạn thích, rồi sao chép mã bắt đầu bằng `#`.

Thử ngay: đổi `APP.color` thành `"#FF0000"`, lưu, và xem các nút chuyển sang đỏ.

Nếu một giá trị bị sai, `npm run build` dừng lại và in một dòng nêu tên trường, ví dụ `config.ts: MY_TOKEN.name is 35 bytes, the limit is 32. Make it shorter.`

### Hình ảnh

Mọi hình phải là file **PNG hình vuông**. Có ảnh chụp hoặc file JPG? Đổi kích thước và chuyển sang PNG miễn phí tại https://squoosh.app (chọn PNG, đặt chiều rộng bằng chiều cao).

| Thay file này | Kích thước | Dùng cho |
|---|---|---|
| `public/icon-192.png` | 192 x 192 | Biểu tượng app trên điện thoại |
| `public/icon-512.png` | 512 x 512 | Biểu tượng lớn (cũng dùng làm biểu tượng tròn, nên để hình cách xa các mép) |
| `public/token/logo.png` | 512 x 512 | Logo token của bạn |
| `public/nft/art.png` | 1000 x 1000 hoặc nhỏ hơn | Hình NFT của bạn |

Giữ mỗi file dưới 1 MB. Trong VS Code, kéo file mới thả đè lên file cũ trong danh sách file.

Nếu thiếu hình, hình không phải PNG hoặc không vuông, build (biên dịch và đóng gói app) sẽ dừng và in một dòng cho biết file nào bị lỗi.

### Lưu và cập nhật lên GitHub

Thay đổi chỉ nằm trên máy bạn cho đến khi bạn **commit** (lưu một phiên bản thay đổi) và **push** (gửi commit lên GitHub). Sau đó site (trang web) tự build và deploy (triển khai) lại (bạn bật việc này ở chương 3).

**Trong VS Code hoặc terminal:**

```bash
git add .
git commit -m "My app"
git push
```

**Trên trình sửa code web của GitHub:** mở repo (kho mã nguồn) của bạn, bấm phím `.` (hoặc đổi `github.com` thành `github.dev` trên thanh địa chỉ), sửa file, mở **Source Control**, nhập commit message (mô tả ngắn cho commit), bấm **Commit & Push**. Muốn thay hình ngay trên GitHub: mở thư mục `public`, bấm **Add file**, rồi **Upload files**, và commit vào `main`.

Chờ một hai phút, rồi tải lại site.

Bạn đã hoàn thành chương này khi trang hiện tên và màu của bạn.

### Nhiệm vụ 1 (tùy chọn): Tạo thương hiệu của riêng bạn

Biến app mẫu thành **thương hiệu** của bạn trong 15 phút:

- [ ] Chọn một chủ đề: quán ăn yêu thích, câu lạc bộ, trò chơi, trường bạn...
- [ ] Chọn hai màu hợp nhau (màu chính và màu nền).
- [ ] Vẽ hoặc thiết kế một logo, rồi dùng nó cho `icon-192.png`, `icon-512.png` và `token/logo.png`.
- [ ] Viết một câu: token của bạn dùng để làm gì? (Bạn sẽ tạo nó ở chương 5.)

Cho người bên cạnh xem trên điện thoại. Họ có đoán được app của bạn dùng để làm gì không?

### Từ vựng kỹ thuật

| English | Tiếng Việt |
|---|---|
| App | ứng dụng |
| Build | biên dịch và đóng gói app |
| Commit | lưu một phiên bản thay đổi |
| Commit message | mô tả ngắn cho commit |
| Push | gửi commit lên GitHub |
| Site | trang web |
| Deploy | triển khai |
| Repository (repo) | kho mã nguồn |

Xem toàn bộ: [Bảng thuật ngữ](GLOSSARY.md#tiếng-việt).

## English

Time: about 15 minutes. Before this: [chapter 1](01-run-locally.md).

Everything you change is in `src/config.ts` and the `public` folder. Keep the text inside **double quotes** `"like this"`.

### The text and colours

Open `src/config.ts` and change:

| Field | What it is | Example |
|---|---|---|
| `APP.name` | The app's name | `"Hoi An Coffee"` |
| `APP.shortName` | The short name under the phone icon | `"Coffee"` |
| `APP.color` | The main colour (buttons, badges) | `"#E30B2E"` |
| `APP.background` | The page background | `"#0E0E14"` |
| `MY_TOKEN`, `MY_NFT` | Name, symbol and description of your token and NFT | `symbol: "CAFE"` |

Save. The page in your browser updates by itself.

A name can be at most 32 bytes and a symbol at most 10 bytes. A plain letter is 1 byte; a letter with marks, like `ồ`, is 2 or 3 bytes.

### What is a hex colour?

`#9945FF` is a colour written in **hex**: a `#` and six characters, in three pairs for **red, green, blue**. Each pair goes from `00` (none) to `FF` (the most).

| Hex | Colour |
|---|---|
| `#FF0000` | Red |
| `#00FF00` | Green |
| `#0000FF` | Blue |
| `#FFFFFF` | White |
| `#000000` | Black |

The easiest way to pick one: type "color picker" into Google. A colour picker appears: drag to the colour you like, then copy the code that starts with `#`.

Try it: set `APP.color` to `"#FF0000"`, save, and watch the buttons turn red.

If a value is wrong, `npm run build` stops with one line that names the field, for example `config.ts: MY_TOKEN.name is 35 bytes, the limit is 32. Make it shorter.`

### The pictures

All pictures must be **square PNG** files. Got a photo or a JPG? Resize and convert it for free at https://squoosh.app (choose PNG, set the width and height to the same number).

| Replace this file | Size | Used for |
|---|---|---|
| `public/icon-192.png` | 192 x 192 | App icon on your phone |
| `public/icon-512.png` | 512 x 512 | Large icon (also used as the round icon, so keep the picture away from the edges) |
| `public/token/logo.png` | 512 x 512 | Your token's logo |
| `public/nft/art.png` | 1000 x 1000 or smaller | Your NFT's picture |

Keep each file under 1 MB. In VS Code, drag the new file over the old one in the file list.

If a picture is missing, not a PNG, or not square, the build stops and prints one line telling you which file.

### Save and publish

Your changes stay on your computer until you **commit** (save a version) and **push** (send it to GitHub). Then the site rebuilds and redeploys by itself (you switch this on in chapter 3).

**In VS Code or a terminal:**

```bash
git add .
git commit -m "My app"
git push
```

**In the GitHub web editor:** open your repository, press the `.` key (or change `github.com` to `github.dev` in the address bar), edit the file, open **Source Control**, type a message, click **Commit & Push**. To replace a picture on GitHub instead: open the `public` folder, click **Add file**, then **Upload files**, and commit to `main`.

Wait a minute or two, then reload your site.

You are done when the page shows your name and colour.

### Mission 1 (optional): Build your own brand

Turn the template into **your brand** in 15 minutes:

- [ ] Pick a theme: a favourite food stall, a club, a game, your school...
- [ ] Choose two colours that go together (main and background).
- [ ] Draw or design a logo and use it for `icon-192.png`, `icon-512.png` and `token/logo.png`.
- [ ] Write one sentence: what is your token for? (You make it in chapter 5.)

Show the person next to you on your phone. Can they guess what your app is for?
