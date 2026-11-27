# Chương 6: Gửi token bằng mã QR / Chapter 6: Send your token by QR code

[Tiếng Việt](#tiếng-việt) | [English](#english)

## Tiếng Việt

Thời gian: khoảng 20 phút. Cần trước: [chương 5](05-create-your-token.md). Bạn cần một người bạn (hoặc một điện thoại thứ hai). Từ vựng kỹ thuật của chương này: [xem bảng ở cuối phần tiếng Việt](#từ-vựng-kỹ-thuật).

Trong chương này, bạn là **người gửi**, và người bạn của bạn là **người nhận**.

```mermaid
flowchart LR
  friend["Người nhận<br/>tab Receive: hiện mã QR"] -- "quét mã" --> you["Người gửi (bạn)<br/>tab Send: bấm Send"]
  you -- "một transaction:<br/>token + 0.025 SOL" --> friend
```

### 1. Người nhận mở app của bạn

Hãy nhờ người nhận mở site (trang web) của bạn thay vì site của họ, vì app (ứng dụng) của bạn đã được cấu hình để dùng token bạn vừa tạo. Ở cuối trang, bấm **Share my app** và cho người nhận quét mã QR. Người nhận kết nối Phantom của chính họ (chương 4).

### 2. Người nhận hiển thị mã QR để nhận token

![Tab Receive với một mã QR](images/09-receive-qr.png)

Trên trang **Send**, người nhận mở **Receive**, nhập số lượng (không bắt buộc) và hiển thị mã QR. Mã đó là một link Solana Pay như:

```text
solana:FRIEND_ADDRESS?amount=5&spl-token=YOUR_MINT&label=Your+App
```

### 3. Người gửi quét mã và gửi

![Tab Send sau khi gửi](images/11-send-success.png)

1. Trên trang **Send**, mở tab **Send** và bấm **Scan QR**. Cho phép dùng camera. Địa chỉ và số lượng tự điền vào.
2. Không có camera? Dán địa chỉ của người nhận vào ô **To**.
3. Giữ nguyên dấu tích ở ô **Also send 0.025 SOL so they can pay fees**. Nếu không có SOL, người nhận sẽ không thể trả fee (phí giao dịch), và 0.025 SOL đủ cho một NFT ở chương 7.
4. Bấm **Send** và approve (chấp thuận) trong Phantom.

Chuyện gì vừa xảy ra, trong **một transaction** (giao dịch): một **token account** (tài khoản lưu trữ token) cho token của bạn được tạo cho người nhận (nếu họ chưa có), token chuyển từ token account của người gửi sang token account của người nhận, và SOL vào wallet (ví) của người nhận. Người gửi trả khoản rent (khoản SOL đặt cọc để duy trì account) nhỏ cho token account mới đó.

### 4. Hoạt động nhóm: Vòng tròn token

**Mục tiêu:** sau 15 phút, mỗi người trong nhóm giữ token của **mọi** người khác trong nhóm.

1. Lập nhóm 4 người. Mỗi người đã có token riêng (chương 5).
2. Mỗi người gửi **20** token của mình cho từng người còn lại, chỉ dùng mã QR. Nếu giá NFT của bạn (`MY_NFT.price`) cao hơn 20, hãy gửi ít nhất bằng giá đó. Mỗi người cần khoảng 0.1 SOL cho hoạt động này.
3. Kiểm tra: mở site của từng bạn trong nhóm, vào trang **Wallet**, và xem bạn có ít nhất 20 token của họ (hoặc bằng giá NFT của họ, nếu giá cao hơn).

Nhóm nào xong trước, giơ tay! Bây giờ mọi người đều đủ token để mint NFT của nhau ở chương 7.

### Nếu có lỗi

- "That is not a Solana address.": nội dung trong ô **To** không phải địa chỉ hay link `solana:`.
- "Too many decimal places": token mặc định có 6 decimals (số chữ số thập phân), nên `1.0000001` có quá nhiều chữ số thập phân. Nếu bạn đã đổi decimals trong mục **Advanced** ở chương 5, giới hạn là con số bạn đã chọn.
- "You only have ...": người gửi đang gửi nhiều hơn số token đang có.
- Camera không mở: camera cần `https` (site `github.io` của bạn, không phải địa chỉ IP của laptop). Trong Phantom trên iPhone, camera có thể bị chặn; hãy dán địa chỉ.
- Các lỗi khác: xem [Khi gặp lỗi](TROUBLESHOOTING.md#gửi-bằng-qr).

Bạn đã hoàn thành chương này khi người nhận thấy token của bạn trên trang **Wallet** của site bạn.

### Nhiệm vụ 2 (tùy chọn): Transaction đầu tiên

- [ ] Gửi token của bạn cho một **nhóm khác**.
- [ ] Bấm **View on Solana Explorer** và tìm transaction đó trên Explorer (site tra cứu blockchain).
- [ ] Giải thích cho nhóm kia, bằng lời của bạn: ai mất gì, ai nhận gì, và ai trả fee?

### Từ vựng kỹ thuật

| English | Tiếng Việt |
|---|---|
| Transaction | giao dịch |
| Token account | tài khoản lưu trữ token |
| Wallet | ví |
| App | ứng dụng |
| Site | trang web |
| Approve | chấp thuận |
| Fee | phí giao dịch |
| Rent | khoản SOL đặt cọc để duy trì account |
| Decimals | số chữ số thập phân |
| Explorer | site tra cứu blockchain |

Xem toàn bộ: [Bảng thuật ngữ](GLOSSARY.md#tiếng-việt).

## English

Time: about 20 minutes. Before this: [chapter 5](05-create-your-token.md). You need a friend (or a second phone).

In this chapter you are the **sender** and your friend is the **receiver**.

```mermaid
flowchart LR
  friend["Your friend<br/>Receive tab: shows a QR code"] -- "you scan it" --> you["You<br/>Send tab: tap Send"]
  you -- "one transaction: tokens + 0.025 SOL" --> friend
```

### 1. Your friend opens your app

Your friend needs **your** site, not their own, because only your site knows your token. At the bottom of your page click **Share my app** and let your friend scan the QR code. Your friend connects their own Phantom (chapter 4).

### 2. Your friend shows a Receive code

![The Receive tab with a QR code](images/09-receive-qr.png)

On the **Send** page, your friend opens **Receive**, types an amount (optional) and shows the QR code. It is a Solana Pay link like:

```text
solana:FRIEND_ADDRESS?amount=5&spl-token=YOUR_MINT&label=Your+App
```

### 3. You scan and send

![The Send tab after sending](images/11-send-success.png)

1. On the **Send** page, open the **Send** tab and click **Scan QR**. Allow the camera. The address and amount fill in.
2. No camera? Paste your friend's address into **To** instead.
3. Leave **Also send 0.025 SOL so they can pay fees** ticked. A friend with 0 SOL cannot do anything, and 0.025 SOL is enough for one NFT in chapter 7.
4. Click **Send** and approve in Phantom.

What just happened, in **one transaction**: a **token account** for your token was made for your friend (if they had none), the tokens moved from your token account to theirs, and the SOL went to their wallet. You paid the small deposit for their token account.

### 4. Group activity: the token circle

**Goal:** in 15 minutes, everyone in the group holds the token of **every** other member.

1. Make groups of 4. Everyone already has their own token (chapter 5).
2. Each person sends **20** of their token to each of the others, using QR codes only. If your NFT price (`MY_NFT.price`) is above 20, send at least that price. Each person needs about 0.1 SOL for this.
3. Check: open each member's site, go to the **Wallet** page, and see that you hold at least 20 of their token (or their NFT price, if it is higher).

First group done, raise your hands! Now everyone has enough to mint each other's NFTs in chapter 7.

### If something is wrong

- "That is not a Solana address.": the text in **To** is not an address or a `solana:` link.
- "Too many decimal places": by default your token has 6 decimals, so `1.0000001` has too many digits after the dot. If you changed the decimals under **Advanced** in chapter 5, the limit is the number you chose.
- "You only have ...": you are trying to send more than you have.
- The camera does not open: the camera needs `https` (your `github.io` site, not a laptop IP address). Inside Phantom on iPhone it may be blocked; paste the address instead.
- Anything else: see [Troubleshooting](TROUBLESHOOTING.md#send-by-qr).

You are done when your friend sees your token on the **Wallet** page of your site.

### Mission 2 (optional): Your first transaction

- [ ] Send your token to **another team**.
- [ ] Click **View on Solana Explorer** and find that transaction.
- [ ] Explain it to the other team in your own words: who lost what, who got what, and who paid the fee?
