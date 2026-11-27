# Chương 5: Tạo token của bạn / Chapter 5: Create your token

[Tiếng Việt](#tiếng-việt) | [English](#english)

## Tiếng Việt

Thời gian: khoảng 20 phút.

**Token** là một đồng coin do bạn tự tạo ra. Trên Solana, token có một **mint**: một địa chỉ đóng vai trò ID của token. Ai giữ mint authority (là bạn) thì người đó quyết định có bao nhiêu token.

### 1. Chuẩn bị

1. Trong `src/config.ts`, điền `MY_TOKEN`: `name`, `symbol` (tối đa 10 chữ), `description`, và `supply` (số coin muốn tạo).
2. Thay `public/token/logo.png` bằng logo hình vuông của bạn (xem chương 2).
3. Commit và push, rồi chờ đến khi site hiện mã build mới ở cuối trang.

### 2. Tạo token trên site đã deploy

![The Token page before creating](images/06-token-form.png)

Mở site của bạn trên `github.io` (không phải `localhost`) trên **laptop có extension Phantom**. Phantom và Explorer đọc logo token từ site của bạn, nên token tạo trên `localhost` sẽ không bao giờ hiện logo. Trang sẽ cảnh báo khi bạn đang ở `localhost`.

1. Mở trang **Token**. Kiểm tra tên, ký hiệu và dòng chi phí (khoảng 0.017 SOL).
2. Bấm **Create my token** và duyệt trong Phantom.
3. Chờ đến khi hiện **Done!**. Bấm **View on Solana Explorer** để xem giao dịch (transaction) của bạn.

Chuyện gì đã xảy ra, trong một giao dịch: mint được tạo với tên, ký hiệu của bạn và một link đến `token/token.json` trên site của bạn, và toàn bộ tổng cung (supply) được chuyển vào wallet của bạn. Phần lớn chi phí là tiền cọc (rent) để giữ các account tồn tại trên blockchain.

### 3. Lưu token vào config

![The Token page after creating the token](images/07-token-success.png)

Nếu chưa làm bước này, chỉ trình duyệt này nhớ token của bạn. Điện thoại của bạn bè sẽ không thấy nó.

Trang hiện mục **Save your token in config** với một dòng kiểu như:

```ts
devnet: "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU",
```

- **Laptop:** bấm **Copy**, mở `src/config.ts`, và dán dòng này vào trong `MY_TOKEN_MINT`, thay cho `devnet: "",`. Commit và push.
- **Điện thoại:** bấm **Edit config on GitHub**, dán dòng này vào cùng chỗ đó, rồi **Commit changes** vào `main` (không phải nhánh mới).

Sau lần deploy tiếp theo, thẻ token sẽ ghi **Saved in config**.

![The token card with your token](images/08-token-card.png)

### Nếu có lỗi

- "You cancelled in your wallet.": bạn đã bấm Reject trong Phantom. Thử lại.
- "Not enough SOL...": lấy thêm SOL devnet (chương 4).
- Phantom hiện token của bạn mà không có logo: có thể token đang nằm trong mục token bị ẩn hoặc chưa xác minh. Token tạo trên `localhost` không bao giờ có logo; hãy tạo token mới trên site `github.io` của bạn.

Bạn xong chương này khi trang **Token** trên site đã deploy ghi **Saved in config**.

## English

Time: about 20 minutes.

A **token** is a coin you invent. On Solana it has a **mint**: an address that is your token's ID. Whoever holds the mint authority (you) decides how many exist.

### 1. Prepare

1. In `src/config.ts` set `MY_TOKEN`: `name`, `symbol` (at most 10 letters), `description`, and `supply` (how many coins to make).
2. Replace `public/token/logo.png` with your square logo (see chapter 2).
3. Commit and push, and wait until your site shows the new build code at the bottom.

### 2. Create it on your deployed site

![The Token page before creating](images/06-token-form.png)

Open your site on `github.io` (not `localhost`) on the **laptop with the Phantom extension**. Phantom and Explorer read your token's logo from your site, so a token made on `localhost` never shows its logo. The page warns you when you are on `localhost`.

1. Open the **Token** page. Check the name, symbol and the cost line (about 0.017 SOL).
2. Click **Create my token** and approve in Phantom.
3. Wait for **Done!**. Click **View on Solana Explorer** to see your transaction.

What happened, in one transaction: the mint was created with your name, symbol and a link to `token/token.json` on your site, and the whole supply went to your wallet. Most of the cost is a deposit (rent) that keeps the accounts alive on chain.

### 3. Save your token in config

![The Token page after creating the token](images/07-token-success.png)

Until you do this, only this browser remembers your token. Your friends' phones will not see it.

The page shows **Save your token in config** with one line like:

```ts
devnet: "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU",
```

- **Laptop:** click **Copy**, open `src/config.ts`, and paste the line inside `MY_TOKEN_MINT` in place of `devnet: "",`. Commit and push.
- **Phone:** click **Edit config on GitHub**, paste the line in the same place, then **Commit changes** to `main` (not a new branch).

After the next deploy the card says **Saved in config**.

![The token card with your token](images/08-token-card.png)

### If something is wrong

- "You cancelled in your wallet.": you clicked Reject in Phantom. Try again.
- "Not enough SOL...": get more devnet SOL (chapter 4).
- Phantom shows your token without a logo: it may sit under hidden or unverified tokens. Tokens made on `localhost` never get a logo; make a new one on your `github.io` site.

You are done when the **Token** page says **Saved in config** on your deployed site.
