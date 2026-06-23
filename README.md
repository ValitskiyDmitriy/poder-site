# PODER.GG

Astro rebuild of the PODER landing page, ported 1:1 from the original Webflow design, with multi-language routing built in. Skeleton meant to be continued in Claude Code.

## Run

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output -> dist/
npm run preview  # serve the built site locally
```

## Structure

```
public/assets/          all SVGs (logos, social icons, characters)
src/
  layouts/Base.astro    <html> head, fonts, meta, hreflang slot
  components/Hero.astro  the monitor composition
  styles/global.css     design ported from Webflow (palette, frame, breakpoints)
  i18n/ui.ts            translation strings + shared data (single source of truth)
  pages/
    index.astro         pt-BR  -> /
    en/index.astro      en     -> /en
    es/index.astro      es     -> /es
    zh-TW/index.astro   zh-TW  -> /zh-TW
astro.config.mjs        native i18n routing
preview.html            standalone full-page preview (CDN assets, no build needed)
```

## i18n

Routing is Astro native (`astro.config.mjs`): `pt-BR` is the default at `/`, the rest are prefixed. All copy lives in `src/i18n/ui.ts`. The `en` / `es` / `zh-TW` strings are working translations, replace them with your finalized localization. To add a locale: add it to `locales` in the config, add a block to `ui`, and drop in a 4-line page that renders `<Hero lang="..." />`.

Strings use `set:html` so the `<br>` line breaks from the original render correctly.

## Notes / things to finish

- Hero background (`back01.svg`) still points at the Webflow CDN inside `global.css`. Download it into `public/assets/` and swap the URL to self-host fully.
- Fonts load from Google Fonts. For zero external requests, self-host with `@fontsource/big-shoulders` and `@fontsource/ibm-plex-sans`.
- The layout is the original's vw-based responsive system (breakpoints 1920 / 1280 / 991 / 767 / 479). It scales by viewport width, same as Webflow.
- Class names from the Webflow export are kept on the structural elements so the ported CSS stays a faithful match; rename freely once you are confident in the result.
- Press kit: add `src/pages/press/index.astro` (and per-locale variants) as the next page. Factsheet sidebar, descriptions, screenshots, trailer, logos, studio info, press contact.

## Deploy

Static output, any host works. Git-based, pick one:

**Cloudflare Pages** — connect the repo, framework preset Astro, build `npm run build`, output `dist`.

**Vercel** — `npm i -g vercel && vercel` (auto-detects Astro), or connect the repo.

**Netlify** — build `npm run build`, publish `dist`.
