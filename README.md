# solana-starter

[Tiếng Việt](#tiếng-việt) | [English](#english) | Live demo: https://chaintail.github.io/solana-starter/

![Four screens of the app: chapter list, your token, receive by QR, mint your NFT](docs/images/readme-screens.png)

## Tiếng Việt

**Mẫu ứng dụng Solana (PWA) dành cho người mới bắt đầu.** Đây là bàn đạp cho dự án hackathon của **riêng bạn**: một ứng dụng web chạy được ngay, đã kết nối với Solana, đưa lên Internet miễn phí và dùng được trên điện thoại.

Mọi chương đều **tùy chọn**. Hãy lấy những gì dự án của bạn cần, rồi biến nó thành thứ của riêng bạn. Đừng chỉ sửa vài dòng: hãy xây một sản phẩm thật.

### Bạn có sẵn những gì

```mermaid
flowchart TB
  you["Bạn sửa src/config.ts<br/>và hình trong public/"]
  subgraph kit["Có sẵn trong kho mã nguồn (repo) này"]
    react["Ứng dụng web React + Vite + TypeScript<br/>Wallet · Token · Send · NFT · Swap · Program"]
    libs["Thư viện Solana đã cài sẵn<br/>web3.js · Wallet Adapter · Metaplex Umi · Anchor"]
  end
  devnet[("Solana Devnet<br/>SOL thử nghiệm")]
  pages["GitHub Pages, miễn phí<br/>https://TÊN-BẠN.github.io/TÊN-REPO/"]
  android["Android<br/>cài như ứng dụng (PWA)"]
  iphone["iPhone<br/>mở bên trong Phantom"]
  laptop["Laptop<br/>Chrome + Phantom extension"]
  you --> kit
  libs <--> devnet
  kit -- "git push: GitHub Actions tự build" --> pages
  pages --> android
  pages --> iphone
  pages --> laptop
```

- **Ứng dụng web.** Mỗi lần push lên `main`, GitHub Actions tự build và triển khai (deploy) lên GitHub Pages. Đây là cách nhanh nhất để có một sản phẩm cho mọi người dùng thử trong hackathon.
- **Thư viện Solana đã có sẵn.** Kết nối ví (wallet), tạo token, gửi bằng QR, tạo NFT: code đã viết sẵn trong `src/solana/`.
- **Điện thoại.** Trên Android, cài như một ứng dụng (PWA). Trên iPhone, ứng dụng nhận ra thiết bị và hiện nút **Open in Phantom**: hãy mở trang web bên trong Phantom.

### Bắt đầu

1. Bấm **Use this template** (không bấm Fork), rồi **Create a new repository**. Đặt tên chỉ gồm chữ thường và dấu gạch ngang, để **Public**.
2. Bật Pages một lần: **Settings > Pages > Source: GitHub Actions**. Sau đó vào tab **Actions** và bấm **Re-run all jobs**.
3. Mở [chương 1](docs/01-run-locally.md). Khuyên dùng **Codespaces**: không cần cài gì.

### Các chương

| | Chương | Bạn nhận được | Thời gian |
|---|---|---|---|
| 1 | [Chạy ứng dụng trên máy tính của bạn](docs/01-run-locally.md) | Ứng dụng chạy trên máy bạn | 25 phút |
| 2 | [Đổi tên, màu sắc và hình ảnh](docs/02-make-it-yours.md) | Thương hiệu của bạn. **Nhiệm vụ 1** | 15 phút |
| 3 | [Đưa ứng dụng lên Internet và sử dụng trên điện thoại](docs/03-deploy-to-github-pages.md) | Một đường link để khoe bạn bè | 20 phút |
| 4 | [Kết nối ví và xem số dư](docs/04-connect-wallet.md) | Ví Phantom trên Devnet | 15 phút |
| 5 | [Tạo token của riêng bạn](docs/05-create-your-token.md) | Token đầu tiên của bạn | 20 phút |
| 6 | [Gửi token bằng mã QR](docs/06-send-by-qr.md) | Giao dịch với bạn bè. **Nhiệm vụ 2** | 20 phút |
| 7 | [Tạo NFT bằng cách thanh toán với token của bạn](docs/07-mint-your-nft.md) | NFT của bạn. **Nhiệm vụ 3** | 20 phút |
| 8 | [Hoán đổi SOL và USDC bằng Jupiter](docs/08-jupiter-swap.md) | Giá trực tiếp từ một API thật | 20 phút |
| 9 | [Viết chương trình Solana đầu tiên](docs/09-your-first-program.md) (nâng cao) | Quy tắc chạy trên blockchain. **Nhiệm vụ 4** | 60 phút |

Thêm: [Làm bằng dòng lệnh](docs/cli-aside.md) · [Bảng thuật ngữ](docs/GLOSSARY.md) · [Khi gặp lỗi](docs/TROUBLESHOOTING.md) · [Dùng AI để học và sửa code](docs/AI-GUIDE.md) · [Danh sách tiến độ](docs/CHECKLIST.md)

### Ví, token và NFT liên quan với nhau thế nào

```mermaid
flowchart TB
  wallet["Ví của bạn<br/>một địa chỉ, ví dụ 7xKX...gAsU"]
  subgraph chain["Trên blockchain Solana"]
    ata["Tài khoản token (ATA)<br/>giữ token của bạn cho ví này"]
    mint["Mint của token<br/>ID của token · tổng cung (supply)"]
    tmeta["Metadata account<br/>tên · ký hiệu · link"]
    nata["Tài khoản token<br/>giữ đúng 1 NFT"]
    nmint["Mint của NFT<br/>supply = 1"]
    nmeta["Metadata account<br/>tên · ký hiệu · link · creator"]
  end
  subgraph site["Trên trang web của bạn (GitHub Pages)"]
    tjson["token/token.json"]
    logo["token/image.png"]
    njson["nft/nft.json"]
    art["nft/image.png"]
  end
  wallet -- "sở hữu" --> ata
  wallet -- "sở hữu" --> nata
  ata -- "là token của" --> mint
  nata -- "là token của" --> nmint
  mint --- tmeta
  nmint --- nmeta
  tmeta -- "link" --> tjson -- "image" --> logo
  nmeta -- "link" --> njson -- "image" --> art
```

Ví giữ khóa. Mỗi loại token có một **mint**. Số dư của bạn nằm trong một **tài khoản token**. Tên và link nằm trên blockchain; file JSON và hình nằm trên trang web của bạn. Xem thêm trong [bảng thuật ngữ](docs/GLOSSARY.md).

### Ý tưởng dự án

Sau chương 7, bạn đã có gần đủ mọi thứ cho những dự án này. Mỗi ý tưởng dùng lại đúng những gì ứng dụng đã làm được.

| Ý tưởng | Token là gì | NFT là gì | Thêm gì |
|---|---|---|---|
| Thẻ tích điểm quán cà phê | Điểm thưởng, quán gửi bằng QR | Phần quà đổi bằng điểm | Trang "đổi quà" |
| Vé sự kiện | Phiếu mua vé | Vé vào cửa | Trang kiểm tra vé cho người soát vé |
| Đồ trong game | Tiền trong game | Trang phục, vật phẩm | Một trò chơi nhỏ trả token |
| Huy hiệu thành tích | Điểm thử thách | Huy hiệu hoàn thành | Danh sách thử thách |
| Câu lạc bộ tranh số | Phiếu ủng hộ | Tác phẩm của các thành viên | Một bộ sưu tập nhiều hình |
| Chợ trong trường | Token thử nghiệm | Phiếu giảm giá số | Danh sách hàng hóa |

Chương 9 thêm phần "chỉ người đã trả token mới có huy hiệu", rất hợp cho vé và huy hiệu.

### Khi bạn cần thêm

<details>
<summary>Đường dẫn <code>/tên-repo/</code></summary>

GitHub Pages chạy trang web của bạn tại `/tên-repo/`, không phải ở gốc tên miền. Workflow tự đặt đường dẫn gốc (base path) này. Vì vậy hãy dùng link tương đối, và đặt tên repo bằng chữ thường. Chi tiết ở [chương 3](docs/03-deploy-to-github-pages.md).

</details>

<details>
<summary>Devnet và Mainnet</summary>

Mặc định ứng dụng dùng **mạng thử nghiệm Devnet**: SOL dùng để thử nghiệm, không có giá trị tiền thật. **Mạng chính Mainnet** dùng tiền thật. Để dùng Mainnet trên laptop, tạo file `.env` (xem `.env.example`) với khóa Helius:

```ini
VITE_NETWORK=mainnet-beta
VITE_RPC_URL=https://mainnet.helius-rpc.com/?api-key=KHÓA_CỦA_BẠN
```

Trang web đã triển khai không đọc file `.env`. Hãy đặt hai giá trị này trong **Settings > Secrets and variables > Actions > Variables**.

</details>

<details>
<summary>Điện thoại</summary>

- **Android:** mở trang web trong Chrome, bấm menu, rồi **Install app**.
- **iPhone:** bấm **Open in Phantom** để mở trang web trong trình duyệt của Phantom.

<img src="docs/images/20-ios-open-in-phantom.png" alt="Open in Phantom on an iPhone" width="220">

</details>

## English

**A beginner Solana app template (PWA).** It is a springboard for **your own** hackathon project: a web app that already runs, already talks to Solana, goes on the internet for free and works on phones.

Every chapter is **optional**. Take what your project needs and make it yours. Do not just change a few lines: build a real project.

### What you get

```mermaid
flowchart TB
  you["You edit src/config.ts<br/>and the pictures in public/"]
  subgraph kit["Already in this repository"]
    react["React + Vite + TypeScript web app<br/>Wallet · Token · Send · NFT · Swap · Program"]
    libs["Solana libraries, already installed<br/>web3.js · Wallet Adapter · Metaplex Umi · Anchor"]
  end
  devnet[("Solana Devnet<br/>test SOL")]
  pages["GitHub Pages, free<br/>https://YOUR-NAME.github.io/YOUR-REPO/"]
  android["Android<br/>install it as an app (PWA)"]
  iphone["iPhone<br/>open it inside Phantom"]
  laptop["Laptop<br/>Chrome + Phantom extension"]
  you --> kit
  libs <--> devnet
  kit -- "git push: GitHub Actions builds it" --> pages
  pages --> android
  pages --> iphone
  pages --> laptop
```

- **A web app.** Every push to `main` is built by GitHub Actions and deployed to GitHub Pages. It is the fastest way to have something people can try during a hackathon.
- **The Solana libraries are already wired in.** Connecting a wallet, making a token, sending by QR, minting an NFT: the code is already in `src/solana/`.
- **Phones.** On Android, install it as an app (PWA). On iPhone, the app detects the device and shows **Open in Phantom**: open the website inside Phantom.

### Start

1. Click **Use this template** (not Fork), then **Create a new repository**. Use lowercase letters and dashes only, and keep it **Public**.
2. Turn on Pages once: **Settings > Pages > Source: GitHub Actions**. Then open the **Actions** tab and click **Re-run all jobs**.
3. Open [chapter 1](docs/01-run-locally.md). We recommend **Codespaces**: nothing to install.

### Chapters

| | Chapter | What you get | Time |
|---|---|---|---|
| 1 | [Run the app on your computer](docs/01-run-locally.md) | The app running on your machine | 25 min |
| 2 | [Change the name, colours and pictures](docs/02-make-it-yours.md) | Your own brand. **Mission 1** | 15 min |
| 3 | [Put your app on the internet and on your phone](docs/03-deploy-to-github-pages.md) | A link to show your friends | 20 min |
| 4 | [Connect your wallet and see your balance](docs/04-connect-wallet.md) | A Phantom wallet on Devnet | 15 min |
| 5 | [Create your own token](docs/05-create-your-token.md) | Your first token | 20 min |
| 6 | [Send your token by QR code](docs/06-send-by-qr.md) | Transactions with friends. **Mission 2** | 20 min |
| 7 | [Mint your NFT, paid with your token](docs/07-mint-your-nft.md) | Your NFT. **Mission 3** | 20 min |
| 8 | [Swap SOL and USDC with Jupiter](docs/08-jupiter-swap.md) | A live price from a real API | 20 min |
| 9 | [Write your first Solana program](docs/09-your-first-program.md) (advanced) | A rule enforced on chain. **Mission 4** | 60 min |

More: [The command line](docs/cli-aside.md) · [Glossary](docs/GLOSSARY.md) · [Troubleshooting](docs/TROUBLESHOOTING.md) · [Using AI to learn and fix code](docs/AI-GUIDE.md) · [Progress checklist](docs/CHECKLIST.md)

### How wallets, tokens and NFTs fit together

```mermaid
flowchart TB
  wallet["Your wallet<br/>an address, for example 7xKX...gAsU"]
  subgraph chain["On the Solana blockchain"]
    ata["Token account (ATA)<br/>holds your token for this wallet"]
    mint["Token mint<br/>the token's ID · total supply"]
    tmeta["Metadata account<br/>name · symbol · link"]
    nata["Token account<br/>holds exactly 1 NFT"]
    nmint["NFT mint<br/>supply = 1"]
    nmeta["Metadata account<br/>name · symbol · link · creator"]
  end
  subgraph site["On your website (GitHub Pages)"]
    tjson["token/token.json"]
    logo["token/image.png"]
    njson["nft/nft.json"]
    art["nft/image.png"]
  end
  wallet -- "owns" --> ata
  wallet -- "owns" --> nata
  ata -- "holds tokens of" --> mint
  nata -- "holds tokens of" --> nmint
  mint --- tmeta
  nmint --- nmeta
  tmeta -- "link" --> tjson -- "image" --> logo
  nmeta -- "link" --> njson -- "image" --> art
```

The wallet holds the keys. Each kind of token has one **mint**. Your balance sits in a **token account**. The name and the link live on chain; the JSON file and the picture live on your website. More in the [glossary](docs/GLOSSARY.md).

### Project ideas

After chapter 7 you already have most of what these projects need. Each one reuses what the app already does.

| Idea | The token is | The NFT is | You add |
|---|---|---|---|
| Coffee shop rewards | Points, handed out by QR | A reward bought with points | A "redeem" page |
| Event tickets | A ticket voucher | The admission pass | A ticket check page for the door |
| Game items | In-game money | A skin or an item | A small game that pays tokens |
| Achievement badges | Challenge points | A completion badge | A list of challenges |
| Digital art club | Support votes | Artwork by members | A gallery with many pictures |
| School market | Test tokens | A digital voucher | A list of things to swap |

Chapter 9 adds "only people who paid get the badge", which suits tickets and badges.

### When you need more

<details>
<summary>The <code>/repo-name/</code> base path</summary>

GitHub Pages serves your site under `/your-repo-name/`, not at the domain root. The workflow sets the base path for you. So keep links relative, and keep the repository name lowercase. Details in [chapter 3](docs/03-deploy-to-github-pages.md).

</details>

<details>
<summary>Devnet and Mainnet</summary>

The app uses **Devnet** by default: test SOL with no real-money value. **Mainnet** uses real money. To use Mainnet on your laptop, make a `.env` file (see `.env.example`) with a Helius key:

```ini
VITE_NETWORK=mainnet-beta
VITE_RPC_URL=https://mainnet.helius-rpc.com/?api-key=YOUR_KEY
```

The deployed site does not read `.env`. Set the same two values under **Settings > Secrets and variables > Actions > Variables**.

</details>

<details>
<summary>Phones</summary>

- **Android:** open the site in Chrome, tap the menu, then **Install app**.
- **iPhone:** tap **Open in Phantom** to open the site in Phantom's browser.

<img src="docs/images/20-ios-open-in-phantom.png" alt="Open in Phantom on an iPhone" width="220">

</details>
