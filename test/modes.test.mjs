import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { contrastRatio } from "../src/contrast.mjs";

function collection(name, names) {
  const dir = new URL("../modes/" + name + "/", import.meta.url);
  assert.deepEqual(readdirSync(dir).sort(), names.map(n => n + ".json").sort());
  return names.map(n => JSON.parse(readFileSync(new URL(n + ".json", dir), "utf8")));
}

test("layout files define the same two dimensions in pixels", () => {
  const grid = collection("Layout", ["Light", "Dark", "Compact"]).map(mode => {
    assert.deepEqual(Object.keys(mode), ["Radius"]);
    assert.deepEqual(Object.keys(mode.Radius), ["Before", "After"]);
    return Object.values(mode.Radius).map(token => {
      assert.equal(token.$type, "dimension");
      assert.equal(token.$value.unit, "px");
      return token.$value.value;
    });
  });
  assert.deepEqual(grid, [[8, 8], [8, 4], [2, 3]]);
});

function hex(token) {
  assert.equal(token.$type, "color");
  const {colorSpace, components, alpha, hex} = token.$value;
  assert.equal(colorSpace, "srgb");
  assert.equal(components.length, 3);
  const bytes = [...components, alpha].map(v => {
    assert.ok(Number.isFinite(v) && v >= 0 && v <= 1);
    const code = Math.round(v * 255);
    assert.equal(code / 255, v);
    return code.toString(16).padStart(2, "0");
  });
  const opaque = "#" + bytes.slice(0, 3).join("");
  assert.equal(opaque, hex.toLowerCase());
  return opaque + (alpha === 1 ? "" : bytes[3]);
}

test("theme files preserve all four text and surface pairs, including alpha", () => {
  const {cases} = JSON.parse(readFileSync(new URL("../fixtures/multi-mode-contrast.json", import.meta.url)));
  const themes = collection("Theme", ["Light", "Dark"]);
  const results = themes.map((mode, i) => {
    assert.deepEqual(Object.keys(mode), ["Text", "Surface"]);
    for (const group of Object.values(mode)) assert.deepEqual(Object.keys(group), ["Link", "Muted"]);
    return ["Link", "Muted"].map((name, j) => {
      const pair = j ? cases[2].modes[i] : cases[0].modes[i * 2];
      const fg = hex(mode.Text[name]);
      const bg = hex(mode.Surface[name]);
      assert.deepEqual([fg, bg], [pair.fg, pair.bg]);
      return contrastRatio(fg, bg).toFixed(3);
    });
  });
  assert.deepEqual(results, [["5.002", "7.005"], ["3.026", "4.193"]]);
});
