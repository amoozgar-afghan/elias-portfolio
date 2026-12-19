# Elias – Portfolio

One-page portfolio built with React, TypeScript and Vite, hosted free on GitHub Pages.

## Edit the content

All text, prices, projects and links are in **`src/data.ts`**. Search for `TODO` and fill in:

- your Upwork, Fiverr, LinkedIn and GitHub URLs
- a line about the Hareer Media project
- screenshots: put images in `public/projects/` and set `image: 'projects/name.png'`
- your photo: put it in `public/` and set `photo: 'photo.jpg'`

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # preview the build
```

## Deploy to GitHub Pages

### Option A – automatic (recommended)

GitHub builds and publishes the site every time you push to `main`.

1. Create a new repository on GitHub.
   - Name it `<your-username>.github.io` → site at `https://<your-username>.github.io/`
   - Or any name, e.g. `portfolio` → site at `https://<your-username>.github.io/portfolio/`
2. Push this folder:
   ```bash
   git init
   git add .
   git commit -m "Portfolio site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Open the **Actions** tab, wait for "Deploy to GitHub Pages" to finish (about 1 minute). The link appears there.

After that, edit `src/data.ts`, commit, push, and the site updates by itself.

### Option B – build on your computer and upload the build

```bash
npm run deploy
```

This builds the site and pushes `dist/` to a `gh-pages` branch. Then on GitHub set
**Settings → Pages → Source: Deploy from a branch → `gh-pages` / root**.

## Notes

- `vite.config.ts` uses `base: './'`, so the same build works for both repo name styles.
- Adding a custom domain later: Settings → Pages → Custom domain, and add a `public/CNAME` file with the domain.
