# Chương 4: Kết nối wallet và xem số dư / Chapter 4: Connect your wallet and see your balance

[Tiếng Việt](#tiếng-việt) | [English](#english)

## Tiếng Việt

Thời gian: khoảng 15 phút. Cần trước: [chương 3](03-deploy-to-github-pages.md) nếu bạn muốn dùng trên điện thoại. Từ vựng kỹ thuật của chương này: [xem bảng ở cuối phần tiếng Việt](#từ-vựng-kỹ-thuật).

### Wallet là gì?

**Wallet** (ví) lưu trữ các khóa của bạn, trong đó có **private key** (khóa riêng tư). App (ứng dụng) không bao giờ thấy các khóa này: app gửi yêu cầu đến wallet, và bạn **approve** (chấp thuận) từng thao tác trong wallet.

Hãy nghĩ đến tài khoản ngân hàng:

| Ngân hàng | Solana |
|---|---|
| Số tài khoản: đưa cho ai cũng được để họ chuyển tiền cho bạn | **Địa chỉ wallet** (address, địa chỉ công khai): chia sẻ thoải mái |
| Mật khẩu và mã OTP: không bao giờ đưa ai | **Recovery phrase** (cụm từ khôi phục): không bao giờ đưa ai |
| Ngân hàng có thể khôi phục tài khoản cho bạn | **Không ai** khôi phục được. Nếu bạn mất recovery phrase, mất luôn mọi thiết bị đang mở wallet và cả mọi cách khôi phục khác (kể cả private key đã sao lưu riêng), thì không thể khôi phục wallet, và số tiền trong đó mất vĩnh viễn |

Mỗi khi app cần wallet làm gì đó, sẽ có các bước dưới đây. Hãy học đúng từ tiếng Anh của từng bước: chúng không phải từ đồng nghĩa.

| Từ | Chuyện gì xảy ra |
|---|---|
| **approve** (chấp thuận) | Bạn đồng ý yêu cầu trong Phantom. Trong lúc chờ, app hiện "Approve in your wallet". |
| **reject** (từ chối) | Bạn không đồng ý. Không có gì được gửi đi. |
| **sign** (ký) | Phantom dùng private key để ký transaction (giao dịch). Private key không bao giờ rời khỏi Phantom. |
| **submit** (gửi) | App gửi transaction đã sign lên mạng Solana. |
| **confirm** (xác nhận) | Mạng đã xử lý transaction (trạng thái confirmed). App chờ đến lúc này mới hiện **Done!**. |
| **finalize** (hoàn tất) | Vài giây sau, transaction đạt trạng thái finalized: không thể bị đảo ngược nữa. |

### An toàn là trên hết

- **Recovery phrase** (12 hoặc 24 từ) là chìa khóa của mọi thứ trong wallet. Đừng gõ nó vào site (trang web) nào, đừng gửi cho ai, đừng chụp ảnh. Mentor và ban tổ chức sẽ không bao giờ yêu cầu bạn cung cấp recovery phrase.
- Chỉ dùng wallet này cho SOL thử nghiệm. Nếu sau này bạn dùng SOL thật trên Mainnet (mạng chính), hãy tạo một wallet riêng.

### 1. Cài Phantom

- **Điện thoại:** cài **Phantom** từ App Store hoặc Google Play và tạo một wallet.
- **Laptop:** cài thêm extension (tiện ích) Phantom cho Chrome (https://phantom.com/download). Điện thoại không mở được `localhost` trên laptop, nên khi thử trên laptop bạn dùng extension.

### 2. Chuyển Phantom sang Devnet

**Devnet** (mạng thử nghiệm) là mạng để tập của Solana. SOL ở đó là SOL thử nghiệm: miễn phí và không có giá trị tiền thật, nên làm sai cũng không mất gì.

Trong Phantom, mở **Settings**, rồi **Developer Settings**, bật **Testnet Mode**, và chọn **Solana Devnet**.

### 3. Kết nối

![Danh sách wallet trên điện thoại chưa có Phantom](images/03-connect-modal.png)

Mở app của bạn, bấm nút **Select Wallet** ở trên cùng. Một danh sách các wallet có trong trình duyệt hiện ra; chọn Phantom.

- **Android:** chọn **Mobile Wallet Adapter** hoặc Phantom. Phantom mở ra; bấm approve. Nếu Chrome hỏi có cho truy cập các thiết bị trong mạng nội bộ không, hãy cho phép.
- **iPhone:** mở site bên trong Phantom (bấm **Open in Phantom**), rồi kết nối.
- **Laptop:** extension Phantom yêu cầu bạn approve.

Mở trang **Wallet**. Giờ bạn thấy địa chỉ và số dư **SOL** của mình.

![Trang Wallet sau khi kết nối](images/04-wallet.png)

### 4. Lấy một ít SOL devnet

Mỗi giao dịch on-chain (như gửi token hay tạo NFT) tốn một chút SOL; chỉ đọc số dư thì không tốn. Fee (phí giao dịch) khoảng 0.000005 SOL, cộng một khoản rent (khoản SOL đặt cọc để duy trì account) nhỏ khi bạn tạo thứ gì đó. Wallet mới có 0 SOL, nên trang **Wallet** hiện hai cách:

![Wallet chưa có SOL: mã QR cho ban tổ chức và link đến faucet](images/05-need-sol.png)

1. **Ask the organiser for SOL:** hiển thị mã QR này cho ban tổ chức. Họ quét và gửi SOL cho bạn. Đây là cách nhanh nhất trong hackathon.
2. **Or get it yourself:** bấm **Copy my address and open the faucet**. Nút này sao chép địa chỉ của bạn và mở https://faucet.solana.com, một faucet (công cụ cấp SOL thử nghiệm). Dán địa chỉ vào đó. Faucet giới hạn số lần nhận SOL mỗi ngày.

Nhận xong, bấm **Refresh**.

### Nếu có lỗi

- Số dư là 0 dù đã có người gửi: kiểm tra Phantom đang ở **Solana Devnet**, rồi bấm **Refresh**.
- "You need devnet SOL first.": bạn chưa có SOL. Làm lại bước 4.
- Các lỗi khác: xem [Khi gặp lỗi](TROUBLESHOOTING.md#wallet-và-sol).

Bạn đã hoàn thành chương này khi trang **Wallet** hiện địa chỉ của bạn và số dư SOL lớn hơn 0.

### Từ vựng kỹ thuật

| English | Tiếng Việt |
|---|---|
| Wallet | ví |
| App | ứng dụng |
| Private key | khóa riêng tư |
| Address | địa chỉ công khai |
| Recovery phrase | cụm từ khôi phục |
| Approve | chấp thuận |
| Reject | từ chối |
| Sign | ký |
| Submit | gửi |
| Confirm | xác nhận |
| Finalize | hoàn tất |
| Transaction | giao dịch |
| Site | trang web |
| Devnet | mạng thử nghiệm |
| Mainnet | mạng chính |
| Fee | phí giao dịch |
| Rent | khoản SOL đặt cọc để duy trì account |
| Faucet | công cụ cấp SOL thử nghiệm |

Xem toàn bộ: [Bảng thuật ngữ](GLOSSARY.md#tiếng-việt).

## English

Time: about 15 minutes. Before this: [chapter 3](03-deploy-to-github-pages.md) if you want to use your phone.

### What is a wallet?

A **wallet** holds your keys. Your app never sees them: it asks the wallet, and you approve each action in the wallet.

Think of a bank account:

| Bank | Solana |
|---|---|
| Account number: give it to anyone so they can send you money | **Wallet address**: share it freely |
| Password and OTP code: never give them to anyone | **Recovery phrase**: never give it to anyone |
| The bank can restore your account | **Nobody** can. If you lose the recovery phrase, every device where the wallet is open and every other way back in (including a separately backed-up private key), recovery is impossible and the funds are gone for good |

Each time the app needs your wallet to do something, these steps happen. Learn the English word for each one: they are not synonyms.

| Word | What happens |
|---|---|
| **approve** | You agree to the request in Phantom. While it waits, the app shows "Approve in your wallet". |
| **reject** | You decline. Nothing is sent. |
| **sign** | Phantom uses your private key to sign the transaction. The private key never leaves Phantom. |
| **submit** | The app sends the signed transaction to the Solana network. |
| **confirm** | The network has processed the transaction (the "confirmed" status). The app waits for this before it shows **Done!**. |
| **finalize** | A few seconds later the transaction reaches the "finalized" status: it can no longer be reversed. |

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

![The wallet list on a phone without Phantom](images/03-connect-modal.png)

Open your app and click the **Select Wallet** button at the top. A list of the wallets in your browser opens; choose Phantom.

- **Android:** choose **Mobile Wallet Adapter** or Phantom. Phantom opens; approve. If Chrome asks to allow access to devices on your local network, allow it.
- **iPhone:** open your site inside Phantom (tap **Open in Phantom**), then connect.
- **Laptop:** the Phantom extension asks you to approve.

Open the **Wallet** page. You now see your address and your **SOL** balance.

![The Wallet page after connecting](images/04-wallet.png)

### 4. Get some devnet SOL

Every on-chain transaction (such as sending a token or creating an NFT) costs a little SOL; just reading a balance does not. The fee is about 0.000005 SOL, plus a small deposit when you create something. A new wallet has 0 SOL, so the **Wallet** page shows two ways to get some:

![A wallet with no SOL: the organiser QR code and the faucet link](images/05-need-sol.png)

1. **Ask the organiser for SOL:** show this QR code to the organiser. They scan it and send you SOL. This is the fastest way at the hackathon.
2. **Or get it yourself:** click **Copy my address and open the faucet**. It copies your address and opens https://faucet.solana.com, a site that hands out test SOL (a faucet). Paste the address there. The faucet allows only a few requests a day.

When it arrives, click **Refresh**.

### If something is wrong

- Balance is 0 although someone sent you SOL: check that Phantom is set to **Solana Devnet**, then click **Refresh**.
- "You need devnet SOL first.": you have no SOL yet. Do step 4 again.
- Anything else: see [Troubleshooting](TROUBLESHOOTING.md#wallet-and-sol).

You are done when the **Wallet** page shows your address and a SOL balance above 0.
