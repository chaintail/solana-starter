# Contract changes

- WP-A (app shell): the pages need these to render, so WP-A implemented them early. WP-B may rewrite them, keeping the signatures:
  - `src/solana/network.ts`: everything in it.
  - `src/solana/token.ts`: `getMyTokenMint`, `rememberMyTokenMint`.
  - `src/solana/nft.ts`: `getShopAddress`.
  - `src/solana/send.ts`: `makePayLink`.
- New shared files (not chain code): `src/configCheck.ts` (config rules, used by the build plugin and the forms), `src/useAsync.ts`.
- `window.__installPrompt` is captured by an inline script in `index.html` (earlier than `main.tsx`), so a `beforeinstallprompt` event sent after DOMContentLoaded is caught.
- Icons: `public/icon-192.png` and `public/icon-512.png` (no `icon.png`, no sharp, no assets generator).

- WP-B (chain features):
  - `src/solana/umi.ts`: `getUmi(wallet?)` (no wallet = read-only umi). New exports `sendTx(umi, builder, units, opts)` (adds `setComputeUnitLimit`, plus `setComputeUnitPrice` on mainnet, signs with the wallet, calls `onSigned`, sends through `RPC_URL`, confirms) and `skipClientChecks()` (true only when the build has `VITE_E2E=1` and `window.__e2eSkipClientChecks` is true; production builds drop it). WP-C: use `skipClientChecks()` in `program.ts` for the ch 9 tests 5 and 6.
  - `src/solana/token.ts`: new export `readImage(uri)` (fetches the metadata JSON, returns its `image` or null).
  - `src/solana/send.ts`: new export `FRIEND_SOL = 0.025`.
  - `src/solana/nft.ts`: `mintNftWithoutPaying` is implemented (both cheats), so WP-C does not need to send it.
  - `src/solana/errors.ts`: the Anchor rows match on the failing program not being System or Token, plus the Anchor log `Error Code: <Name>. Error Number: <n>.` (6000 or NotEnoughTokens, 3012, 2012). Works with any shop program id.
  - `src/pages/SendPage.tsx`: shows the `toBaseUnits` error ("Too many decimal places", "Not a number") under the amount and disables Send (ch 6 test 5).
  - Test kit: `scripts/serve-app.ts` builds with `VITE_E2E=1`.

- WP-C (advanced chapters) asks WP-B for these in `src/solana/errors.ts` (WP-B owns the file):
  - `OWN_ERRORS` should also match `You don't have any` (thrown by `mintNftWithProgram` before sending when the token account does not exist). Without it that message becomes "Something went wrong".
  - Anchor errors arrive from `@anchor-lang/core` as `AnchorError` / `SendTransactionError` with the program logs in `logs` and the text `Error Code: NotEnoughTokens. Error Number: 6000` (also `AccountNotInitialized` 3012, `ConstraintAddress` 2012 in the same log line). The current matching already handles these.
- WP-C: the verified badge must read `creators[0]` (shop address, `verified: true`), never `updateAuthority`. A wallet can name the shop as update authority at creation without signing (cheat-forge), so update authority proves nothing.
- WP-C, `nft.ts`: `mintNftWithoutPaying({ pretendShop: true })` now sets only `creators: [{ address: shop, verified: false }]`. Naming the shop as `updateAuthority` without its signature is refused by Token Metadata `createV1` ("Update Authority needs to be signer", custom program error 0x8, observed on devnet 2026-11-28), so the plan's section 9.2 claim that this works is wrong. The resulting NFT has update authority = the wallet and an unverified shop creator; the badge still reads the verified creator.
- WP-B: `explainError` falls back to the failing program's last `Program log:` line ("The network refused this transaction: Name too long") when no `Error Message:` line exists.
- WP-B: React ignores clicks on a button whose `disabled` prop is true, so specs that set `b.disabled = false` in the DOM never reach `onClick` (ch 6 fixed by setting `__e2eSkipClientChecks` first and typing again; SendPage then skips its too-much guard). ch 9 checks 5 and 6 use the same DOM trick.
- WP-B, `vite.config.ts`: the `anchor` chunk group now has `includeDependenciesRecursively: false`. With rolldown's default (true) it pulled web3.js and other shared modules into `anchor-*.js` once `program.ts` imported Anchor, so the entry imported a 470 KB chunk that the precache skips (check-chunks FAIL). Now first load is one file and check-chunks passes.

- Kit upgrade (branch `kit-upgrade`): the app no longer uses `@solana/web3.js`, the wallet adapter, Umi or `@anchor-lang/core`.
  - `src/solana/umi.ts` is now `src/solana/client.ts`: `client` (Kit client: `client.rpc` that retries HTTP 429 up to 4 times, `client.rpcSubscriptions`, `client.wallet` from `@solana/kit-plugin-wallet`), `type AppWallet = TransactionSigner`, `sendTx(wallet, instructions, opts)` (version 0 transaction, compute unit limit from a simulation, `setComputeUnitPrice` on mainnet, `onSigned` after the wallet signs, sends and confirms through `RPC_URL`), `skipClientChecks()` unchanged. The hand-measured `*_CU` constants are gone.
  - Every chain function takes `wallet: AppWallet` (a Kit signer; `wallet.address` is the address). Pages get it from `useMyWallet()` (`src/useMyWallet.ts`, returns the signer itself or null; pass `wallet`, read `wallet.address`).
  - `getShopAddress()` is async (Kit's `getProgramDerivedAddress`).
  - `src/program/client/` is generated by Codama from `src/program/nft_shop.json` (kit repo `scripts/gen-program-client.ts`). `program.ts` builds the instruction with `getMintNftInstructionAsync` and sends it with `sendTx`.
  - `src/components/ConnectButton.tsx` replaces `WalletMultiButton` (label "Select Wallet", test id `wallet-button`; the wallet list shows each Wallet Standard wallet by name). The wallet plugin remembers the wallet in localStorage `kit-wallet` = `<wallet name>:<address>`.
  - `src/solana/mobileWallet.ts` registers the Android Mobile Wallet Adapter (Wallet Standard), loaded only on Android.
  - `errors.ts` reads Kit `SolanaError` codes (`context.__code`), `context.logs`, `context.statusCode` and the `.cause` chain. `vite.config.ts` `kitErrorText` keeps the plain-English messages of `@solana/errors` and `@wallet-standard/errors` in production builds (about +31 KB), so "Details" is readable on the live site.
  - `vite.config.ts`: `define` fills `process.env.NODE_ENV` (the generated client reads it) and turns any other `process.env.X` into `undefined` instead of a ReferenceError (the old `declare const process` in vite-env.d.ts is gone; Kit's types already bring Node's); `resolve.alias` sends the CommonJS Metaplex client's `require()` of Kit, program-client-core and the token client to the same ES modules, so Kit is bundled once.
  - `package.json` `overrides` (with a `"//"` note): the Metaplex Kit client 0.0.3 declares Kit 6.x; it is given the app's 8.6.0 so there is one Kit. Test token and NFT creation after any Kit or Metaplex bump.
  - Precache: `mobileWallet-*.js` is precached again (an installed Android PWA kept the old entry, whose lazy chunk 404s after a redeploy); `main.tsx` catches a failed load.
  - `NeedWallet` says "This wallet cannot sign on <network>" when a wallet is connected but has no signer; swap says "This wallet cannot sign here." for a wallet without signTransaction.
