# Two hands-on variable mode examples

Use a **blank practice file** and **two new collections**. Import each folder separately. These are DTCG JSON tokens for local variables. You create the sample layers yourself. No plugin is required.

If your plan or seat does not support multiple modes, try the [editable text contrast example](https://clearlinetools.github.io/contrast-matrix.html#alpha) and the [radius worksheet](https://clearlinetools.github.io/variable-swap-example.csv) in a browser or spreadsheet.

## Load the tokens

1. [Download the repository](https://github.com/clearlinetools/figma-mode-safety-fixtures/archive/refs/heads/main.zip) and unzip it. Find the `modes` directory.
2. In Figma Design, open Variables and create a new collection named **Theme**. Drag both JSON files from `modes/Theme` into that collection together.
3. Check that you have the four color variables below. Identify the Light mode by its white surfaces. Rename the modes if needed.
4. For the radius example, repeat with a new **Layout** collection and all three files in `modes/Layout`. Check the values against the table below. If your file allows only two modes, try Light and Dark together.

Each file describes one mode. Importing both folders in a single batch would mix unrelated variable names. See [Figma’s import and mode requirements](https://help.figma.com/hc/en-us/articles/15343816063383-Modes-for-variables/). The JSON structure and values have automated tests. Import in the Figma editor has not been verified.

## Check a text layer in two themes

Create two separate frames, each with one solid background fill and one line of 16 px regular text. Keep the layer opacity at 100%. Bind the text fill and frame fill to the corresponding variables. Switch the **Theme** mode on each frame.

| Text fill | Frame fill | Light | Dark |
| --- | --- | --- | --- |
| Text/Link | Surface/Link | 5.002 · pass | 3.026 · fail |
| Text/Muted | Surface/Muted | 7.005 · pass | 4.193 · fail |

The threshold here is 4.5:1 for normal text. For the second row the foreground variable already includes alpha. Applying a second opacity would change the result. The ratios use the original sRGB and alpha values, with three decimals for display.

## Decide whether to change a radius binding

Create two rectangles. Bind the corner radius of the first to **Radius/Before** and the second to **Radius/After**. Compare the pair in each Layout mode.

| Mode | Before | After | Difference |
| --- | ---: | ---: | ---: |
| Light | 8 px | 8 px | 0 px |
| Dark | 8 px | 4 px | −4 px |
| Compact | 2 px | 3 px | +1 px |

Both match in Light. If the intended shape must remain the same in all modes, keep the original binding. A single Light screenshot would miss two changes.
