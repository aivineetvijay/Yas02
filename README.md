# Yas Clinic — Homepage

A static homepage: plain HTML, CSS and JavaScript. No build step, no framework.

```
index.html              the page
assets/css/styles.css   all styles, incl. scroll animations
assets/js/main.js       menu, "How can we care for you?" explorer, interactive line pattern
assets/img/             photos and logos
vercel.json             Vercel settings (clean URLs, caching for /assets)
```

## Run it locally

Open `index.html` in a browser, or serve the folder:

```bash
npm run dev        # http://localhost:3000  (uses npx serve)
```

## Put it on GitHub

```bash
git init
git add .
git commit -m "Yas Clinic homepage"
git branch -M main
git remote add origin https://github.com/<your-org>/yas-clinic-website.git
git push -u origin main
```

## Deploy on Vercel

1. In Vercel, choose **Add New → Project** and import the GitHub repository.
2. Framework preset: **Other**. Leave Build Command and Output Directory empty (the folder is served as-is).
3. Click **Deploy**. Every push to `main` redeploys automatically; pull requests get preview URLs.

Or from the command line: `npx vercel` (preview) and `npx vercel --prod`.

## Editing notes

- **Text and links**: edit `index.html`. All `href="#"` links are placeholders: point them at the real pages (Find a Doctor, Specialties, Health Library, International Patients, booking, etc.).
- **Care explorer**: the six items are in `index.html` (the list) *and* in the `CARE` array in section 2 of `assets/js/main.js` (the summary card). Keep both in step.
- **Moving lines**: any `<div class="line-pattern" data-effect="magnet|lean|part|wave" data-tone="light|dark|photo" data-count="40" data-fade="left|right|none">` inside a positioned box becomes an interactive line pattern.
- **Scroll animations** use CSS scroll-driven animations (`animation-timeline`). Browsers without support show the finished layout; visitors with "reduce motion" on see no animation.
- **Fonts**: the brand faces (Myriad Pro, Frutiger LT Std, GE SS) are licensed and not included. Add your web-font files and `@font-face` rules at the top of `styles.css`; until then the page falls back to Tahoma.
- **Images**: photos come from the YCKC brochure and the supplied Dalma Mall photo. Replace files in `assets/img/` with production versions (same names) and confirm usage rights before going live.
