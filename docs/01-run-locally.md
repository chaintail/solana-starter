# Chương 1: Chạy ứng dụng trên máy tính của bạn / Chapter 1: Run the app on your computer

[Tiếng Việt](#tiếng-việt) | [English](#english)

## Tiếng Việt

Thời gian: khoảng 25 phút. Không cần biết gì trước.

### 1. Tạo bản sao của riêng bạn

Làm việc này trước tiên. Bạn sẽ làm việc trên bản sao **của bạn**, không bao giờ trên `chaintail/solana-starter`.

1. Mở https://github.com/chaintail/solana-starter, bấm **Use this template**, rồi **Create a new repository**.
2. Đặt tên chỉ gồm chữ thường và dấu gạch ngang, ví dụ `viet-token-app`. Để **Public**.
3. Bấm **Create repository**. Giờ bạn đã có kho mã nguồn (repo) của riêng mình.

Đừng dùng **Fork**: bản fork bắt đầu với phần build bị tắt.

### 2. Chọn nơi làm việc

| | Codespaces (khuyên dùng) | Máy tính của bạn |
|---|---|---|
| Cần cài gì | Không cần gì, chỉ cần trình duyệt | Node, Git, VS Code |
| Hợp với | Hầu hết mọi người, nhất là lần đầu | Người đã quen cài phần mềm |
| Chi phí | Miễn phí cho tài khoản cá nhân, trong giới hạn hằng tháng | Miễn phí |

**Cách A: Codespaces.** Trong repo mới của bạn, bấm **Code**, rồi tab **Codespaces**, rồi **Create codespace on main**. VS Code sẽ mở ngay trong trình duyệt. Lần đầu mất vài phút vì Codespaces tự chạy `npm ci` cho bạn. Khi xong việc, hãy dừng codespace (**Code > Codespaces > ... > Stop codespace**) để không dùng hết giờ miễn phí.

**Cách B: máy tính của bạn.** Cài những thứ này một lần:

- Node 24 LTS từ https://nodejs.org
- Git từ https://git-scm.com (trên Windows: Git for Windows)
- VS Code từ https://code.visualstudio.com

### 3. Terminal là gì, và ở đâu?

**Terminal** (cửa sổ dòng lệnh) là nơi bạn gõ lệnh thay vì bấm chuột. Gõ một dòng, bấm **Enter**, máy làm theo.

| Bạn đang dùng | Mở terminal bằng cách |
|---|---|
| Codespaces hoặc VS Code | Menu **Terminal > New Terminal** (hoặc Ctrl+\`). Terminal hiện ở dưới cùng. |
| Windows | Bấm Start, gõ **Command Prompt** hoặc **PowerShell**, bấm Enter. |
| Mac | Bấm Cmd+Space, gõ **Terminal**, bấm Enter. |

Trên máy của bạn (cách B), mở terminal trong một thư mục có đường dẫn ngắn, ví dụ `C:\code`, rồi tải repo về (thay bằng tên GitHub và tên repo của bạn):

```bash
git clone https://github.com/YOUR-NAME/YOUR-REPO
cd YOUR-REPO
```

### 4. Cài đặt và chạy

```bash
npm ci
npm run dev
```

`npm ci` cài đúng các phiên bản ghi trong `package-lock.json`, không đổi gì. Hãy dùng lệnh này thay cho `npm install`.

Mở http://localhost:5173 (trong Codespaces, bấm vào link hiện ra hoặc vào tab **Ports**). Bạn sẽ thấy ứng dụng với nhãn **Devnet** và danh sách các chương.

![The app running, with the Devnet badge and the chapter list](images/01-home.png)

Bạn không cần file `.env`. Không có file này, ứng dụng dùng mạng thử nghiệm Devnet: SOL ở đó là tiền thử nghiệm, không có giá trị thật.

### 5. Về các cảnh báo màu vàng

Khi cài, bạn sẽ thấy cảnh báo install-scripts và một dòng kiểu "25 vulnerabilities". Thật lòng mà nói:

- Đây là các lỗi đã biết trong một số thư viện mà mẫu này dùng. Phần lớn là lỗi "có thể bị làm chậm bằng dữ liệu cố tình tạo ra", nằm trong công cụ build và thư viện phụ.
- Cảnh báo không có nghĩa là ứng dụng của bạn đã bị hack. Nó là một danh sách cần xem lại.
- Với ứng dụng hackathon trên Devnet, cứ tiếp tục. Trước khi ứng dụng xử lý tiền thật, hãy đọc kỹ từng mục (`npm audit` liệt kê hết).
- Đừng chạy `npm audit fix --force`: lệnh này cài các phiên bản cũ không khớp nhau và làm hỏng ứng dụng.

### Nếu có lỗi

- `You need Node 22.12 or newer`: cài Node 24 LTS từ nodejs.org, đóng terminal, mở terminal mới.
- Windows báo "running scripts is disabled": dùng **Command Prompt** thay cho PowerShell. Hoặc, trong PowerShell (không cần quyền administrator), chạy lệnh dưới đây và trả lời `Y`. Lệnh chỉ đổi cài đặt cho tài khoản của bạn.

  ```powershell
  Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
  ```

- Đừng bao giờ chạy `npm i @solana/web3.js`. Lệnh này cài phiên bản 3 và làm hỏng ứng dụng. Phiên bản được cố định ở 1.99.0 là có chủ ý. Chỉ dùng `npm ci`.

Các lỗi khác: xem [Khi gặp lỗi](TROUBLESHOOTING.md#tiếng-việt).

Bạn xong chương này khi trang mở ra và hiện **Devnet**.

## English

Time: about 25 minutes. No experience needed.

### 1. Get your own copy

Do this first. You will work in **your** copy, never in `chaintail/solana-starter`.

1. Open https://github.com/chaintail/solana-starter, click **Use this template**, then **Create a new repository**.
2. Name it with lowercase letters and dashes only, for example `viet-token-app`. Keep it **Public**.
3. Click **Create repository**. You now own a repository (repo).

Do not use **Fork**: a fork starts with the build switched off.

### 2. Choose where to work

| | Codespaces (recommended) | Your own computer |
|---|---|---|
| What to install | Nothing, only a browser | Node, Git, VS Code |
| Good for | Most people, especially the first time | People used to installing software |
| Cost | Free for personal accounts, within a monthly limit | Free |

**Option A: Codespaces.** On your new repository click **Code**, then the **Codespaces** tab, then **Create codespace on main**. VS Code opens in the browser. The first start takes a few minutes because Codespaces runs `npm ci` for you. When you finish, stop the codespace (**Code > Codespaces > ... > Stop codespace**) so you do not use up your free hours.

**Option B: your own computer.** Install these once:

- Node 24 LTS from https://nodejs.org
- Git from https://git-scm.com (on Windows: Git for Windows)
- VS Code from https://code.visualstudio.com

### 3. What a terminal is, and where to find it

A **terminal** is a window where you type commands instead of clicking. Type a line, press **Enter**, and the computer does it.

| You are using | Open a terminal with |
|---|---|
| Codespaces or VS Code | The menu **Terminal > New Terminal** (or Ctrl+\`). It opens at the bottom. |
| Windows | Press Start, type **Command Prompt** or **PowerShell**, press Enter. |
| Mac | Press Cmd+Space, type **Terminal**, press Enter. |

On your own computer (option B), open a terminal in a short folder such as `C:\code` and download your repository (use your own GitHub name and repository name):

```bash
git clone https://github.com/YOUR-NAME/YOUR-REPO
cd YOUR-REPO
```

### 4. Install and start

```bash
npm ci
npm run dev
```

`npm ci` installs exactly the versions in `package-lock.json` and changes nothing. Use it instead of `npm install`.

Open http://localhost:5173 (in Codespaces, click the link that appears or open the **Ports** tab). You should see your app with a **Devnet** badge and a list of chapters.

![The app running, with the Devnet badge and the chapter list](images/01-home.png)

You do not need a `.env` file. Without one the app uses Devnet, Solana's test network: its SOL is test money with no real value.

### 5. About the yellow warnings

While installing you will see install-scripts warnings and a line like "25 vulnerabilities". Honestly:

- They are known problems in some libraries this template uses. Most are "can be slowed down by specially crafted input" issues in build tools and helper libraries.
- A warning does not mean your app has been hacked. It is a list of things to review.
- For a hackathon app on Devnet, carry on. Before your app handles real money, read each one (`npm audit` lists them).
- Do not run `npm audit fix --force`: it installs older versions that do not fit together and breaks the app.

### If something goes wrong

- `You need Node 22.12 or newer`: install Node 24 LTS from nodejs.org, close the terminal, open a new one.
- Windows says "running scripts is disabled": use **Command Prompt** instead of PowerShell. Or, in PowerShell (no administrator needed), run the line below and answer `Y`. It changes the setting for your own account only.

  ```powershell
  Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
  ```

- Never run `npm i @solana/web3.js`. It installs version 3, which breaks this app. The version is pinned to 1.99.0 on purpose. Use `npm ci` only.

Anything else: see [Troubleshooting](TROUBLESHOOTING.md#english).

You are done when the page opens and shows **Devnet**.
