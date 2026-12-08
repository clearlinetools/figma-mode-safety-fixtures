/**
 * Zero-dependency WCAG 2.2 sRGB relative luminance, alpha-over compositing,
 * and cross-mode contrast evaluation primitives.
 */

export function parseHex(hex) {
  const clean = String(hex).trim().replace(/^#/, "");
  if (clean.length !== 6 && clean.length !== 8) {
    throw new Error(`Expected 6- or 8-digit hex color, got: ${hex}`);
  }
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  const a = clean.length === 8 ? parseInt(clean.slice(6, 8), 16) / 255 : 1;
  return { r, g, b, a };
}

export function compositeOver(fg, bg) {
  const a = fg.a ?? 1;
  return {
    r: fg.r * a + bg.r * (1 - a),
    g: fg.g * a + bg.g * (1 - a),
    b: fg.b * a + bg.b * (1 - a),
    a: 1
  };
}

function linearize(channel) {
  return channel <= 0.04045 ? channel / 12.92 : Math.pow((channel + 0.055) / 1.055, 2.4);
}

export function relativeLuminance({ r, g, b }) {
  return 0.2126 * linearize(r) + 0.7152 * linearize(g) + 0.0722 * linearize(b);
}

export function contrastRatio(fgHex, bgHex) {
  const bg = parseHex(bgHex);
  const fg = compositeOver(parseHex(fgHex), bg);
  const l1 = relativeLuminance(fg);
  const l2 = relativeLuminance(bg);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export function evaluateModeMatrix(fixture) {
  const results = [];
  for (const mode of fixture.modes) {
    const ratio = contrastRatio(mode.fg, mode.bg);
    results.push({
      mode: mode.name,
      fg: mode.fg,
      bg: mode.bg,
      ratio: Number(ratio.toFixed(3)),
      passesAA: ratio >= fixture.thresholdAA
    });
  }
  return results;
}
