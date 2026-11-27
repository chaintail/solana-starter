# Chương 3: Đưa app lên Internet và sử dụng trên điện thoại / Chapter 3: Put your app on the internet and on your phone

[Tiếng Việt](#tiếng-việt) | [English](#english)

## Tiếng Việt

Thời gian: khoảng 20 phút. Cần trước: [chương 1](01-run-locally.md). Từ vựng kỹ thuật của chương này: [xem bảng ở cuối phần tiếng Việt](#từ-vựng-kỹ-thuật).

```mermaid
flowchart LR
  push["Bạn push lên main"] --> build["GitHub Actions build"] --> pages["GitHub Pages"] --> phone["Điện thoại của bạn bè"]
```

### 1. Bật GitHub Pages

1. Trong repo (kho mã nguồn) của bạn, mở **Settings**, rồi **Pages**.
2. Ở mục **Source**, chọn **GitHub Actions** (máy build tự động của GitHub).
3. Mở tab **Actions**. Lần chạy đầu tiên đã xong trước khi GitHub Pages (dịch vụ chạy site của GitHub) được bật, nên nó bỏ qua bước deploy (triển khai). Bấm vào lần chạy đó: phần tóm tắt ghi "One more step". Bấm **Re-run all jobs**.
4. Khi lần chạy chuyển sang màu xanh, mở job **build**. Một dòng bắt đầu bằng "Your site lives at" cho biết địa chỉ site (trang web) của bạn, có dạng `https://YOUR-NAME.github.io/YOUR-REPO/`.

### 2. Lưu thay đổi và push

![App của bạn trên Internet](images/01-home.png)

Trong VS Code, mở **Source Control** (biểu tượng nhánh bên trái), nhập commit message (mô tả ngắn cho commit), bấm **Commit**, rồi **Sync Changes**. Mỗi lần push (gửi commit lên GitHub) lên `main`, site được build (biên dịch và đóng gói app) lại. Có thể mất đến 10 phút thì điện thoại mới thấy phiên bản mới.

### 3. Hai điều cần nhớ về địa chỉ

- **Chọn tên repo một lần thôi.** Đổi tên repo thì địa chỉ cũng đổi, và hình ảnh của các token, NFT bạn đã tạo sẽ không hiển thị được nữa.
- **Dùng chữ thường.** Địa chỉ site luôn là chữ thường. Gõ địa chỉ có chữ hoa sẽ ra lỗi 404.

Muốn biết vì sao? Xem [phần kỹ thuật ở cuối chương](#tìm-hiểu-thêm-vì-sao-địa-chỉ-kết-thúc-bằng-your-repo).

### 4. Những gì ai cũng xem được

- **Repo công khai là công khai.** Mọi file bạn commit (lưu một phiên bản thay đổi) vào repo Public đều ai cũng đọc được, **kể cả sau khi bạn xóa file**: lịch sử git vẫn giữ nó. Lỡ commit một khóa bí mật? Hãy coi như nó đã lộ và đổi khóa mới ngay.
- **Giá trị `VITE_` là công khai.** Mọi giá trị bắt đầu bằng `VITE_` được sao chép vào JavaScript mà site gửi cho mọi người. Vì vậy **đừng bao giờ đặt private key (khóa riêng tư) hay mật khẩu vào giá trị `VITE_`**, cả trong `.env` lẫn trong **Settings > Secrets and variables > Actions > Variables**. Chúng là Variables, không phải Secrets, vì đằng nào chúng cũng công khai.
- Nếu dùng khóa Helius, hãy giới hạn nó trong Helius chỉ cho site của bạn (`YOUR-NAME.github.io`) và `localhost`.

### 5. Cài lên điện thoại

| Điện thoại | Làm thế này |
|---|---|
| **Android** | Mở địa chỉ của bạn trong Chrome, bấm menu, rồi **Install app** (hoặc nút **Install app** trên trang). App hiện trên màn hình chính như một app thật (PWA: app web cài được lên điện thoại). |
| **iPhone** | Mở địa chỉ trong Safari. App nhận ra iPhone và hiện nút **Open in Phantom**: bấm vào để mở site bên trong Phantom. |

![Nút Open in Phantom trên iPhone](images/20-ios-open-in-phantom.png)

Ở cuối trang có chữ `Build` và một mã ngắn. Sau mỗi lần push, so mã này với commit mới nhất trên GitHub. Khi có phiên bản mới, một thanh hiện **Update ready, tap to reload**. Bấm vào đó.

### 6. Cách đọc lỗi khi build thất bại

Tab **Actions** có một lần chạy màu đỏ? Mở workflow (quy trình tự động) bị lỗi, sau đó chọn bước được đánh dấu màu đỏ và đọc **mấy dòng cuối**. Lỗi trong `src/config.ts` hoặc trong hình hiện thành một dòng dễ hiểu, ví dụ `public/nft: no picture found. Add a square art.png.` Sửa, commit, push.

Bạn đã hoàn thành chương này khi địa chỉ của bạn mở được app, và mã build ở cuối trang khớp với lần push mới nhất.

### Tìm hiểu thêm: vì sao địa chỉ kết thúc bằng /YOUR-REPO/

Phần này không bắt buộc.

GitHub Pages chạy site của bạn tại `https://YOUR-NAME.github.io/YOUR-REPO/`, không phải ở gốc tên miền. Nếu app yêu cầu tải file `/assets/app.js`, trình duyệt sẽ tìm ở `https://YOUR-NAME.github.io/assets/app.js`, và địa chỉ đó không tồn tại (lỗi 404).

Vì vậy lúc build phải biết tên thư mục. Workflow `.github/workflows/deploy.yml` lấy tên thư mục từ GitHub (`configure-pages` trả về `base_path`), in nó ra build log (`Vite base is '/YOUR-REPO/'`) và đưa cho Vite dưới tên `BASE_PATH`. Vite viết mọi địa chỉ file bắt đầu bằng `/YOUR-REPO/`. Token và NFT lưu link đầy đủ đến file JSON trên site của bạn, nên khi đổi tên repo, link cũ sẽ hỏng.

### Từ vựng kỹ thuật

| English | Tiếng Việt |
|---|---|
| Repository (repo) | kho mã nguồn |
| Deploy | triển khai |
| Site | trang web |
| Commit | lưu một phiên bản thay đổi |
| Commit message | mô tả ngắn cho commit |
| Push | gửi commit lên GitHub |
| Build | biên dịch và đóng gói app |
| Workflow | quy trình tự động |
| GitHub Actions | máy build tự động của GitHub |
| GitHub Pages | dịch vụ chạy site của GitHub |
| Private key | khóa riêng tư |
| PWA | app web cài được lên điện thoại |

Xem toàn bộ: [Bảng thuật ngữ](GLOSSARY.md#tiếng-việt).

## English

Time: about 20 minutes. Before this: [chapter 1](01-run-locally.md).

```mermaid
flowchart LR
  push["You push to main"] --> build["GitHub Actions builds"] --> pages["GitHub Pages"] --> phone["Your friends' phones"]
```

### 1. Turn on GitHub Pages

1. In your repository open **Settings**, then **Pages**.
2. Under **Source** choose **GitHub Actions**.
3. Open the **Actions** tab. The first run finished before Pages was on, so it skipped the deploy. Click that run: the summary says "One more step". Click **Re-run all jobs**.
4. When the run is green, open the **build** job. A line that starts "Your site lives at" gives your address. It looks like `https://YOUR-NAME.github.io/YOUR-REPO/`.

### 2. Save your changes and push

![Your app on the internet](images/01-home.png)

In VS Code open **Source Control** (the branch icon on the left), type a short message, click **Commit**, then **Sync Changes**. Every push to `main` rebuilds your site. It can take up to 10 minutes before a phone sees the new version.

### 3. Two things to remember about the address

- **Choose the repository name once.** Rename it and the address changes, and the pictures of tokens and NFTs you already made break.
- **Use lowercase.** The site address is always lowercase. An address typed with capital letters gives a 404 error.

Curious why? See [the technical part at the end](#going-further-why-the-address-ends-with-your-repo).

### 4. What everyone can see

- **A public repository is public.** Every file you commit to a Public repository can be read by anyone, **even after you delete it**: the git history keeps it. Committed a secret key by mistake? Treat it as leaked and replace it right away.
- **`VITE_` values are public.** Everything that starts with `VITE_` is copied into the JavaScript your site sends to every visitor. So **never put a private key or a password in a `VITE_` value**, in `.env` or in **Settings > Secrets and variables > Actions > Variables**. They are Variables, not Secrets, because they end up public anyway.
- If you use a Helius key, restrict it in Helius to your site (`YOUR-NAME.github.io`) and `localhost`.

### 5. Install it on your phone

| Phone | Do this |
|---|---|
| **Android** | Open your address in Chrome, tap the menu, then **Install app** (or the **Install app** button in the page). It appears on your home screen like a real app (PWA). |
| **iPhone** | Open your address in Safari. The app detects the iPhone and shows **Open in Phantom**: tap it to open the site inside Phantom. |

![Open in Phantom on an iPhone](images/20-ios-open-in-phantom.png)

At the bottom of the page you see `Build` and a short code. After each push, compare it with the latest commit on GitHub. When a new version is ready, a bar says **Update ready, tap to reload**. Tap it.

### 6. When a run is red

The **Actions** tab shows a red run? Open it, open the red step, and read the **last lines**. A mistake in `src/config.ts` or a picture shows up as one plain line, for example `public/nft: no picture found. Add a square art.png.` Fix it, commit, push.

You are done when your own address opens your app and the build code at the bottom matches your latest push.

### Going further: why the address ends with /YOUR-REPO/

This part is optional.

GitHub Pages serves your site at `https://YOUR-NAME.github.io/YOUR-REPO/`, not at the root of the domain. If the app asked for `/assets/app.js`, the browser would look at `https://YOUR-NAME.github.io/assets/app.js`, which does not exist (error 404).

So the build must know the folder name. The workflow `.github/workflows/deploy.yml` asks GitHub for it (`configure-pages` gives `base_path`), prints it in the build log (`Vite base is '/YOUR-REPO/'`) and hands it to Vite as `BASE_PATH`. Vite then writes every file address starting with `/YOUR-REPO/`. Tokens and NFTs store the full link to the JSON file on your site, so renaming the repository breaks the old links.
