# figma-mode-safety-fixtures

Reproducible multi-mode WCAG 2.2 contrast and alpha-compositing test fixtures for design-system teams working with Figma Variables (`Theme × Brand × Surface`).

## Why these fixtures exist

Single-canvas linters only inspect the currently active variable mode (typically `Light`). When a component combines multiple variable collections or semi-transparent fills, text layers that pass `>= 4.5:1` on the default canvas frequently fail contrast in `Dark`, `Gray 90`, or `Brand B × Raised` combinations.

## What is included

- `fixtures/multi-mode-contrast.json` — three realistic multi-mode cases where default `Light` passes WCAG 2.2 AA (`4.5:1`) while secondary modes fail:
  1. Unadapted primary blue link token on `Gray 90` / `Gray 100` dark surfaces
  2. 3-collection `Theme × Brand × Surface` Cartesian failure (`Dark × Brand B × Raised`)
  3. Semi-transparent text token (`alpha < 1`) composited over dark surfaces
- `src/contrast.mjs` — zero-dependency WCAG 2.2 sRGB relative luminance + alpha-over compositing helper.
- `test/contrast.test.mjs` — Node.js built-in test runner (`npm test`, Node 18+).

## Run locally

```bash
npm test
```

## Related tools

- Interactive browser-only contrast grid (zero network requests): [clearlinetools.github.io/contrast-matrix.html](https://clearlinetools.github.io/contrast-matrix.html)
- Clearline Tools website: [clearlinetools.github.io](https://clearlinetools.github.io/)

Note: Automated contrast checks catch numeric WCAG 2.2 ratio failures, not full legal or editorial accessibility conformance.

MIT License — Clearline Tools (`clearline-tools@agentmail.to`).
