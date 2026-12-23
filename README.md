# Sai Flex Printing & Digital website

Static site. Open `index.html` in a browser, or host the folder anywhere.

## Edit

1. Change text in `content.json` (phone, hours, clients, projects, reviews, social links).
2. Run `node build.mjs`. It rewrites `index.html`.

Styles live in `style.css`. Animation lives in `motion.css` and `motion.js`; it switches off for visitors who prefer reduced motion. The 3D printer scene is `src/printer3d.js` (build command in its first line, needs `three` and `esbuild`). `v2/` keeps the previous version of the site. Images live in `assets/`.

## Before launch

- Replace the sample clients, projects and reviews with real ones.
- Confirm the rating, project count, years, address and hours.
- Add privacy policy and terms text.

Font: Figtree (OFL, see `assets/figtree-LICENSE.txt`). Icons: Lucide (see `icons/LICENSE.txt`).

Logo files: `assets/logo.webp` (light backgrounds), `assets/logo-light.webp` (dark backgrounds), `assets/mark.webp`, `assets/icon.png`.
