// Utility helpers extracted from the original Processing `utils.py`.
// Provides RGB/HSV conversions and small math helpers used by sketch.js

// Convert RGB (0..1) to HSV [h (0..360), s (0..1), v (0..1)]
function RGB2HSV(rgb) {
  const r = rgb[0], g = rgb[1], b = rgb[2];
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h, s; const v = max;
  const d = max - min;
  s = max === 0 ? 0 : d / max;
  if (max === min) {
    h = 0;
  } else {
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      case b:
        h = (r - g) / d + 4;
        break;
    }
    h *= 60;
  }
  return [h, s, v];
}

// Convert HSV to RGB (0..1) - kept for completeness though sketch.js may not need it
function HSV2RGB(hsv) {
  let h = hsv[0], s = hsv[1], v = hsv[2];
  h = (h % 360 + 360) % 360; // normalize
  const c = v * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = v - c;
  let r1 = 0, g1 = 0, b1 = 0;
  if (h < 60) { r1 = c; g1 = x; b1 = 0; }
  else if (h < 120) { r1 = x; g1 = c; b1 = 0; }
  else if (h < 180) { r1 = 0; g1 = c; b1 = x; }
  else if (h < 240) { r1 = 0; g1 = x; b1 = c; }
  else if (h < 300) { r1 = x; g1 = 0; b1 = c; }
  else { r1 = c; g1 = 0; b1 = x; }
  return [r1 + m, g1 + m, b1 + m];
}

// Small epsilon to match floating-point comparison behavior from the original utils.py
const EPSILON = 1e-6;

function isEq(a, b) {
  return Math.abs(a - b) < EPSILON;
}

function isGt(a, b) {
  return a - b > EPSILON;
}

function isLt(a, b) {
  return a - b < -EPSILON;
}

export { RGB2HSV, HSV2RGB, isEq };
