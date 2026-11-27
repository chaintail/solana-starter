# Chương 5: Tạo token của riêng bạn / Chapter 5: Create your own token

[Tiếng Việt](#tiếng-việt) | [English](#english)

## Tiếng Việt

Thời gian: khoảng 20 phút. Cần trước: [chương 3](03-deploy-to-github-pages.md) và [chương 4](04-connect-wallet.md). Từ vựng kỹ thuật của chương này: [xem bảng ở cuối phần tiếng Việt](#từ-vựng-kỹ-thuật).

### Token là gì?

**Token** (tài sản kỹ thuật số) là một thứ đếm được mà bạn tự tạo trên blockchain. Token không nhất thiết là một "coin" (đồng tiền). Token có thể là:

| Token có thể là | Ví dụ |
|---|---|
| Điểm thưởng | 1 ly cà phê = 10 điểm |
| Vé | 1 token = 1 lượt vào sự kiện |
| Thẻ thành viên | Có token = là thành viên câu lạc bộ |
| Chứng nhận | Token cho người hoàn thành thử thách |
| Tiền trong game | Dùng để mua vật phẩm |

Hãy nghĩ xem token của **dự án bạn** dùng để làm gì trước khi bắt đầu.

Mỗi token có một **mint** (địa chỉ định danh của token): một địa chỉ là ID của token đó. Ai giữ **mint authority** (quyền phát hành thêm token) thì có thể mint (tạo hoặc phát hành token/NFT) thêm token, làm **supply** (tổng cung) tăng. Với token của bạn, mint authority là wallet (ví) của bạn. App (ứng dụng) không có nút "tạo thêm", nhưng hãy nhớ: người dùng token của bạn đang tin rằng bạn sẽ không phát hành thêm tùy ý.

### 1. Chuẩn bị

> [!NOTE]
> Khi nhập số trong app hoặc trong code, hãy dùng dấu chấm (`.`) cho phần thập phân: nhập `0.5`, không nhập `0,5`. Không dùng dấu phân cách hàng nghìn: nhập `1000`, không nhập `1.000` hay `1,000`.

1. Trong `src/config.ts`, điền `MY_TOKEN`: `name`, `symbol` (tối đa 10 byte: ký tự không dấu là 1 byte, ký tự có dấu 2 đến 3 byte), `description`, và `supply` (số lượng token muốn tạo).
2. Thay `public/token/logo.png` bằng logo vuông của bạn (xem chương 2).
3. Commit và push, rồi chờ đến khi mã build ở cuối trang đổi.

### 2. Tạo token trên site đã deploy

![Trang Token trước khi tạo token](images/06-token-form.png)

Mở site (trang web) `github.io` của bạn (không phải `localhost`) trên **laptop có extension Phantom**. Phantom và Explorer (site tra cứu blockchain) đọc logo token từ site của bạn, nên token tạo trên `localhost` sẽ không bao giờ có logo. Trang sẽ cảnh báo nếu bạn đang ở `localhost`.

1. Mở trang **Token**. Kiểm tra tên, ký hiệu và chi phí (khoảng 0.017 SOL).
2. Bấm **Create my token** và approve (chấp thuận) trong Phantom.
3. Chờ đến khi hiện **Done!**.

Chuyện gì vừa xảy ra, trong **một transaction** (giao dịch): mint được tạo cùng tên, ký hiệu và link đến `token/token.json` trên site của bạn, rồi toàn bộ số token vừa phát hành được chuyển vào wallet của bạn. Phần lớn chi phí là rent (khoản SOL đặt cọc để duy trì account), để các account (tài khoản trên blockchain) tồn tại trên blockchain.

### 3. Xem token của bạn trên Explorer

Solana Explorer là "sao kê ngân hàng" công khai của cả blockchain. Ai cũng xem được.

1. Bấm **View on Solana Explorer** dưới chữ **Done!**. Đây là **transaction** của bạn. Tìm danh sách các instruction (một lệnh trong transaction) và phần số dư token thay đổi.
2. Trên trang **Token**, sao chép **Mint address**. Mở https://explorer.solana.com/?cluster=devnet và dán vào ô tìm kiếm. Đây là **mint** của bạn. Tìm:
   - **Current Supply**: tổng số token đang có,
   - **Mint Authority**: địa chỉ wallet của bạn,
   - **Decimals** (số chữ số thập phân): 6 (nếu bạn không đổi trong mục Advanced), tức là một token chia được thành 1 triệu phần.

Câu hỏi: ai có thể mint thêm token của bạn? Vì sao?

### 4. Lưu token vào config

![Trang Token sau khi tạo token](images/07-token-success.png)

Chưa làm bước này thì thông tin token mới chỉ được lưu trong trình duyệt này. Điện thoại của bạn bè sẽ không thấy token.

Trang hiện mục **Save your token in config** với một dòng như:

```ts
devnet: "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU",
```

- **Laptop:** bấm **Copy**, mở `src/config.ts`, và dán dòng này vào trong `MY_TOKEN_MINT`, thay cho `devnet: "",`. Commit và push.
- **Điện thoại:** bấm **Edit config on GitHub**, dán dòng này vào cùng chỗ đó, rồi **Commit changes** vào `main` (không phải nhánh mới).

Sau lần deploy (triển khai) tiếp theo, thẻ token ghi **Saved in config**.

![Thẻ token hiện token của bạn](images/08-token-card.png)

### Nếu có lỗi

- "You cancelled in your wallet.": bạn đã bấm Reject (từ chối) trong Phantom. Thử lại.
- "Not enough SOL...": lấy thêm SOL devnet (chương 4).
- Phantom hiện token mà không có logo: có thể token nằm trong mục token ẩn hoặc chưa xác minh. Token tạo trên `localhost` không bao giờ có logo: hãy tạo token mới trên site `github.io`.
- Các lỗi khác: xem [Khi gặp lỗi](TROUBLESHOOTING.md#token-và-nft).

Bạn đã hoàn thành chương này khi trang **Token** trên site đã deploy ghi **Saved in config**.

### Từ vựng kỹ thuật

| English | Tiếng Việt |
|---|---|
| Token | tài sản kỹ thuật số |
| Mint (danh từ) | địa chỉ định danh của token |
| Mint (động từ) | tạo hoặc phát hành token/NFT |
| Mint authority | quyền phát hành thêm token |
| Supply | tổng cung |
| Decimals | số chữ số thập phân |
| Wallet | ví |
| App | ứng dụng |
| Site | trang web |
| Deploy | triển khai |
| Explorer | site tra cứu blockchain |
| Approve | chấp thuận |
| Reject | từ chối |
| Transaction | giao dịch |
| Instruction | một lệnh trong transaction |
| Account | tài khoản trên blockchain |
| Rent | khoản SOL đặt cọc để duy trì account |

Xem toàn bộ: [Bảng thuật ngữ](GLOSSARY.md#tiếng-việt).

## English

Time: about 20 minutes. Before this: [chapter 3](03-deploy-to-github-pages.md) and [chapter 4](04-connect-wallet.md).

### What is a token?

A **token** is something countable that you create on the blockchain. It does not have to be a "coin". A token can be:

| A token can be | Example |
|---|---|
| Points | 1 coffee = 10 points |
| A ticket | 1 token = 1 entry to an event |
| A membership | Holding one = you are in the club |
| A credential | Given to people who finished a challenge |
| Game money | Spent on items |

Think about what the token in **your project** is for before you start.

Every token has a **mint**: an address that is the token's ID. Whoever holds the **mint authority** can create more of it. For your token, that is your wallet. The app has no "make more" button, but remember: people who use your token are trusting you not to print more whenever you like.

### 1. Prepare

> [!NOTE]
> When you type a number in the app or in code, use a dot (`.`) for decimals: type `0.5`, not `0,5`. Do not use thousands separators: type `1000`, not `1.000` or `1,000`.

1. In `src/config.ts` set `MY_TOKEN`: `name`, `symbol` (at most 10 bytes: a plain letter is 1 byte, a letter with marks 2 to 3), `description`, and `supply` (how many tokens to make).
2. Replace `public/token/logo.png` with your square logo (see chapter 2).
3. Commit and push, and wait until the build code at the bottom of your site changes.

### 2. Create it on your deployed site

![The Token page before creating](images/06-token-form.png)

Open your site on `github.io` (not `localhost`) on the **laptop with the Phantom extension**. Phantom and Explorer read your token's logo from your site, so a token made on `localhost` never shows its logo. The page warns you when you are on `localhost`.

1. Open the **Token** page. Check the name, symbol and the cost (about 0.017 SOL).
2. Click **Create my token** and approve in Phantom.
3. Wait for **Done!**.

What just happened, in **one transaction**: the mint was created with your name, symbol and a link to `token/token.json` on your site, and the whole supply went to your wallet. Most of the cost is a deposit (rent) that keeps the accounts alive on chain.

### 3. Look at your token in Explorer

Solana Explorer is the public "bank statement" of the whole blockchain. Anyone can read it.

1. Click **View on Solana Explorer** under **Done!**. This is your **transaction**. Find the list of steps (instructions) and the token balance changes.
2. On the **Token** page, copy the **Mint address**. Open https://explorer.solana.com/?cluster=devnet and paste it into the search box. This is your **mint**. Find:
   - **Current Supply**: how many tokens exist,
   - **Mint Authority**: your wallet address,
   - **Decimals**: 6 (unless you changed it under Advanced), so one token splits into 1,000,000 pieces.

Question: who can make more of your token? Why?

### 4. Save your token in config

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
- Phantom shows your token without a logo: it may sit under hidden or unverified tokens. Tokens made on `localhost` never get a logo: make a new one on your `github.io` site.
- Anything else: see [Troubleshooting](TROUBLESHOOTING.md#tokens-and-nfts).

You are done when the **Token** page says **Saved in config** on your deployed site.
