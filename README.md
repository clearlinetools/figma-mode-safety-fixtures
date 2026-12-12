# Contrast fixtures for design tokens

Ten text and surface pairs across three examples. Compare a design-system change in the [free browser matrix](https://clearlinetools.github.io/contrast-matrix.html#layers) or run the same cases in Node.js. Each case starts with normal text that meets the WCAG 2.2 AA contrast threshold in Light. Four of the ten pairs fall below it in other modes.

## Reproduce a hidden regression

1. Open [Theme × Brand × Surface](https://clearlinetools.github.io/contrast-matrix.html#layers). The example covers four sample combinations.
2. In Dark / B / Raised, orange text (`#EA580C`) on charcoal (`#27272A`) gives **4.184:1**. Normal text needs **4.5:1**.
3. Replace just that foreground with `#FB923C`. The ratio rises to **6.581:1**. Check the other surfaces where the token is used before changing a shared value.

| Case | What to test | Normal-text failures |
| --- | --- | --- |
| [Blue links](https://clearlinetools.github.io/contrast-matrix.html#link) | Keep one foreground as the surface gets darker | 2 of 4 |
| [Theme × Brand × Surface](https://clearlinetools.github.io/contrast-matrix.html#layers) | A specific combination breaks while the rest pass | 1 of 4 |
| [Translucent text](https://clearlinetools.github.io/contrast-matrix.html#alpha) | Composite the text onto its background before comparing luminance | 1 of 2 |

[Read the JSON inputs](fixtures/multi-mode-contrast.json) · [Download the expected results as CSV](https://clearlinetools.github.io/contrast-examples.csv)

## Try the design variables

[Two practice sets](modes/README.md) include five JSON files. Switch a light surface to dark or compare the same card radius in Light, Dark and Compact. The examples use local variables in new collections, and the worksheets also work without a Figma file.

## Run locally

Use Node.js 18 or later from the repository root. No installation, Figma account or network access is needed after you download the repository.

```sh
node --test
node --input-type=module - <<'JS'
import { readFileSync } from "node:fs";
import { evaluateModeMatrix } from "./src/contrast.mjs";
const { cases } = JSON.parse(readFileSync("fixtures/multi-mode-contrast.json", "utf8"));
const failures = cases.flatMap(evaluateModeMatrix).filter(row => !row.passesAA);
console.table(failures);
JS
```

The tests pass when the four intentional failures are found and the example ratios match. To check another pair, provide resolved sRGB values as three or six hex digits. A foreground can also use eight digits with alpha last. The backdrop must be opaque. The [calculation](src/contrast.mjs) models flat colors with foreground alpha over one background.

## Interpreting a result

Use `passesAA` for the decision. The ratio is rounded for display only. For example, `#006FFB` on white displays **4.500:1**, but the actual ratio is about 4.499888. It fails the normal-text threshold. You can try this edge case in the browser by entering those colors.

These examples check color pairs. An accessibility review also needs to consider actual text size and weight, exceptions, gradients and overlapping content. See [W3C’s guidance on contrast minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html).

MIT License · Clearline Tools
