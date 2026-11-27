# Chương 8: Swap SOL và USDC bằng Jupiter / Chapter 8: Swap SOL and USDC with Jupiter

[Tiếng Việt](#tiếng-việt) | [English](#english)

## Tiếng Việt

Thời gian: khoảng 10 phút cho phần chính. Không cần gì trước, chỉ cần app (ứng dụng) đang chạy. Từ vựng kỹ thuật của chương này: [xem bảng ở cuối phần tiếng Việt](#từ-vựng-kỹ-thuật).

**Bạn không cần mua, giữ hay swap (hoán đổi token) tiền thật để hoàn thành chương này.** Xem giá trực tiếp từ Jupiter là đủ: đó đã là một lần kết nối API (giao diện lập trình) thật.

### Bạn sẽ học được gì

- Swap là gì: bạn đưa một token và nhận một token khác theo giá thị trường.
- Devnet (mạng thử nghiệm) và Mainnet (mạng chính) là hai mạng tách biệt.
- App hỏi giá từ một dịch vụ bên ngoài (Jupiter) như thế nào.

### 1. Xem giá trực tiếp

![Trang Swap hiện giá mainnet trực tiếp](images/16-swap-devnet.png)

1. Mở trang **Swap** khi app vẫn chạy trên Devnet. Một dòng màu vàng báo rằng swap chỉ chạy trên Mainnet. Không sao.
2. Nhập `0.01` và bấm **Get price**.
3. Giá hiện ra là giá thật trên Mainnet, ngay lúc này. Không cần wallet (ví) để xem giá. Nút **Swap** vẫn màu xám.

![Bấm Get price với 0.01 SOL](images/swap-price.png)

App gửi yêu cầu đến Swap API miễn phí của Jupiter (`https://api.jup.ag/swap/v2/order`). API này không cần API key. Không có key, Jupiter cho khoảng 30 yêu cầu mỗi phút, nên các nút tạm dừng 2 giây sau mỗi lần bấm.

Thử: bấm **Flip** để đổi chiều, rồi **Get price** lần nữa. Một phút sau hỏi lại: giá có đổi không?

Bạn đã hoàn thành chương này khi thấy giá trực tiếp sau khi bấm **Get price**.

### 2. Swap chạy thế nào trong code của bạn

Tất cả nằm trong `src/solana/swap.ts`:

1. `getSwapQuote` gọi `GET /swap/v2/order` với địa chỉ của hai token và số lượng tính theo đơn vị nhỏ nhất (1 SOL là 1 tỷ lamport (đơn vị nhỏ nhất của SOL), 1 USDC là 1 triệu đơn vị). Không có địa chỉ wallet thì bạn chỉ nhận được giá. Có địa chỉ wallet (`taker`) thì bạn nhận thêm một transaction (giao dịch) soạn sẵn.
2. `swapTokens` chuyển transaction đó thành bytes, nhờ wallet sign (ký), rồi gửi đến `POST /swap/v2/execute`. Jupiter submit (gửi) transaction lên mạng giúp bạn.
3. Ngay trước khi bạn sign, app xin quote (báo giá) mới, vì quote có địa chỉ wallet hết hạn sau khoảng một phút.

`feeBps` là fee (phí giao dịch) của Jupiter tính bằng basis point (100 basis point là 1 phần trăm), thường từ 0 đến 10.

### Vì sao token Devnet của bạn không swap được

Token bạn tạo nằm trên Devnet. Devnet và Mainnet là hai mạng tách biệt, và Jupiter chỉ chạy trên Mainnet. Vì vậy chương này dùng **SOL và USDC**, hai token có trên Mainnet.

### Mở rộng tùy chọn: swap bằng tiền thật (chỉ dành cho người từ 18 tuổi)

> [!WARNING]
> Phần này dùng **tiền thật**. Chỉ dành cho người lớn, dùng tiền của chính mình. Không ai trong hackathon yêu cầu bạn làm phần này. Hãy đọc hết trước khi bấm bất cứ thứ gì.

**Khi chuyển sang Mainnet, token và NFT trên Devnet sẽ không hiện ra. Chúng không mất: chuyển lại Devnet là thấy.**

App từ chối swap quá **0.1 SOL** hoặc **20 USDC**, để nếu có sai sót thì cũng không tốn nhiều.

1. Dùng một wallet Phantom tạo riêng cho việc này. Đừng bao giờ dùng wallet đang giữ tiền tiết kiệm.
2. Nạp một ít SOL vào đó (khoảng 0.05 SOL đủ cho một lần swap và fee).
3. Tạo API key miễn phí tại https://dashboard.helius.dev. Trong Helius, đặt **Allowed Domains** gồm `YOUR-NAME.github.io` và `localhost`. Mainnet cần key vì server Mainnet công cộng chặn các site (trang web).
4. Trong repo, mở **Settings > Secrets and variables > Actions > Variables**. Thêm `VITE_NETWORK` = `mainnet-beta` và `VITE_RPC_URL` = `https://mainnet.helius-rpc.com/?api-key=YOUR_KEY`. Trên laptop, ghi hai dòng đó vào file `.env` (xem `.env.example`).
5. Push một thay đổi nhỏ để site build lại. Khi mã build khớp, mở site, chuyển Phantom sang **Solana Mainnet**, và kết nối.
6. Mở **Swap**, nhập `0.01`, bấm **Get price**, rồi **Swap**, và approve (chấp thuận) trong Phantom.
7. Bấm **View on Solana Explorer** để xem transaction swap.
8. Bấm **Flip** và đổi số USDC vừa nhận lại thành SOL.

API key Helius nằm trong JavaScript của site, nên nó công khai. Vì vậy phải giới hạn nó cho tên miền của bạn trong Helius.

Khi xong, đặt `VITE_NETWORK` về `devnet` để thấy lại token và NFT.

### Nếu có lỗi

| Bạn thấy gì | Nghĩa là gì |
|---|---|
| "The server is busy. Wait a few seconds and try again." | Gửi quá nhiều yêu cầu đến Jupiter. Chờ một chút. |
| "Your RPC refused the request." | Thiếu API key Helius cho RPC (server kết nối với blockchain), hoặc Allowed Domains chưa có site của bạn và `localhost`. |
| Một dòng lỗi từ Jupiter trong **Details** | Jupiter từ chối swap. Đọc dòng lỗi. Thường là không đủ SOL cho số lượng cộng fee. |
| Nút **Swap** màu xám | Bạn đang ở Devnet, chưa kết nối, hoặc chưa bấm **Get price**. Trên Devnet, như vậy là đúng. |

Các lỗi khác: xem [Khi gặp lỗi](TROUBLESHOOTING.md#tiếng-việt).

### Từ vựng kỹ thuật

| English | Tiếng Việt |
|---|---|
| Swap | hoán đổi token |
| API | giao diện lập trình |
| Quote | báo giá |
| Jupiter | dịch vụ swap trên Solana |
| Devnet | mạng thử nghiệm |
| Mainnet | mạng chính |
| App | ứng dụng |
| Wallet | ví |
| Transaction | giao dịch |
| Sign | ký |
| Submit | gửi |
| Approve | chấp thuận |
| Fee | phí giao dịch |
| Lamport | đơn vị nhỏ nhất của SOL |
| RPC | server kết nối với blockchain |
| Site | trang web |

Xem toàn bộ: [Bảng thuật ngữ](GLOSSARY.md#tiếng-việt).

## English

Time: about 10 minutes for the main part. Nothing needed before, only the running app.

**You do not need to buy, hold or swap real money to finish this chapter.** Reading Jupiter's live price is enough: that is already a real API integration.

### What you will learn

- What a swap is: you give one token and get another at the market price.
- That Devnet and Mainnet are separate networks.
- How your app asks an outside service (Jupiter) for a price.

### 1. Read a live price

![The Swap page showing the live mainnet price](images/16-swap-devnet.png)

1. Open the **Swap** page while the app still runs on Devnet. A yellow line says swap only works on Mainnet. That is fine.
2. Type `0.01` and tap **Get price**.
3. The price you see is the real Mainnet price, right now. No wallet is needed to read it. The **Swap** button stays grey.

![Get price with 0.01 SOL](images/swap-price.png)

The app asks Jupiter's free Swap API (`https://api.jup.ag/swap/v2/order`). It needs no key. Without a key Jupiter allows about 30 requests per minute, so the buttons pause for 2 seconds after each tap.

Try it: tap **Flip** to reverse the direction, then **Get price** again. Ask again a minute later: did the price change?

You are done with this chapter when you see a live price after **Get price**.

### 2. How the swap works in your code

All of it is in `src/solana/swap.ts`:

1. `getSwapQuote` asks `GET /swap/v2/order` with the two token addresses and the amount in the smallest unit (1 SOL is 1,000,000,000 lamports, 1 USDC is 1,000,000). Without a wallet address you get only a price. With one (`taker`) you also get a ready transaction.
2. `swapTokens` turns that transaction into bytes, asks your wallet to sign it, and sends it to `POST /swap/v2/execute`. Jupiter sends it to the network for you.
3. Right before you sign, the app asks for a fresh quote, because a quote with a wallet address goes stale after about a minute.

`feeBps` is Jupiter's fee in basis points (100 basis points is 1 percent), usually 0 to 10.

### Why your Devnet token cannot be swapped

The token you made lives on Devnet. Devnet and Mainnet are separate networks, and Jupiter runs only on Mainnet. That is why this chapter uses **SOL and USDC**, two tokens that exist on Mainnet.

### Optional extension: a real swap (adults 18+ only)

> [!WARNING]
> This part uses **real money**. It is for adults only, with their own money. Nobody at the hackathon asks you to do it. Read all of it before you touch anything.

**On Mainnet your Devnet token and NFTs do not show. They are not gone: switch back to see them.**

The app refuses more than **0.1 SOL** or **20 USDC**, so a mistake stays cheap.

1. Use a Phantom wallet you made only for this. Never use the one that holds your savings.
2. Put a little SOL on it (about 0.05 SOL is enough for one swap and the fees).
3. Get a free key at https://dashboard.helius.dev. In Helius, set **Allowed Domains** to both `YOUR-NAME.github.io` and `localhost`. Mainnet needs a key because the public Mainnet server blocks websites.
4. In your repository, open **Settings > Secrets and variables > Actions > Variables**. Add `VITE_NETWORK` = `mainnet-beta` and `VITE_RPC_URL` = `https://mainnet.helius-rpc.com/?api-key=YOUR_KEY`. On your laptop put the same two lines in a `.env` file (see `.env.example`).
5. Push a small change so the site rebuilds. When the build code matches, open the site, set Phantom to **Solana Mainnet**, and connect.
6. Open **Swap**, type `0.01`, tap **Get price**, then **Swap**, and approve in Phantom.
7. Tap **View on Solana Explorer** to see your swap.
8. Tap **Flip** and swap the USDC back.

The Helius key ends up in your site's JavaScript, so it is public. That is why you restrict it to your domain in Helius.

When you are done, set `VITE_NETWORK` back to `devnet` to see your token and NFTs again.

### If something goes wrong

| What you see | What it means |
|---|---|
| "The server is busy. Wait a few seconds and try again." | Too many requests to Jupiter. Wait a moment. |
| "Your RPC refused the request." | The Helius key is missing or Allowed Domains does not list your site and `localhost`. |
| An error text from Jupiter in **Details** | Jupiter refused the swap. Read the text. A common reason is too little SOL for the amount plus fees. |
| **Swap** button grey | You are on Devnet, not connected, or you have not tapped **Get price**. On Devnet that is expected. |

Anything else: see [Troubleshooting](TROUBLESHOOTING.md#english).
