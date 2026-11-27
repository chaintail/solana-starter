# Chương 3: Đưa app lên internet và vào điện thoại / Chapter 3: Put your app on the internet and on your phone

[Tiếng Việt](#tiếng-việt) | [English](#english)

## Tiếng Việt

Thời gian: khoảng 20 phút.

### 1. Bật GitHub Pages

1. Trong repo của bạn, mở **Settings**, rồi **Pages**.
2. Ở mục **Source**, chọn **GitHub Actions**.
3. Mở tab **Actions**. Lần chạy đầu tiên đã xong trước khi Pages được bật, nên nó bỏ qua bước deploy. Bấm vào lần chạy đó và đọc phần tóm tắt: nó ghi "One more step". Bấm **Re-run all jobs**.
4. Khi lần chạy chuyển sang màu xanh, mở job **build**. Nó in địa chỉ site của bạn trong một dòng bắt đầu bằng "Your site lives at". Địa chỉ có dạng `https://YOUR-NAME.github.io/YOUR-REPO/`.

### 2. Lưu thay đổi và push

![Your app on the internet](images/01-home.png)

Trong VS Code, mở **Source Control** (biểu tượng nhánh ở bên trái), gõ một lời nhắn ngắn, bấm **Commit**, rồi **Sync Changes** (hoặc dùng GitHub Desktop). Mỗi lần push lên `main`, site của bạn được build lại. Có thể mất đến 10 phút thì điện thoại mới thấy phiên bản mới.

### 3. Vì sao địa chỉ kết thúc bằng `/YOUR-REPO/`

GitHub Pages chạy site của bạn tại `https://YOUR-NAME.github.io/YOUR-REPO/`, không phải ở gốc tên miền. Nếu app xin file `/assets/app.js`, trình duyệt sẽ tìm ở `https://YOUR-NAME.github.io/assets/app.js`, và địa chỉ đó không tồn tại (lỗi 404).

Vì vậy, lúc build phải biết tên thư mục. Workflow trong `.github/workflows/deploy.yml` hỏi GitHub tên này (`configure-pages` trả về `base_path`), in nó ra build log (`Vite base is '/YOUR-REPO/'`) và đưa cho Vite dưới tên `BASE_PATH`. Sau đó Vite viết mọi địa chỉ file bắt đầu bằng `/YOUR-REPO/`.

Có hai hệ quả:

- Đổi tên repo thì địa chỉ cũng đổi. Token và NFT bạn đã tạo trỏ đến địa chỉ cũ, nên hình của chúng sẽ hỏng. Hãy chọn tên một lần thôi.
- Dùng chữ thường trong tên repo. Địa chỉ site cũng là chữ thường. Địa chỉ có chữ hoa sẽ báo lỗi 404.

### 4. Những cài đặt ai cũng xem được

Mọi giá trị trong lúc build bắt đầu bằng `VITE_` đều được chép vào JavaScript mà site của bạn gửi cho mọi người truy cập. Ai cũng có thể mở công cụ của trình duyệt và đọc được. Vì vậy **đừng bao giờ đặt private key hay mật khẩu vào một giá trị `VITE_`.** Điều này áp dụng cho `.env`, và cho cả các **Variables** trong Actions (Settings, Secrets and variables, Actions, Variables) mà site đã deploy của bạn đọc. Chúng là Variables, không phải Secrets, vì đằng nào các giá trị này cũng bị công khai.

Nếu bạn dùng khóa Helius, hãy giới hạn nó trong bảng điều khiển Helius chỉ cho site của bạn (`YOUR-NAME.github.io`) và `localhost`.

### 5. Cài app lên điện thoại

- **Android, Chrome:** mở địa chỉ của bạn, bấm menu, rồi **Install app** (hoặc dùng nút **Install app** trên trang).
- **iPhone:** mở địa chỉ của bạn trong trình duyệt của app Phantom (trang sẽ hiện **Open in Phantom**).

![Open in Phantom on an iPhone](images/20-ios-open-in-phantom.png)

Ở cuối trang bạn thấy chữ `Build` và một mã ngắn. Sau mỗi lần push, hãy so mã này với commit trên GitHub. Khi có phiên bản mới, một thanh thông báo hiện **Update ready, tap to reload**. Bấm vào đó.

### 6. Đọc một lần chạy màu đỏ

Nếu tab **Actions** có một lần chạy màu đỏ: mở nó, mở bước màu đỏ, và đọc **mấy dòng cuối**. Lỗi trong `src/config.ts` hoặc trong hình sẽ hiện thành một dòng dễ hiểu, ví dụ `public/nft: no picture found. Add a square art.png.` Sửa lỗi, commit, push.

Bạn xong chương này khi địa chỉ của riêng bạn mở được app, và mã build ở cuối trang khớp với lần push gần nhất.

## English

Time: about 20 minutes.

### 1. Turn on GitHub Pages

1. In your repository open **Settings**, then **Pages**.
2. Under **Source** choose **GitHub Actions**.
3. Open the **Actions** tab. The first run finished before Pages was on, so it skipped the deploy. Click that run and read the summary: it says "One more step". Click **Re-run all jobs**.
4. When the run is green, open the **build** job. It prints your address in a line that starts "Your site lives at". It looks like `https://YOUR-NAME.github.io/YOUR-REPO/`.

### 2. Save your changes and push

![Your app on the internet](images/01-home.png)

In VS Code open **Source Control** (the branch icon on the left), type a short message, click **Commit**, then **Sync Changes** (or use GitHub Desktop). Every push to `main` rebuilds your site. It can take up to 10 minutes before a phone sees the new version.

### 3. Why the address ends with `/YOUR-REPO/`

GitHub Pages serves your site at `https://YOUR-NAME.github.io/YOUR-REPO/`, not at the root of the domain. If the app asked for `/assets/app.js`, the browser would look at `https://YOUR-NAME.github.io/assets/app.js`, which does not exist (error 404).

So the build must know the folder name. The workflow in `.github/workflows/deploy.yml` asks GitHub for it (`configure-pages` gives `base_path`), prints it in the build log (`Vite base is '/YOUR-REPO/'`) and hands it to Vite as `BASE_PATH`. Vite then writes every file address starting with `/YOUR-REPO/`.

Two consequences:

- Rename the repository and the address changes. Tokens and NFTs you already made point at the old address, so their pictures break. Choose the name once.
- Use lowercase letters in the repository name. The site address is lowercase too. An address with capital letters gives a 404 error.

### 4. Settings that are public

Everything in the build that starts with `VITE_` is copied into the JavaScript your site sends to every visitor. Anyone can open the browser tools and read it. So **never put a private key or a password in a `VITE_` value.** This includes `.env`, and the Actions **Variables** (Settings, Secrets and variables, Actions, Variables) that your deployed site reads. They are Variables, not Secrets, because the values end up public anyway.

If you use a Helius key, restrict it in the Helius dashboard to your site (`YOUR-NAME.github.io`) and `localhost`.

### 5. Install it on your phone

- **Android, Chrome:** open your address, tap the menu, then **Install app** (or use the **Install app** button in the page).
- **iPhone:** open your address inside the Phantom app browser (the page shows **Open in Phantom**).

![Open in Phantom on an iPhone](images/20-ios-open-in-phantom.png)

At the bottom of the page you see `Build` and a short code. After each push, compare it with the commit on GitHub. When a new version is ready, a bar says **Update ready, tap to reload**. Tap it.

### 6. Reading a red run

If the **Actions** tab shows a red run: open it, open the red step, and read the **last lines**. A mistake in `src/config.ts` or a picture shows up as one plain line, for example `public/nft: no picture found. Add a square art.png.` Fix it, commit, push.

You are done when your own address opens your app and the build code at the bottom matches your last push.
