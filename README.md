# Sai Flex Printing & Digital website

Static site. Open `index.html` in a browser, or host the folder anywhere.

## Edit

1. Change text in `content.json` (phone, hours, clients, projects, reviews).
2. Run `npm install --no-save three@0.188 esbuild`, then `node build.mjs`. It rewrites `index.html`, `style.css` and `app.js`.

The home page is one 3D stage where the visitor's shop name is printed on six products. Edit `src/app.js`, `src/scene.js` or `src/style.css`, never the built files. Project pictures in `assets/` are renders from that 3D stage. Animation switches off for visitors who prefer reduced motion.

`v2/` and `v3/` keep earlier versions. `v4/` forwards to the home page.

## Before launch

- Replace the sample clients, projects and reviews with real ones.
- Confirm the rating, project count, years, address and hours.
- Add privacy policy and terms text.

Fonts: Anybody and Figtree (OFL, see `assets/anybody-LICENSE.txt` and `assets/figtree-LICENSE.txt`). Icons: Lucide (see `icons/LICENSE.txt`).

Logo files: `assets/logo.webp` (light backgrounds), `assets/logo-light.webp` (dark backgrounds), `assets/mark.webp`, `assets/icon.png`.
