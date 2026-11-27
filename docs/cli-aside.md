# Ngoài lề: làm những việc này bằng dòng lệnh / Aside: the same things from the command line

[Tiếng Việt](#tiếng-việt) | [English](#english)

## Tiếng Việt

Không bắt buộc. Mọi việc app làm cho bạn cũng có thể làm từ terminal. Trang này giới thiệu công cụ dòng lệnh của Solana (`solana`), công cụ dòng lệnh cho token (`spl-token`) và công cụ dòng lệnh của Metaplex (`mplx`) trên **Devnet**. Mỗi ảnh chụp màn hình là kết quả thật của lệnh hiện trong ảnh (Solana CLI 4.0.2, spl-token 5.5.0, mplx 0.5.0). Địa chỉ và chữ ký của bạn sẽ khác.

Các lệnh dùng một file wallet trên máy bạn, mặc định là `~/.config/solana/id.json`. File wallet chứa private key của bạn: đừng bao giờ chia sẻ nó và đừng bao giờ đưa nó vào repo. Hãy tạo một wallet riêng chỉ cho trang này.

### 1. Cài công cụ

- Dòng lệnh Solana: làm theo https://solana.com/docs/intro/installation (chạy script cài đặt, rồi mở terminal mới). Bộ này có sẵn `solana` và `spl-token`.
- Dòng lệnh Metaplex: `npm install --global @metaplex-foundation/cli`, rồi chạy bằng lệnh `mplx`.

### 2. Trỏ công cụ vào Devnet

![terminal output](images/cli-01.png)

`solana config set --url devnet` khiến mọi lệnh sau đó làm việc với Devnet.

### 3. Tạo wallet và xem nó

![terminal output](images/cli-02.png)

`solana-keygen new` ghi file wallet và in **cụm từ khôi phục** (recovery phrase) đúng một lần (ảnh chụp đã che mười hai từ này). Hãy chép chúng ra và cất ở nơi an toàn. `solana address` in địa chỉ công khai, là địa chỉ bạn có thể chia sẻ.

### 4. Số dư SOL và cách lấy SOL

![terminal output](images/cli-03.png)

Trên Devnet, lấy SOL từ https://faucet.solana.com (dán địa chỉ của bạn) hoặc xin ban tổ chức. Lệnh `solana airdrop` không chạy trên server Devnet công cộng.

### 5. Tạo token của riêng bạn bằng `spl-token`

![terminal output](images/cli-04.png)

`spl-token create-token` tạo mint (ID của token) và đặt bạn làm mint authority. Số chữ số thập phân (decimals) cho biết một token có thể chia nhỏ thành bao nhiêu phần: app này dùng 6.

![terminal output](images/cli-05.png)

`create-account` tạo token account của bạn (chỗ trong wallet giữ token này), và `mint` tạo token vào đó.

![terminal output](images/cli-06.png)

`spl-token balance` cho biết bạn đang giữ bao nhiêu. `spl-token display` hiện thông tin của chính token đó: tổng cung, decimals và các authority, và không có tên.

#### Vì sao token này không có tên và logo

Lệnh ở trên tạo một token chỉ có con số: không tên, không ký hiệu, không hình. Wallet hiện token như vậy là "Unknown token". Tên và hình nằm trong một account riêng gọi là **metadata**, thuộc chương trình Token Metadata, và `spl-token` thông thường không tạo được account này. App làm việc đó giúp bạn ở chương 5 (nó tạo mint và metadata trong cùng một giao dịch). Từ dòng lệnh, hãy dùng `mplx`.

### 6. Thêm tên và logo bằng `mplx`

![terminal output](images/cli-07.png)

`mplx toolbox token create` làm đúng việc app làm ở chương 5: một lệnh tạo token, tên và ký hiệu của nó, và mint toàn bộ tổng cung. Lệnh này lưu file JSON nhỏ mô tả token của bạn ở nơi lưu trữ mặc định của nó; thêm `--image` với một file hình để token có logo. App thì lưu file JSON đó và logo của bạn trên địa chỉ GitHub Pages của bạn, vì vậy chương 2 yêu cầu hình vuông.

`--mint-amount` tính theo đơn vị nhỏ nhất, nên với 6 decimals thì `1000000000` nghĩa là 1,000 token. Với `1000` bạn chỉ được 0.001 token.

### Những gì app làm mà dòng lệnh không làm

App còn hiện số dư, tạo mã QR để chuyển token, và giải thích lỗi bằng lời dễ hiểu. Hãy dùng dòng lệnh khi bạn muốn viết script tự động hoặc muốn thấy chính xác những gì được gửi đi.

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
