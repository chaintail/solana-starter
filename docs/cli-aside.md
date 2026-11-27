# Aside: the same things from the command line

Optional. Everything the app does for you can also be done from a terminal. This page shows the Solana command line (`solana`), the token command line (`spl-token`) and the Metaplex command line (`mplx`) on **Devnet**. Each screenshot is the real output of the command shown in it (Solana CLI 4.0.2, spl-token 5.5.0, mplx 0.5.0). Your addresses and signatures will differ.

The commands use a wallet file on your computer, by default `~/.config/solana/id.json`. A wallet file holds your private key: never share it and never put it in a repository. Make a separate wallet just for this page.

## 1. Install

- Solana command line: follow https://solana.com/docs/intro/installation (the install script, then open a new terminal). It includes `solana` and `spl-token`.
- Metaplex command line: `npm install --global @metaplex-foundation/cli`, then run it as `mplx`.

## 2. Point the tool at Devnet

![terminal output](images/cli-01.png)

`solana config set --url devnet` makes every later command talk to Devnet.

## 3. Make a wallet and look at it

![terminal output](images/cli-02.png)

`solana-keygen new` writes the wallet file and prints the **recovery phrase** once (the screenshot hides the twelve words). Write them down somewhere safe. `solana address` prints the public address, the one you can share.

## 4. SOL balance and getting some

![terminal output](images/cli-03.png)

On Devnet get SOL from https://faucet.solana.com (paste your address) or ask the organiser. The `solana airdrop` command does not work on the public Devnet server.

## 5. Make your own token with `spl-token`

![terminal output](images/cli-04.png)

`spl-token create-token` makes the mint (your token's ID) and makes you its mint authority. The decimals say how many pieces one token can be split into: this app uses 6.

![terminal output](images/cli-05.png)

`create-account` makes your token account (the place in your wallet that holds this token), and `mint` creates tokens into it.

![terminal output](images/cli-06.png)

`spl-token balance` shows how many you hold. `spl-token display` shows the token itself: a supply, decimals and authorities, and no name.

### Why this token has no name and no logo

The command above makes a token with only a number: no name, no symbol and no picture. Wallets show such a token as "Unknown token". A name and a picture live in a separate account called **metadata** that belongs to the Token Metadata program, and plain `spl-token` cannot create it. The app does it for you in chapter 5 (it creates the mint and the metadata in one transaction). From the command line use `mplx`.

## 6. Add the name and logo with `mplx`

![terminal output](images/cli-07.png)

`mplx toolbox token create` does what the app does in chapter 5: one command makes the token, its name and symbol, and mints the supply. It stores the small JSON file that describes your token with its default storage provider; add `--image` with a picture file to give the token a logo. The app stores that JSON and your logo on your GitHub Pages address instead, which is why chapter 2 asks for square pictures.

`--mint-amount` counts the smallest unit, so with 6 decimals `1000000000` means 1,000 tokens. With `1000` you get 0.001 tokens.

## What the app does that the command line does not

The app also shows your balance, builds the transfer QR codes, and explains errors in plain words. Use the command line when you want to script something or see exactly what is sent.
