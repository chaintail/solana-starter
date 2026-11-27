# Chapter 2: Change the name, colours and pictures

Time: about 15 minutes.

Everything you change is in `src/config.ts` and the `public` folder. Keep the text inside **double quotes** `"like this"`.

## The text and colours

Open `src/config.ts`. Change:

- `APP.name` and `APP.shortName`: the name of your app (the short one sits under the phone icon).
- `APP.color`: the main colour, written like `#9945FF`.
- `APP.background`: the page background, written like `#0E0E14`.
- `MY_TOKEN` and `MY_NFT`: the name, symbol and description of your token and your NFT. A name can be at most 32 bytes and a symbol at most 10 bytes. Letters with marks, like `ồ`, take 2 or 3 bytes each.

Save. The page in your browser updates by itself.

If a value is wrong, `npm run build` stops with one line that names the field, for example `config.ts: MY_TOKEN.name is 35 bytes, the limit is 32. Make it shorter.`

## The pictures

All pictures must be **square PNG** files. If you have a photo or a JPG, resize and convert it for free at https://squoosh.app (choose PNG, set the width and height to the same number).

| Replace this file | Size | Used for |
|---|---|---|
| `public/icon-192.png` | 192 x 192 | App icon on your phone |
| `public/icon-512.png` | 512 x 512 | App icon, large (also used as the round "maskable" icon, so keep the picture away from the edges) |
| `public/token/logo.png` | 512 x 512 | Your token's logo |
| `public/nft/art.png` | 1000 x 1000 or smaller | Your NFT's picture |

Keep each file under 1 MB. In VS Code you can drag the new file over the old one in the file list, or use Explorer / Finder and replace the file.

If a picture is missing, not a PNG, or not square, the build stops and prints one line telling you which file.

## Save and publish

Your changes are only on your computer until you commit and push them. Then the site rebuilds and redeploys by itself (set it up in chapter 3).

**In VS Code or a terminal:**

```
git add .
git commit -m "My app"
git push
```

**In the GitHub web editor:** open your repository, press the `.` key (or change `github.com` to `github.dev` in the address), edit the file, open **Source Control**, type a message, click **Commit & Push**. To replace a picture on the website instead, open the `public` folder, click **Add file**, then **Upload files**, and commit to `main`.

Wait a minute or two, then reload your site.

You are done when the page shows your name and colour.
