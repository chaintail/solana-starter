# Contract changes

- WP-A (app shell): the pages need these to render, so WP-A implemented them early. WP-B may rewrite them, keeping the signatures:
  - `src/solana/network.ts`: everything in it.
  - `src/solana/token.ts`: `getMyTokenMint`, `rememberMyTokenMint`.
  - `src/solana/nft.ts`: `getShopAddress`.
  - `src/solana/send.ts`: `makePayLink`.
- New shared files (not chain code): `src/configCheck.ts` (config rules, used by the build plugin and the forms), `src/useAsync.ts`.
- `window.__installPrompt` is captured by an inline script in `index.html` (earlier than `main.tsx`), so a `beforeinstallprompt` event sent after DOMContentLoaded is caught.
- Icons: `public/icon-192.png` and `public/icon-512.png` (no `icon.png`, no sharp, no assets generator).
