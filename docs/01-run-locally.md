# Chương 1: Chạy app trên máy tính của bạn / Chapter 1: Run the app on your computer

[Tiếng Việt](#tiếng-việt) | [English](#english)

## Tiếng Việt

Thời gian: khoảng 25 phút. Không cần kiến thức lập trình trước đó. Từ vựng kỹ thuật của chương này: [xem bảng ở cuối phần tiếng Việt](#từ-vựng-kỹ-thuật).

### 1. Tạo bản sao của riêng bạn

Hãy thực hiện bước này trước tiên. Bạn sẽ làm việc trên bản sao **của bạn**, không bao giờ trên `chaintail/solana-starter`.

1. Mở https://github.com/chaintail/solana-starter, bấm **Use this template**, rồi **Create a new repository**.
2. Đặt tên chỉ gồm chữ thường và dấu gạch ngang, ví dụ `viet-token-app`. Để **Public**.
3. Bấm **Create repository**. Giờ bạn đã có repo (kho mã nguồn) của riêng mình.

Đừng dùng **Fork**: bản fork bắt đầu với phần build (biên dịch và đóng gói app) bị tắt.

### 2. Mở Codespaces (khuyên dùng)

Codespaces (VS Code trong trình duyệt) là nơi bạn làm việc trong cả khóa học. Miễn phí cho tài khoản cá nhân, trong giới hạn hằng tháng.

1. Trong repo mới, bấm **Code**, rồi tab **Codespaces**, rồi **Create codespace on main**.
2. VS Code mở ra ngay trong trình duyệt. Lần đầu mất vài phút vì Codespaces tự cài mọi thứ app cần.

Khi xong việc, hãy dừng codespace (**Code > Codespaces > ... > Stop codespace**) để không dùng hết giờ miễn phí. Lần sau, mở lại đúng codespace đó trong **Code > Codespaces**.

### 3. Chạy app

**Terminal** (cửa sổ dòng lệnh) là nơi bạn gõ lệnh thay vì bấm chuột. Trong Codespaces, mở bằng menu **Terminal > New Terminal** (hoặc Ctrl+\`); terminal hiện ở dưới cùng. Gõ dòng này, rồi bấm **Enter**:

```bash
npm run dev
```

Một trang mới mở ra (nếu không, bấm vào link http://localhost:5173 hiện trong terminal, hoặc vào tab **Ports**). Ở đây localhost (chính máy tính của bạn) là máy của codespace. Bạn sẽ thấy app (ứng dụng) với nhãn **Devnet** và danh sách các chương.

![App đang chạy, có nhãn Devnet và danh sách các chương](images/01-home.png)

Bạn không cần file `.env`. Không có file này, app dùng Devnet (mạng thử nghiệm) của Solana: SOL ở đó là SOL thử nghiệm, không có giá trị tiền thật.

### 4. Về các cảnh báo màu vàng

Khi cài, bạn sẽ thấy cảnh báo install-scripts và một dòng kiểu "25 vulnerabilities". Thật lòng mà nói:

- Đây là các lỗi đã biết trong một số thư viện mà template (mẫu) này dùng. Phần lớn là lỗi "có thể bị làm chậm bằng dữ liệu cố tình tạo ra", nằm trong công cụ build và thư viện phụ.
- Cảnh báo không có nghĩa là app của bạn đã bị hack. Nó là một danh sách cần xem lại.
- Với app hackathon trên Devnet, cứ tiếp tục. Trước khi app xử lý tiền thật, hãy đọc kỹ từng mục (`npm audit` liệt kê hết).
- Đừng chạy `npm audit fix --force`: lệnh này cài các phiên bản cũ không khớp nhau và làm hỏng app.

### 5. Nếu bạn đã quen làm việc trên máy tính của mình

Codespaces là cách khuyên dùng. Nếu bạn đã lập trình trên máy tính của mình và muốn làm ở đó, hãy cài các công cụ sau (chỉ cần một lần):

- Node 24 LTS từ https://nodejs.org
- Git từ https://git-scm.com (trên Windows: Git for Windows)
- VS Code từ https://code.visualstudio.com

Cách mở terminal:

| Bạn đang dùng | Mở terminal bằng cách |
|---|---|
| Codespaces hoặc VS Code | Menu **Terminal > New Terminal** (hoặc Ctrl+\`). Terminal trong VS Code hiện ở dưới cùng. |
| Windows | Bấm Start, gõ **Command Prompt** hoặc **PowerShell**, bấm Enter. |
| Mac | Bấm Cmd+Space, gõ **Terminal**, bấm Enter. |

Trong terminal, vào một thư mục có đường dẫn ngắn, ví dụ `C:\code`, rồi tải repo về và chạy app (thay bằng tên GitHub và tên repo của bạn):

```bash
git clone https://github.com/YOUR-NAME/YOUR-REPO
cd YOUR-REPO
npm ci
npm run dev
```

Rồi mở http://localhost:5173.

### Nếu có lỗi

- `npm run dev` báo thiếu thư viện, hoặc lúc tạo codespace có lỗi: chạy `npm ci`, rồi chạy lại `npm run dev`. `npm ci` cài đúng các phiên bản ghi trong `package-lock.json`, không đổi gì. Hãy dùng lệnh này thay cho `npm install`.
- `You need Node 22.12 or newer`: cài Node 24 LTS từ nodejs.org, đóng terminal, mở terminal mới.
- Windows báo "running scripts is disabled": dùng **Command Prompt** thay cho PowerShell. Hoặc, trong PowerShell (không cần quyền quản trị viên), chạy lệnh dưới đây và trả lời `Y`. Lệnh chỉ đổi cài đặt cho tài khoản của bạn.

  ```powershell
  Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
  ```

- Đừng tự cài hay nâng cấp thư viện Solana (ví dụ `npm i @solana/web3.js`, `npm i @solana/kit@latest`). App dùng `@solana/kit`, không dùng `@solana/web3.js`, và các phiên bản đã được chỉ định sẵn để chạy cùng nhau. Chỉ dùng `npm ci`.

Các lỗi khác: xem [Khi gặp lỗi](TROUBLESHOOTING.md#tiếng-việt).

Bạn đã hoàn thành chương này khi trang mở ra và hiện **Devnet**.

### Từ vựng kỹ thuật

| English | Tiếng Việt |
|---|---|
| App | ứng dụng |
| Repository (repo) | kho mã nguồn |
| Template | mẫu |
| Build | biên dịch và đóng gói app |
| Codespaces | VS Code trong trình duyệt |
| Terminal | cửa sổ dòng lệnh |
| localhost | chính máy tính của bạn |
| Devnet | mạng thử nghiệm |

Xem toàn bộ: [Bảng thuật ngữ](GLOSSARY.md#tiếng-việt).

## English

Time: about 25 minutes. No prior programming knowledge needed.

### 1. Get your own copy

Do this first. You will work in **your** copy, never in `chaintail/solana-starter`.

1. Open https://github.com/chaintail/solana-starter, click **Use this template**, then **Create a new repository**.
2. Name it with lowercase letters and dashes only, for example `viet-token-app`. Keep it **Public**.
3. Click **Create repository**. You now own a repository (repo).

Do not use **Fork**: a fork starts with the build switched off.

### 2. Open Codespaces (recommended)

Codespaces (VS Code in the browser) is where you work for the whole course. It is free for personal accounts, within a monthly limit.

1. On your new repository click **Code**, then the **Codespaces** tab, then **Create codespace on main**.
2. VS Code opens in the browser. The first start takes a few minutes because Codespaces installs everything the app needs.

When you finish, stop the codespace (**Code > Codespaces > ... > Stop codespace**) so you do not use up your free hours. Next time, reopen the same codespace from **Code > Codespaces**.

### 3. Start the app

A **terminal** is a window where you type commands instead of clicking. In Codespaces open one with the menu **Terminal > New Terminal** (or Ctrl+\`); it opens at the bottom. Type this line and press **Enter**:

```bash
npm run dev
```

A new tab opens (if not, click the http://localhost:5173 link in the terminal, or open the **Ports** tab). Here localhost (your own computer) is the codespace's computer. You should see your app with a **Devnet** badge and a list of chapters.

![The app running, with the Devnet badge and the chapter list](images/01-home.png)

You do not need a `.env` file. Without one the app uses Devnet, Solana's test network: its SOL is test SOL with no real-money value.

### 4. About the yellow warnings

While installing you will see install-scripts warnings and a line like "25 vulnerabilities". Honestly:

- They are known problems in some libraries this template uses. Most are "can be slowed down by specially crafted input" issues in build tools and helper libraries.
- A warning does not mean your app has been hacked. It is a list of things to review.
- For a hackathon app on Devnet, carry on. Before your app handles real money, read each one (`npm audit` lists them).
- Do not run `npm audit fix --force`: it installs older versions that do not fit together and breaks the app.

### 5. If you already develop on your own computer

Codespaces is the recommended way. If you already program on your own computer and want to work there, install these once:

- Node 24 LTS from https://nodejs.org
- Git from https://git-scm.com (on Windows: Git for Windows)
- VS Code from https://code.visualstudio.com

How to open a terminal:

| You are using | Open a terminal with |
|---|---|
| Codespaces or VS Code | The menu **Terminal > New Terminal** (or Ctrl+\`). It opens at the bottom. |
| Windows | Press Start, type **Command Prompt** or **PowerShell**, press Enter. |
| Mac | Press Cmd+Space, type **Terminal**, press Enter. |

In the terminal, go to a short folder such as `C:\code`, then download your repository and start the app (use your own GitHub name and repository name):

```bash
git clone https://github.com/YOUR-NAME/YOUR-REPO
cd YOUR-REPO
npm ci
npm run dev
```

Then open http://localhost:5173.

### If something goes wrong

- `npm run dev` says a library is missing, or the codespace showed an error while it was being created: run `npm ci`, then `npm run dev` again. `npm ci` installs exactly the versions in `package-lock.json` and changes nothing. Use it instead of `npm install`.
- `You need Node 22.12 or newer`: install Node 24 LTS from nodejs.org, close the terminal, open a new one.
- Windows says "running scripts is disabled": use **Command Prompt** instead of PowerShell. Or, in PowerShell (no administrator needed), run the line below and answer `Y`. It changes the setting for your own account only.

  ```powershell
  Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
  ```

- Do not install or upgrade Solana libraries yourself (for example `npm i @solana/web3.js` or `npm i @solana/kit@latest`). The app uses `@solana/kit`, not `@solana/web3.js`, and the versions are pinned to work together. Use `npm ci` only.

Anything else: see [Troubleshooting](TROUBLESHOOTING.md#english).

You are done when the page opens and shows **Devnet**.
