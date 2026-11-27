# Chương 2: Đổi tên, màu và hình / Chapter 2: Change the name, colours and pictures

[Tiếng Việt](#tiếng-việt) | [English](#english)

## Tiếng Việt

Thời gian: khoảng 15 phút.

Mọi thứ bạn cần đổi đều nằm trong `src/config.ts` và thư mục `public`. Giữ chữ bên trong **dấu ngoặc kép** `"like this"`.

### Chữ và màu

Mở `src/config.ts`. Đổi:

- `APP.name` và `APP.shortName`: tên app của bạn (tên ngắn hiện dưới biểu tượng trên điện thoại).
- `APP.color`: màu chính, viết dạng `#9945FF`.
- `APP.background`: màu nền trang, viết dạng `#0E0E14`.
- `MY_TOKEN` và `MY_NFT`: tên, ký hiệu (symbol) và mô tả của token và NFT của bạn. Tên dài tối đa 32 byte, ký hiệu tối đa 10 byte. Mỗi chữ có dấu, như `ồ`, chiếm 2 hoặc 3 byte.

Lưu file. Trang trong trình duyệt tự cập nhật.

Nếu một giá trị bị sai, `npm run build` dừng lại và in một dòng nêu tên trường bị sai, ví dụ `config.ts: MY_TOKEN.name is 35 bytes, the limit is 32. Make it shorter.`

### Hình ảnh

Mọi hình phải là file **PNG hình vuông**. Nếu bạn có ảnh chụp hoặc file JPG, hãy đổi kích thước và chuyển sang PNG miễn phí tại https://squoosh.app (chọn PNG, đặt chiều rộng và chiều cao bằng nhau).

| Thay file này | Kích thước | Dùng cho |
|---|---|---|
| `public/icon-192.png` | 192 x 192 | Biểu tượng app trên điện thoại |
| `public/icon-512.png` | 512 x 512 | Biểu tượng app, cỡ lớn (cũng dùng làm biểu tượng tròn "maskable", nên hãy để hình cách xa các mép) |
| `public/token/logo.png` | 512 x 512 | Logo token của bạn |
| `public/nft/art.png` | 1000 x 1000 hoặc nhỏ hơn | Hình NFT của bạn |

Giữ mỗi file dưới 1 MB. Trong VS Code, bạn có thể kéo file mới thả đè lên file cũ trong danh sách file, hoặc dùng Explorer / Finder để thay file.

Nếu thiếu hình, hình không phải PNG, hoặc không vuông, build sẽ dừng và in một dòng cho biết file nào bị lỗi.

### Lưu và đăng lên

Thay đổi của bạn chỉ nằm trên máy bạn cho đến khi bạn commit và push. Sau đó site tự build và deploy lại (bạn cài đặt việc này ở chương 3).

**Trong VS Code hoặc terminal:**

```bash
git add .
git commit -m "My app"
git push
```

**Trong trình sửa code trên web của GitHub:** mở repo của bạn, bấm phím `.` (hoặc đổi `github.com` thành `github.dev` trên thanh địa chỉ), sửa file, mở **Source Control**, gõ một lời nhắn, bấm **Commit & Push**. Nếu muốn thay hình ngay trên website, mở thư mục `public`, bấm **Add file**, rồi **Upload files**, và commit vào `main`.

Chờ một hai phút, rồi tải lại site của bạn.

Bạn xong chương này khi trang hiện tên và màu của bạn.

## English

Time: about 15 minutes.

Everything you change is in `src/config.ts` and the `public` folder. Keep the text inside **double quotes** `"like this"`.

### The text and colours

Open `src/config.ts`. Change:

- `APP.name` and `APP.shortName`: the name of your app (the short one sits under the phone icon).
- `APP.color`: the main colour, written like `#9945FF`.
- `APP.background`: the page background, written like `#0E0E14`.
- `MY_TOKEN` and `MY_NFT`: the name, symbol and description of your token and your NFT. A name can be at most 32 bytes and a symbol at most 10 bytes. Letters with marks, like `ồ`, take 2 or 3 bytes each.

Save. The page in your browser updates by itself.

If a value is wrong, `npm run build` stops with one line that names the field, for example `config.ts: MY_TOKEN.name is 35 bytes, the limit is 32. Make it shorter.`

### The pictures

All pictures must be **square PNG** files. If you have a photo or a JPG, resize and convert it for free at https://squoosh.app (choose PNG, set the width and height to the same number).

| Replace this file | Size | Used for |
|---|---|---|
| `public/icon-192.png` | 192 x 192 | App icon on your phone |
| `public/icon-512.png` | 512 x 512 | App icon, large (also used as the round "maskable" icon, so keep the picture away from the edges) |
| `public/token/logo.png` | 512 x 512 | Your token's logo |
| `public/nft/art.png` | 1000 x 1000 or smaller | Your NFT's picture |

Keep each file under 1 MB. In VS Code you can drag the new file over the old one in the file list, or use Explorer / Finder and replace the file.

If a picture is missing, not a PNG, or not square, the build stops and prints one line telling you which file.

### Save and publish

Your changes are only on your computer until you commit and push them. Then the site rebuilds and redeploys by itself (set it up in chapter 3).

**In VS Code or a terminal:**

```bash
git add .
git commit -m "My app"
git push
```

**In the GitHub web editor:** open your repository, press the `.` key (or change `github.com` to `github.dev` in the address), edit the file, open **Source Control**, type a message, click **Commit & Push**. To replace a picture on the website instead, open the `public` folder, click **Add file**, then **Upload files**, and commit to `main`.

Wait a minute or two, then reload your site.

You are done when the page shows your name and colour.
