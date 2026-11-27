# Chapter 3: Put your app on the internet and on your phone

Time: about 20 minutes.

## 1. Turn on GitHub Pages

1. In your repository open **Settings**, then **Pages**.
2. Under **Source** choose **GitHub Actions**.
3. Open the **Actions** tab. The first run finished before Pages was on, so it skipped the deploy. Click that run and read the summary: it says "One more step". Click **Re-run all jobs**.
4. When the run is green, open the **build** job. It prints your address in a line that starts "Your site lives at". It looks like `https://YOUR-NAME.github.io/YOUR-REPO/`.

## 2. Save your changes and push

![Your app on the internet](images/01-home.png)

In VS Code open **Source Control** (the branch icon on the left), type a short message, click **Commit**, then **Sync Changes** (or use GitHub Desktop). Every push to `main` rebuilds your site. It can take up to 10 minutes before a phone sees the new version.

## 3. Why the address ends with `/YOUR-REPO/`

GitHub Pages serves your site at `https://YOUR-NAME.github.io/YOUR-REPO/`, not at the root of the domain. If the app asked for `/assets/app.js`, the browser would look at `https://YOUR-NAME.github.io/assets/app.js`, which does not exist (error 404).

So the build must know the folder name. The workflow in `.github/workflows/deploy.yml` asks GitHub for it (`configure-pages` gives `base_path`), prints it in the build log (`Vite base is '/YOUR-REPO/'`) and hands it to Vite as `BASE_PATH`. Vite then writes every file address starting with `/YOUR-REPO/`.

Two consequences:

- Rename the repository and the address changes. Tokens and NFTs you already made point at the old address, so their pictures break. Choose the name once.
- Use lowercase letters in the repository name. The site address is lowercase too. An address with capital letters gives a 404 error.

## 4. Settings that are public

Everything in the build that starts with `VITE_` is copied into the JavaScript your site sends to every visitor. Anyone can open the browser tools and read it. So **never put a private key or a password in a `VITE_` value.** This includes `.env`, and the Actions **Variables** (Settings, Secrets and variables, Actions, Variables) that your deployed site reads. They are Variables, not Secrets, because the values end up public anyway.

If you use a Helius key, restrict it in the Helius dashboard to your site (`YOUR-NAME.github.io`) and `localhost`.

## 5. Install it on your phone

- **Android, Chrome:** open your address, tap the menu, then **Install app** (or use the **Install app** button in the page).
- **iPhone:** open your address inside the Phantom app browser (the page shows **Open in Phantom**).

![Open in Phantom on an iPhone](images/20-ios-open-in-phantom.png)

At the bottom of the page you see `Build` and a short code. After each push, compare it with the commit on GitHub. When a new version is ready, a bar says **Update ready, tap to reload**. Tap it.

## 6. Reading a red run

If the **Actions** tab shows a red run: open it, open the red step, and read the **last lines**. A mistake in `src/config.ts` or a picture shows up as one plain line, for example `public/nft: no picture found. Add a square art.png.` Fix it, commit, push.

You are done when your own address opens your app and the build code at the bottom matches your last push.
