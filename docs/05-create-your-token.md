# Chapter 5: Create your token

Time: about 20 minutes.

A **token** is a coin you invent. On Solana it has a **mint**: an address that is your token's ID. Whoever holds the mint authority (you) decides how many exist.

## 1. Prepare

1. In `src/config.ts` set `MY_TOKEN`: `name`, `symbol` (at most 10 letters), `description`, and `supply` (how many coins to make).
2. Replace `public/token/logo.png` with your square logo (see chapter 2).
3. Commit and push, and wait until your site shows the new build code at the bottom.

## 2. Create it on your deployed site

![The Token page before creating](images/06-token-form.png)

Open your site on `github.io` (not `localhost`) on the **laptop with the Phantom extension**. Phantom and Explorer read your token's logo from your site, so a token made on `localhost` never shows its logo. The page warns you when you are on `localhost`.

1. Open the **Token** page. Check the name, symbol and the cost line (about 0.017 SOL).
2. Click **Create my token** and approve in Phantom.
3. Wait for **Done!**. Click **View on Solana Explorer** to see your transaction.

What happened, in one transaction: the mint was created with your name, symbol and a link to `token/token.json` on your site, and the whole supply went to your wallet. Most of the cost is a deposit (rent) that keeps the accounts alive on chain.

## 3. Save your token in config

![The Token page after creating the token](images/07-token-success.png)

Until you do this, only this browser remembers your token. Your friends' phones will not see it.

The page shows **Save your token in config** with one line like:

```ts
devnet: "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU",
```

- **Laptop:** click **Copy**, open `src/config.ts`, and paste the line inside `MY_TOKEN_MINT` in place of `devnet: "",`. Commit and push.
- **Phone:** click **Edit config on GitHub**, paste the line in the same place, then **Commit changes** to `main` (not a new branch).

After the next deploy the card says **Saved in config**.

![The token card with your token](images/08-token-card.png)

## If something is wrong

- "You cancelled in your wallet.": you clicked Reject in Phantom. Try again.
- "Not enough SOL...": get more devnet SOL (chapter 4).
- Phantom shows your token without a logo: it may sit under hidden or unverified tokens. Tokens made on `localhost` never get a logo; make a new one on your `github.io` site.

You are done when the **Token** page says **Saved in config** on your deployed site.
