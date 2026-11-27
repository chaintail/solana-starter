# Chapter 6: Send your token by QR code

Time: about 20 minutes. You need a friend (or a second phone).

## 1. Your friend opens your app

Your friend needs **your** site, not their own copy, because only your site knows your token. At the bottom of your page click **Share my app** and let your friend scan the QR code. Your friend connects their own Phantom (chapter 4).

## 2. Your friend shows a Receive code

![The Receive tab with a QR code](images/09-receive-qr.png)

On the **Send** page, your friend opens **Receive**, types an amount (optional) and shows the QR code. It is a Solana Pay link like:

```
solana:FRIEND_ADDRESS?amount=5&spl-token=YOUR_MINT&label=Your+App
```

## 3. You scan and send

![The Send tab after sending](images/11-send-success.png)

1. On the **Send** page, open the **Send** tab and click **Scan QR**. Allow the camera. The address and amount fill in.
2. No camera? Paste your friend's address into **To** instead.
3. Leave **Also send 0.025 SOL so they can pay fees** ticked. A friend with 0 SOL cannot do anything, and 0.025 SOL is enough for one NFT in chapter 7.
4. Click **Send** and approve in Phantom.

What happened, in one transaction: a **token account** for your token was made for your friend (if they had none), the tokens moved from your token account to theirs, and the SOL went to their wallet. You paid the small deposit for their token account.

## If something is wrong

- "That is not a Solana address.": the text in **To** is not an address or a `solana:` link.
- "Too many decimal places": your token has 6 decimals, so `1.0000001` is too precise.
- "You only have ..." : you are trying to send more than you have.
- The camera does not open: the camera needs `https` (your `github.io` site, not a laptop IP address). Inside Phantom on iPhone it may be blocked; paste the address instead.

You are done when your friend sees your token on the **Wallet** page of your site.
