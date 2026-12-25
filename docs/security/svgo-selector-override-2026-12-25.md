# Temporary SVGO selector dependency override — 2026-12-25

`package.json` pins three packages, only below `svgo`: `css-select` 7.0.0, `css-what` 8.1.0 and `domutils` 4.1.2.

## Why

- The audit gate failed on `astro 7.3.3 → svgo 4.1.0 → css-select 6.0.0 → domutils 3.2.2` ([GHSA-42h4-gpjh-8xhf](https://github.com/advisories/GHSA-42h4-gpjh-8xhf), HIGH). The fix starts at `domutils` 4.1.0; 3.x has no patched release.
- Updating Astro does not help. Astro 7.5.3, the latest release on this date, still resolves to `svgo` 4.1.0 and the same vulnerable packages.
- These versions are outside the ranges `svgo` 4.1.0 declares. [SVGO PR 2357](https://github.com/svg/svgo/pull/2357) proposes the same `css-select` and `css-what` upgrade but is not released.
- The new packages require Node 20.19 or later. The workflows use Node 22.

This site does not call SVGO: no `svgoOptimizer` is configured, and every built SVG is byte-identical to a repository source file. Builds before and after the override produced identical files.

## When to remove it

Remove the `svgo` override when an `svgo` release accepts `css-select` 7 and `css-what` 8.1 or later. Update `svgo` in the lockfile at the same time, then run `npm run audit:security` and compare the build output again.
