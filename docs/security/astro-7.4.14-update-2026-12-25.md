# Astro 7.4.14 and semver 7.8.6 update — 2026-12-25

This update clears the remaining non-HIGH npm audit findings. The full audit, including development dependencies, reports zero findings at every severity.

| Package | Before | After | Advisory | Effect on this site |
| --- | --- | --- | --- | --- |
| astro | 7.3.3 | 7.4.14 | [GHSA-mh32-jxcr-mh9f](https://github.com/advisories/GHSA-mh32-jxcr-mh9f), fixed in 7.4.5 | Not exposed: the published site is static, so no request data reaches a template. |
| astro | 7.3.3 | 7.4.14 | [GHSA-r3h5-4585-7x3w](https://github.com/advisories/GHSA-r3h5-4585-7x3w), fixed in 7.4.7 | Not exposed: it needs on-demand rendering with `@astrojs/node`, which is not used. |
| semver | 7.8.5 | 7.8.6 | [GHSA-rfgr-cjwv-66j6](https://github.com/advisories/GHSA-rfgr-cjwv-66j6) | Not exposed: only `sharp` uses it, with fixed ranges. |

- `semver` is a normal lockfile update inside the range `sharp` declares. It needs no override.
- Astro 7.4.14 is the last 7.4 release. 7.5 adds features this site does not need, and its latest patch was four days old.
- Astro 7.4.14 requires Vite `^8.4.0`, so the reviewed Vite pin moved from 8.1.7 to 8.4.2.
- Astro 7.4.2 and later require Node 22.23.4 or later in the 22 line. The workflows request Node 22; the preceding run used 22.23.5.
- The [`svgo` override](svgo-selector-override-2026-12-25.md) stays. Astro 7.4.14 still installs `svgo` 4.1.0.

## Image boundary review

The [disabled image pipeline](disabled-image-cache-2026-10-03.md) pins the Astro version and the hashes of its two cache call sites, so both were reviewed before the hashes changed.

- `remote.js`: the logic is unchanged; only formatting differs.
- `generate.js`: transforms now come from an explicit registry instead of a global, and the service is loaded lazily. The site's service still has no `transform`, so nothing can be registered.
- Astro 7.4 accepts separate `build` and `runtime` image services. The boundary rejects that form, and a test now covers it.
- Astro 7.4 no longer reads `globalThis.astroAsset`. The `getImage` test uses the new render scope and includes a control service that must be recorded.

## Build comparison

Both builds produced 1,070 HTML files and 2,866 files in total. The HTML differs only in the hashed names of two scripts and one stylesheet, on 127 pages. The scripts differ only in minifier output. The stylesheet adds `-webkit-mask-image` and `-webkit-mask-repeat` next to the existing standard properties.
