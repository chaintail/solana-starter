# Chương 7: Mint NFT bằng token của bạn / Chapter 7: Mint your NFT, paid with your token

[Tiếng Việt](#tiếng-việt) | [English](#english)

## Tiếng Việt

Thời gian: khoảng 20 phút.

**NFT** là một token chỉ có đúng một bản. **Metadata** của nó (tên, ký hiệu, một link đến `nft/nft.json` trên site của bạn, và file đó lại link đến hình) nằm trên blockchain.

### 1. Chuẩn bị

1. Thay `public/nft/art.png` bằng hình vuông của bạn.
2. Trong `src/config.ts`, điền `MY_NFT`: `name`, `symbol`, `description`, và `price` (một NFT giá bao nhiêu token của bạn).
3. Commit, push, rồi chờ mã build mới.

### 2. Mint NFT

![The NFT page](images/12-nft-page.png)

1. Mở trang **NFT**. Trang hiện hình, giá và số token bạn đang có.
2. Bấm **Mint my NFT** và duyệt trong Phantom.
3. Chờ đến khi hiện **Done!**. NFT xuất hiện trong mục **My NFTs**, và trong Phantom ở mục Collectibles.

Chi phí là số token bằng giá, cộng khoảng 0.019 SOL.

Chuyện gì đã xảy ra, trong một giao dịch:

1. **Burn**: số token bằng giá bị hủy. Tổng cung token của bạn giảm xuống.
2. **Tạo NFT**: một mint mới chỉ có một bản, kèm metadata và master edition, được gửi vào wallet của bạn.

Hoặc cả hai cùng xảy ra, hoặc không bước nào xảy ra, vì chúng nằm trong cùng một giao dịch.

### 3. Bạn của bạn cũng mint

![After minting](images/13-nft-success.png)

Một người bạn đã nhận được ít nhất số token bằng giá (và 0.025 SOL) ở chương 6 có thể mở site của bạn và mint cùng NFT đó.

### Điểm yếu

Không có gì trên blockchain kiểm tra việc thanh toán. Website đưa bước burn vào giao dịch, nhưng ai cũng có thể tự tạo giao dịch không có bước đó và lấy NFT miễn phí. Chương 9 chỉ cho bạn thấy điều này, và sửa nó bằng chương trình (program) của riêng bạn.

### Nếu có lỗi

- "You need 10 MYT. Ask the token's creator to send you some.": bạn có ít token hơn giá.
- "Not enough SOL...": lấy thêm SOL devnet (chương 4).
- NFT không có hình trong Phantom: nó được mint trên `localhost`. Hãy mint trên site `github.io` của bạn.

Bạn xong chương này khi NFT của bạn hiện trong mục **My NFTs** cùng với hình của nó.

## English

Time: about 20 minutes.

An **NFT** is a token with exactly one copy. Its **metadata** (name, symbol, a link to `nft/nft.json` on your site, which links the picture) lives on chain.

### 1. Prepare

1. Replace `public/nft/art.png` with your square picture.
2. In `src/config.ts` set `MY_NFT`: `name`, `symbol`, `description`, and `price` (how many of your tokens one NFT costs).
3. Commit, push, wait for the new build code.

### 2. Mint

![The NFT page](images/12-nft-page.png)

1. Open the **NFT** page. It shows the picture, the price and how many tokens you have.
2. Click **Mint my NFT** and approve in Phantom.
3. Wait for **Done!**. The NFT appears under **My NFTs**, and in Phantom under Collectibles.

It costs the price in your token plus about 0.019 SOL.

What happened, in one transaction:

1. **Burn**: the price in your token was destroyed. The total supply of your token went down.
2. **Create NFT**: a new mint with one copy, its metadata and a master edition, sent to your wallet.

Both happen or neither does, because they are in one transaction.

### 3. Your friend mints too

![After minting](images/13-nft-success.png)

A friend who got at least the price in your token (and the 0.025 SOL) in chapter 6 can open your site and mint the same NFT.

### The catch

Nothing on chain checks the payment. The website puts the burn in the transaction, but anyone could build the transaction without it and get the NFT for free. Chapter 9 shows that, and fixes it with your own program.

### If something is wrong

- "You need 10 MYT. Ask the token's creator to send you some.": you have fewer tokens than the price.
- "Not enough SOL...": get more devnet SOL (chapter 4).
- The NFT has no picture in Phantom: it was minted on `localhost`. Mint on your `github.io` site.

You are done when your NFT shows under **My NFTs** with its picture.
