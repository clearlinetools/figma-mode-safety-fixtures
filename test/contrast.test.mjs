import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { contrastRatio, evaluateModeMatrix } from "../src/contrast.mjs";

const data = JSON.parse(
  fs.readFileSync(new URL("../fixtures/multi-mode-contrast.json", import.meta.url), "utf8")
);

test("default Light canvas passes while Dark/multi-collection modes fail WCAG 2.2 AA", () => {
  const [linkCase, threeCol, alphaCase] = data.cases.map(evaluateModeMatrix);

  assert.equal(linkCase[0].passesAA, true);
  assert.equal(linkCase[2].passesAA, false);
  assert.equal(linkCase[3].passesAA, false);

  assert.equal(threeCol[0].passesAA, true);
  assert.equal(threeCol[1].passesAA, true);
  assert.equal(threeCol[2].passesAA, true);
  assert.equal(threeCol[3].passesAA, false);

  assert.equal(alphaCase[0].passesAA, true);
  assert.equal(alphaCase[1].passesAA, false);
});

test("WCAG 2.2 black-on-white boundary equals 21:1", () => {
  assert.equal(Number(contrastRatio("#000000", "#ffffff").toFixed(2)), 21);
});

test("all ten displayed ratios and pass flags are reproducible", () => {
  const rows = data.cases.flatMap(evaluateModeMatrix);
  assert.deepEqual(rows.map(row => row.ratio), [
     5.002, 4.548, 3.026, 3.618, 8.722, 6.984, 9.838, 4.184, 7.005, 4.193
  ]);
  assert.deepEqual(rows.map(row => row.passesAA), [
    true, true, false, false, true, true, true, false, true, false
  ]);
});

test("malformed colors and translucent backdrops cannot yield misleading ratios", () => {
  for (const hex of ["#12aZ56", "zzzzzz", "##123", "#1234", "12345", "abcabcxy", 123456, null]) {
    assert.throws(() => contrastRatio(hex, "#ffffff"), /hex/);
    assert.throws(() => contrastRatio("#ffffff", hex), /hex/);
  }
  assert.throws(() => contrastRatio("#fff", "#00000066"), /opaque/);
  assert.equal(contrastRatio(" #000 ", "fff"), 21);
  assert.equal(contrastRatio("#FFFFFF00", "#123456"), 1);
});

test("a 4.500 display can still fail at full precision", () => {
  const row = {name: "boundary", fg: "#006ffb", bg: "#ffffff"};
  const [result] = evaluateModeMatrix({thresholdAA: 4.5, modes: [row]});
  assert.ok(contrastRatio(row.fg, row.bg) < 4.5);
  assert.equal(result.ratio, 4.5);
  assert.equal(result.passesAA, false);
});

test("a single token change brings the fourth sample above 4.5", () => {
  const dark = data.cases[1].modes[3];
  assert.equal(contrastRatio(dark.fg, dark.bg).toFixed(3), "4.184");
  assert.equal(contrastRatio("#fb923c", dark.bg).toFixed(3), "6.581");
});
