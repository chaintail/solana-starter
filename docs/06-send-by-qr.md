# Chương 6: Gửi token bằng mã QR / Chapter 6: Send your token by QR code

[Tiếng Việt](#tiếng-việt) | [English](#english)

## Tiếng Việt

Thời gian: khoảng 20 phút. Cần trước: [chương 5](05-create-your-token.md). Bạn cần một người bạn (hoặc một điện thoại thứ hai).

```mermaid
flowchart LR
  friend["Bạn của bạn<br/>tab Receive: hiện mã QR"] -- "bạn quét mã" --> you["Bạn<br/>tab Send: bấm Send"]
  you -- "một giao dịch: token + 0.025 SOL" --> friend
```

### 1. Bạn của bạn mở ứng dụng của bạn

Bạn của bạn cần mở trang web **của bạn**, không phải bản của họ, vì chỉ trang web của bạn biết token của bạn. Ở cuối trang, bấm **Share my app** và cho bạn mình quét mã QR. Bạn của bạn kết nối Phantom của chính họ (chương 4).

### 2. Bạn của bạn đưa mã nhận token

![The Receive tab with a QR code](images/09-receive-qr.png)

Trên trang **Send**, bạn của bạn mở **Receive**, gõ số lượng (không bắt buộc) và đưa mã QR ra. Mã đó là một link Solana Pay như:

```text
solana:FRIEND_ADDRESS?amount=5&spl-token=YOUR_MINT&label=Your+App
```

### 3. Bạn quét mã và gửi

![The Send tab after sending](images/11-send-success.png)

1. Trên trang **Send**, mở tab **Send** và bấm **Scan QR**. Cho phép dùng camera. Địa chỉ và số lượng tự điền vào.
2. Không có camera? Dán địa chỉ của bạn mình vào ô **To**.
3. Giữ ô **Also send 0.025 SOL so they can pay fees** được đánh dấu. Người có 0 SOL không làm được gì, và 0.025 SOL đủ cho một NFT ở chương 7.
4. Bấm **Send** và duyệt trong Phantom.

Chuyện gì vừa xảy ra, trong **một giao dịch**: một **tài khoản token (token account)** cho token của bạn được tạo cho bạn mình (nếu họ chưa có), token chuyển từ tài khoản token của bạn sang của họ, và SOL vào ví của họ. Bạn trả khoản tiền cọc nhỏ cho tài khoản token của họ.

### 4. Hoạt động nhóm: Vòng tròn token

**Mục tiêu:** sau 15 phút, mỗi người trong nhóm giữ token của **mọi** người khác trong nhóm.

1. Lập nhóm 4 người. Mỗi người đã có token riêng (chương 5).
2. Mỗi người gửi **20** token của mình cho từng người còn lại, chỉ dùng mã QR. Mỗi người cần khoảng 0.1 SOL cho hoạt động này.
3. Kiểm tra: mở trang web của từng bạn trong nhóm, vào trang **Wallet**, và xem bạn có ít nhất 20 token của họ.

Nhóm nào xong trước, giơ tay! Bây giờ mọi người đều đủ token để tạo NFT của nhau ở chương 7.

### Nếu có lỗi

- "That is not a Solana address.": chữ trong ô **To** không phải địa chỉ hay link `solana:`.
- "Too many decimal places": token có 6 chữ số thập phân, nên `1.0000001` là quá chi tiết.
- "You only have ...": bạn đang gửi nhiều hơn số bạn có.
- Camera không mở: camera cần `https` (trang `github.io` của bạn, không phải địa chỉ IP của laptop). Trong Phantom trên iPhone, camera có thể bị chặn; hãy dán địa chỉ.
- Các lỗi khác: xem [Khi gặp lỗi](TROUBLESHOOTING.md#gửi-bằng-qr).

Bạn xong chương này khi bạn của bạn thấy token của bạn trên trang **Wallet** của trang web bạn.

### Nhiệm vụ 2 (tùy chọn): Giao dịch đầu tiên

- [ ] Gửi token của bạn cho một **nhóm khác**.
- [ ] Bấm **View on Solana Explorer** và tìm giao dịch đó.
- [ ] Giải thích cho nhóm kia, bằng lời của bạn: ai mất gì, ai nhận gì, và ai trả phí?

## English

Time: about 20 minutes. Before this: [chapter 5](05-create-your-token.md). You need a friend (or a second phone).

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
2. Each person sends **20** of their token to each of the others, using QR codes only. Each person needs about 0.1 SOL for this.
3. Check: open each member's site, go to the **Wallet** page, and see that you hold at least 20 of their token.

First group done, raise your hands! Now everyone has enough to mint each other's NFTs in chapter 7.

### If something is wrong

- "That is not a Solana address.": the text in **To** is not an address or a `solana:` link.
- "Too many decimal places": your token has 6 decimals, so `1.0000001` is too precise.
- "You only have ...": you are trying to send more than you have.
- The camera does not open: the camera needs `https` (your `github.io` site, not a laptop IP address). Inside Phantom on iPhone it may be blocked; paste the address instead.
- Anything else: see [Troubleshooting](TROUBLESHOOTING.md#send-by-qr).

You are done when your friend sees your token on the **Wallet** page of your site.

### Mission 2 (optional): Your first transaction

- [ ] Send your token to **another team**.
- [ ] Click **View on Solana Explorer** and find that transaction.
- [ ] Explain it to the other team in your own words: who lost what, who got what, and who paid the fee?
