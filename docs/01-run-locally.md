# Chương 1: Chạy app trên máy bạn / Chapter 1: Run the app on your computer

[Tiếng Việt](#tiếng-việt) | [English](#english)

## Tiếng Việt

Thời gian: khoảng 25 phút.

### 1. Trước hết, tạo bản sao của riêng bạn

Làm việc này trước mọi thứ khác. Bạn làm việc trên bản sao **của bạn**, không bao giờ làm trên `chaintail/solana-starter`.

1. Mở https://github.com/chaintail/solana-starter và bấm **Use this template**, rồi **Create a new repository**.
2. Đặt tên chỉ gồm chữ thường và dấu gạch ngang, ví dụ `viet-token-app`. Để **Public**.
3. Bấm **Create repository**. Giờ bạn đã có một bản sao của riêng mình.

Đừng dùng **Fork**. Bản fork bắt đầu với phần build bị tắt.

### 2. Chọn nơi làm việc

**Cách A: Codespaces (không cần cài gì).** Trong repo mới của bạn, bấm **Code**, rồi **Codespaces**, rồi **Create codespace**. Chờ đến khi VS Code mở trong trình duyệt, rồi làm bước 3 trong terminal của nó.

**Cách B: máy tính của bạn.** Cài những thứ này một lần:

- Node 24 LTS từ https://nodejs.org
- Git từ https://git-scm.com (trên Windows: Git for Windows)
- VS Code từ https://code.visualstudio.com

Sau đó mở terminal trong một thư mục có đường dẫn ngắn, ví dụ `C:\code`, và chạy (thay bằng tên GitHub và tên repo của bạn):

```bash
git clone https://github.com/YOUR-NAME/YOUR-REPO
cd YOUR-REPO
```

### 3. Cài đặt và chạy app

```bash
npm ci
npm run dev
```

`npm ci` cài đúng các phiên bản ghi trong `package-lock.json` và không thay đổi gì. Hãy dùng lệnh này thay cho `npm install`.

Bạn sẽ thấy các cảnh báo install-scripts màu vàng và một dòng kiểu "25 vulnerabilities". Với mẫu này, điều đó là bình thường. Đừng chạy `npm audit fix --force`: lệnh này làm hỏng các phiên bản đã được cố định.

Mở http://localhost:5173 (trong Codespaces, bấm vào link hiện ra). Bạn sẽ thấy app của mình với nhãn **Devnet** và danh sách các chương.

Bạn không cần file `.env`. Khi không có file này, app dùng Devnet, tức là tiền thử nghiệm miễn phí.

### Nếu có lỗi

- `You need Node 22.12 or newer`: cài Node 24 LTS từ nodejs.org, đóng terminal, rồi mở một terminal mới.
- Windows báo "running scripts is disabled": mở PowerShell bằng quyền administrator, chạy `Set-ExecutionPolicy RemoteSigned`, trả lời `Y`.
- Đừng bao giờ chạy `npm i @solana/web3.js`. Lệnh này cài phiên bản 3, và phiên bản đó làm hỏng app. Chỉ dùng `npm ci`. Phiên bản được cố định ở 1.99.0 là có chủ ý.

Bạn xong chương này khi trang mở ra và hiện **Devnet**.

## English

Time: about 25 minutes.

### 1. Get your own copy first

Do this before anything else. You will work in **your** copy, never in `chaintail/solana-starter`.

1. Open https://github.com/chaintail/solana-starter and click **Use this template**, then **Create a new repository**.
2. Name it with lowercase letters and dashes only, for example `viet-token-app`. Keep it **Public**.
3. Click **Create repository**. You now own a copy.

Do not use **Fork**. A fork starts with the build switched off.

### 2. Choose where to work

**Option A: Codespaces (nothing to install).** On your new repository click **Code**, then **Codespaces**, then **Create codespace**. Wait until VS Code opens in the browser, then follow step 3 in its terminal.

**Option B: your own computer.** Install these once:

- Node 24 LTS from https://nodejs.org
- Git from https://git-scm.com (on Windows: Git for Windows)
- VS Code from https://code.visualstudio.com

Then open a terminal in a short folder such as `C:\code` and run (use your own GitHub name and repository name):

```bash
git clone https://github.com/YOUR-NAME/YOUR-REPO
cd YOUR-REPO
```

### 3. Install and start

```bash
npm ci
npm run dev
```

`npm ci` installs exactly the versions in `package-lock.json` and changes nothing. Use it instead of `npm install`.

You will see yellow install-scripts warnings and a line like "25 vulnerabilities". These are normal for this template. Do not run `npm audit fix --force`: it breaks the pinned versions.

Open http://localhost:5173 (in Codespaces, click the link that appears). You should see your app with a **Devnet** badge and a list of chapters.

You do not need a `.env` file. Without one the app uses Devnet, which is free test money.

### If something goes wrong

- `You need Node 22.12 or newer`: install Node 24 LTS from nodejs.org, close the terminal, open a new one.
- Windows says "running scripts is disabled": open PowerShell as administrator, run `Set-ExecutionPolicy RemoteSigned`, answer `Y`.
- Never run `npm i @solana/web3.js`. It installs version 3, which breaks this app. Use `npm ci` only. The version is pinned to 1.99.0 on purpose.

You are done when the page opens and shows **Devnet**.
