# Chương 9: Viết Solana program đầu tiên (nâng cao) / Chapter 9: Write your first Solana program (advanced)

[Tiếng Việt](#tiếng-việt) | [English](#english)

## Tiếng Việt

Thời gian: khoảng 60 phút. Cần trước: [chương 5](05-create-your-token.md) và [chương 7](07-mint-your-nft.md). Bạn cần ban tổ chức gửi SOL ở bước 4. Chương này chỉ dùng **Devnet** (mạng thử nghiệm). Từ vựng kỹ thuật của chương này: [xem bảng ở cuối phần tiếng Việt](#từ-vựng-kỹ-thuật).

### Tại sao cần program trên blockchain?

Ở chương 7, bạn đã tạo một app (ứng dụng) cho phép người dùng đổi token lấy NFT.

Nhưng nếu có người muốn lấy NFT mà không trả token thì sao?

Hãy cùng thử nhé!

### 1. Thử lách quy tắc thanh toán

Mở trang **Program** trong app của bạn, rồi bấm **Mint without paying**.

![Trang Program khi chưa đặt program](images/17-program-not-set.png)

Bạn vừa nhận được NFT mà không mất token nào!

Lý do: quy tắc thanh toán hiện chỉ nằm trong code của site (trang web). Blockchain chưa có quy tắc nào bắt buộc người dùng phải trả token trước khi nhận NFT. Người dùng có thể tự viết code để chỉ thực hiện bước tạo NFT và bỏ qua bước thanh toán.

Trong chương này, bạn sẽ tự deploy (triển khai) một **Solana program** (chương trình chạy trên blockchain), còn gọi là smart contract (hợp đồng thông minh), để giải quyết vấn đề đó.

### 2. Program làm gì

```mermaid
flowchart TB
  subgraph after["Có program của bạn"]
    u["Người mua"] --> p["Program của bạn"]
    p --> chk{"Đủ token?"}
    chk -- "không" --> no["Từ chối. Không có gì xảy ra"]
    chk -- "có" --> burn["Burn PRICE token"]
    burn --> sign["Sign thay mặt địa chỉ shop"]
    sign --> v["NFT có huy hiệu<br/>creator = shop, verified"]
  end
  subgraph before["Không có program"]
    w1["Site: burn token + tạo NFT"] --> n1["NFT, không có huy hiệu"]
    c1["Người lách quy tắc: chỉ tạo NFT"] --> n1
  end
```

File `program/nft_shop.rs` là toàn bộ program. Trong một instruction (một lệnh trong transaction) duy nhất, `mint_nft`, nó:

1. kiểm tra người mua có đủ **token của bạn**,
2. burn (đốt token, làm giảm supply) `PRICE` token của người mua,
3. chỉ sau đó mới sign (ký) thay mặt cho địa chỉ **shop**, một địa chỉ đặc biệt mà chỉ program này sign được (một PDA: địa chỉ do program quản lý, "program derived address"),
4. mint (tạo hoặc phát hành token/NFT) NFT với shop là creator (người tạo) và đánh dấu creator đó là **verified**.

Token Metadata, program lưu thông tin NFT, chỉ chấp nhận "verified" khi chính creator đó sign. Chỉ program của bạn sign được cho shop, và nó chỉ sign sau khi đã burn. Vì vậy **mọi NFT có shop là verified creator (người tạo đã được xác minh) đều đã được thanh toán**. Tên, ký hiệu và link hình do program ghi từ các hằng số, nên người gọi program không thể tự thay đổi các giá trị này.

Lưu ý: program không ngăn được ai tạo NFT miễn phí ở nơi khác. Nó làm một việc khác: chỉ NFT đã thanh toán mới có được dấu **verified**.

### 3. Mở Solana Playground

1. Mở https://beta.solpg.io.
2. Bấm **Create a new project**. Đặt tên `nft_shop`, chọn **Anchor (Rust)**, bấm **Create**.
3. Bấm vào file `src/lib.rs`. Chọn hết (Ctrl+A) và xóa.
4. Mở `program/nft_shop.rs` trong repo của bạn trên GitHub, sao chép toàn bộ, dán vào `lib.rs`.
5. Gần đầu file, thay năm dòng `MY_TOKEN_MINT`, `PRICE`, `NFT_URI`, `NFT_NAME` và `NFT_SYMBOL` bằng năm dòng hiện trên trang **Program** của app. Giữ nguyên dấu chấm phẩy.

Trang Program hiện các dòng cho token bạn tạo ở chương 5. Hãy chắc là bạn đã dán token vào `src/config.ts` và push (chương 5), nếu không trang sẽ ghi "create your token first".

### 4. Nạp SOL vào wallet của Playground

Playground có wallet (ví) riêng, tự sign mà không hỏi bạn. Lần deploy đầu tiên tốn **1.55 SOL devnet**, cộng một ít fee (phí giao dịch). Faucet (công cụ cấp SOL thử nghiệm) không cho nhiều như vậy, nên hãy xin 2 SOL.

1. Bấm **Not connected** ở góc dưới bên trái, rồi **Continue**. Địa chỉ wallet hiện ở cuối màn hình. Sao chép địa chỉ đó.
2. Đưa địa chỉ cho ban tổ chức, họ sẽ gửi SOL cho bạn. Đừng gõ `airdrop`: lệnh này không chạy trên server Devnet công cộng.

![Wallet của Playground: địa chỉ ở dưới cùng, và lỗi airdrop](images/pg-00-wallet.png)

Dòng 410 màu đỏ là bình thường: Playground tự thử airdrop và server Devnet công cộng từ chối. Cứ bỏ qua.

### 5. Build và deploy

1. Bấm **Build**. Dòng cuối ghi `Build successful`. Playground tự ghi địa chỉ program của bạn vào `declare_id!`.

![Playground sau khi Build](images/pg-build.png)

2. Bấm **Deploy**. Playground gửi khoảng 300 transaction (giao dịch) nhỏ, và server thường trả lời "Reached rate-limits, waiting". Như vậy là bình thường. Trong lần thử của chúng tôi, lần deploy đầu mất khoảng 10 phút. Đừng đóng tab. Chờ đến khi hiện `Deployment successful`.
3. Mở **Build & Deploy** (biểu tượng cái búa bên trái). **Program ID** là địa chỉ program của bạn, có nút copy. Sao chép nó.

![Bảng Build & Deploy với Program ID](images/pg-panel.png)

### 6. Dùng program từ app

1. Mở `src/config.ts` và đặt địa chỉ program vào `MY_PROGRAM_ID`, ở dòng `devnet`, giữa hai dấu ngoặc kép.
2. Commit và push. Chờ mã build mới ở cuối trang.
3. Mở **Program**. Bạn thấy địa chỉ program, địa chỉ shop và số dư token.

![Trang Program khi đã đặt program](images/program-page.png)

4. Bấm **Mint through my program**. Approve (chấp thuận) trong Phantom. Token bị burn, và NFT hiện trong mục **My NFTs** với huy hiệu **made by my program**.

So sánh với NFT ở bước 1: NFT đó **không có** huy hiệu.

Bạn không cần export gì từ Playground. App đã có sẵn bản mô tả program (một IDL: file mô tả program, `src/program/nft_shop.json`) khớp với `nft_shop.rs`, và code gọi program được tạo ra từ file đó (`src/program/client/`). Đừng đổi tên instruction hay các account, nếu không app sẽ không khớp với program.

### 7. Thử lách quy tắc lần hai

Giờ trang hiện thêm mục **Try to fake the badge**. Bấm **Mint and pretend to be the shop**. Nút này mint một NFT ghi shop là creator. Việc đó làm được, vì ai cũng ghi được bất kỳ địa chỉ nào vào danh sách creator.

Nhưng NFT này **không có** huy hiệu: shop có trong danh sách nhưng **chưa verified**, và chỉ program của bạn verify được. Vì vậy app kiểm tra trạng thái **verified creator** để hiển thị huy hiệu.

Chúng tôi cũng đã thử đặt shop làm *update authority* (quyền sửa NFT: địa chỉ được phép sửa NFT về sau). Token Metadata từ chối: log ghi `Update Authority needs to be signer` (signer: bên ký giao dịch). Vẫn là quy tắc đó: bạn không thể chứng minh quyền kiểm soát một địa chỉ nếu không thể sign thay mặt địa chỉ đó.

### 8. Thử nghiệm với PRICE

Site và program đều có một con số giá. Con số nào mới là quy tắc thật?

**Thí nghiệm A (không tốn tiền thật: chỉ dùng SOL devnet và token thử nghiệm).** Trong `src/config.ts`, đổi `MY_NFT.price` sang một số khác, ví dụ từ `10` thành `1` (nếu giá của bạn đã là 1, hãy dùng 2). Commit, push, chờ mã build mới. **Không** deploy lại program.

Đoán trước, rồi thử:

- Trang **NFT**, bấm **Mint my NFT**: mất bao nhiêu token?
- Trang **Program**, dòng **Price** ghi số mới. Bấm **Mint through my program**: mất bao nhiêu token?

<details>
<summary>Đáp án</summary>

Trang **NFT** lấy đúng giá mới: quy tắc của site đổi ngay khi site đổi. Trang **Program** vẫn lấy **giá cũ**: program chỉ biết `PRICE` mà bạn đã deploy. Con số trên site chỉ là chữ hiển thị. Con số trong program mới là quy tắc. Nhớ đổi `price` về lại bằng `PRICE` đã deploy sau thí nghiệm.

</details>

**Thí nghiệm B (cần thêm SOL devnet, tùy chọn).** Trong Playground, đổi `PRICE` sang một số mới, khác với số bạn đã deploy (ví dụ `20`), và bấm **Deploy** lần nữa. Bấm **Mint through my program**: lần này mất đúng số `PRICE` mới. Bạn vừa **đổi quy tắc** của một program đang chạy. Xem phần tiếp theo.

Lần deploy lại là một bản upgrade (nâng cấp): cuối cùng chỉ tốn fee, nhưng trong lúc chạy, wallet Playground có thể cần lượng SOL gần bằng lần đầu (số này được trả lại khi xong). Nếu báo thiếu SOL, hãy hỏi ban tổ chức. Sau đó, đặt `PRICE` trong Playground và `price` trong `config.ts` về cùng một số.

### 9. Ai có thể đổi quy tắc?

Thí nghiệm B cho thấy: **ai giữ upgrade authority (quyền nâng cấp) có thể đổi quy tắc bất cứ lúc nào.** Với program của bạn, đó là wallet Playground của bạn. Bạn có thể đặt `PRICE` bằng 0 ngày mai.

Vì vậy, lời hứa "phải thanh toán mới có huy hiệu" chỉ chắc chắn bằng hai thứ: code đang được deploy, và người giữ upgrade authority. Trên Explorer (site tra cứu blockchain), mở địa chỉ program để xem ai đang giữ quyền đó. Một program có thể bị khóa vĩnh viễn (không ai nâng cấp được nữa, kể cả bạn), nhưng khi đó cũng không ai sửa lỗi được. Trong hackathon, cứ giữ upgrade authority.

### Nếu có lỗi

| Bạn thấy gì | Nghĩa là gì |
|---|---|
| "You don't have enough MYT." | Số dư của bạn thấp hơn giá. Hãy xin thêm token. |
| "You don't have any MYT yet." | Wallet của bạn chưa có token account (tài khoản lưu trữ token) cho token này. Hãy nhận một ít trước. |
| "This NFT shop only takes MYT. Check MY_TOKEN_MINT in the program and in config.ts." | Mint bạn dán trong Playground không phải mint trong `config.ts`. Sửa một bên, rồi deploy lại. |
| Lỗi build trong Playground | Đọc dòng lỗi đầu tiên. Thường là thiếu dấu chấm phẩy hoặc dấu ngoặc kép trong các dòng đã dán. |

Nếu sau này bạn đổi `NFT_URI`, `NFT_NAME` hoặc `NFT_SYMBOL` (ví dụ sau khi đổi tên repo), hãy đổi chúng trong Playground và bấm **Deploy** lần nữa. Deploy trên Mainnet (mạng chính) tốn SOL thật (1 đến 3 SOL); chương này chỉ dùng Devnet. Các lỗi khác: xem [Khi gặp lỗi](TROUBLESHOOTING.md#solana-program-chương-9).

Bạn đã hoàn thành chương này khi mục **My NFTs** hiện một NFT có huy hiệu **made by my program**.

### Nhiệm vụ 4 (tùy chọn): Thử tìm lỗ hổng trong app của bạn

Chứng minh cho một mentor xem, trên điện thoại hoặc laptop:

- [ ] Bấm **Mint without paying**: bạn có NFT miễn phí, **không có** huy hiệu.
- [ ] Bấm **Mint through my program**: token bị burn, NFT **có** huy hiệu **made by my program**.
- [ ] Bấm **Mint and pretend to be the shop**: shop có trong danh sách creator nhưng chưa verified, **không có** huy hiệu.
- [ ] Giải thích bằng một câu: vì sao NFT miễn phí vẫn tạo được, nhưng không cái nào có được huy hiệu?

### Từ vựng kỹ thuật

| English | Tiếng Việt |
|---|---|
| Program | chương trình chạy trên blockchain |
| Smart contract | hợp đồng thông minh |
| Instruction | một lệnh trong transaction |
| Transaction | giao dịch |
| Sign | ký |
| Signer | bên ký giao dịch |
| PDA | địa chỉ do program quản lý |
| Creator | người tạo |
| Verified creator | người tạo đã được xác minh |
| Update authority | quyền sửa NFT |
| Upgrade authority | quyền nâng cấp |
| IDL | file mô tả program |
| Burn | đốt token, làm giảm supply |
| Mint (động từ) | tạo hoặc phát hành token/NFT |
| Token account | tài khoản lưu trữ token |
| Approve | chấp thuận |
| Deploy | triển khai |
| Build | biên dịch và đóng gói app |
| App | ứng dụng |
| Site | trang web |
| Wallet | ví |
| Fee | phí giao dịch |
| Faucet | công cụ cấp SOL thử nghiệm |
| Explorer | site tra cứu blockchain |
| Devnet | mạng thử nghiệm |
| Mainnet | mạng chính |

Xem toàn bộ: [Bảng thuật ngữ](GLOSSARY.md#tiếng-việt).

## English

Time: about 60 minutes. Before this: [chapter 5](05-create-your-token.md) and [chapter 7](07-mint-your-nft.md). You need the organiser for the SOL at step 4. This chapter stays on **Devnet**.

### Why do we need a program on the blockchain?

In chapter 7 you built an app that lets people pay with your token to get an NFT.

But what if someone wants the NFT without paying?

Let's try!

### 1. Try to cheat

Open the **Program** page in your app and tap **Mint without paying**.

![The Program page before your program is set](images/17-program-not-set.png)

You just got an NFT and spent no tokens!

The reason: the payment rule lives only in your website's code. Nothing on the blockchain forces anyone to pay before they get the NFT. Anyone who writes their own code can skip the payment.

In this chapter you deploy your own **Solana program**, also called a smart contract, to fix that.

### 2. What the program does

```mermaid
flowchart TB
  subgraph after["With your program"]
    u["Buyer"] --> p["Your program"]
    p --> chk{"Enough tokens?"}
    chk -- "no" --> no["Refused. Nothing happens"]
    chk -- "yes" --> burn["Burn PRICE tokens"]
    burn --> sign["Sign as the shop"]
    sign --> v["NFT with the badge<br/>creator = shop, verified"]
  end
  subgraph before["Without a program"]
    w1["Website: burn tokens + create NFT"] --> n1["NFT, no badge"]
    c1["Cheater: create NFT only"] --> n1
  end
```

The file `program/nft_shop.rs` is the whole program. In one instruction, `mint_nft`, it:

1. checks that the buyer has enough of **your token**,
2. burns `PRICE` of them from the buyer,
3. only then signs as the **shop**, a special address that only this program can sign for (a PDA, "program derived address"),
4. mints the NFT with the shop as its creator and marks that creator as **verified**.

Token Metadata, the program that stores NFT information, accepts "verified" for a creator only when that creator signs. Only your program can sign for the shop, and it signs only after the burn. So **every NFT that lists the shop as a verified creator was paid for**. The name, symbol and picture link are written by the program from constants, so the caller cannot choose them.

Note: the program cannot stop anyone from making free NFTs elsewhere. It does something else: only paid NFTs can get the **verified** mark.

### 3. Open Solana Playground

1. Open https://beta.solpg.io.
2. Click **Create a new project**. Name it `nft_shop`, pick **Anchor (Rust)**, click **Create**.
3. Click the file `src/lib.rs`. Select everything (Ctrl+A) and delete it.
4. Open `program/nft_shop.rs` from your repository on GitHub, copy all of it, and paste it into `lib.rs`.
5. Near the top, replace the five lines `MY_TOKEN_MINT`, `PRICE`, `NFT_URI`, `NFT_NAME` and `NFT_SYMBOL` with the five lines shown on the **Program** page of your app. Keep the semicolons.

The Program page shows the lines for the token you made in chapter 5. Make sure you pasted your token into `src/config.ts` and pushed (chapter 5), or the page says "create your token first".

### 4. Put SOL in the Playground wallet

Playground has its own wallet that signs without asking you. The first deployment costs **1.55 devnet SOL**, plus a little for fees. That is more than the faucet gives, so ask for 2 SOL.

1. Click **Not connected** at the bottom left, then **Continue**. The wallet address appears at the bottom of the screen. Copy it.
2. Show that address to the organiser, who sends you the SOL. Do not type `airdrop`: it does not work on the public Devnet server.

![Playground wallet: the address at the bottom, and the airdrop error](images/pg-00-wallet.png)

The red 410 line is expected: Playground tries an airdrop on its own and the public Devnet server refuses it. Ignore it.

### 5. Build and deploy

1. Click **Build**. The last line says `Build successful`. Playground writes your own program address into `declare_id!` by itself.

![Playground after Build](images/pg-build.png)

2. Click **Deploy**. Playground sends about 300 small transactions, and the server often answers "Reached rate-limits, waiting". That is normal. The first deployment took about 10 minutes in our test. Do not close the tab. Wait for `Deployment successful`.
3. Open **Build & Deploy** (the hammer icon on the left). **Program ID** is your program address, with a copy button. Copy it.

![The Build & Deploy panel with the Program ID](images/pg-panel.png)

### 6. Use it from your app

1. Open `src/config.ts` and put the program address in `MY_PROGRAM_ID`, on the `devnet` line, between the quotes.
2. Commit and push. Wait for the new build code at the bottom of the page.
3. Open **Program**. You see your program address, the shop address and your token balance.

![The Program page once the program is set](images/program-page.png)

4. Tap **Mint through my program**. Approve in Phantom. Your tokens are burned and the NFT appears under **My NFTs** with the badge **made by my program**.

Compare it with the cheat NFT from step 1: that one has **no** badge.

You do not need to export anything from Playground. The app ships with a description of the program (an IDL, `src/program/nft_shop.json`) that matches `nft_shop.rs`, and the code that calls the program, made from that file (`src/program/client/`). Do not rename the instruction or the accounts, or the app will not match your program.

### 7. Try the second cheat

Now the page also shows **Try to fake the badge**. Tap **Mint and pretend to be the shop**. It mints an NFT that lists the shop as its creator. That works, because anyone can write any address into the creator list.

But this NFT has **no** badge: the shop is listed but **not verified**, and only your program can verify it. That is why the badge relies on the **verified creator**.

We also tried to name the shop as the NFT's *update authority* (the address allowed to change the NFT later). Token Metadata refuses that: the log says `Update Authority needs to be signer`. It is the same rule again: you cannot prove you control an address unless you can sign for it.

### 8. Experiment with PRICE

The website and the program both have a price. Which one is the real rule?

**Experiment A (no real money: it uses only devnet SOL and test tokens).** In `src/config.ts`, change `MY_NFT.price` to a different number, for example from `10` to `1` (if your price is already 1, use 2). Commit, push, wait for the new build code. Do **not** redeploy the program.

Predict first, then try:

- On the **NFT** page, tap **Mint my NFT**: how many tokens does it take?
- On the **Program** page, the **Price** line shows the new number. Tap **Mint through my program**: how many tokens does it take?

<details>
<summary>Answer</summary>

The **NFT** page takes the new price: the website's rule changes as soon as the website changes. The **Program** page still takes **the old price**: the program only knows the `PRICE` you deployed. The number on the website is just text on a screen. The number in the program is the rule. Remember to set `price` back to the `PRICE` you deployed afterwards.

</details>

**Experiment B (needs more devnet SOL, optional).** In Playground, change `PRICE` to a new number, different from the one you deployed (for example `20`), and click **Deploy** again. Tap **Mint through my program**: this time it takes the new `PRICE`. You just **changed the rules** of a live program. See the next section.

Deploying again is an upgrade: in the end it costs only fees, but while it runs the Playground wallet can need almost as much SOL as the first time (you get it back when it finishes). If it says there is not enough SOL, ask the organiser. Afterwards, set `PRICE` in Playground and `price` in `config.ts` to the same number.

### 9. Who can change the rules?

Experiment B shows it: **whoever holds the upgrade authority can change the rules at any time.** For your program, that is your Playground wallet. You could set `PRICE` to 0 tomorrow.

So the promise "you must pay to get the badge" is only as strong as two things: the code that is deployed now, and the person who holds the upgrade authority. In Explorer, open your program's address to see who holds it. A program can be made immutable for good (nobody can upgrade it again, not even you), but then nobody can fix a bug either. For the hackathon, keep the upgrade authority.

### If something goes wrong

| What you see | What it means |
|---|---|
| "You don't have enough MYT." | Your balance is below the price. Ask for tokens. |
| "You don't have any MYT yet." | Your wallet has no account for this token. Receive some first. |
| "This NFT shop only takes MYT. Check MY_TOKEN_MINT in the program and in config.ts." | The mint you pasted in Playground is not the mint in `config.ts`. Fix one, then deploy again. |
| Playground build error | Read the first error line. Most often a missing semicolon or a quote from the pasted lines. |

If you change `NFT_URI`, `NFT_NAME` or `NFT_SYMBOL` later (for example after renaming your repository), change them in Playground and click **Deploy** again. Deploying on Mainnet costs real SOL (1 to 3 SOL); this chapter stays on Devnet. Anything else: see [Troubleshooting](TROUBLESHOOTING.md#solana-program).

You are done when **My NFTs** shows an NFT with the badge **made by my program**.

### Mission 4 (optional): Break your own app

Show a mentor, on your phone or laptop:

- [ ] Tap **Mint without paying**: you get a free NFT with **no** badge.
- [ ] Tap **Mint through my program**: your tokens are burned and the NFT **has** the badge **made by my program**.
- [ ] Tap **Mint and pretend to be the shop**: the shop is in the creator list but not verified, so **no** badge.
- [ ] Explain in one sentence: why can free NFTs still be made, but none of them can get the badge?
