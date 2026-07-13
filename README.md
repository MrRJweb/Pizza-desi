# 🔥 Pizza Desi — Tandoor Futurism

Award-style single-page site for **Pizza Desi**, Montréal's Indian-fusion pizza brand
(Est. 2020 · 4.5★ · 990+ Google reviews · 3 locations).

Built as a **zero-build-step static site**: plain `index.html` + a prebuilt `assets/app.js`
(React 18 from CDN). It deploys to GitHub Pages exactly as-is — no npm, no bundler, no CI build.

---

## 🚀 Deploy to GitHub Pages (2 minutes)

1. Create a new GitHub repository and push this folder:
   ```bash
   git init
   git add -A
   git commit -m "Pizza Desi site"
   git branch -M main
   git remote add origin https://github.com/<you>/<repo>.git
   git push -u origin main
   ```
2. In the repo: **Settings → Pages → Source → "GitHub Actions"**.
   The included workflow (`.github/workflows/deploy.yml`) deploys automatically on every push to `main`.

   *Alternative (no Actions):* choose **"Deploy from a branch"** → `main` / root. Works identically —
   the site is fully static and path-relative, so it runs fine at `https://<you>.github.io/<repo>/`.

3. Done. Your site is live at the URL shown in Settings → Pages.

### Preview locally
```bash
npm run serve        # python3 -m http.server 8080
# → http://localhost:8080
```
(Any static server works. Opening `index.html` via `file://` also works in most browsers.)

---

## ✏️ Editing content

Everything editable lives at the **top of `src/pizza-desi.jsx`** in the DATA LAYER:

| Object      | What it controls                                              |
|-------------|---------------------------------------------------------------|
| `BRAND`     | Name, tagline, rating, review count, links                    |
| `PROMO`     | The DIPIT26 free-dip promotion                                 |
| `LOCATIONS` | Addresses, phone numbers, opening hours (drives the live badge)|
| `MENU`      | Every item: prices per size, spice level, veg flag, category   |
| `REVIEWS`   | Testimonial carousel                                           |
| `IMAGES`    | Every photo on the site (see below)                            |
| `TAXES` / `DELIVERY_FEE` | Cart math                                        |

Items marked `[editable]` in the source use plausible placeholder prices — swap in real ones.

After editing the source, rebuild `assets/app.js`:
```bash
npm install     # one-time: installs TypeScript (the only dev dependency)
npm run build   # compiles src/pizza-desi.jsx → assets/app.js
```
Commit and push — Pages redeploys automatically.

---

## 🖼 Images

Photos are hotlinked from **Unsplash** (free license, no attribution required) via the
central `IMAGES` object in `src/pizza-desi.jsx` — hero pizza, every menu card, the lassi
and wings panels, the About page, all three location cards, cart thumbnails, and the
Instagram strip.

**Fail-safe by design:** every photo sits on top of an art-directed SVG composition and
silently removes itself on load failure, so a dead URL can never produce a broken image.

**For production, use your own photography:**
1. Drop files into `assets/img/` (e.g. `assets/img/butter-chicken.jpg`).
2. Point the `IMAGES` entries at them: `"butter-chicken": "assets/img/butter-chicken.jpg"`.
3. `npm run build`, commit, push.

Recommended sizes: menu/dish ≈ 900px wide, hero ≈ 1080×1080 (it's cropped to a circle),
panels/locations ≈ 1000–1100px wide.

---

## 🗂 Structure

```
├── index.html                  # production shell: SEO, OG, JSON-LD, CDN scripts, loader
├── assets/app.js               # prebuilt app (generated — don't edit by hand)
├── src/pizza-desi.jsx          # ✏️ THE source of truth (data + components + styles)
├── scripts/build.mjs           # jsx → app.js compiler (TypeScript API, no bundler)
├── .github/workflows/deploy.yml# auto-deploy to GitHub Pages
├── .nojekyll                   # tells Pages to serve files verbatim
└── package.json                # `build` + `serve` scripts
```

## 🧰 Tech notes

- React 18 + lucide-react are pinned UMD builds from unpkg. If the icon CDN ever fails,
  the app degrades to simple fallback glyphs instead of crashing.
- All motion respects `prefers-reduced-motion`. WCAG-minded: focus states, aria labels,
  keyboard-navigable carousel/drawer, skip link.
- The cart, promo validation (DIPIT26 → free dip, pickup-only, needs a large pizza),
  Québec GST/QST math, and checkout are fully client-side (demo checkout — no payment).
- Google Maps: cards link out via "Get directions". To embed live maps, add an
  `<iframe>` per location in the `Locations` component with your Maps Embed API key.

## 📄 Licenses

- Code: yours to use for Pizza Desi.
- Icons: [Lucide](https://lucide.dev) (ISC).
- Hero & Paneer Tikka pizza: custom AI-generated image (Higgsfield / Nano Banana, made for Pizza Desi),
  hotlinked from Higgsfield's CDN. For permanence, download it into `assets/img/hero-paneer.png`
  and point `IMAGES.hero[0]` there (verified stock fallbacks kick in automatically if it's ever unavailable).
- Photos: [Unsplash license](https://unsplash.com/license); brand logo & pizza photo from pizzadesi.ca;
  Rasmalai photo: Shaharbano, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0),
  via Wikimedia Commons. Replace with owned photography for the real launch.
