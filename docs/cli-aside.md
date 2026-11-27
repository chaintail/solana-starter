# Bài học bổ sung: làm những việc này bằng dòng lệnh (tùy chọn) / Aside: the same things from the command line (optional)

[Tiếng Việt](#tiếng-việt) | [English](#english)

## Tiếng Việt

Không bắt buộc. Mọi việc app (ứng dụng) làm cho bạn cũng làm được trong terminal (cửa sổ dòng lệnh). Trang này giới thiệu ba CLI (công cụ dòng lệnh) trên **Devnet** (mạng thử nghiệm): `solana` (của Solana), `spl-token` (cho token) và `mplx` (của Metaplex). Mỗi ảnh là kết quả thật của lệnh trong ảnh (Solana CLI 4.0.2, spl-token 5.5.0, mplx 0.5.0). Địa chỉ và chữ ký của bạn sẽ khác. Từ vựng kỹ thuật của trang này: [xem bảng ở cuối phần tiếng Việt](#từ-vựng-kỹ-thuật).

Các lệnh dùng một file wallet (ví) trên máy bạn, mặc định là `~/.config/solana/id.json`. File này chứa private key (khóa riêng tư) của bạn: đừng chia sẻ nó, và đừng bao giờ đưa nó vào repo (kho mã nguồn). Hãy tạo một wallet riêng chỉ cho trang này.

### 1. Cài công cụ

- Solana CLI: làm theo https://solana.com/docs/intro/installation (chạy script cài đặt, rồi mở terminal mới). Bộ này có sẵn cả `solana` và `spl-token`.
- Metaplex CLI: `npm install --global @metaplex-foundation/cli`, rồi chạy bằng lệnh `mplx`.

### 2. Cấu hình CLI để sử dụng Devnet

![Kết quả trong terminal](images/cli-01.png)

`solana config set --url devnet`: từ giờ mọi lệnh đều làm việc với Devnet.

### 3. Tạo wallet và xem địa chỉ wallet

![Kết quả trong terminal](images/cli-02.png)

`solana-keygen new` tạo file wallet và in **recovery phrase** (cụm từ khôi phục) đúng một lần (ảnh đã che mười hai từ này). Ghi chúng ra giấy và cất kỹ. `solana address` in địa chỉ công khai: địa chỉ này chia sẻ thoải mái.

### 4. Số dư SOL và cách lấy SOL

![Kết quả trong terminal](images/cli-03.png)

Trên Devnet, lấy SOL từ faucet (công cụ cấp SOL thử nghiệm) https://faucet.solana.com (dán địa chỉ của bạn), hoặc xin ban tổ chức. Lệnh `solana airdrop` không chạy trên server Devnet công cộng.

### 5. Tạo token của riêng bạn bằng `spl-token`

![Kết quả trong terminal](images/cli-04.png)

`spl-token create-token` tạo mint (địa chỉ định danh của token) và cho bạn giữ mint authority (quyền phát hành thêm token). Decimals (số chữ số thập phân) cho biết một token chia nhỏ được đến đâu: app này dùng 6.

![Kết quả trong terminal](images/cli-05.png)

`create-account` tạo token account (tài khoản lưu trữ token) của bạn, nơi giữ token này cho wallet của bạn. `mint` tạo token vào đó.

![Kết quả trong terminal](images/cli-06.png)

`spl-token balance` cho biết bạn đang giữ bao nhiêu. `spl-token display` hiện thông tin của chính token: supply (tổng cung), decimals và các authority (các quyền quản lý token). Không có tên.

#### Vì sao token này không có tên và logo

Lệnh ở trên tạo một token chưa có tên, ký hiệu hoặc hình ảnh. Wallet hiện token như vậy là "Unknown token". Tên và hình nằm trong một account (tài khoản trên blockchain) riêng gọi là **metadata** (dữ liệu mô tả), thuộc program (chương trình chạy trên blockchain) Token Metadata, và `spl-token` không tạo được account này. App làm việc đó giúp bạn ở chương 5 (tạo mint và metadata trong cùng một transaction (giao dịch)). Trong dòng lệnh, hãy dùng `mplx`.

### 6. Thêm tên và logo bằng `mplx`

![Kết quả trong terminal](images/cli-07.png)

`mplx toolbox token create` làm đúng việc app làm ở chương 5: một lệnh tạo token, tên, ký hiệu, và mint toàn bộ supply. Lệnh này lưu file JSON mô tả token ở nơi lưu trữ mặc định của nó; thêm `--image` với một file hình để token có logo. App thì lưu file JSON và logo trên site GitHub Pages của bạn, vì vậy chương 2 yêu cầu hình vuông.

`--mint-amount` tính theo đơn vị nhỏ nhất, nên với 6 decimals thì `1000000000` nghĩa là 1000 token. Với `1000` bạn chỉ được 0.001 token.

### Những gì app làm mà dòng lệnh không làm

App còn hiện số dư, tạo mã QR để chuyển token, và giải thích lỗi bằng lời dễ hiểu. Dùng dòng lệnh khi bạn muốn viết script tự động, hoặc muốn thấy chính xác những gì được gửi đi.

### Từ vựng kỹ thuật

| English | Tiếng Việt |
|---|---|
| CLI | công cụ dòng lệnh |
| Terminal | cửa sổ dòng lệnh |
| App | ứng dụng |
| Devnet | mạng thử nghiệm |
| Wallet | ví |
| Private key | khóa riêng tư |
| Repository (repo) | kho mã nguồn |
| Recovery phrase | cụm từ khôi phục |
| Faucet | công cụ cấp SOL thử nghiệm |
| Mint (danh từ) | địa chỉ định danh của token |
| Mint authority | quyền phát hành thêm token |
| Decimals | số chữ số thập phân |
| Token account | tài khoản lưu trữ token |
| Supply | tổng cung |
| Account | tài khoản trên blockchain |
| Metadata | dữ liệu mô tả |
| Program | chương trình chạy trên blockchain |
| Transaction | giao dịch |

Xem toàn bộ: [Bảng thuật ngữ](GLOSSARY.md#tiếng-việt).

## English

Optional. Everything the app does for you can also be done from a terminal. This page shows the Solana command line (`solana`), the token command line (`spl-token`) and the Metaplex command line (`mplx`) on **Devnet**. Each screenshot is the real output of the command shown in it (Solana CLI 4.0.2, spl-token 5.5.0, mplx 0.5.0). Your addresses and signatures will differ.

The commands use a wallet file on your computer, by default `~/.config/solana/id.json`. A wallet file holds your private key: never share it and never put it in a repository. Make a separate wallet just for this page.

### 1. Install

- Solana command line: follow https://solana.com/docs/intro/installation (the install script, then open a new terminal). It includes `solana` and `spl-token`.
- Metaplex command line: `npm install --global @metaplex-foundation/cli`, then run it as `mplx`.

### 2. Point the tool at Devnet

![terminal output](images/cli-01.png)

`solana config set --url devnet` makes every later command talk to Devnet.

### 3. Make a wallet and look at it

![terminal output](images/cli-02.png)

`solana-keygen new` writes the wallet file and prints the **recovery phrase** once (the screenshot hides the twelve words). Write them down somewhere safe. `solana address` prints the public address, the one you can share.

### 4. SOL balance and getting some

![terminal output](images/cli-03.png)

On Devnet get SOL from https://faucet.solana.com (paste your address) or ask the organiser. The `solana airdrop` command does not work on the public Devnet server.

### 5. Make your own token with `spl-token`

![terminal output](images/cli-04.png)

`spl-token create-token` makes the mint (your token's ID) and makes you its mint authority. The decimals say how many pieces one token can be split into: this app uses 6.

![terminal output](images/cli-05.png)

`create-account` makes your token account (the place in your wallet that holds this token), and `mint` creates tokens into it.

![terminal output](images/cli-06.png)

`spl-token balance` shows how many you hold. `spl-token display` shows the token itself: a supply, decimals and authorities, and no name.

#### Why this token has no name and no logo

The command above makes a token with only a number: no name, no symbol and no picture. Wallets show such a token as "Unknown token". A name and a picture live in a separate account called **metadata** that belongs to the Token Metadata program, and plain `spl-token` cannot create it. The app does it for you in chapter 5 (it creates the mint and the metadata in one transaction). From the command line use `mplx`.

### 6. Add the name and logo with `mplx`

![terminal output](images/cli-07.png)

`mplx toolbox token create` does what the app does in chapter 5: one command makes the token, its name and symbol, and mints the supply. It stores the small JSON file that describes your token with its default storage provider; add `--image` with a picture file to give the token a logo. The app stores that JSON and your logo on your GitHub Pages address instead, which is why chapter 2 asks for square pictures.

`--mint-amount` counts the smallest unit, so with 6 decimals `1000000000` means 1,000 tokens. With `1000` you get 0.001 tokens.

### What the app does that the command line does not

The app also shows your balance, builds the transfer QR codes, and explains errors in plain words. Use the command line when you want to script something or see exactly what is sent.
