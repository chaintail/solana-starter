# Dùng AI để học và sửa code / Using AI to learn and fix code

[Tiếng Việt](#tiếng-việt) | [English](#english)

## Tiếng Việt

Trợ lý AI (ChatGPT, Claude, Copilot, Gemini...) giúp bạn đi nhanh hơn rất nhiều. Nhưng nếu bạn nhờ nó "làm hết", nó có thể viết lại cả app (ứng dụng), và bạn không còn hiểu code của chính mình. Trang này chỉ cách nhờ AI **giải thích**, **tìm lỗi** và **sửa nhỏ**.

### Quy tắc an toàn

- **Không bao giờ** dán recovery phrase (cụm từ khôi phục), private key (khóa riêng tư) hay file wallet (ví) vào AI.
- Hỏi **giải thích trước**, sửa sau.
- Mỗi lần chỉ **một thay đổi nhỏ**. Chạy thử. Commit (lưu một phiên bản thay đổi). Rồi mới làm tiếp.
- Đọc mọi thay đổi AI đề xuất. Không hiểu dòng nào thì hỏi lại.

### Bắt đầu mỗi cuộc trò chuyện bằng đoạn này

```text
Mình đang làm dự án hackathon từ mẫu solana-starter: một app Vite + React + TypeScript chạy trên Solana Devnet.
- Cấu hình nằm trong src/config.ts, code Solana nằm trong src/solana/, các trang nằm trong src/pages/.
- App dùng @solana/kit (Solana Kit), không dùng @solana/web3.js. Wallet đến từ @solana/kit-plugin-wallet, token và NFT từ @metaplex-foundation/mpl-token-metadata-kit. Đừng viết code kiểu cũ (new PublicKey, new Connection, Umi).
- Phiên bản thư viện đã được chỉ định sẵn có chủ ý. Không nâng cấp, không cài thêm @solana/web3.js, không chạy npm audit fix --force, chỉ dùng npm ci.
- Mình mới học. Hãy giải thích đơn giản, thay đổi ít nhất có thể, và không viết lại những phần đang chạy tốt.
```

### 1. Nhờ giải thích code

```text
Giải thích file src/solana/nft.ts cho người mới học. Mỗi hàm làm gì, theo thứ tự nào?
Đừng sửa gì cả.
```

```text
Dòng này nghĩa là gì: const [myAta] = await findAssociatedTokenPda({ mint: tokenMint, owner: wallet.address, tokenProgram: TOKEN_PROGRAM_ADDRESS })
```

### 2. Nhờ tìm lỗi

Đưa cho AI **đúng** dòng lỗi, không tóm tắt lại. Trong app, bấm **Details** dưới dòng lỗi và sao chép phần đó.

```text
Mình bấm "Mint my NFT" trên trang NFT và thấy lỗi này:
<dán dòng lỗi và phần Details ở đây>
Phantom đang ở Solana Devnet. Wallet có 0.5 SOL.
Nguyên nhân có thể là gì? Liệt kê theo khả năng từ cao xuống thấp, và cách kiểm tra từng cái. Chưa sửa code.
```

Với lỗi build trên GitHub Actions, sao chép **mấy dòng cuối** của bước được đánh dấu màu đỏ.

### 3. Nhờ sửa nhỏ

```text
Mình muốn trang NFT hiện thêm mô tả của NFT (MY_NFT.description trong src/config.ts) ngay dưới tên NFT.
Chỉ sửa src/pages/NftPage.tsx. Cho mình xem đúng các dòng thay đổi và giải thích từng dòng.
```

Câu hỏi tốt nêu rõ: **muốn gì**, **sửa file nào**, và **không được đụng vào đâu**.

### 4. Kiểm tra trước khi commit

- [ ] `npm run dev` vẫn chạy, và tính năng mới hoạt động.
- [ ] `npm run build` không báo lỗi.
- [ ] `package.json` và `package-lock.json` không bị đổi (trừ khi bạn chủ ý thêm thư viện).
- [ ] Bạn giải thích được thay đổi đó cho bạn cùng nhóm.

Nếu mọi thứ hỏng: `git status` cho biết file nào đã đổi, và `git checkout <tên-file>` khôi phục file đó từ Git index (nếu bạn không chỉ định commit nào; thường đó là bản commit gần nhất, trừ khi bạn đã `git add` thay đổi). Cẩn thận: lệnh này xóa vĩnh viễn mọi thay đổi chưa commit trong file đó.

## English

An AI assistant (ChatGPT, Claude, Copilot, Gemini...) can make you much faster. But if you ask it to "do everything", it may rewrite the whole app and you no longer understand your own code. This page shows how to ask it to **explain**, **diagnose** and make **small changes**.

### Safety rules

- **Never** paste your recovery phrase, a private key or a wallet file into an AI.
- Ask for an **explanation first**, changes second.
- **One small change** at a time. Test it. Commit. Then the next one.
- Read every change the AI suggests. If you do not understand a line, ask.

### Start every conversation with this

```text
I am building a hackathon project from the solana-starter template: a Vite + React + TypeScript app on Solana Devnet.
- Settings are in src/config.ts, Solana code is in src/solana/, pages are in src/pages/.
- The app uses @solana/kit (Solana Kit), not @solana/web3.js. The wallet comes from @solana/kit-plugin-wallet, tokens and NFTs from @metaplex-foundation/mpl-token-metadata-kit. Do not write old-style code (new PublicKey, new Connection, Umi).
- Library versions are pinned on purpose. Do not upgrade them, do not add @solana/web3.js, do not run npm audit fix --force, use npm ci only.
- I am a beginner. Explain simply, change as little as possible, and do not rewrite parts that already work.
```

### 1. Ask it to explain code

```text
Explain src/solana/nft.ts for a beginner. What does each function do, and in what order?
Do not change anything.
```

```text
What does this line mean: const [myAta] = await findAssociatedTokenPda({ mint: tokenMint, owner: wallet.address, tokenProgram: TOKEN_PROGRAM_ADDRESS })
```

### 2. Ask it to diagnose an error

Give the AI the **exact** error, not a summary. In the app, click **Details** under the error and copy it.

```text
I clicked "Mint my NFT" on the NFT page and got this error:
<paste the error and the Details text here>
Phantom is on Solana Devnet. The wallet has 0.5 SOL.
What could cause it? List the causes from most to least likely, and how to check each one. Do not change code yet.
```

For a build error on GitHub Actions, copy the **last lines** of the red step.

### 3. Ask for a small change

```text
I want the NFT page to show the NFT's description (MY_NFT.description in src/config.ts) right under its name.
Only change src/pages/NftPage.tsx. Show me exactly which lines change and explain each one.
```

A good request says **what you want**, **which file to change**, and **what must not be touched**.

### 4. Check before you commit

- [ ] `npm run dev` still runs, and the new feature works.
- [ ] `npm run build` shows no errors.
- [ ] `package.json` and `package-lock.json` did not change (unless you meant to add a library).
- [ ] You can explain the change to your teammate.

If everything breaks: `git status` shows which files changed, and `git checkout <file-name>` restores that file from the Git index (when you name no commit; usually that matches your last commit, unless you already ran `git add` on the changes). Careful: it throws away every uncommitted change in that file for good.
