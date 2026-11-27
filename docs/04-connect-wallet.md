# Chương 4: Kết nối ví và xem số dư / Chapter 4: Connect your wallet and see your balance

[Tiếng Việt](#tiếng-việt) | [English](#english)

## Tiếng Việt

Thời gian: khoảng 15 phút. Cần trước: [chương 3](03-deploy-to-github-pages.md) nếu bạn muốn dùng trên điện thoại.

### Ví là gì?

**Ví (wallet)** giữ các khóa của bạn. Ứng dụng không bao giờ thấy khóa: nó hỏi ví, và bạn duyệt từng thao tác trong ví.

Hãy nghĩ đến tài khoản ngân hàng:

| Ngân hàng | Solana |
|---|---|
| Số tài khoản: đưa cho ai cũng được để họ chuyển tiền cho bạn | **Địa chỉ ví** (address): chia sẻ thoải mái |
| Mật khẩu và mã OTP: không bao giờ đưa ai | **Cụm từ khôi phục** (recovery phrase): không bao giờ đưa ai |
| Ngân hàng có thể khôi phục tài khoản cho bạn | **Không ai** khôi phục được. Mất cụm từ là mất ví |

### An toàn là trên hết

- **Cụm từ khôi phục** (12 hoặc 24 từ) là chìa khóa của mọi thứ trong ví. Đừng gõ nó vào trang web nào, đừng gửi cho ai, đừng chụp ảnh. Không mentor hay ban tổ chức nào hỏi bạn cụm từ này.
- Chỉ dùng ví này cho tiền thử nghiệm. Nếu sau này bạn dùng SOL thật trên mạng chính Mainnet, hãy tạo một ví riêng.

### 1. Cài Phantom

- **Điện thoại:** cài **Phantom** từ App Store hoặc Google Play và tạo một ví.
- **Laptop:** cài thêm tiện ích (extension) Phantom cho Chrome (https://phantom.com/download). Điện thoại không mở được `localhost` trên laptop, nên khi thử trên laptop bạn dùng extension.

### 2. Chuyển Phantom sang Devnet

**Mạng thử nghiệm Devnet** là mạng để tập của Solana. SOL ở đó miễn phí và không có giá trị, nên làm sai cũng không mất gì.

Trong Phantom, mở **Settings**, rồi **Developer Settings**, bật **Testnet Mode**, và chọn **Solana Devnet**.

### 3. Kết nối

![The wallet window on a phone without Phantom](images/03-connect-modal.png)

Mở ứng dụng của bạn, bấm nút **Select Wallet** ở trên cùng và chọn Phantom.

- **Android:** chọn **Mobile Wallet Adapter** hoặc Phantom. Phantom mở ra; bấm duyệt. Nếu Chrome hỏi có cho truy cập các thiết bị trong mạng nội bộ không, hãy cho phép.
- **iPhone:** mở trang web bên trong Phantom (bấm **Open in Phantom**), rồi kết nối.
- **Laptop:** extension Phantom hỏi bạn duyệt.

Mở trang **Wallet**. Giờ bạn thấy địa chỉ và số dư **SOL** của mình.

![The Wallet page after connecting](images/04-wallet.png)

### 4. Lấy một ít SOL devnet

Mỗi thao tác tốn một chút SOL: phí khoảng 0.000005 SOL, cộng một khoản tiền cọc nhỏ khi bạn tạo thứ gì đó. Ví mới có 0 SOL, nên trang **Wallet** hiện hai cách:

![A wallet with no SOL: the organiser QR code and the faucet link](images/05-need-sol.png)

1. **Ask the organiser for SOL:** đưa mã QR này cho ban tổ chức. Họ quét và gửi SOL cho bạn. Đây là cách nhanh nhất trong hackathon.
2. **Or get it yourself:** bấm **Copy my address and open the faucet**. Nút này chép địa chỉ của bạn và mở https://faucet.solana.com, một công cụ cấp SOL thử nghiệm (faucet). Dán địa chỉ vào đó. Faucet chỉ cho xin vài lần mỗi ngày.

Nhận xong, bấm **Refresh**.

### Nếu có lỗi

- Số dư là 0 dù đã có người gửi: kiểm tra Phantom đang ở **Solana Devnet**, rồi bấm **Refresh**.
- "You need devnet SOL first.": bạn chưa có SOL. Làm lại bước 4.
- Các lỗi khác: xem [Khi gặp lỗi](TROUBLESHOOTING.md#ví-và-sol).

Bạn xong chương này khi trang **Wallet** hiện địa chỉ của bạn và số dư SOL lớn hơn 0.

## English

Time: about 15 minutes. Before this: [chapter 3](03-deploy-to-github-pages.md) if you want to use your phone.

### What is a wallet?

A **wallet** holds your keys. Your app never sees them: it asks the wallet, and you approve each action in the wallet.

Think of a bank account:

| Bank | Solana |
|---|---|
| Account number: give it to anyone so they can send you money | **Wallet address**: share it freely |
| Password and OTP code: never give them to anyone | **Recovery phrase**: never give it to anyone |
| The bank can restore your account | **Nobody** can. Lose the phrase and you lose the wallet |

### Safety first

- Your **recovery phrase** (12 or 24 words) is the key to everything in the wallet. Never type it into a website, never send it to anyone, never take a photo of it. No mentor or organiser will ever ask for it.
- Use this wallet for test money only. If you later use real SOL on Mainnet, make a separate wallet.

### 1. Install Phantom

- **Phone:** install **Phantom** from the App Store or Google Play and create a wallet.
- **Laptop:** also add the Phantom extension to Chrome (https://phantom.com/download). Your phone cannot open `localhost` on your laptop, so on the laptop you test with the extension.

### 2. Switch Phantom to Devnet

**Devnet** is Solana's practice network. Its SOL is free and worth nothing, so mistakes cost nothing.

In Phantom open **Settings**, then **Developer Settings**, turn on **Testnet Mode**, and choose **Solana Devnet**.

### 3. Connect

![The wallet window on a phone without Phantom](images/03-connect-modal.png)

Open your app, click the **Select Wallet** button at the top and choose Phantom.

- **Android:** choose **Mobile Wallet Adapter** or Phantom. Phantom opens; approve. If Chrome asks to allow access to devices on your local network, allow it.
- **iPhone:** open your site inside Phantom (tap **Open in Phantom**), then connect.
- **Laptop:** the Phantom extension asks you to approve.

Open the **Wallet** page. You now see your address and your **SOL** balance.

![The Wallet page after connecting](images/04-wallet.png)

### 4. Get some devnet SOL

Every action costs a little SOL: a fee of about 0.000005 SOL, plus a small deposit when you create something. A new wallet has 0 SOL, so the **Wallet** page shows two ways to get some:

![A wallet with no SOL: the organiser QR code and the faucet link](images/05-need-sol.png)

1. **Ask the organiser for SOL:** show this QR code to the organiser. They scan it and send you SOL. This is the fastest way at the hackathon.
2. **Or get it yourself:** click **Copy my address and open the faucet**. It copies your address and opens https://faucet.solana.com, a site that hands out test SOL (a faucet). Paste the address there. The faucet allows only a few requests a day.

When it arrives, click **Refresh**.

### If something is wrong

- Balance is 0 although someone sent you SOL: check that Phantom is set to **Solana Devnet**, then click **Refresh**.
- "You need devnet SOL first.": you have no SOL yet. Do step 4 again.
- Anything else: see [Troubleshooting](TROUBLESHOOTING.md#wallet-and-sol).

You are done when the **Wallet** page shows your address and a SOL balance above 0.
