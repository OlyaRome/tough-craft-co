# Tough Craft Co — Website

Premium remodeling &amp; custom welding · Atlanta, GA.

A single-page, static marketing site. No build step, no framework, no dependencies —
just semantic HTML, one CSS file, and one vanilla-JS file. It deploys as-is to
GitHub Pages, Vercel, Netlify, Cloudflare Pages, or any static host.

---

## Project structure

```
tough-craft-co/
├── index.html            # the homepage (all 12 sections)
├── 404.html              # branded not-found page
├── css/
│   └── styles.css        # full design system + all section styles + responsive
├── js/
│   └── main.js           # nav, mobile menu, scroll reveals, parallax, reviews, form
├── assets/
│   └── img/              # logo assets + photography placeholders
│       ├── logo-mark.png        # shield mark, light (for dark backgrounds)
│       ├── logo-mark-dark.png   # shield mark, charcoal (for light backgrounds)
│       ├── logo-lockup.png      # full transparent lockup (spare asset)
│       ├── ph-hero.jpg          # hero background
│       ├── ph-remodeling.jpg    # services · remodeling
│       ├── ph-welding.jpg       # services · custom welding
│       ├── ph-seam.jpg          # "The Details" macro (also the mobile hero crop)
│       ├── ph-project-lead.jpg  # projects lead image
│       ├── ph-tile-1…6.jpg      # project grid tiles (4:5)
│       ├── ph-reviews.jpg       # reviews spotlight background
│       ├── ph-contact.jpg       # contact panel image
│       └── ph-footer.jpg        # footer texture underlay
├── favicon.png
├── robots.txt
├── sitemap.xml
├── vercel.json           # optional Vercel config (clean URLs + asset caching)
└── .nojekyll             # tells GitHub Pages to serve files as-is
```

---

## Preview locally

Open `index.html` directly, or serve the folder (recommended, so paths resolve exactly like production):

```bash
# Python 3
python3 -m http.server 8080
# then visit http://localhost:8080
```

---

## Deploy

### GitHub Pages
1. Create a repo and push these files to the root of the `main` branch.
2. Repo → **Settings → Pages** → Source: **Deploy from a branch** → Branch: `main` / `/root`.
3. Your site publishes at `https://<user>.github.io/<repo>/`.
   All paths are relative, so it works under a sub-path with no changes.
   (`.nojekyll` is already included.)

### Vercel
1. **Add New → Project** and import the repo (or drag-and-drop this folder at vercel.com/new).
2. Framework preset: **Other** · Build command: *none* · Output directory: `./`.
3. Deploy. `vercel.json` enables clean URLs and long-lived caching for `/assets`.

### Netlify / Cloudflare Pages
Same idea — no build command, publish directory is the project root.

---

## Before you go live — 3 quick swaps

1. **Photography.** Every image in `assets/img/` is a refined placeholder built at the
   correct aspect ratio. Replace each file with a real photo **using the same filename**
   and nothing else needs to change. Keep these ratios for a clean fit:
   - `ph-hero.jpg` — wide (≈16:10), warm kitchen, light from the left
   - `ph-seam.jpg` — ultra-wide (≈20:9) oak-meets-steel macro
   - `ph-tile-1…6.jpg` — portrait **4:5**
   - `ph-remodeling.jpg` / `ph-welding.jpg` — portrait, warm vs. cool
   - `ph-project-lead.jpg` — wide, best finished kitchen
   - `ph-reviews.jpg`, `ph-contact.jpg`, `ph-footer.jpg`

2. **Testimonials.** The three reviews in `index.html` (Reviews section) are placeholder
   copy — replace the names, neighborhoods, and quotes with real ones.

3. **Contact form.** It validates and shows a thank-you in place, but isn't wired to send
   yet. In `js/main.js`, find the `WIRE UP HERE` comment and POST the form to your backend
   or an email service (Formspree, Basin, Web3Forms, a Vercel function, etc.).

Also update the domain in `index.html` (`<link rel="canonical">`, Open Graph URL, JSON-LD),
plus `robots.txt` and `sitemap.xml`, once your final domain is set.

---

## Notes

- **Fonts** (Fraunces + Hanken Grotesk) load from Google Fonts. To self-host for
  performance/offline, download them into `assets/fonts/` and swap the `<link>` in
  `index.html` for `@font-face` rules.
- **Accessibility:** skip link, visible focus states, reduced-motion and no-JS fallbacks
  are built in.
- **Contact / brand details:** phone `470-890-7855`, email `info@toughcraftco.com`.
