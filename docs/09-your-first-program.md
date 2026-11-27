# Chương 9: Chương trình đầu tiên (tùy chọn, nâng cao) / Chapter 9: Your first program (optional, advanced)

[Tiếng Việt](#tiếng-việt) | [English](#english)

## Tiếng Việt

Thời gian: khoảng 60 phút. Bạn cần mentor hoặc ban tổ chức gửi SOL ở bước 4. Chương này chỉ dùng **Devnet**.

### Bạn sẽ học được gì

- Vì sao một quy tắc chỉ nằm trong website thì không phải là quy tắc.
- **Chương trình** (program) là gì: code chạy trên blockchain mà không ai sửa được sau khi bạn deploy (trừ khi bạn giữ khóa nâng cấp, upgrade key).
- Chương trình có thể khiến việc "trả tiền trước, rồi mới nhận NFT" không thể bị bỏ qua như thế nào.

### 1. Thử gian lận

Trong app, mở **Program** (có gắn nhãn optional). Thẻ đầu tiên có nút **Mint without paying**.

![The Program page before your program is set](images/17-program-not-set.png)

Bấm vào nút đó. Nó chạy được: bạn nhận một NFT mà không token nào rời khỏi wallet. Ở chương 7, website đã "nhờ vả" một cách lịch sự (nó burn token và mint trong cùng một giao dịch), nhưng không có gì trên blockchain bắt buộc ai cũng phải làm cả hai. Người tự viết code có thể chỉ làm nửa sau.

Mở NFT mới trong bộ sưu tập (gallery). Nó không có huy hiệu. Sau bước 6, gallery của bạn chỉ hiện huy hiệu **made by my program** trên những NFT do chương trình tạo ra.

### 2. Chương trình làm gì

File `program/nft_shop.rs` là toàn bộ chương trình. Trong một instruction duy nhất, `mint_nft`, nó:

1. kiểm tra người trả tiền có đủ **token của bạn**,
2. burn `PRICE` token của người trả tiền,
3. chỉ sau đó mới ký với tư cách **shop**, một địa chỉ đặc biệt mà chỉ chương trình này ký được (một PDA, "program derived address"),
4. mint NFT với shop là người tạo (creator) và đánh dấu creator đó là **verified**.

Token Metadata, chương trình lưu tên của các NFT, chỉ chấp nhận "verified" cho một creator khi chính creator đó ký. Chỉ chương trình của bạn ký được cho shop, và nó chỉ ký sau khi đã burn. Vì vậy mọi NFT ghi shop là verified creator đều đã được trả tiền. Tên, ký hiệu và địa chỉ hình do chương trình ghi từ các hằng số, nên người gọi không tự chọn được.

### 3. Mở Solana Playground

1. Mở https://beta.solpg.io.
2. Bấm **Create a new project**. Đặt tên `nft_shop`, chọn **Anchor (Rust)**, bấm **Create**.
3. Bấm vào file `src/lib.rs`. Chọn hết (Ctrl+A) và xóa.
4. Mở `program/nft_shop.rs` trong repo của bạn trên GitHub, chép toàn bộ, và dán vào `lib.rs`.
5. Gần đầu file, thay năm dòng `MY_TOKEN_MINT`, `PRICE`, `NFT_URI`, `NFT_NAME` và `NFT_SYMBOL` bằng năm dòng hiện trên trang **Program** của app. Giữ nguyên dấu chấm phẩy.

Trang Program hiện các dòng cho token bạn tạo ở chương 5. Hãy chắc là bạn đã dán token vào `src/config.ts` và push (chương 5), nếu không trang sẽ báo "create your token first".

### 4. Nạp SOL vào wallet của Playground

Playground có wallet riêng, tự ký thay bạn mà không hỏi. Lần deploy đầu tiên tốn **1.55 SOL devnet**, cộng thêm một ít cho phí. Số này nhiều hơn faucet cho, nên hãy xin 2 SOL.

1. Bấm **Not connected** ở góc dưới bên trái, rồi **Continue**. Địa chỉ wallet hiện ở cuối màn hình. Chép địa chỉ đó.
2. Đưa địa chỉ đó cho ban tổ chức, họ sẽ gửi SOL cho bạn tại bàn của ban tổ chức. Đừng gõ `airdrop`: lệnh này không chạy trên server Devnet công cộng.

![Playground wallet: the address at the bottom, and the airdrop error](images/pg-00-wallet.png)

Dòng 410 màu đỏ là bình thường: Playground tự thử airdrop và server Devnet công cộng từ chối. Cứ bỏ qua.

### 5. Build và deploy

1. Bấm **Build**. Dòng cuối ghi `Build successful`. Playground tự ghi địa chỉ chương trình của riêng bạn vào `declare_id!`.

![Playground after Build](images/pg-build.png)

2. Bấm **Deploy**. Playground gửi khoảng 300 giao dịch nhỏ đến server Devnet công cộng, và server thường trả lời "Reached rate-limits, waiting". Điều đó là bình thường. Trong lần thử của chúng tôi, lần deploy đầu tiên mất khoảng 10 phút. Đừng đóng tab. Chờ đến khi hiện `Deployment successful`.
3. Mở **Build & Deploy** (biểu tượng cái búa bên trái). **Program ID** hiện địa chỉ chương trình của bạn, kèm nút copy. Chép địa chỉ đó.

![The Build & Deploy panel with the Program ID](images/pg-panel.png)

### 6. Dùng chương trình từ app

1. Mở `src/config.ts` và đặt địa chỉ chương trình vào `MY_PROGRAM_ID`, ở dòng `devnet`, giữa hai dấu ngoặc kép.
2. Commit và push (chương 3). Chờ mã build mới ở chân trang.
3. Mở **Program**. Bạn thấy địa chỉ chương trình, địa chỉ shop và số dư token của bạn.

![The Program page once the program is set](images/program-page.png)

4. Bấm **Mint through my program**. Duyệt trong Phantom. Token của bạn bị burn và NFT xuất hiện trong gallery với huy hiệu **made by my program**.

Bạn không cần xuất (export) gì từ Playground. App đã có sẵn bản mô tả chương trình (một IDL, `src/program/nft_shop.json`) khớp với `nft_shop.rs`. Đừng đổi tên instruction hay các account, nếu không app sẽ không khớp với chương trình của bạn.

### 7. Thử cách gian lận thứ hai

Giờ nút **Try to fake the badge** đã hiện ra. Nó mint một NFT ghi shop là creator. Việc đó làm được, vì ai cũng có thể ghi bất kỳ địa chỉ nào vào danh sách creator. NFT này không có huy hiệu: shop có trong danh sách nhưng **chưa verified**, và chỉ chương trình của bạn mới verify được. Đây là lý do huy hiệu đọc **verified creator**.

Chúng tôi cũng đã thử đặt shop làm *update authority* của NFT (địa chỉ được phép sửa NFT về sau). Token Metadata từ chối: log ghi `Update Authority needs to be signer`. Vẫn là quy tắc đó: bạn không thể nhận một địa chỉ mà bạn không ký được.

### Nếu có lỗi

| Bạn thấy gì | Nghĩa là gì |
|---|---|
| "You don't have enough MYT." | Số dư của bạn thấp hơn giá. Hãy xin thêm token. |
| "You don't have any MYT yet." | Wallet của bạn chưa có account cho token này. Hãy nhận một ít trước. |
| "This NFT shop only takes MYT. Check MY_TOKEN_MINT in the program and in config.ts." | Mint bạn dán trong Playground không phải mint trong `config.ts`. Sửa một bên, rồi deploy lại (bấm **Deploy** lần nữa là nâng cấp, rẻ hơn lần đầu). |
| Lỗi build trong Playground | Đọc dòng lỗi đầu tiên. Thường là thiếu dấu chấm phẩy hoặc dấu ngoặc kép trong các dòng đã dán. |

Nếu sau này bạn đổi `NFT_URI`, `NFT_NAME` hoặc `NFT_SYMBOL` (ví dụ sau khi đổi tên repo), hãy đổi chúng trong Playground và bấm **Deploy** lần nữa.

### Trên Mainnet

Deploy tốn SOL thật (1 đến 3 SOL). Chương này chỉ dùng Devnet.

Bạn xong chương này khi gallery của bạn hiện một NFT có huy hiệu **made by my program**.

## English

Time: about 60 minutes. You need a mentor or the organiser for the SOL at step 4. This chapter stays on **Devnet**.

### What you will learn

- Why a rule that lives only in your website is not a rule.
- What a **program** is: code that runs on the blockchain and that nobody can change after you deploy it (unless you keep the upgrade key).
- How a program can make "pay first, then get the NFT" impossible to skip.

### 1. Try to cheat

In your app open **Program** (it is tagged optional). The first card has a button **Mint without paying**.

![The Program page before your program is set](images/17-program-not-set.png)

Tap it. It works: you get an NFT and no tokens leave your wallet. The website asked nicely in chapter 7 (it burns your tokens and mints in one transaction), but nothing on the blockchain forces anyone to do both. Someone who writes their own code can do only the second half.

Open the new NFT in the gallery. It has no badge. After step 6 your gallery shows a badge **made by my program** only on NFTs the program made.

### 2. What the program does

The file `program/nft_shop.rs` is the whole program. In one instruction, `mint_nft`, it:

1. checks that the payer has enough of **your token**,
2. burns `PRICE` of them from the payer,
3. only then signs as the **shop**, a special address that only this program can sign for (a PDA, "program derived address"),
4. mints the NFT with the shop as its creator and marks that creator as **verified**.

Token Metadata, the program that stores NFT names, accepts "verified" for a creator only when that creator signs. Only your program can sign for the shop, and it signs only after the burn. So every NFT that lists the shop as a verified creator was paid for. The name, symbol and picture address are written by the program from constants, so the caller cannot choose them.

### 3. Open Solana Playground

1. Open https://beta.solpg.io.
2. Click **Create a new project**. Name it `nft_shop`, pick **Anchor (Rust)**, click **Create**.
3. Click the file `src/lib.rs`. Select everything (Ctrl+A) and delete it.
4. Open `program/nft_shop.rs` from your repository on GitHub, copy all of it, and paste it into `lib.rs`.
5. Near the top, replace the five lines `MY_TOKEN_MINT`, `PRICE`, `NFT_URI`, `NFT_NAME` and `NFT_SYMBOL` with the five lines shown on the **Program** page of your app. Keep the semicolons.

The Program page shows the lines for the token you made in chapter 5. Make sure you pasted your token into `src/config.ts` and pushed (chapter 5), or the page says "create your token first".

### 4. Put SOL in the Playground wallet

Playground has its own wallet that signs for you without asking. The first deployment costs **1.55 devnet SOL**, plus a little for fees. That is more than the faucet gives, so ask for 2 SOL.

1. Click **Not connected** at the bottom left, then **Continue**. The wallet address appears at the bottom of the screen. Copy it.
2. Show that address to the organiser, who sends you the SOL at the organiser station. Do not type `airdrop`: it does not work on the public Devnet server.

![Playground wallet: the address at the bottom, and the airdrop error](images/pg-00-wallet.png)

The red 410 line is expected: Playground tries an airdrop on its own and the public Devnet server refuses it. Ignore it.

### 5. Build and deploy

1. Click **Build**. The last line says `Build successful`. Playground writes your own program address into `declare_id!` by itself.

![Playground after Build](images/pg-build.png)

2. Click **Deploy**. Playground sends about 300 small transactions to the public Devnet server, which often answers "Reached rate-limits, waiting". That is normal. The first deployment took about 10 minutes in our test. Do not close the tab. Wait for `Deployment successful`.
3. Open **Build & Deploy** (the hammer icon on the left). **Program ID** shows your program address, with a copy button. Copy it.

![The Build & Deploy panel with the Program ID](images/pg-panel.png)

### 6. Use it from your app

1. Open `src/config.ts` and put the program address in `MY_PROGRAM_ID`, on the `devnet` line, between the quotes.
2. Commit and push (chapter 3). Wait for the new build code in the footer.
3. Open **Program**. You see your program address, the shop address and your token balance.

![The Program page once the program is set](images/program-page.png)

4. Tap **Mint through my program**. Approve in Phantom. Your tokens are burned and the NFT appears in the gallery with the badge **made by my program**.

You do not need to export anything from Playground. The app ships with a description of the program (an IDL, `src/program/nft_shop.json`) that matches `nft_shop.rs`. Do not rename the instruction or the accounts, or the app will not match your program.

### 7. Try the second cheat

Now **Try to fake the badge** is shown. It mints an NFT that lists the shop as its creator. That works, because anyone can write any address into the creator list. The NFT shows no badge: the shop is listed but **not verified**, and only your program can verify it. This is why the badge reads the **verified creator**.

We also tried to name the shop as the NFT's *update authority* (the address allowed to change the NFT later). Token Metadata refuses that: the log says `Update Authority needs to be signer`. It is the same rule again: you cannot claim an address you cannot sign for.

### If something goes wrong

| What you see | What it means |
|---|---|
| "You don't have enough MYT." | Your balance is below the price. Ask for tokens. |
| "You don't have any MYT yet." | Your wallet has no account for this token. Receive some first. |
| "This NFT shop only takes MYT. Check MY_TOKEN_MINT in the program and in config.ts." | The mint you pasted in Playground is not the mint in `config.ts`. Fix one, redeploy (**Deploy** again is an upgrade, cheaper than the first time). |
| Playground build error | Read the first error line. Most often a missing semicolon or a quote from the pasted lines. |

If you change `NFT_URI`, `NFT_NAME` or `NFT_SYMBOL` later (for example after renaming your repository), change them in Playground and press **Deploy** again.

### On Mainnet

Deploying costs real SOL (1 to 3 SOL). This chapter stays on Devnet.

You are done when your gallery shows an NFT with the badge **made by my program**.
