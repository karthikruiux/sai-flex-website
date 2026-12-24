# Sai Flex Printing & Digital website

Static site. Open `index.html` in a browser, or host the folder anywhere.

## Edit

1. Change text in `content.json` (phone, hours, services, photos, clients, reviews). The home page design and `v5/` both read it.
2. Run `npm install --no-save three@0.188 esbuild`, then `node build.mjs`. It rewrites `index.html`, `services.html`, `work.html`, `style.css`, `app.js` and `pages.js`. HTML that both designs share sits in `parts.mjs`.

### Add a job photo

Put two WebP files in `assets/work/`: `name.webp` (about 900 px wide) and `name-l.webp` (about 1500 px wide). Add a line to `photos` in `content.json`: file name `f`, size `w` and `h` of the small one, service id `s`, caption `t`. Sample pictures disappear once there are six photos.

The home page is one 3D stage where the visitor's shop name is printed on six products. Edit `src/app.js`, `src/scene.js` or `src/style.css`, never the built files. Project pictures in `assets/` are renders from that 3D stage. Animation switches off for visitors who prefer reduced motion.

`v2/` and `v3/` keep earlier versions. `v4/` forwards to the home page. `v5/` is a newer design: an isometric street drawn in line, then printed in colour on scroll. Edit `v5/src/`, then run `cd v5 && node build.mjs`.

## Before launch

- Replace the sample clients, pictures and reviews with real ones.
- Confirm the project count, years, email and opening days. Address, phone, rating and hours come from the Google listing (24 Dec 2026).
- Add privacy policy and terms text.

Fonts: Anybody, Figtree and Anek Telugu (OFL, see `assets/*-LICENSE.txt`). Icons: Lucide (see `icons/LICENSE.txt`).

Logo files: `assets/logo.webp` (light backgrounds), `assets/logo-light.webp` (dark backgrounds), `assets/mark.webp`, `assets/icon.png`.
