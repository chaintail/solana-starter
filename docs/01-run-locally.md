# Chapter 1: Run the app on your computer

Time: about 25 minutes.

## 1. Get your own copy first

Do this before anything else. You will work in **your** copy, never in `chaintail/solana-starter`.

1. Open https://github.com/chaintail/solana-starter and click **Use this template**, then **Create a new repository**.
2. Name it with lowercase letters and dashes only, for example `viet-token-app`. Keep it **Public**.
3. Click **Create repository**. You now own a copy.

Do not use **Fork**. A fork starts with the build switched off.

## 2. Choose where to work

**Option A: Codespaces (nothing to install).** On your new repository click **Code**, then **Codespaces**, then **Create codespace**. Wait until VS Code opens in the browser, then follow step 3 in its terminal.

**Option B: your own computer.** Install these once:

- Node 24 LTS from https://nodejs.org
- Git from https://git-scm.com (on Windows: Git for Windows)
- VS Code from https://code.visualstudio.com

Then open a terminal in a short folder such as `C:\code` and run (use your own GitHub name and repository name):

```
git clone https://github.com/YOUR-NAME/YOUR-REPO
cd YOUR-REPO
```

## 3. Install and start

```
npm ci
npm run dev
```

`npm ci` installs exactly the versions in `package-lock.json` and changes nothing. Use it instead of `npm install`.

You will see yellow install-scripts warnings and a line like "25 vulnerabilities". These are normal for this template. Do not run `npm audit fix --force`: it breaks the pinned versions.

Open http://localhost:5173 (in Codespaces, click the link that appears). You should see your app with a **Devnet** badge and a list of chapters.

You do not need a `.env` file. Without one the app uses Devnet, which is free test money.

## If something goes wrong

- `You need Node 22.12 or newer`: install Node 24 LTS from nodejs.org, close the terminal, open a new one.
- Windows says "running scripts is disabled": open PowerShell as administrator, run `Set-ExecutionPolicy RemoteSigned`, answer `Y`.
- Never run `npm i @solana/web3.js`. It installs version 3, which breaks this app. Use `npm ci` only. The version is pinned to 1.99.0 on purpose.

You are done when the page opens and shows **Devnet**.
