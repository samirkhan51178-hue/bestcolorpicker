export interface RGB {
  r: number;
  g: number;
  b: number;
}

export interface RGBA extends RGB {
  a: number;
}

export interface HSL {
  h: number;
  s: number;
  l: number;
}

export interface HSV {
  h: number;
  s: number;
  v: number;
}

export interface CMYK {
  c: number;
  m: number;
  y: number;
  k: number;
}

export interface OKLCH {
  l: number;
  c: number;
  h: number;
}

export type ColorFormat = 'hex' | 'rgb' | 'hsl' | 'cmyk' | 'oklch';

export interface ColorFormats {
  hex: string;
  rgb: string;
  hsl: string;
  cmyk: string;
  oklch: string;
}

export type ExportFormat = 'css' | 'tailwind' | 'json' | 'scss' | 'hex';

export function clamp(val: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, val));
}

export function rgbToHex(r: number, g: number, b: number): string {
  const toHex = (n: number) => clamp(Math.round(n), 0, 255).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

export function hexToRgb(hex: string): RGB | null {
  const cleaned = hex.trim().replace(/^#/, '');
  if (/^[0-9a-fA-F]{3}$/.test(cleaned)) {
    return {
      r: parseInt(cleaned[0] + cleaned[0], 16),
      g: parseInt(cleaned[1] + cleaned[1], 16),
      b: parseInt(cleaned[2] + cleaned[2], 16),
    };
  }
  if (/^[0-9a-fA-F]{6}$/.test(cleaned)) {
    return {
      r: parseInt(cleaned.slice(0, 2), 16),
      g: parseInt(cleaned.slice(2, 4), 16),
      b: parseInt(cleaned.slice(4, 6), 16),
    };
  }
  return null;
}

export function hexToRgba(hex: string): RGBA | null {
  const cleaned = hex.trim().replace(/^#/, '');
  if (/^[0-9a-fA-F]{3,4}$/.test(cleaned)) {
    return {
      r: parseInt(cleaned[0] + cleaned[0], 16),
      g: parseInt(cleaned[1] + cleaned[1], 16),
      b: parseInt(cleaned[2] + cleaned[2], 16),
      a: cleaned.length === 4 ? parseInt(cleaned[3] + cleaned[3], 16) / 255 : 1,
    };
  }
  if (/^[0-9a-fA-F]{6}$/.test(cleaned)) {
    return { ...hexToRgb(cleaned)!, a: 1 };
  }
  if (/^[0-9a-fA-F]{8}$/.test(cleaned)) {
    return {
      r: parseInt(cleaned.slice(0, 2), 16),
      g: parseInt(cleaned.slice(2, 4), 16),
      b: parseInt(cleaned.slice(4, 6), 16),
      a: parseInt(cleaned.slice(6, 8), 16) / 255,
    };
  }
  return null;
}

export function formatAlpha(alpha: number): string {
  return String(Number(clamp(alpha, 0, 1).toFixed(3)));
}

export function formatRgba(r: number, g: number, b: number, alpha = 1): string {
  return `rgba(${clamp(Math.round(r), 0, 255)}, ${clamp(Math.round(g), 0, 255)}, ${clamp(Math.round(b), 0, 255)}, ${formatAlpha(alpha)})`;
}

export function rgbaToHex(r: number, g: number, b: number, alpha = 1): string {
  const base = rgbToHex(r, g, b);
  const clampedAlpha = clamp(alpha, 0, 1);
  if (clampedAlpha >= 0.9995) return base;
  const alphaHex = Math.round(clampedAlpha * 255).toString(16).padStart(2, '0');
  return `${base}${alphaHex}`.toUpperCase();
}

export function rgbToHsl(r: number, g: number, b: number): HSL {
  const rn = clamp(r, 0, 255) / 255;
  const gn = clamp(g, 0, 255) / 255;
  const bn = clamp(b, 0, 255) / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case rn:
        h = (gn - bn) / d + (gn < bn ? 6 : 0);
        break;
      case gn:
        h = (bn - rn) / d + 2;
        break;
      case bn:
        h = (rn - gn) / d + 4;
        break;
    }
    h /= 6;
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
}

export function hslToRgb(h: number, s: number, l: number): RGB {
  const hn = (((h % 360) + 360) % 360) / 360;
  const sn = clamp(s, 0, 100) / 100;
  const ln = clamp(l, 0, 100) / 100;

  if (sn === 0) {
    const v = Math.round(ln * 255);
    return { r: v, g: v, b: v };
  }

  const hue2rgb = (p: number, q: number, t: number) => {
    let tt = t;
    if (tt < 0) tt += 1;
    if (tt > 1) tt -= 1;
    if (tt < 1 / 6) return p + (q - p) * 6 * tt;
    if (tt < 1 / 2) return q;
    if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
    return p;
  };

  const q = ln < 0.5 ? ln * (1 + sn) : ln + sn - ln * sn;
  const p = 2 * ln - q;

  return {
    r: Math.round(hue2rgb(p, q, hn + 1 / 3) * 255),
    g: Math.round(hue2rgb(p, q, hn) * 255),
    b: Math.round(hue2rgb(p, q, hn - 1 / 3) * 255),
  };
}

export function hexToHsl(hex: string): HSL | null {
  const rgb = hexToRgb(hex);
  if (!rgb) return null;
  return rgbToHsl(rgb.r, rgb.g, rgb.b);
}

export function hslToHex(h: number, s: number, l: number): string {
  const rgb = hslToRgb(h, s, l);
  return rgbToHex(rgb.r, rgb.g, rgb.b);
}

export function rgbToCmyk(r: number, g: number, b: number): CMYK {
  const rn = clamp(r, 0, 255) / 255;
  const gn = clamp(g, 0, 255) / 255;
  const bn = clamp(b, 0, 255) / 255;

  const k = 1 - Math.max(rn, gn, bn);
  if (k >= 1) {
    return { c: 0, m: 0, y: 0, k: 100 };
  }

  const c = (1 - rn - k) / (1 - k);
  const m = (1 - gn - k) / (1 - k);
  const y = (1 - bn - k) / (1 - k);

  return {
    c: Math.round(c * 100),
    m: Math.round(m * 100),
    y: Math.round(y * 100),
    k: Math.round(k * 100),
  };
}

export function cmykToRgb(c: number, m: number, y: number, k: number): RGB {
  const cn = clamp(c, 0, 100) / 100;
  const mn = clamp(m, 0, 100) / 100;
  const yn = clamp(y, 0, 100) / 100;
  const kn = clamp(k, 0, 100) / 100;

  return {
    r: Math.round(255 * (1 - cn) * (1 - kn)),
    g: Math.round(255 * (1 - mn) * (1 - kn)),
    b: Math.round(255 * (1 - yn) * (1 - kn)),
  };
}

export function rgbToHsv(r: number, g: number, b: number): HSV {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const d = max - min;
  let h = 0;
  const s = max === 0 ? 0 : d / max;
  const v = max;

  if (max !== min) {
    switch (max) {
      case rn:
        h = (gn - bn) / d + (gn < bn ? 6 : 0);
        break;
      case gn:
        h = (bn - rn) / d + 2;
        break;
      case bn:
        h = (rn - gn) / d + 4;
        break;
    }
    h /= 6;
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    v: Math.round(v * 100),
  };
}

export function hsvToRgb(h: number, s: number, v: number): RGB {
  const hn = (((h % 360) + 360) % 360) / 60;
  const sn = clamp(s, 0, 100) / 100;
  const vn = clamp(v, 0, 100) / 100;
  const i = Math.floor(hn);
  const f = hn - i;
  const p = vn * (1 - sn);
  const q = vn * (1 - f * sn);
  const t = vn * (1 - (1 - f) * sn);

  let r = 0;
  let g = 0;
  let b = 0;
  switch (i % 6) {
    case 0: r = vn; g = t; b = p; break;
    case 1: r = q; g = vn; b = p; break;
    case 2: r = p; g = vn; b = t; break;
    case 3: r = p; g = q; b = vn; break;
    case 4: r = t; g = p; b = vn; break;
    case 5: r = vn; g = p; b = q; break;
  }

  return {
    r: Math.round(r * 255),
    g: Math.round(g * 255),
    b: Math.round(b * 255),
  };
}

export function rgbToOklch(r: number, g: number, b: number): OKLCH {
  const toLinear = (c: number) => {
    const v = clamp(c, 0, 255) / 255;
    return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  };

  const lr = toLinear(r);
  const lg = toLinear(g);
  const lb = toLinear(b);

  const l_ = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
  const m_ = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
  const s_ = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);

  const L = 0.2104542553 * l_ + 0.793617785 * m_ - 0.0040720468 * s_;
  const a = 1.9779984951 * l_ - 2.428592205 * m_ + 0.4505937099 * s_;
  const bOk = 0.0259040371 * l_ + 0.7827717662 * m_ - 0.808675766 * s_;

  const C = Math.sqrt(a * a + bOk * bOk);
  let H = (Math.atan2(bOk, a) * 180) / Math.PI;
  if (H < 0) H += 360;

  return {
    l: Math.round(L * 1000) / 10,
    c: Math.round(C * 1000) / 1000,
    h: C < 0.0005 ? 0 : Math.round(H * 10) / 10,
  };
}

export function oklchToRgb(lPercent: number, c: number, h: number): RGB {
  const L = clamp(lPercent, 0, 100) / 100;
  const C = clamp(c, 0, 0.5);
  const H = (((h % 360) + 360) % 360) * (Math.PI / 180);

  const a = C * Math.cos(H);
  const bOk = C * Math.sin(H);

  const l_ = L + 0.3963377774 * a + 0.2158037573 * bOk;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * bOk;
  const s_ = L - 0.0894841775 * a - 1.291485548 * bOk;

  const l = l_ * l_ * l_;
  const m = m_ * m_ * m_;
  const s = s_ * s_ * s_;

  const lr = +4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
  const lg = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
  const lb = -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s;

  const toSrgb = (v: number) => {
    const clamped = clamp(v, 0, 1);
    const srgb = clamped <= 0.0031308 ? 12.92 * clamped : 1.055 * Math.pow(clamped, 1 / 2.4) - 0.055;
    return clamp(Math.round(srgb * 255), 0, 255);
  };

  return {
    r: toSrgb(lr),
    g: toSrgb(lg),
    b: toSrgb(lb),
  };
}

export function formatColorCodes(r: number, g: number, b: number): ColorFormats {
  const rn = clamp(Math.round(r), 0, 255);
  const gn = clamp(Math.round(g), 0, 255);
  const bn = clamp(Math.round(b), 0, 255);
  const hex = rgbToHex(rn, gn, bn);
  const hsl = rgbToHsl(rn, gn, bn);
  const cmyk = rgbToCmyk(rn, gn, bn);
  const oklch = rgbToOklch(rn, gn, bn);
  return {
    hex,
    rgb: `rgb(${rn}, ${gn}, ${bn})`,
    hsl: `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`,
    cmyk: `cmyk(${cmyk.c}%, ${cmyk.m}%, ${cmyk.y}%, ${cmyk.k}%)`,
    oklch: `oklch(${oklch.l}% ${oklch.c} ${oklch.h})`,
  };
}

export function formatForType(format: ColorFormat, rgb: RGB): string {
  const formats = formatColorCodes(rgb.r, rgb.g, rgb.b);
  return formats[format];
}

export function parseFormatInput(format: ColorFormat, input: string): RGB | null {
  const trimmed = input.trim();
  if (!trimmed) return null;

  switch (format) {
    case 'hex':
      return hexToRgb(trimmed);
    case 'rgb': {
      const m = trimmed.match(/^(?:rgba?\(\s*)?(-?\d+(?:\.\d+)?)\s*[,\s]\s*(-?\d+(?:\.\d+)?)\s*[,\s]\s*(-?\d+(?:\.\d+)?)\s*\)?$/i);
      if (!m) return null;
      return {
        r: clamp(Math.round(Number(m[1])), 0, 255),
        g: clamp(Math.round(Number(m[2])), 0, 255),
        b: clamp(Math.round(Number(m[3])), 0, 255),
      };
    }
    case 'hsl': {
      const m = trimmed.match(/^(?:hsla?\(\s*)?(-?\d+(?:\.\d+)?)\s*[,\s]\s*(-?\d+(?:\.\d+)?)%?\s*[,\s]\s*(-?\d+(?:\.\d+)?)%?\s*\)?$/i);
      if (!m) return null;
      return hslToRgb(Number(m[1]), Number(m[2]), Number(m[3]));
    }
    case 'cmyk': {
      const m = trimmed.match(/^(?:cmyk\(\s*)?(-?\d+(?:\.\d+)?)%?\s*[,\s]\s*(-?\d+(?:\.\d+)?)%?\s*[,\s]\s*(-?\d+(?:\.\d+)?)%?\s*[,\s]\s*(-?\d+(?:\.\d+)?)%?\s*\)?$/i);
      if (!m) return null;
      return cmykToRgb(Number(m[1]), Number(m[2]), Number(m[3]), Number(m[4]));
    }
    case 'oklch': {
      const m = trimmed.match(/^(?:oklch\(\s*)?(-?\d+(?:\.\d+)?)(%?)\s*[,\s]\s*(-?\d+(?:\.\d+)?)\s*[,\s]\s*(-?\d+(?:\.\d+)?)\s*\)?$/i);
      if (!m) return null;
      let l = Number(m[1]);
      if (!m[2] && l <= 1) l *= 100;
      return oklchToRgb(l, Number(m[3]), Number(m[4]));
    }
  }
}

export function parseColorInput(input: string): RGB | null {
  const trimmed = input.trim();
  const hexMatch = hexToRgb(trimmed);
  if (hexMatch) return hexMatch;

  const rgbMatch = trimmed.match(/^rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})/i);
  if (rgbMatch) {
    return {
      r: clamp(Number(rgbMatch[1]), 0, 255),
      g: clamp(Number(rgbMatch[2]), 0, 255),
      b: clamp(Number(rgbMatch[3]), 0, 255),
    };
  }

  const hslMatch = trimmed.match(/^hsla?\(\s*(\d{1,3})\s*,\s*(\d{1,3})%?\s*,\s*(\d{1,3})%?/i);
  if (hslMatch) {
    return hslToRgb(Number(hslMatch[1]), Number(hslMatch[2]), Number(hslMatch[3]));
  }

  return null;
}

export function getRelativeLuminance(r: number, g: number, b: number): number {
  const toLinear = (c: number) => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

export function getContrastRatio(c1: RGB, c2: RGB): number {
  const l1 = getRelativeLuminance(c1.r, c1.g, c1.b);
  const l2 = getRelativeLuminance(c2.r, c2.g, c2.b);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return Math.round(((lighter + 0.05) / (darker + 0.05)) * 100) / 100;
}

export function isLightColor(r: number, g: number, b: number): boolean {
  return getRelativeLuminance(r, g, b) > 0.36;
}

export interface HarmonyGroup {
  name: string;
  colors: string[];
}

export function getHarmonies(r: number, g: number, b: number): HarmonyGroup[] {
  const { h, s, l } = rgbToHsl(r, g, b);
  const toHex = (hue: number, sat = s, lig = l) => {
    const rgb = hslToRgb(hue, sat, lig);
    return rgbToHex(rgb.r, rgb.g, rgb.b);
  };

  return [
    {
      name: 'Complementary',
      colors: [toHex(h), toHex(h + 180)],
    },
    {
      name: 'Analogous',
      colors: [toHex(h - 30), toHex(h), toHex(h + 30)],
    },
    {
      name: 'Triadic',
      colors: [toHex(h), toHex(h + 120), toHex(h + 240)],
    },
    {
      name: 'Split-Comp',
      colors: [toHex(h), toHex(h + 150), toHex(h + 210)],
    },
  ];
}

export function getShadesAndTints(r: number, g: number, b: number): string[] {
  const { h, s } = rgbToHsl(r, g, b);
  const lightnessSteps = [94, 84, 72, 60, 48, 36, 24, 14];
  return lightnessSteps.map((lig) => {
    const rgb = hslToRgb(h, s, lig);
    return rgbToHex(rgb.r, rgb.g, rgb.b);
  });
}

export interface ColorVariations {
  tailwind: string[];
  shades: string[];
  tints: string[];
  tones: string[];
}

function mixRgb(a: RGB, b: RGB, t: number): RGB {
  const amount = clamp(t, 0, 1);
  return {
    r: Math.round(a.r + (b.r - a.r) * amount),
    g: Math.round(a.g + (b.g - a.g) * amount),
    b: Math.round(a.b + (b.b - a.b) * amount),
  };
}

export function getColorVariations(r: number, g: number, b: number): ColorVariations {
  const base: RGB = { r: clamp(Math.round(r), 0, 255), g: clamp(Math.round(g), 0, 255), b: clamp(Math.round(b), 0, 255) };
  const white: RGB = { r: 255, g: 255, b: 255 };
  const black: RGB = { r: 0, g: 0, b: 0 };
  const toHex = (c: RGB) => rgbToHex(c.r, c.g, c.b);

  const tailwind = [
    mixRgb(base, white, 0.95),
    mixRgb(base, white, 0.88),
    mixRgb(base, white, 0.76),
    mixRgb(base, white, 0.62),
    mixRgb(base, white, 0.42),
    base,
    mixRgb(base, black, 0.15),
    mixRgb(base, black, 0.3),
    mixRgb(base, black, 0.45),
    mixRgb(base, black, 0.6),
    mixRgb(base, black, 0.72),
  ].map(toHex);

  const shades = Array.from({ length: 10 }, (_, i) => toHex(mixRgb(base, black, i / 9)));
  const tints = Array.from({ length: 10 }, (_, i) => toHex(mixRgb(base, white, 0.9 * (9 - i) / 9)));

  const { h, s, l } = rgbToHsl(base.r, base.g, base.b);
  const tones = Array.from({ length: 10 }, (_, i) => {
    const rgb = hslToRgb(h, s * (1 - i / 9), l);
    return toHex(rgb);
  });

  return { tailwind, shades, tints, tones };
}

/**
 * Extracts a diverse dominant palette from raw Canvas ImageData using
 * quantized bucketing + perceptual Euclidean distance filtering.
 */
export function extractDominantPalette(imageData: ImageData, count = 8): string[] {
  const data = imageData.data;
  const totalPixels = data.length / 4;
  const step = Math.max(1, Math.floor(totalPixels / 12000));
  const buckets = new Map<string, { r: number; g: number; b: number; weight: number }>();

  for (let i = 0; i < data.length; i += 4 * step) {
    const a = data[i + 3];
    if (a < 128) continue;
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];

    const qr = Math.round(r / 24) * 24;
    const qg = Math.round(g / 24) * 24;
    const qb = Math.round(b / 24) * 24;
    const key = `${qr},${qg},${qb}`;

    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const satBoost = 1 + ((max - min) / 255) * 0.85;

    const existing = buckets.get(key);
    if (existing) {
      existing.r += r;
      existing.g += g;
      existing.b += b;
      existing.weight += satBoost;
    } else {
      buckets.set(key, { r, g, b, weight: satBoost });
    }
  }

  const sorted = Array.from(buckets.values())
    .map((entry) => {
      const approxCount = Math.max(1, entry.weight);
      return {
        r: Math.round(entry.r / approxCount),
        g: Math.round(entry.g / approxCount),
        b: Math.round(entry.b / approxCount),
        weight: entry.weight,
      };
    })
    .sort((a, b) => b.weight - a.weight);

  const selected: RGB[] = [];
  const minDistanceSq = 46 * 46;

  for (const candidate of sorted) {
    const tooClose = selected.some((s) => {
      const dr = s.r - candidate.r;
      const dg = s.g - candidate.g;
      const db = s.b - candidate.b;
      return dr * dr + dg * dg + db * db < minDistanceSq;
    });
    if (!tooClose) {
      selected.push({ r: candidate.r, g: candidate.g, b: candidate.b });
      if (selected.length >= count) break;
    }
  }

  // Fallback if image is nearly monochrome
  if (selected.length < count) {
    for (const candidate of sorted) {
      const hex = rgbToHex(candidate.r, candidate.g, candidate.b);
      if (!selected.some((s) => rgbToHex(s.r, s.g, s.b) === hex)) {
        selected.push({ r: candidate.r, g: candidate.g, b: candidate.b });
        if (selected.length >= count) break;
      }
    }
  }

  return selected.map((c) => rgbToHex(c.r, c.g, c.b));
}

export function generateExportCode(hexColors: string[], format: ExportFormat): string {
  if (hexColors.length === 0) return '';

  switch (format) {
    case 'css':
      return `:root {\n${hexColors.map((hex, i) => `  --color-${i + 1}: ${hex};`).join('\n')}\n}`;
    case 'tailwind':
      return `@theme {\n${hexColors.map((hex, i) => `  --color-palette-${i + 1}: ${hex};`).join('\n')}\n}`;
    case 'scss':
      return hexColors.map((hex, i) => `$color-${i + 1}: ${hex};`).join('\n');
    case 'json':
      return JSON.stringify(
        hexColors.map((hex, i) => {
          const rgb = hexToRgb(hex) ?? { r: 0, g: 0, b: 0 };
          const formats = formatColorCodes(rgb.r, rgb.g, rgb.b);
          return { name: `color-${i + 1}`, ...formats };
        }),
        null,
        2
      );
    case 'hex':
    default:
      return hexColors.join(', ');
  }
}

export function generatePaletteSvg(hexColors: string[]): string {
  const width = Math.max(1, hexColors.length) * 140;
  const height = 180;
  const rects = hexColors
    .map((hex, i) => {
      const x = i * 140;
      const rgb = hexToRgb(hex) ?? { r: 23, g: 23, b: 23 };
      const textColor = isLightColor(rgb.r, rgb.g, rgb.b) ? '#171717' : '#FFFFFF';
      return `<g transform="translate(${x}, 0)">
        <rect width="140" height="180" fill="${hex}" />
        <text x="16" y="156" fill="${textColor}" font-family="ui-monospace, Menlo, monospace" font-size="13" font-weight="500">${hex}</text>
      </g>`;
    })
    .join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">\n  ${rects}\n</svg>`;
}

export function downloadPalettePng(hexColors: string[], filename = 'thecolorpicker-palette.png'): void {
  if (hexColors.length === 0) return;
  const swatchW = 160;
  const swatchH = 200;
  const canvas = document.createElement('canvas');
  canvas.width = hexColors.length * swatchW;
  canvas.height = swatchH;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  hexColors.forEach((hex, i) => {
    const x = i * swatchW;
    ctx.fillStyle = hex;
    ctx.fillRect(x, 0, swatchW, swatchH);

    const rgb = hexToRgb(hex) ?? { r: 23, g: 23, b: 23 };
    ctx.fillStyle = isLightColor(rgb.r, rgb.g, rgb.b) ? '#171717' : '#FFFFFF';
    ctx.font = '500 14px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillText(hex, x + 16, swatchH - 22);
  });

  canvas.toBlob((blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  }, 'image/png');
}
