# Chương 4: Kết nối wallet và xem số dư / Chapter 4: Connect your wallet and see your balance

[Tiếng Việt](#tiếng-việt) | [English](#english)

## Tiếng Việt

Thời gian: khoảng 15 phút.

**Wallet** giữ các khóa của bạn. App của bạn không bao giờ thấy các khóa đó: app hỏi wallet, và bạn duyệt từng thao tác trong wallet.

### An toàn là trên hết

- **Cụm từ khôi phục** (recovery phrase, 12 hoặc 24 từ) là chìa khóa của mọi thứ trong wallet. Đừng bao giờ gõ nó vào website, đừng gửi cho ai, đừng chụp ảnh nó. Không mentor hay ban tổ chức nào sẽ hỏi bạn cụm từ này.
- Chỉ dùng wallet này cho tiền thử nghiệm. Nếu sau này bạn dùng SOL thật trên mainnet, hãy tạo một wallet riêng cho việc đó.

### 1. Cài Phantom

- **Điện thoại:** cài **Phantom** từ App Store hoặc Google Play và tạo một wallet.
- **Laptop:** cài thêm tiện ích (extension) Phantom cho Chrome (https://phantom.com/download). Điện thoại không mở được `localhost` trên laptop của bạn, nên bạn thử trên laptop bằng extension.

### 2. Chuyển Phantom sang Devnet

Devnet là mạng thử nghiệm của Solana. SOL trên đó miễn phí và không có giá trị, nên làm sai cũng không mất gì.

Trong Phantom, mở **Settings**, rồi **Developer Settings**, bật **Testnet Mode**, và chọn **Solana Devnet**.

### 3. Lấy một ít SOL devnet

![The Wallet page after connecting](images/04-wallet.png)

Bạn cần một ít SOL để trả cho mỗi thao tác (phí khoảng 0.000005 SOL, cộng thêm một khoản tiền cọc nhỏ khi bạn tạo thứ gì đó).

1. Mở app của bạn và vào trang **Wallet**.
2. Kết nối (bước tiếp theo), rồi đưa mã QR **Ask the organiser for SOL** cho ban tổ chức. Họ quét mã và gửi SOL cho bạn.
3. Hoặc, trong mục **Or get it yourself**, bấm **Copy my address and open the faucet**: nút này chép địa chỉ của bạn và mở https://faucet.solana.com. Dán địa chỉ vào đó. Faucet chỉ cho xin vài lần mỗi ngày.

![A wallet with no SOL: the organiser QR code and the faucet link](images/05-need-sol.png)

### 4. Kết nối

![The wallet window on a phone without Phantom](images/03-connect-modal.png)

Bấm nút tím **Select Wallet** ở trên cùng và chọn Phantom.

- **Android:** chọn **Mobile Wallet Adapter** hoặc Phantom. Phantom mở ra; bấm duyệt. Nếu Chrome hỏi có cho phép truy cập các thiết bị trong mạng nội bộ không, hãy cho phép.
- **iPhone:** mở site của bạn trong trình duyệt riêng của Phantom (trang sẽ hiện **Open in Phantom**), rồi kết nối.
- **Laptop:** extension Phantom sẽ hỏi bạn duyệt.

Giờ trang **Wallet** hiện địa chỉ và số dư **SOL** của bạn. Bấm **Refresh** sau khi bạn nhận SOL.

### Nếu có lỗi

- Số dư là 0 dù đã có người gửi SOL cho bạn: kiểm tra Phantom đang ở **Solana Devnet**, rồi bấm **Refresh**.
- "You need devnet SOL first.": bạn chưa có SOL. Quay lại bước 3.

Bạn xong chương này khi trang **Wallet** hiện địa chỉ của bạn và số dư SOL lớn hơn 0.

## English

Time: about 15 minutes.

A **wallet** holds your keys. Your app never sees them: it asks the wallet, and you approve each action in the wallet.

### Safety first

- Your **recovery phrase** (12 or 24 words) is the key to everything in the wallet. Never type it into a website, never send it to anyone, never take a photo of it. No mentor or organiser will ever ask for it.
- Use this wallet for test money only. If you later use real SOL on mainnet, make a separate wallet for that.

### 1. Install Phantom

- **Phone:** install **Phantom** from the App Store or Google Play and create a wallet.
- **Laptop:** also add the Phantom extension to Chrome (https://phantom.com/download). Your phone cannot open `localhost` on your laptop, so you test on the laptop with the extension.

### 2. Switch Phantom to Devnet

Devnet is Solana's test network. Its SOL is free and worth nothing, so mistakes cost nothing.

In Phantom open **Settings**, then **Developer Settings**, turn on **Testnet Mode**, and choose **Solana Devnet**.

### 3. Get some devnet SOL

![The Wallet page after connecting](images/04-wallet.png)

You need a little SOL to pay for every action (a fee of about 0.000005 SOL, plus a small deposit when you create something).

1. Open your app and go to the **Wallet** page.
2. Connect (next step), then show the **Ask the organiser for SOL** QR code to the organiser. They scan it and send you SOL.
3. Or, under **Or get it yourself**, click **Copy my address and open the faucet**: it copies your address and opens https://faucet.solana.com. Paste the address there. The faucet allows only a few requests a day.

![A wallet with no SOL: the organiser QR code and the faucet link](images/05-need-sol.png)

### 4. Connect

![The wallet window on a phone without Phantom](images/03-connect-modal.png)

Click the purple **Select Wallet** button at the top and choose Phantom.

- **Android:** choose **Mobile Wallet Adapter** or Phantom. Phantom opens; approve. If Chrome asks to allow access to devices on your local network, allow it.
- **iPhone:** open your site inside Phantom's own browser (the page shows **Open in Phantom**), then connect.
- **Laptop:** the Phantom extension asks you to approve.

The **Wallet** page now shows your address and your **SOL** balance. Click **Refresh** after you receive SOL.

### If something is wrong

- Balance is 0 although someone sent you SOL: check that Phantom is set to **Solana Devnet**, then click **Refresh**.
- "You need devnet SOL first.": you have no SOL yet. Go back to step 3.

You are done when the **Wallet** page shows your address and a SOL balance above 0.
