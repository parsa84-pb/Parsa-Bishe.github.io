# Parsa Bishe — Personal Engineering Portfolio

Static bilingual (English + Persian) portfolio built with **Astro**, **TypeScript**, and **Tailwind CSS**, hosted on **GitHub Pages** (`parsa84-pb.github.io`) with automated daily GitHub repository syncing.

## Local Development

```bash
npm install
npm run sync   # Fetch latest @parsa84-pb repos into src/data/github-snapshot.json
npm run dev    # Start local dev server
npm run build  # Build static output to ./dist
```

## Portrait Image Replacement

To replace the portrait image, run `scripts/prepare_portrait.py` on a new source photo or overwrite `public/images/portrait.webp` and `public/images/portrait.jpg`.

## Switching to a Custom Domain Later

1. Update `SITE_URL` in `astro.config.mjs` and `siteUrl` in `src/data/site-config.ts` (plus `public/robots.txt`).
2. Add `public/CNAME` containing your domain (e.g., `parsabishe.ir`).
3. Configure DNS `A` / `CNAME` records pointing to GitHub Pages and enable **Enforce HTTPS** in repository Settings → Pages.
