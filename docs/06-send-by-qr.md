# Chương 6: Gửi token bằng mã QR / Chapter 6: Send your token by QR code

[Tiếng Việt](#tiếng-việt) | [English](#english)

## Tiếng Việt

Thời gian: khoảng 20 phút. Bạn cần một người bạn (hoặc một điện thoại thứ hai).

### 1. Bạn của bạn mở app của bạn

Bạn của bạn cần mở site **của bạn**, không phải bản sao của họ, vì chỉ site của bạn biết token của bạn. Ở cuối trang, bấm **Share my app** và cho bạn mình quét mã QR. Bạn của bạn kết nối Phantom của chính họ (chương 4).

### 2. Bạn của bạn đưa mã nhận token

![The Receive tab with a QR code](images/09-receive-qr.png)

Trên trang **Send**, bạn của bạn mở **Receive**, gõ số lượng (không bắt buộc) và đưa mã QR ra. Đó là một link Solana Pay kiểu như:

```text
solana:FRIEND_ADDRESS?amount=5&spl-token=YOUR_MINT&label=Your+App
```

### 3. Bạn quét mã và gửi

![The Send tab after sending](images/11-send-success.png)

1. Trên trang **Send**, mở tab **Send** và bấm **Scan QR**. Cho phép dùng camera. Địa chỉ và số lượng sẽ tự điền.
2. Không có camera? Dán địa chỉ của bạn mình vào ô **To**.
3. Giữ ô **Also send 0.025 SOL so they can pay fees** được đánh dấu. Người có 0 SOL không làm được gì cả, và 0.025 SOL đủ cho một NFT ở chương 7.
4. Bấm **Send** và duyệt trong Phantom.

Chuyện gì đã xảy ra, trong một giao dịch: một **token account** cho token của bạn được tạo cho bạn mình (nếu họ chưa có), token được chuyển từ token account của bạn sang token account của họ, và SOL được gửi vào wallet của họ. Bạn đã trả khoản tiền cọc nhỏ cho token account của họ.

### Nếu có lỗi

- "That is not a Solana address.": chữ trong ô **To** không phải là địa chỉ hay link `solana:`.
- "Too many decimal places": token của bạn có 6 chữ số thập phân, nên `1.0000001` là quá chi tiết.
- "You only have ..." : bạn đang gửi nhiều hơn số bạn có.
- Camera không mở: camera cần `https` (site `github.io` của bạn, không phải địa chỉ IP của laptop). Trong Phantom trên iPhone, camera có thể bị chặn; hãy dán địa chỉ thay vào.

Bạn xong chương này khi bạn của bạn thấy token của bạn trên trang **Wallet** của site bạn.

## English

Time: about 20 minutes. You need a friend (or a second phone).

### 1. Your friend opens your app

Your friend needs **your** site, not their own copy, because only your site knows your token. At the bottom of your page click **Share my app** and let your friend scan the QR code. Your friend connects their own Phantom (chapter 4).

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

What happened, in one transaction: a **token account** for your token was made for your friend (if they had none), the tokens moved from your token account to theirs, and the SOL went to their wallet. You paid the small deposit for their token account.

### If something is wrong

- "That is not a Solana address.": the text in **To** is not an address or a `solana:` link.
- "Too many decimal places": your token has 6 decimals, so `1.0000001` is too precise.
- "You only have ..." : you are trying to send more than you have.
- The camera does not open: the camera needs `https` (your `github.io` site, not a laptop IP address). Inside Phantom on iPhone it may be blocked; paste the address instead.

You are done when your friend sees your token on the **Wallet** page of your site.
