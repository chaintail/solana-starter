# Phone checks (owner only)

Browser tests cannot prove these. Do them by hand on real phones. Site: https://chaintail.github.io/solana-starter/ (or your own test site). Tick each box when done.

## Android (Chrome and Phantom)

- [ ] Open the site in Chrome. Menu, **Install app**. The icon and short name show on the home screen and it opens full screen.
- [ ] Push a change. Reopen the installed app. The bar **Update ready, tap to reload** appears. Tap it. The build code at the bottom changes.
- [ ] Open the site, tap **Select Wallet**, choose **Mobile Wallet Adapter** (Phantom). Phantom opens, approve, you return connected.
- [ ] Chrome asks about local network access: allow it. Connect still works.

## iPhone

- [ ] Open the site in Safari. **Open in Phantom** is shown. On Android and laptop it is not shown.
- [ ] Tap **Open in Phantom**. The site opens in Phantom's browser. Connect works.
- [ ] Send by QR: the camera may be blocked inside Phantom. Pasting the address works.

## Devnet, whole path (phone with Phantom on Devnet)

- [ ] Wallet page: https://chaintail.github.io/solana-starter/ shows the address and SOL balance.
- [ ] Token page: create a token. Name and logo show in Phantom.
- [ ] Send page: scan a friend's QR with the real camera. Send token and 0.025 SOL.
- [ ] NFT page: mint an NFT paid with the token. Name and picture show in Phantom.

## Mainnet (small amounts only)

- [ ] Build with a Helius key in Actions Variables (`VITE_NETWORK`, `VITE_RPC_URL`). Open the site. The badge reads Mainnet.
- [ ] Swap page: a small swap, under the 0.1 SOL cap. Explorer link works. Swap back.
- [ ] Set the Variables back to devnet.

## Program chapter

- [ ] Do docs/09-your-first-program.md by hand in Solana Playground. Build, deploy, put the address in `MY_PROGRAM_ID`, mint through the program, see the badge.

## Not tested elsewhere

- [ ] Codespaces: create one, `npm ci` runs, the app opens on port 5173.
- [ ] Windows and macOS: chapter 1 from a clean computer.
- [ ] Pages failure: does GitHub send a "Run failed" email when the first run skips the deploy?
- [ ] Rename or uppercase test: an address with capital letters gives 404.
