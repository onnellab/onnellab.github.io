# ONNELLAB brand mark (2026-12-21)

The approved corporate mark is the three-color Curved Ring, replacing the OL
monogram. Its canonical transparent vector is `public/brand/mark-transparent.svg`.
Keep the perfect concentric circles, the three shared radial seam endpoints with
a smooth bowed boundary, and the exact approved palette: lilac `#B5A2DB`,
baby blue `#AFC8E8`, soft peach `#F2C0B1`. Do not draw it again from a prompt.

## Official reusable files

- `public/brand/mark-transparent.{svg,png}`: transparent canonical logo; use
  on the website and in layouts.
- `public/brand/mark-ivory.{svg,png}`: same mark on `#F6F4EF`.
- `public/brand/mark-white.{svg,png}`: same mark on `#FFFFFF`.
- All three PNGs are 1024 × 1024, suitable for channel profile images. Only
  the background changes. The remaining historical color-named paths are
  compatibility monochrome ring assets; they are **not** the primary logo.
- `public/brand/onnellab-symbol.svg`, `public/favicon.svg`, and
  `public/favicon-32x32.png`: transparent ring.
- `public/apple-touch-icon.png` and the durable
  `public/brand/ops-mark-{180,192,512}.png`: ivory ring.
  `public/ops/icon-{180,192,512}.png` are release copies; encrypted dashboard
  publication must copy from the durable brand files, never use /ops as source.
- `public/social-card.{svg,png}`: preserve the approved wordmark and typography;
  replace only its studio logo.
- `public/blog-assets/**/{social-card,workflow-diagram}.svg`: the same three
  vector paths in each footer; social PNGs render from the workflow SVGs.

## Regenerate and validate

1. `node scripts/generate-brand-assets.mjs` — regenerate site icons and
   official background variants from the approved master.
2. `npm run generate:blog-social-cards` — apply the logo idempotently and
   render PNGs from existing diagrams.
3. `npm run test:brand`, `npm run check:blog-social-cards`, and
   `python3 scripts/render-blog-workflow-localizations.py --validate-only`.
   A deliberate audited brand change must update the paired workflow manifest
   blob checksums without changing the article identities, dates or content.

App-specific icons, ONDO PAPER assets, and other product illustrations are not
ONNELLAB corporate logos; do not change them in brand updates.

All public branding uses the cache revision `20261221-curved-ring-v1`.
