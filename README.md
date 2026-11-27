# solana-starter

[Tiếng Việt](#tiếng-việt) | [English](#english)

Live demo: https://chaintail.github.io/solana-starter/

## Tiếng Việt

Mẫu app Solana (PWA) cho người mới: tạo token, gửi bằng QR, mint NFT.

### Bắt đầu

1. Bấm **Use this template** (không bấm Fork), rồi **Create a new repository**. Đặt tên chỉ gồm chữ thường và dấu gạch ngang, để **Public**.
2. Bật Pages một lần: **Settings > Pages > Source: GitHub Actions**. Sau đó vào tab **Actions** và bấm **Re-run all jobs**.

### Các chương

1. [Chạy app trên máy bạn](docs/01-run-locally.md)
2. [Đổi tên, màu và hình](docs/02-make-it-yours.md)
3. [Đưa app lên internet và vào điện thoại](docs/03-deploy-to-github-pages.md)
4. [Kết nối wallet và xem số dư](docs/04-connect-wallet.md)
5. [Tạo token của bạn](docs/05-create-your-token.md)
6. [Gửi token bằng mã QR](docs/06-send-by-qr.md)
7. [Mint NFT bằng token của bạn](docs/07-mint-your-nft.md)
8. [Swap SOL và USDC với Jupiter](docs/08-jupiter-swap.md) (tùy chọn, dùng tiền thật)
9. [Chương trình đầu tiên](docs/09-your-first-program.md) (tùy chọn, nâng cao)

### Đường dẫn /tên-repo/

GitHub Pages chạy site của bạn tại `/tên-repo/`, không phải ở gốc tên miền. Workflow tự đặt base path này. Vì vậy hãy dùng link tương đối, và đặt tên repo bằng chữ thường.

### Devnet và mainnet

Mặc định app dùng devnet (SOL thử nghiệm, miễn phí). Để dùng mainnet, tạo file `.env` (xem `.env.example`) với khóa Helius:

```
VITE_NETWORK=mainnet-beta
VITE_RPC_URL=https://mainnet.helius-rpc.com/?api-key=KHÓA_CỦA_BẠN
```

Site đã deploy không đọc `.env`. Hãy đặt hai giá trị này trong **Settings > Secrets and variables > Actions > Variables**. Mainnet dùng tiền thật.

### Điện thoại

- **iPhone:** mở site trong trình duyệt của Phantom (bấm **Open in Phantom**).
- **Android:** cài như một app (Chrome, menu, **Install app**).

## English

A beginner Solana app template (PWA): make a token, send it by QR, mint an NFT.

### Start

1. Click **Use this template** (not Fork), then **Create a new repository**. Use lowercase letters and dashes only, and keep it **Public**.
2. Turn on Pages once: **Settings > Pages > Source: GitHub Actions**. Then open the **Actions** tab and click **Re-run all jobs**.

### Chapters

1. [Run the app on your computer](docs/01-run-locally.md)
2. [Change the name, colours and pictures](docs/02-make-it-yours.md)
3. [Put your app on the internet and on your phone](docs/03-deploy-to-github-pages.md)
4. [Connect your wallet and see your balance](docs/04-connect-wallet.md)
5. [Create your token](docs/05-create-your-token.md)
6. [Send your token by QR code](docs/06-send-by-qr.md)
7. [Mint your NFT, paid with your token](docs/07-mint-your-nft.md)
8. [Swap SOL and USDC with Jupiter](docs/08-jupiter-swap.md) (optional, real money)
9. [Your first program](docs/09-your-first-program.md) (optional, advanced)

### The /repo-name/ base path

GitHub Pages serves your site under `/your-repo-name/`, not at the domain root. The workflow sets the base path for you. So keep links relative, and keep the repo name lowercase.

### Devnet and mainnet

The app uses devnet by default (free test SOL). For mainnet, make a `.env` file (see `.env.example`) with a Helius key:

```
VITE_NETWORK=mainnet-beta
VITE_RPC_URL=https://mainnet.helius-rpc.com/?api-key=YOUR_KEY
```

The deployed site does not read `.env`. Set the same two values under **Settings > Secrets and variables > Actions > Variables**. Mainnet uses real money.

### Phones

- **iPhone:** open the site in Phantom's in-app browser (tap **Open in Phantom**).
- **Android:** install it as an app (Chrome, menu, **Install app**).
