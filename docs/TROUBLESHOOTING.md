# Khi gặp lỗi / Troubleshooting

[Tiếng Việt](#tiếng-việt) | [English](#english)

## Tiếng Việt

Mọi lỗi thường gặp ở một chỗ. Mỗi chương cũng có mục "Nếu có lỗi" riêng ngay cạnh các bước.

Trước tiên, hãy kiểm tra ba điều này. Chúng gây ra phần lớn các lỗi:

- [ ] Phantom đang ở **Solana Devnet** (Settings > Developer Settings > Testnet Mode).
- [ ] Bạn đang mở site (trang web) `github.io` của bạn, gõ bằng **chữ thường**.
- [ ] Wallet (ví) của bạn có **hơn 0 SOL** (trang **Wallet**).

### Cài đặt và chạy

| Bạn thấy gì | Làm gì |
|---|---|
| `You need Node 22.12 or newer` | Cài Node 24 LTS từ nodejs.org, đóng terminal, mở terminal mới. Hoặc dùng Codespaces. |
| Windows: "running scripts is disabled" | Dùng Command Prompt. Hoặc trong PowerShell chạy `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` và trả lời `Y`. |
| "25 vulnerabilities" khi cài | Là các lỗi đã biết trong thư viện, không phải dấu hiệu bị hack. Cứ tiếp tục trên Devnet. Đừng chạy `npm audit fix --force`. |
| App (ứng dụng) hỏng sau khi chạy `npm i ...` | Bạn đã đổi phiên bản thư viện. Chạy `git checkout package.json package-lock.json` (lệnh này xóa mọi thay đổi chưa commit trong hai file đó), rồi `npm ci`. |
| Codespaces: không thấy link localhost | Mở tab **Ports** ở dưới cùng, bấm vào biểu tượng quả địa cầu ở cổng 5173. |
| Build dừng với dòng `config.ts: ...` | Đọc dòng đó: nó nêu đúng trường bị sai, ví dụ tên quá 32 byte hay màu không đúng dạng `#9945FF`. |
| Build dừng với dòng `public/...` | Hình bị thiếu, không phải PNG, không vuông hoặc lớn hơn 1 MB. Xem chương 2. |

### Site trên GitHub Pages

| Bạn thấy gì | Làm gì |
|---|---|
| Lần chạy đầu ghi "One more step" | Pages chưa bật. **Settings > Pages > Source: GitHub Actions**, rồi **Re-run all jobs**. |
| Lỗi 404 khi mở site | Gõ địa chỉ bằng chữ thường, và nhớ dấu `/` ở cuối: `https://YOUR-NAME.github.io/YOUR-REPO/`. |
| Lần chạy màu đỏ | Mở workflow bị lỗi, chọn bước được đánh dấu màu đỏ, đọc mấy dòng cuối. Sửa, commit, push. |
| Đã push mà site chưa đổi | Chờ đến 10 phút. So mã `Build` ở cuối trang với commit mới nhất. Bấm **Update ready, tap to reload** khi nó hiện ra. |
| Hình token/NFT không hiển thị sau khi đổi tên repo | Link cũ trỏ đến tên cũ. Hãy đổi tên lại, hoặc tạo token mới. |
| Bạn đã dùng Fork | Bản fork tắt sẵn phần build. Tạo repo mới bằng **Use this template**. |

### Wallet và SOL

| Bạn thấy gì | Làm gì |
|---|---|
| Số dư 0 dù đã có người gửi SOL | Phantom đang ở sai mạng. Chuyển sang **Solana Devnet**, rồi bấm **Refresh**. |
| "Something on the network did not match. Check that Phantom is set to Devnet." | Như trên: Phantom đang ở sai mạng. |
| "You need devnet SOL first." hoặc "Not enough SOL..." | Hiển thị mã QR **Ask the organiser for SOL** trên trang **Wallet** cho ban tổ chức. |
| Faucet từ chối hoặc báo đã hết lượt | Faucet giới hạn số lần nhận SOL mỗi ngày. Hãy xin ban tổ chức. |
| "You cancelled in your wallet." | Bạn đã bấm Reject trong Phantom. Thử lại và approve (chấp thuận). |
| "Connect your wallet first." | Bấm **Select Wallet** ở trên cùng. |

### Điện thoại

| Bạn thấy gì | Làm gì |
|---|---|
| iPhone: không kết nối được wallet trong Safari | Trên iPhone, phải mở site **bên trong Phantom**. Bấm **Open in Phantom**. |
| Android: không thấy **Install app** | Mở site trong Chrome (không phải trình duyệt khác), rồi tìm **Install app** trong menu. |
| Điện thoại không mở được `localhost` | `localhost` chỉ là máy của bạn. Trên điện thoại, dùng site `github.io`. |
| Camera không mở khi quét QR | Camera cần `https` (site `github.io`). Trong Phantom trên iPhone, camera có thể bị chặn: hãy dán địa chỉ. |

### Token và NFT

| Bạn thấy gì | Làm gì |
|---|---|
| Token hoặc NFT không có logo/hình | Nó được tạo trên `localhost`. Hãy tạo lại trên site `github.io`. |
| Token nằm trong mục ẩn hoặc chưa xác minh trong Phantom | Bình thường với token mới. Mở mục token ẩn trong Phantom để xem. |
| Bạn bè không thấy token của bạn | Bạn chưa lưu token vào `src/config.ts` và push (chương 5, bước 4). |
| "You need 10 MYT. Ask the token's creator to send you some." | Bạn không có đủ token để mint NFT. Xin người tạo token gửi thêm (chương 6). |

### Gửi bằng QR

| Bạn thấy gì | Làm gì |
|---|---|
| "That is not a Solana address." | Nội dung trong ô **To** không phải địa chỉ hay link `solana:`. Quét lại hoặc dán lại. |
| "Too many decimal places" | Token mặc định có 6 decimals (số chữ số thập phân), hoặc số bạn đã chọn trong mục **Advanced**. Bớt số sau dấu chấm. |
| "You only have ..." | Bạn đang gửi nhiều hơn số bạn có. |

### Swap (chương 8)

| Bạn thấy gì | Làm gì |
|---|---|
| "The server is busy. Wait a few seconds and try again." | Gửi quá nhiều yêu cầu đến Jupiter. Chờ một chút. |
| "Your RPC refused the request." | Thêm site của bạn và `localhost` vào Allowed Domains của API key Helius. |
| Nút **Swap** màu xám | Trên Devnet, như vậy là đúng. Xem giá là đủ để hoàn thành chương 8. |

### Solana program (chương 9)

| Bạn thấy gì | Làm gì |
|---|---|
| Dòng 410 màu đỏ trong Playground | Playground tự thử airdrop và bị từ chối. Bỏ qua, xin SOL từ ban tổ chức. |
| "Reached rate-limits, waiting" | Bình thường. Lần deploy đầu có thể mất 10 phút. Đừng đóng tab. |
| Deploy báo thiếu SOL | Lần đầu cần khoảng 2 SOL; deploy lại cũng cần SOL trong lúc chạy. Hỏi ban tổ chức. |
| "You don't have enough MYT." | Số dư thấp hơn `PRICE` của program. |
| "This NFT shop only takes MYT. ..." | Mint trong Playground khác mint trong `config.ts`. Sửa một bên, deploy lại. |
| Lỗi build trong Playground | Đọc dòng lỗi đầu tiên. Thường là thiếu dấu chấm phẩy hoặc dấu ngoặc kép. |

### Vẫn chưa được?

1. Bấm **Details** dưới dòng lỗi trong app và chụp màn hình.
2. Hỏi một mentor, cho họ xem ảnh chụp.
3. Hoặc nhờ một trợ lý AI: xem [Dùng AI để học và sửa code](AI-GUIDE.md).

Nghĩa của các từ: xem [Bảng thuật ngữ](GLOSSARY.md).

## English

Every common problem in one place. Each chapter also has its own "If something goes wrong" list right next to the steps.

First, check these three things. They cause most problems:

- [ ] Phantom is on **Solana Devnet** (Settings > Developer Settings > Testnet Mode).
- [ ] You are on your own `github.io` site, typed in **lowercase**.
- [ ] Your wallet has **more than 0 SOL** (the **Wallet** page).

### Setup and running

| What you see | What to do |
|---|---|
| `You need Node 22.12 or newer` | Install Node 24 LTS from nodejs.org, close the terminal, open a new one. Or use Codespaces. |
| Windows: "running scripts is disabled" | Use Command Prompt. Or in PowerShell run `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` and answer `Y`. |
| "25 vulnerabilities" while installing | Known issues in libraries, not a sign of being hacked. Carry on for Devnet. Do not run `npm audit fix --force`. |
| The app broke after running `npm i ...` | You changed library versions. Run `git checkout package.json package-lock.json` (this throws away any uncommitted changes in those two files), then `npm ci`. |
| Codespaces: no localhost link | Open the **Ports** tab at the bottom and click the globe icon on port 5173. |
| Build stops with a line `config.ts: ...` | Read that line: it names the field, for example a name over 32 bytes or a colour not shaped like `#9945FF`. |
| Build stops with a line `public/...` | A picture is missing, not a PNG, not square or over 1 MB. See chapter 2. |

### GitHub Pages

| What you see | What to do |
|---|---|
| The first run says "One more step" | Pages is not on. **Settings > Pages > Source: GitHub Actions**, then **Re-run all jobs**. |
| A 404 error on your site | Type the address in lowercase, with the `/` at the end: `https://YOUR-NAME.github.io/YOUR-REPO/`. |
| A red run | Open it, open the red step, read the last lines. Fix, commit, push. |
| You pushed but the site did not change | Wait up to 10 minutes. Compare the `Build` code at the bottom with your latest commit. Tap **Update ready, tap to reload** when it appears. |
| Token or NFT pictures broke after renaming the repository | The old links point at the old name. Rename it back, or make a new token. |
| You used Fork | A fork has the build switched off. Make a new repository with **Use this template**. |

### Wallet and SOL

| What you see | What to do |
|---|---|
| Balance is 0 although someone sent SOL | Phantom is on the wrong network. Switch to **Solana Devnet**, then click **Refresh**. |
| "Something on the network did not match. Check that Phantom is set to Devnet." | Same as above: Phantom is on the wrong network. |
| "You need devnet SOL first." or "Not enough SOL..." | Show the **Ask the organiser for SOL** QR code on the **Wallet** page to the organiser. |
| The faucet refuses or says you hit the limit | The faucet allows only a few requests a day. Ask the organiser. |
| "You cancelled in your wallet." | You clicked Reject in Phantom. Try again and approve. |
| "Connect your wallet first." | Click **Select Wallet** at the top. |

### Phones

| What you see | What to do |
|---|---|
| iPhone: the wallet will not connect in Safari | On iPhone the site must be opened **inside Phantom**. Tap **Open in Phantom**. |
| Android: no **Install app** | Open the site in Chrome (not another browser) and look for **Install app** in the menu. |
| The phone cannot open `localhost` | `localhost` means your own computer. On the phone, use your `github.io` site. |
| The camera does not open for QR | The camera needs `https` (your `github.io` site). Inside Phantom on iPhone it may be blocked: paste the address. |

### Tokens and NFTs

| What you see | What to do |
|---|---|
| A token or NFT has no logo or picture | It was made on `localhost`. Make it again on your `github.io` site. |
| Phantom lists your token under hidden or unverified tokens | Normal for a new token. Open the hidden tokens list in Phantom. |
| Friends cannot see your token | You have not saved it in `src/config.ts` and pushed (chapter 5, step 4). |
| "You need 10 MYT. Ask the token's creator to send you some." | You have fewer tokens than the NFT price. Ask the token's creator for more (chapter 6). |

### Send by QR

| What you see | What to do |
|---|---|
| "That is not a Solana address." | The text in **To** is not an address or a `solana:` link. Scan or paste again. |
| "Too many decimal places" | By default your token has 6 decimals, or the number you chose under **Advanced**. Use fewer digits after the dot. |
| "You only have ..." | You are sending more than you have. |

### Swap

| What you see | What to do |
|---|---|
| "The server is busy. Wait a few seconds and try again." | Too many requests to Jupiter. Wait a moment. |
| "Your RPC refused the request." | Add your site and `localhost` to Allowed Domains for your Helius key. |
| **Swap** button grey | On Devnet that is expected. Reading the price is enough to finish chapter 8. |

### Solana program

| What you see | What to do |
|---|---|
| A red 410 line in Playground | Playground tried an airdrop and was refused. Ignore it and get SOL from the organiser. |
| "Reached rate-limits, waiting" | Normal. The first deploy can take 10 minutes. Do not close the tab. |
| Deploy says there is not enough SOL | The first deploy needs about 2 SOL; deploying again also needs SOL while it runs. Ask the organiser. |
| "You don't have enough MYT." | Your balance is below the program's `PRICE`. |
| "This NFT shop only takes MYT. ..." | The mint in Playground is not the mint in `config.ts`. Fix one, deploy again. |
| Playground build error | Read the first error line. Most often a missing semicolon or quote. |

### Still stuck?

1. Click **Details** under the error in the app and take a screenshot.
2. Ask a mentor and show them the screenshot.
3. Or ask an AI assistant: see [Using AI to learn and fix code](AI-GUIDE.md).

What the words mean: see the [Glossary](GLOSSARY.md).
