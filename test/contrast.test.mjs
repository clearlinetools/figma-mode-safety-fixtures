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
