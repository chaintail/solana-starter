# Bảng thuật ngữ / Glossary

[Tiếng Việt](#tiếng-việt) | [English](#english)

## Tiếng Việt

Ghi nhớ cả từ tiếng Anh: bạn sẽ gặp nó trong tài liệu, trên GitHub và khi hỏi AI. Tên nút bấm trong ứng dụng (như **Create my token**) giữ nguyên tiếng Anh.

### Solana

| Tiếng Anh | Tiếng Việt | Nghĩa là gì |
|---|---|---|
| Wallet | Ví | Ứng dụng giữ khóa của bạn và duyệt từng thao tác. Ở đây: Phantom. |
| Address | Địa chỉ | ID công khai của ví hay tài khoản. Giống số tài khoản ngân hàng: chia sẻ thoải mái. |
| Recovery phrase | Cụm từ khôi phục | 12 hoặc 24 từ mở được ví của bạn. Không bao giờ đưa cho ai. |
| Private key | Khóa riêng tư | Khóa bí mật dùng để ký. Ai có nó là có ví. |
| Devnet | Mạng thử nghiệm Devnet | Mạng để tập. SOL ở đây miễn phí, không có giá trị. |
| Mainnet | Mạng chính Mainnet | Mạng thật, tiền thật. |
| SOL | SOL | Đồng tiền gốc của Solana, dùng để trả phí. |
| Lamport | Lamport | Đơn vị nhỏ nhất của SOL: 1 SOL = 1,000,000,000 lamport. |
| Faucet | Công cụ cấp SOL thử nghiệm | Trang web cho SOL devnet miễn phí, vài lần mỗi ngày. |
| Transaction | Giao dịch | Một gói thao tác gửi lên blockchain. Hoặc tất cả xảy ra, hoặc không gì cả. |
| Fee | Phí | Khoản nhỏ trả cho mỗi giao dịch, khoảng 0.000005 SOL. |
| Rent | Tiền cọc | SOL giữ trong một tài khoản để nó tồn tại trên blockchain. |
| Account | Tài khoản | Một ô dữ liệu trên blockchain, có địa chỉ riêng. |
| Token | Token | Thứ đếm được bạn tạo ra: điểm, vé, thẻ thành viên, tiền trong game... |
| Mint (danh từ) | Mint | Tài khoản là ID của một token. Mỗi token có đúng một mint. |
| Mint (động từ) | Tạo (mint) | Tạo thêm token hoặc tạo một NFT. |
| Mint authority | Quyền mint | Ai giữ quyền này thì tạo thêm được token. |
| Supply | Tổng cung | Tổng số token đang tồn tại. |
| Decimals | Số chữ số thập phân | Một token chia nhỏ được đến đâu. Ứng dụng này dùng 6. |
| Token account (ATA) | Tài khoản token | Nơi giữ một loại token cho một ví. ATA là tài khoản token "mặc định" của ví cho token đó. |
| Burn | Đốt (burn) | Hủy token vĩnh viễn. Tổng cung giảm. |
| NFT | NFT | Token chỉ có đúng một bản. |
| Metadata | Metadata | Tên, ký hiệu và link của token hay NFT, lưu trên blockchain. |
| Creator, verified | Người tạo, đã xác minh | Danh sách người tạo NFT. "Verified" chỉ bật được khi chính người đó ký. |
| Explorer | Explorer | Trang web xem mọi giao dịch và tài khoản: https://explorer.solana.com |
| Program | Chương trình Solana | Code chạy trên blockchain. |
| Smart contract | Hợp đồng thông minh | Tên gọi khác của program. |
| PDA | PDA | Địa chỉ mà chỉ một chương trình ký được (program derived address). |
| Upgrade authority | Quyền nâng cấp | Ai giữ quyền này thì đổi được code của chương trình. |
| IDL | IDL | File mô tả chương trình, để ứng dụng biết cách gọi nó. |
| Anchor | Anchor | Bộ công cụ giúp viết chương trình Solana bằng Rust. |
| RPC | RPC | Server mà ứng dụng hỏi để đọc và gửi lên blockchain. |
| Swap | Hoán đổi | Đổi một token lấy token khác theo giá thị trường. |
| Jupiter | Jupiter | Dịch vụ tìm giá swap tốt nhất trên Solana. |

### Lập trình và GitHub

| Tiếng Anh | Tiếng Việt | Nghĩa là gì |
|---|---|---|
| Repository (repo) | Kho mã nguồn | Thư mục dự án trên GitHub, kèm toàn bộ lịch sử. |
| Template | Mẫu | Repo để tạo bản sao mới, bằng nút **Use this template**. |
| Commit | Commit | Lưu một phiên bản thay đổi, kèm lời nhắn. |
| Push | Push | Gửi các commit lên GitHub. |
| Build | Build | Biến code thành các file trang web sẵn sàng chạy. |
| Deploy | Triển khai | Đưa bản build lên Internet. |
| GitHub Actions | GitHub Actions | Máy của GitHub tự build và triển khai sau mỗi lần push. |
| GitHub Pages | GitHub Pages | Dịch vụ miễn phí của GitHub để chạy trang web. |
| PWA | PWA | Trang web cài được lên điện thoại như một ứng dụng. |
| Terminal | Cửa sổ dòng lệnh | Nơi gõ lệnh thay vì bấm chuột. |
| Codespaces | Codespaces | VS Code chạy trong trình duyệt, không cần cài gì. |
| localhost | localhost | Chính máy tính của bạn. Chỉ bạn mở được. |
| Environment variable (`VITE_...`) | Biến môi trường | Cài đặt lúc build. Giá trị `VITE_` là công khai. |

## English

Learn the English word too: you will see it in documentation, on GitHub and when you ask an AI. Button names in the app (like **Create my token**) stay in English.

### Solana words

| Term | What it means |
|---|---|
| Wallet | The app that holds your keys and approves each action. Here: Phantom. |
| Address | The public ID of a wallet or account. Like a bank account number: share it freely. |
| Recovery phrase | The 12 or 24 words that open your wallet. Never give them to anyone. |
| Private key | The secret key used to sign. Whoever has it owns the wallet. |
| Devnet | The practice network. Its SOL is free and worth nothing. |
| Mainnet | The real network, with real money. |
| SOL | Solana's own coin, used to pay fees. |
| Lamport | The smallest unit of SOL: 1 SOL = 1,000,000,000 lamports. |
| Faucet | A website that gives free devnet SOL, a few times a day. |
| Transaction | A bundle of actions sent to the blockchain. Either all of it happens or none of it. |
| Fee | A small amount paid for each transaction, about 0.000005 SOL. |
| Rent | SOL kept in an account so it can exist on chain. |
| Account | A box of data on the blockchain, with its own address. |
| Token | A countable thing you create: points, tickets, memberships, game money... |
| Mint (noun) | The account that is a token's ID. Each token has exactly one mint. |
| Mint (verb) | To create more tokens, or to create an NFT. |
| Mint authority | Whoever holds it can create more of the token. |
| Supply | How many tokens exist in total. |
| Decimals | How finely one token can be split. This app uses 6. |
| Token account (ATA) | Holds one kind of token for one wallet. The ATA is the wallet's "default" token account for that token. |
| Burn | Destroy tokens for good. The supply goes down. |
| NFT | A token with exactly one copy. |
| Metadata | The name, symbol and link of a token or NFT, stored on chain. |
| Creator, verified | The list of an NFT's creators. "Verified" can only be set when that creator signs. |
| Explorer | A website that shows every transaction and account: https://explorer.solana.com |
| Program | Code that runs on the blockchain. |
| Smart contract | Another name for a program. |
| PDA | An address that only one program can sign for (program derived address). |
| Upgrade authority | Whoever holds it can change the program's code. |
| IDL | A file that describes a program, so the app knows how to call it. |
| Anchor | A toolkit for writing Solana programs in Rust. |
| RPC | The server the app asks to read from and send to the blockchain. |
| Swap | Trade one token for another at the market price. |
| Jupiter | A service that finds the best swap price on Solana. |

### Coding and GitHub words

| Term | What it means |
|---|---|
| Repository (repo) | A project folder on GitHub, with all its history. |
| Template | A repository you copy with the **Use this template** button. |
| Commit | Save one version of your changes, with a message. |
| Push | Send your commits to GitHub. |
| Build | Turn the code into website files that are ready to run. |
| Deploy | Put the build on the internet. |
| GitHub Actions | GitHub's machines that build and deploy after every push. |
| GitHub Pages | GitHub's free service for hosting websites. |
| PWA | A website you can install on your phone like an app. |
| Terminal | A window where you type commands instead of clicking. |
| Codespaces | VS Code running in the browser, nothing to install. |
| localhost | Your own computer. Only you can open it. |
| Environment variable (`VITE_...`) | A setting used during the build. `VITE_` values are public. |
