# Chapter 4: Connect your wallet and see your balance

Time: about 15 minutes.

A **wallet** holds your keys. Your app never sees them: it asks the wallet, and you approve each action in the wallet.

## Safety first

- Your **recovery phrase** (12 or 24 words) is the key to everything in the wallet. Never type it into a website, never send it to anyone, never take a photo of it. No mentor or organiser will ever ask for it.
- Use this wallet for test money only. If you later use real SOL on mainnet, make a separate wallet for that.

## 1. Install Phantom

- **Phone:** install **Phantom** from the App Store or Google Play and create a wallet.
- **Laptop:** also add the Phantom extension to Chrome (https://phantom.com/download). Your phone cannot open `localhost` on your laptop, so you test on the laptop with the extension.

## 2. Switch Phantom to Devnet

Devnet is Solana's test network. Its SOL is free and worth nothing, so mistakes cost nothing.

In Phantom open **Settings**, then **Developer Settings**, turn on **Testnet Mode**, and choose **Solana Devnet**.

## 3. Get some devnet SOL

![The Wallet page after connecting](images/04-wallet.png)

You need a little SOL to pay for every action (a fee of about 0.000005 SOL, plus a small deposit when you create something).

1. Open your app and go to the **Wallet** page.
2. Connect (next step), then show the **Ask the organiser for SOL** QR code to the organiser. They scan it and send you SOL.
3. Or, under **Or get it yourself**, click **Copy my address and open the faucet**: it copies your address and opens https://faucet.solana.com. Paste the address there. The faucet allows only a few requests a day.

![A wallet with no SOL: the organiser QR code and the faucet link](images/05-need-sol.png)

## 4. Connect

![The wallet window on a phone without Phantom](images/03-connect-modal.png)

Click the purple **Select Wallet** button at the top and choose Phantom.

- **Android:** choose **Mobile Wallet Adapter** or Phantom. Phantom opens; approve. If Chrome asks to allow access to devices on your local network, allow it.
- **iPhone:** open your site inside Phantom's own browser (the page shows **Open in Phantom**), then connect.
- **Laptop:** the Phantom extension asks you to approve.

The **Wallet** page now shows your address and your **SOL** balance. Click **Refresh** after you receive SOL.

## If something is wrong

- Balance is 0 although someone sent you SOL: check that Phantom is set to **Solana Devnet**, then click **Refresh**.
- "You need devnet SOL first.": you have no SOL yet. Go back to step 3.

You are done when the **Wallet** page shows your address and a SOL balance above 0.
