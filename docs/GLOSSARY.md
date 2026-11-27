# Bảng thuật ngữ / Glossary

[Tiếng Việt](#tiếng-việt) | [English](#english)

## Tiếng Việt

Trong các chương, thuật ngữ kỹ thuật được viết bằng **tiếng Anh**, kèm giải thích tiếng Việt trong ngoặc ở lần đầu. Hãy học thuộc từ tiếng Anh: bạn sẽ gặp nó trong tài liệu, trong thông báo lỗi, trên GitHub và khi hỏi AI. Đây là bảng gốc: bảng từ vựng ở cuối mỗi chương dùng đúng các giải thích này. Tên nút bấm trong app (như **Create my token**) giữ nguyên như trên màn hình.

### Solana

| Tiếng Anh | Tiếng Việt | Nghĩa là gì |
|---|---|---|
| Wallet | ví | App giữ các khóa của bạn. Bạn approve từng thao tác trong wallet. Ở đây: Phantom. |
| Address | địa chỉ công khai | ID công khai của một wallet hay account. Giống số tài khoản ngân hàng: chia sẻ thoải mái. |
| Recovery phrase | cụm từ khôi phục | 12 hoặc 24 từ mở được wallet của bạn. Không bao giờ đưa cho ai. |
| Private key | khóa riêng tư | Khóa bí mật dùng để sign. Ai có nó là có wallet. |
| Devnet | mạng thử nghiệm | Mạng để tập. SOL ở đây là SOL thử nghiệm: miễn phí, không có giá trị tiền thật. |
| Mainnet | mạng chính | Mạng thật, tiền thật. |
| SOL | đồng tiền gốc của Solana | Dùng để trả phí giao dịch và rent. |
| Lamport | đơn vị nhỏ nhất của SOL | 1 SOL = 1 tỷ lamport (`1000000000`). |
| Faucet | công cụ cấp SOL thử nghiệm | Site cho SOL devnet miễn phí, vài lần mỗi ngày. |
| Transaction | giao dịch | Một gói instruction gửi lên blockchain. Hoặc tất cả xảy ra, hoặc không gì cả. |
| Instruction | một lệnh trong transaction | Một bước trong transaction, ví dụ burn hay tạo NFT. Mỗi instruction gọi một program. |
| Atomicity | tính nguyên tử | Transaction thành công toàn bộ hoặc thất bại toàn bộ, không bao giờ chỉ một nửa. Transaction thất bại vẫn có thể tốn phí giao dịch. |
| Approve | chấp thuận | Bạn đồng ý một yêu cầu trong wallet. App hiện "Approve in your wallet" trong lúc chờ. Token Program của Solana còn có lệnh Approve riêng: cho một địa chỉ khác quyền tiêu token của bạn. App này không dùng lệnh đó. |
| Reject | từ chối | Bạn không đồng ý một yêu cầu từ app. Không có gì được gửi đi. |
| Sign | ký | Wallet dùng private key để ký một transaction hay tin nhắn. Chữ ký chứng minh bạn kiểm soát địa chỉ đó. |
| Signer | bên ký giao dịch | Địa chỉ dùng private key của nó để sign một transaction hoặc một message. Địa chỉ chỉ là nơi nhận hay định danh; signer là địa chỉ đã thật sự ký. |
| Submit | gửi | Gửi transaction đã sign lên mạng. |
| Confirm | xác nhận | Bạn xác nhận một thao tác trên màn hình; hoặc: mạng đã xử lý transaction (trạng thái confirmed). App chờ đến lúc này mới hiện **Done!**. |
| Finalize | hoàn tất | Transaction đạt trạng thái finalized, mức xác nhận mạnh nhất của Solana: gần như không bao giờ bị đảo ngược. |
| Fee | phí giao dịch | Khoản nhỏ trả cho mỗi transaction, khoảng 0.000005 SOL. |
| Rent | khoản SOL đặt cọc để duy trì account | SOL giữ trong một account để nó tồn tại trên blockchain. |
| Account | tài khoản trên blockchain | Một ô dữ liệu trên blockchain, có địa chỉ riêng. |
| Token | tài sản kỹ thuật số | Thứ đếm được bạn tạo ra: điểm, vé, thẻ thành viên, tiền trong game... |
| Mint (danh từ) | địa chỉ định danh của token | Account là ID của một token. Mỗi token có đúng một mint, địa chỉ của nó là mint address. |
| Mint (động từ) | tạo hoặc phát hành token/NFT | Tạo thêm token, hoặc tạo một NFT. |
| Mint authority | quyền phát hành thêm token | Ai giữ quyền này thì mint thêm được token, làm supply tăng. |
| Supply | tổng cung | Tổng số token đang tồn tại. |
| Decimals | số chữ số thập phân | Một token chia nhỏ được đến đâu. App này dùng 6, trừ khi bạn đổi trong mục **Advanced**. |
| Token account | tài khoản lưu trữ token | Account giữ một loại token cho một wallet. |
| ATA (associated token account) | token account mặc định | Một loại token account đặc biệt: token account "mặc định" của một wallet cho một token, địa chỉ tính được từ wallet và mint. App này dùng ATA. |
| Burn | đốt token, làm giảm supply | Hủy token vĩnh viễn. Supply giảm. |
| NFT | token chỉ có một bản | Token có supply bằng 1, nằm trong wallet của đúng một người. |
| Metadata | dữ liệu mô tả | Tên, ký hiệu và link của token hay NFT, lưu trên blockchain. |
| Creator | người tạo | Danh sách người tạo trong metadata của NFT. Ai cũng ghi được bất kỳ địa chỉ nào vào đây. |
| Verified creator | người tạo đã được xác minh | Creator có dấu "verified". Dấu này chỉ bật được khi chính creator đó sign. |
| Update authority | quyền sửa NFT | Địa chỉ được phép sửa metadata của NFT về sau. |
| Explorer | site tra cứu blockchain | Site xem mọi transaction và account: https://explorer.solana.com |
| Program | chương trình chạy trên blockchain | Code chạy trên blockchain và tự kiểm tra quy tắc của nó. |
| Smart contract | hợp đồng thông minh | Tên gọi khác của program. |
| PDA | địa chỉ do program quản lý | Địa chỉ mà chỉ một program sign được (program derived address). |
| Upgrade authority | quyền nâng cấp | Ai giữ quyền này thì đổi được code của program. |
| IDL | file mô tả program | File cho app biết cách gọi program. |
| Anchor | bộ công cụ viết program | Bộ công cụ giúp viết Solana program bằng Rust. |
| RPC | server kết nối với blockchain | Server mà app hỏi để đọc dữ liệu và submit transaction. |
| API | giao diện lập trình | Cách một phần mềm gọi một dịch vụ khác, ví dụ app hỏi giá từ Jupiter. |
| Swap | hoán đổi token | Đổi một token lấy token khác theo giá thị trường. |
| Quote | báo giá | Câu trả lời của Jupiter: đưa bấy nhiêu thì nhận bấy nhiêu, ngay lúc này. |
| Jupiter | dịch vụ swap trên Solana | Dịch vụ tìm giá swap tốt nhất trên Solana. |

### Lập trình và GitHub

| Tiếng Anh | Tiếng Việt | Nghĩa là gì |
|---|---|---|
| App | ứng dụng | Phần mềm bạn đang xây. Ở đây: app web trong repo này. |
| Site | trang web | Một website. Site của bạn là địa chỉ `github.io` của bạn. |
| Repository (repo) | kho mã nguồn | Thư mục dự án trên GitHub, kèm toàn bộ lịch sử. |
| Template | mẫu | Repo để tạo bản sao mới, bằng nút **Use this template**. |
| Commit | lưu một phiên bản thay đổi | Lưu một phiên bản thay đổi, kèm commit message. |
| Commit message | mô tả ngắn cho commit | Một câu ngắn nói bạn đã đổi gì. |
| Push | gửi commit lên GitHub | Gửi các commit lên GitHub. |
| Build | biên dịch và đóng gói app | Biến code thành các file site sẵn sàng chạy. |
| Deploy | triển khai | Đưa thứ bạn làm ra vào chỗ chạy thật: với website là đưa bản build lên Internet; với program Solana là đưa program lên blockchain. |
| Workflow | quy trình tự động | Danh sách bước GitHub Actions chạy, ví dụ `.github/workflows/deploy.yml`. |
| GitHub Actions | máy build tự động của GitHub | Máy của GitHub tự build và deploy sau mỗi lần push. |
| GitHub Pages | dịch vụ chạy site của GitHub | Dịch vụ miễn phí của GitHub để chạy site. |
| PWA | app web cài được lên điện thoại | Site cài được lên điện thoại như một app. |
| Terminal | cửa sổ dòng lệnh | Nơi gõ lệnh thay vì bấm chuột. |
| CLI | công cụ dòng lệnh | Công cụ chạy trong terminal, ví dụ `solana` hay `spl-token`. |
| Codespaces | VS Code trong trình duyệt | VS Code chạy trong trình duyệt, không cần cài gì. |
| localhost | chính máy tính của bạn | Địa chỉ của chính máy tính bạn. Chỉ bạn mở được. |
| Environment variable (`VITE_...`) | biến môi trường | Cài đặt dùng lúc build. Giá trị `VITE_` là công khai. |

## English

In the chapters, technical terms are written in **English**, with a Vietnamese explanation in brackets the first time. Learn the English word: you will see it in documentation, in error messages, on GitHub and when you ask an AI. This is the main list: the vocabulary table at the end of each chapter uses exactly these explanations. Button names in the app (like **Create my token**) stay exactly as they appear on screen.

### Solana words

| Term | What it means |
|---|---|
| Wallet | The app that holds your keys. You approve each action in it. Here: Phantom. |
| Address | The public ID of a wallet or account. Like a bank account number: share it freely. |
| Recovery phrase | The 12 or 24 words that open your wallet. Never give them to anyone. |
| Private key | The secret key used to sign. Whoever has it owns the wallet. |
| Devnet | The practice network. Its SOL is test SOL: free, with no real-money value. |
| Mainnet | The real network, with real money. |
| SOL | Solana's own coin, used to pay transaction fees and rent. |
| Lamport | The smallest unit of SOL: 1 SOL = 1,000,000,000 lamports. |
| Faucet | A website that gives free devnet SOL, a few times a day. |
| Transaction | A bundle of instructions sent to the blockchain. Either all of it happens or none of it. |
| Instruction | One step inside a transaction, such as a burn or creating an NFT. Each instruction calls one program. |
| Atomicity | A transaction succeeds completely or fails completely, never halfway. A failed transaction can still cost a fee. |
| Approve | You agree to a request in your wallet. The app shows "Approve in your wallet" while it waits. Solana's Token Program also has its own Approve instruction, which lets another address spend your tokens. This app does not use it. |
| Reject | You decline a request from an app. Nothing is sent. |
| Sign | Your wallet uses your private key to sign a transaction or a message. The signature proves you control that address. |
| Signer | An address that used its private key to sign a transaction or a message. An address is just an identifier or destination; a signer is an address that actually signed. |
| Submit | Send a signed transaction to the network. |
| Confirm | You confirm an action on screen; or: the network has processed the transaction (the "confirmed" status). The app waits for this before it shows **Done!**. |
| Finalize | A transaction reaches the "finalized" status, Solana's strongest confirmation level: in practice it is never reversed. |
| Fee | A small amount paid for each transaction, about 0.000005 SOL. |
| Rent | SOL kept in an account so it can exist on chain. |
| Account | A box of data on the blockchain, with its own address. |
| Token | A countable thing you create: points, tickets, memberships, game money... |
| Mint (noun) | The account that is a token's ID. Each token has exactly one mint; its address is the mint address. |
| Mint (verb) | To create more tokens, or to create an NFT. |
| Mint authority | Whoever holds it can mint more of the token, so the supply goes up. |
| Supply | How many tokens exist in total. |
| Decimals | How finely one token can be split. This app uses 6 unless you change it under **Advanced**. |
| Token account | An account that holds one kind of token for one wallet. |
| ATA (associated token account) | A particular kind of token account: the wallet's "default" token account for one token, with an address worked out from the wallet and the mint. This app uses ATAs. |
| Burn | Destroy tokens for good. The supply goes down. |
| NFT | A token with a supply of 1, held in exactly one person's wallet. |
| Metadata | The name, symbol and link of a token or NFT, stored on chain. |
| Creator | The list of creators in an NFT's metadata. Anyone can write any address into it. |
| Verified creator | A creator with the "verified" mark. It can only be set when that creator signs. |
| Update authority | The address allowed to change an NFT's metadata later. |
| Explorer | A website that shows every transaction and account: https://explorer.solana.com |
| Program | Code that runs on the blockchain and enforces its own rules. |
| Smart contract | Another name for a program. |
| PDA | An address that only one program can sign for (program derived address). |
| Upgrade authority | Whoever holds it can change the program's code. |
| IDL | A file that tells the app how to call a program. |
| Anchor | A toolkit for writing Solana programs in Rust. |
| RPC | The server the app asks to read data and submit transactions. |
| API | The way one piece of software calls another service, for example the app asking Jupiter for a price. |
| Swap | Trade one token for another at the market price. |
| Quote | Jupiter's answer: give this much and you get that much, right now. |
| Jupiter | A service that finds the best swap price on Solana. |

### Coding and GitHub words

| Term | What it means |
|---|---|
| App | The software you are building. Here: the web app in this repository. |
| Site | A website. Your site is your `github.io` address. |
| Repository (repo) | A project folder on GitHub, with all its history. |
| Template | A repository you copy with the **Use this template** button. |
| Commit | Save one version of your changes, with a commit message. |
| Commit message | One short sentence that says what you changed. |
| Push | Send your commits to GitHub. |
| Build | Turn the code into website files that are ready to run. |
| Deploy | Put what you built where it really runs: for a website, the build goes on the internet; for a Solana program, the program goes on the blockchain. |
| Workflow | The list of steps GitHub Actions runs, for example `.github/workflows/deploy.yml`. |
| GitHub Actions | GitHub's machines that build and deploy after every push. |
| GitHub Pages | GitHub's free service for hosting websites. |
| PWA | A website you can install on your phone like an app. |
| Terminal | A window where you type commands instead of clicking. |
| CLI | A command-line tool that runs in a terminal, such as `solana` or `spl-token`. |
| Codespaces | VS Code running in the browser, nothing to install. |
| localhost | The address of your own computer. Only you can open it. |
| Environment variable (`VITE_...`) | A setting used during the build. `VITE_` values are public. |
