# Chương 8: Swap SOL và USDC với Jupiter (tùy chọn) / Chapter 8: Swap SOL and USDC with Jupiter (optional)

[Tiếng Việt](#tiếng-việt) | [English](#english)

## Tiếng Việt

Thời gian: khoảng 20 phút. Chương này dùng tiền thật trên **Mainnet**, nên không bắt buộc. Hãy đọc hết trang này trước khi bấm bất cứ thứ gì.

### Bạn sẽ học được gì

- Swap là gì: bạn đưa một token và nhận một token khác theo giá thị trường.
- Devnet và Mainnet là hai mạng tách biệt.
- App của bạn hỏi giá từ một dịch vụ (Jupiter) và gửi lệnh swap để wallet của bạn ký như thế nào.

### 1. Đọc cảnh báo này trước

**Token và NFT trên Devnet của bạn sẽ không hiện trên Mainnet. Chúng không mất. Chuyển lại Devnet là thấy.**

Devnet và Mainnet là hai mạng tách biệt. Token của bạn chỉ nằm trên một mạng. Token bạn tạo trên Devnet không có pool trên Mainnet, nên Jupiter không swap được nó. Chương này swap **SOL và USDC**, hai token có trên Mainnet.

### 2. Xem giá mà không tốn gì

![The Swap page showing the live mainnet price](images/16-swap-devnet.png)

Mở trang **Swap** trong app khi app vẫn đang chạy trên Devnet. Một banner màu vàng báo rằng swap chỉ chạy trên Mainnet. Bạn vẫn có thể gõ `0.01` và bấm **Get price**. Giá hiện ra là giá Mainnet theo thời gian thực, và không cần wallet để xem giá. Nút **Swap** vẫn màu xám.

![Get price with 0.01 SOL](images/swap-price.png)

App hỏi Swap API miễn phí của Jupiter (`https://api.jup.ag/swap/v2/order`). API này không cần khóa. Khi không có khóa, Jupiter cho khoảng 30 request mỗi phút, nên các nút tạm dừng 2 giây sau mỗi lần bấm.

### 3. Swap thật (một khoản nhỏ)

Trong bài học này, app từ chối swap quá **0.1 SOL** hoặc **20 USDC**, để nếu có sai sót thì cũng không tốn nhiều.

1. Dùng một wallet Phantom bạn tạo riêng cho việc này. Đừng bao giờ dùng wallet đang giữ tiền tiết kiệm của bạn.
2. Nạp một ít SOL vào đó (khoảng 0.05 SOL là đủ cho một lần swap và phí).
3. Lấy khóa miễn phí tại https://dashboard.helius.dev. Trong Helius, đặt **Allowed Domains** gồm cả `YOUR-NAME.github.io` và `localhost`. Mainnet cần khóa vì server Mainnet công cộng chặn các website.
4. Trong repo của bạn, mở **Settings**, **Secrets and variables**, **Actions**, **Variables**. Thêm `VITE_NETWORK` = `mainnet-beta` và `VITE_RPC_URL` = `https://mainnet.helius-rpc.com/?api-key=YOUR_KEY`. Trên laptop, ghi hai dòng giống vậy vào file `.env` (xem `.env.example`).
5. Push một thay đổi nhỏ để site build lại. Khi mã build ở cuối trang khớp, mở site, chuyển Phantom sang **Solana Mainnet**, và kết nối.
6. Mở **Swap**, gõ `0.01`, bấm **Get price**, rồi **Swap**, và duyệt trong Phantom.
7. Bấm **View on Solana Explorer**. Bạn sẽ thấy lệnh swap của mình.
8. Đảo chiều bằng nút **Flip** và swap số USDC trở lại.

Hãy nhớ: khóa Helius nằm trong JavaScript của site, nên nó công khai. Vì vậy bạn phải giới hạn nó cho tên miền của bạn trong Helius.

Khi xong, đặt `VITE_NETWORK` về lại `devnet` để thấy lại token và NFT của bạn.

### Swap chạy thế nào trong code của bạn

Tất cả nằm trong `src/solana/swap.ts`:

1. `getSwapQuote` gọi `GET /swap/v2/order` với địa chỉ của hai token và số lượng tính theo đơn vị nhỏ nhất (1 SOL là 1,000,000,000 lamport, 1 USDC là 1,000,000). Không có địa chỉ của bạn thì bạn chỉ nhận được giá. Có địa chỉ của bạn (`taker`) thì bạn nhận thêm một giao dịch đã sẵn sàng.
2. `swapTokens` chuyển giao dịch đó thành bytes, nhờ wallet của bạn ký, rồi gửi nó đến `POST /swap/v2/execute`. Jupiter gửi giao dịch lên mạng giúp bạn, nên bước này không dùng RPC của bạn.
3. Ngay trước khi bạn ký, app xin một báo giá mới có địa chỉ của bạn, vì báo giá có địa chỉ sẽ hết hạn sau khoảng một phút.

`feeBps` là phí của Jupiter tính bằng basis point (100 basis point là 1 phần trăm), thường từ 0 đến 10.

### Nếu có lỗi

| Bạn thấy gì | Nghĩa là gì |
|---|---|
| "The server is busy. Wait a few seconds and try again." | Gửi quá nhiều request đến Jupiter. Hãy chờ. |
| "Your RPC refused the request." | Thiếu khóa Helius, hoặc Allowed Domains chưa có site của bạn và `localhost`. |
| Một dòng lỗi từ Jupiter trong **Details** | Jupiter từ chối lệnh swap. Đọc dòng lỗi. Lý do thường gặp là không đủ SOL cho số lượng cộng với phí. |
| Nút Swap màu xám | Bạn đang ở Devnet, chưa kết nối, hoặc chưa bấm **Get price**. |

Bạn xong chương này khi link Explorer hiện một lệnh swap đi ra từ wallet của bạn.

## English

Time: about 20 minutes. This chapter uses real money on **Mainnet**, so it is optional. Read the whole page before you touch anything.

### What you will learn

- What a swap is: you give one token and get another at the price of the market.
- That Devnet and Mainnet are two separate networks.
- How your app asks a service (Jupiter) for a price and sends a swap for your wallet to sign.

### 1. Read this warning first

**Your Devnet token and NFTs will not show on Mainnet. They are not gone. Switch back to see them.**

Devnet and Mainnet are separate networks. Your token lives on one network only. A token you made on Devnet has no pool on Mainnet, so Jupiter cannot swap it. This chapter swaps **SOL and USDC**, two tokens that exist on Mainnet.

### 2. See the price without spending anything

![The Swap page showing the live mainnet price](images/16-swap-devnet.png)

Open the **Swap** page in your app while it still runs on Devnet. A yellow banner says swap only works on Mainnet. You can still type `0.01` and tap **Get price**. The price is the live Mainnet price, and no wallet is needed to read it. The **Swap** button stays grey.

![Get price with 0.01 SOL](images/swap-price.png)

The app asks Jupiter's free Swap API (`https://api.jup.ag/swap/v2/order`). It needs no key. Without a key Jupiter allows about 30 requests per minute, so the buttons pause for 2 seconds after each tap.

### 3. Swap for real (a small amount)

For this lesson the app refuses more than **0.1 SOL** or **20 USDC**, so a mistake stays cheap.

1. Use a Phantom wallet you made only for this. Never use the one that holds your savings.
2. Put a little SOL on it (about 0.05 SOL is enough for one swap and the fees).
3. Get a free key at https://dashboard.helius.dev. In Helius, set **Allowed Domains** to both `YOUR-NAME.github.io` and `localhost`. Mainnet needs a key because the public Mainnet server blocks websites.
4. In your repository, open **Settings**, **Secrets and variables**, **Actions**, **Variables**. Add `VITE_NETWORK` = `mainnet-beta` and `VITE_RPC_URL` = `https://mainnet.helius-rpc.com/?api-key=YOUR_KEY`. On your laptop put the same two lines in a `.env` file (see `.env.example`).
5. Push a small change so the site rebuilds. When the build code at the bottom matches, open the site, set Phantom to **Solana Mainnet**, and connect.
6. Open **Swap**, type `0.01`, tap **Get price**, then **Swap**, and approve in Phantom.
7. Tap **View on Solana Explorer**. You see your swap.
8. Flip the direction with **Flip** and swap the USDC back.

Remember: the Helius key ends up in your site's JavaScript, so it is public. That is why you restrict it to your domain in Helius.

When you are done, set `VITE_NETWORK` back to `devnet` to see your token and NFTs again.

### How the swap works in your code

All of it is in `src/solana/swap.ts`:

1. `getSwapQuote` asks `GET /swap/v2/order` with the two token addresses and the amount in the smallest unit (1 SOL is 1,000,000,000 lamports, 1 USDC is 1,000,000). Without your address you get only a price. With your address (`taker`) you also get a ready transaction.
2. `swapTokens` turns that transaction into bytes, asks your wallet to sign it, and sends it to `POST /swap/v2/execute`. Jupiter sends it to the network for you, so this step does not use your RPC.
3. The app asks for a fresh quote with your address right before you sign, because a quote with an address goes stale after about a minute.

`feeBps` is Jupiter's fee in basis points (100 basis points is 1 percent), usually 0 to 10.

### If something goes wrong

| What you see | What it means |
|---|---|
| "The server is busy. Wait a few seconds and try again." | Too many requests to Jupiter. Wait. |
| "Your RPC refused the request." | The Helius key is missing or Allowed Domains does not list your site and `localhost`. |
| An error text from Jupiter in **Details** | Jupiter refused the swap. Read the text. A common reason is too little SOL for the amount plus fees. |
| Swap button grey | You are on Devnet, not connected, or you have not tapped **Get price**. |

You are done when the Explorer link shows a swap that came out of your wallet.
