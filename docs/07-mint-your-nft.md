# Chương 7: Mint NFT, thanh toán bằng token của bạn / Chapter 7: Mint your NFT, paid with your token

[Tiếng Việt](#tiếng-việt) | [English](#english)

## Tiếng Việt

Thời gian: khoảng 20 phút. Cần trước: [chương 5](05-create-your-token.md) (và [chương 6](06-send-by-qr.md) để bạn bè cùng tham gia). Từ vựng kỹ thuật của chương này: [xem bảng ở cuối phần tiếng Việt](#từ-vựng-kỹ-thuật).

### NFT là gì?

**NFT** (token chỉ có một bản) là một token chỉ có đúng **một** bản, nằm trong wallet (ví) của đúng một người.

Ai cũng có thể tải hình của bạn về: hình chỉ là một file trên site (trang web) của bạn. Nhưng tải hình không phải là sở hữu NFT. NFT là **tài sản duy nhất trên blockchain**: một mint (địa chỉ định danh của token) có supply (tổng cung) bằng 1, và blockchain ghi rõ ai đang giữ nó.

NFT có hai phần, nằm ở hai nơi:

```mermaid
flowchart LR
  subgraph chain["Trên blockchain"]
    nmint["Mint của NFT<br/>supply = 1"]
    meta["Metadata account<br/>tên · ký hiệu · link · creator"]
  end
  subgraph site["Trên site của bạn"]
    json["nft/nft.json<br/>mô tả · link hình"]
    art["nft/image.png"]
  end
  nmint --- meta -- "link" --> json -- "image" --> art
```

- **Metadata account** (metadata: dữ liệu mô tả, nằm trên blockchain): tên, ký hiệu, creator (người tạo) và một link. Không ai sửa được nếu không có quyền.
- **File JSON** (ngoài blockchain, trên site của bạn): mô tả và link đến hình. Nếu bạn đổi `art.png` và push, **mọi** NFT đã mint sẽ hiện hình mới, vì chúng cùng trỏ đến một file.

### 1. Chuẩn bị

1. Thay `public/nft/art.png` bằng hình vuông của bạn.
2. Trong `src/config.ts`, điền `MY_NFT`: `name`, `symbol`, `description`, và `price` (một NFT giá bao nhiêu token của bạn).
3. Commit, push, rồi chờ mã build mới.

### 2. Đoán trước

Mở trang **Token** và ghi lại số **Supply** của token. Giá NFT là 10 (hoặc `price` của bạn).

Bạn đoán: sau khi mint (tạo hoặc phát hành token/NFT) một NFT, **Supply** sẽ là bao nhiêu? Số token đó đi đâu? Ghi câu trả lời ra giấy, rồi làm bước 3.

### 3. Mint NFT

![Trang NFT](images/12-nft-page.png)

1. Mở trang **NFT**. Trang hiện hình, giá và số token bạn đang có.
2. Bấm **Mint my NFT** và approve (chấp thuận) trong Phantom.
3. Chờ **Done!**. NFT hiện trong mục **My NFTs**, và trong Phantom ở mục Collectibles.

Chi phí: số token tương ứng với giá NFT, cộng khoảng 0.019 SOL.

Giờ mở lại trang **Token**. Bạn đoán đúng không?

<details>
<summary>Đáp án</summary>

**Supply** giảm đúng bằng giá. Token không được chuyển cho ai: chúng bị **burn** (đốt token, làm giảm supply), tức là bị hủy vĩnh viễn. Trong **một transaction** (giao dịch), blockchain thực hiện hai bước:

1. **Burn**: số token dùng để thanh toán bị đốt. Supply giảm xuống.
2. **Tạo NFT**: một mint mới chỉ có một bản, kèm metadata và master edition, được chuyển vào wallet của bạn.

Nếu một trong hai bước thất bại, toàn bộ transaction sẽ thất bại. Đây là **atomicity** (tính nguyên tử) của transaction. Nhờ vậy, bạn sẽ không bị mất token thanh toán mà lại không nhận được NFT. Transaction thất bại vẫn có thể tốn một khoản fee (phí giao dịch) nhỏ.

</details>

### 4. Mời bạn bè mint NFT

![Sau khi mint](images/13-nft-success.png)

Một người bạn đã nhận ít nhất số token tương ứng với giá NFT (và 0.025 SOL) ở chương 6 có thể mở site của bạn và mint NFT của riêng họ: một NFT riêng biệt, có cùng hình và metadata với NFT của bạn.

### Lỗ hổng trong cơ chế thanh toán

Không có gì trên blockchain kiểm tra việc thanh toán. Site đưa bước burn vào transaction, nhưng ai cũng có thể tự tạo transaction không có bước đó và lấy NFT miễn phí. Chương 9 cho bạn thấy điều này, và sửa nó bằng program (chương trình chạy trên blockchain) của riêng bạn.

### Nếu có lỗi

- "You need 10 MYT. Ask the token's creator to send you some.": bạn không có đủ token để mint NFT.
- "Not enough SOL...": lấy thêm SOL devnet (chương 4).
- NFT không có hình trong Phantom: nó được mint trên `localhost`. Hãy mint trên site `github.io` của bạn.
- Các lỗi khác: xem [Khi gặp lỗi](TROUBLESHOOTING.md#token-và-nft).

Bạn đã hoàn thành chương này khi NFT của bạn hiện trong mục **My NFTs** cùng với hình.

### Nhiệm vụ 3 (tùy chọn): Tạo vật phẩm sưu tầm kỹ thuật số

- [ ] Thiết kế một NFT mà người khác **muốn** có: tên hay, hình đẹp, giá hợp lý.
- [ ] Thuyết phục **ba** người ở nhóm khác mint NFT của bạn bằng token của bạn. Họ cần token của bạn trước: gửi cho họ như ở chương 6.
- [ ] Mở trang **Token**: Supply giảm bao nhiêu? Có khớp với 3 x giá không?

### Từ vựng kỹ thuật

| English | Tiếng Việt |
|---|---|
| NFT | token chỉ có một bản |
| Mint (danh từ) | địa chỉ định danh của token |
| Mint (động từ) | tạo hoặc phát hành token/NFT |
| Supply | tổng cung |
| Metadata | dữ liệu mô tả |
| Creator | người tạo |
| Burn | đốt token, làm giảm supply |
| Transaction | giao dịch |
| Atomicity | tính nguyên tử |
| Fee | phí giao dịch |
| Approve | chấp thuận |
| Wallet | ví |
| Site | trang web |
| Program | chương trình chạy trên blockchain |

Xem toàn bộ: [Bảng thuật ngữ](GLOSSARY.md#tiếng-việt).

## English

Time: about 20 minutes. Before this: [chapter 5](05-create-your-token.md) (and [chapter 6](06-send-by-qr.md) so friends can join in).

### What is an NFT?

An **NFT** is a token with exactly **one** copy, held in exactly one person's wallet.

Anyone can download your picture: it is just a file on your website. But downloading the picture is not owning the NFT. The NFT is the **unique asset on the blockchain**: a mint with a supply of 1, and the blockchain records who holds it.

An NFT has two parts, in two places:

```mermaid
flowchart LR
  subgraph chain["On the blockchain"]
    nmint["NFT mint<br/>supply = 1"]
    meta["Metadata account<br/>name · symbol · link · creator"]
  end
  subgraph site["On your website"]
    json["nft/nft.json<br/>description · picture link"]
    art["nft/image.png"]
  end
  nmint --- meta -- "link" --> json -- "image" --> art
```

- The **metadata account** (on chain): name, symbol, creators and a link. Nobody can change it without the right authority.
- The **JSON file** (off chain, on your website): a description and the link to the picture. If you change `art.png` and push, **every** NFT already minted shows the new picture, because they all point at the same file.

### 1. Prepare

1. Replace `public/nft/art.png` with your square picture.
2. In `src/config.ts` set `MY_NFT`: `name`, `symbol`, `description`, and `price` (how many of your tokens one NFT costs).
3. Commit, push, wait for the new build code.

### 2. Predict first

Open the **Token** page and write down your token's **Supply**. The NFT price is 10 (or your `price`).

Your guess: after you mint one NFT, what will **Supply** be? Where do those tokens go? Write your answer down, then do step 3.

### 3. Mint

![The NFT page](images/12-nft-page.png)

1. Open the **NFT** page. It shows the picture, the price and how many tokens you have.
2. Click **Mint my NFT** and approve in Phantom.
3. Wait for **Done!**. The NFT appears under **My NFTs**, and in Phantom under Collectibles.

It costs the price in your token plus about 0.019 SOL.

Now open the **Token** page again. Were you right?

<details>
<summary>Answer</summary>

**Supply** went down by exactly the price. The tokens did not go to anyone: they were **burned**, destroyed for good. In **one transaction**:

1. **Burn**: the price in your token was destroyed. The total supply went down.
2. **Create NFT**: a new mint with one copy, its metadata and a master edition, sent to your wallet.

If either step fails, the whole transaction fails. This is the **atomicity** of a transaction. So you never lose the payment tokens without getting the NFT. A failed transaction can still cost a small fee.

</details>

### 4. Your friend mints too

![After minting](images/13-nft-success.png)

A friend who got at least the price in your token (and the 0.025 SOL) in chapter 6 can open your site and mint their own NFT: a separate NFT with the same picture and metadata as yours.

### There is a loophole

Nothing on chain checks the payment. The website puts the burn in the transaction, but anyone could build the transaction without it and get the NFT for free. Chapter 9 shows that, and fixes it with your own program.

### If something is wrong

- "You need 10 MYT. Ask the token's creator to send you some.": you have fewer tokens than the price.
- "Not enough SOL...": get more devnet SOL (chapter 4).
- The NFT has no picture in Phantom: it was minted on `localhost`. Mint on your `github.io` site.
- Anything else: see [Troubleshooting](TROUBLESHOOTING.md#tokens-and-nfts).

You are done when your NFT shows under **My NFTs** with its picture.

### Mission 3 (optional): Create a digital collectible

- [ ] Design an NFT that people **want**: a good name, a great picture, a fair price.
- [ ] Convince **three** people from other teams to mint your NFT with your token. They need your token first: send it to them as in chapter 6.
- [ ] Open the **Token** page: how much did Supply drop? Does it match 3 x the price?
