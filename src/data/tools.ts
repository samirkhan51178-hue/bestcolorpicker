export type ToolCategory = 'Main' | 'Convert';

export interface ToolItem {
  slug: string;
  href: string;
  name: string;
  shortDescription: string;
  category: ToolCategory;
}

export const MAIN_TOOLS: ToolItem[] = [
  {
    slug: '',
    href: '/',
    name: 'Color Picker',
    shortDescription: 'Pick any color and get its HEX, RGB, HSL, HSV, and OKLCH codes.',
    category: 'Main',
  },
  {
    slug: 'image-color-picker',
    href: '/image-color-picker',
    name: 'Image Color Picker',
    shortDescription: 'Upload, paste, or link any image to pick exact HEX, RGB, HSL, and OKLCH colors.',
    category: 'Main',
  },
  {
    slug: 'color-converter',
    href: '/color-converter',
    name: 'Color Converter',
    shortDescription: 'Convert between HEX, RGB, RGBA, HSL, HSV, and CMYK color formats.',
    category: 'Main',
  },
  {
    slug: 'color-codes',
    href: '/color-codes',
    name: 'Color Codes',
    shortDescription: 'Browse named color code collections with HEX, RGB, and HSL values.',
    category: 'Main',
  },
  {
    slug: 'color-library',
    href: '/color-library',
    name: 'Color Library',
    shortDescription: 'Browse shades of pink, red, yellow, blue, green, purple, and orange with HEX, RGB, and HSL values.',
    category: 'Main',
  },
];

export const CONVERTER_TOOLS: ToolItem[] = [
  {
    slug: 'hex-to-rgb',
    href: '/hex-to-rgb',
    name: 'HEX to RGB',
    shortDescription: 'Convert 3-digit or 6-digit HEX color codes into RGB channel values.',
    category: 'Convert',
  },
  {
    slug: 'rgb-to-hex',
    href: '/rgb-to-hex',
    name: 'RGB to HEX',
    shortDescription: 'Translate 0–255 Red, Green, and Blue channels into 6-digit HEX codes.',
    category: 'Convert',
  },
  {
    slug: 'hex-to-rgba',
    href: '/hex-to-rgba',
    name: 'HEX to RGBA',
    shortDescription: 'Convert HEX colors into RGBA values with alpha transparency support.',
    category: 'Convert',
  },
  {
    slug: 'rgba-to-hex',
    href: '/rgba-to-hex',
    name: 'RGBA to HEX',
    shortDescription: 'Translate RGBA colors and alpha values into 6- or 8-digit HEX codes.',
    category: 'Convert',
  },
  {
    slug: 'hex-to-hsl',
    href: '/hex-to-hsl',
    name: 'HEX to HSL',
    shortDescription: 'Decode HEX colors into Hue, Saturation, and Lightness values.',
    category: 'Convert',
  },
  {
    slug: 'rgb-to-hsl',
    href: '/rgb-to-hsl',
    name: 'RGB to HSL',
    shortDescription: 'Map RGB coordinates onto the intuitive HSL color cylinder.',
    category: 'Convert',
  },
  {
    slug: 'hex-to-cmyk',
    href: '/hex-to-cmyk',
    name: 'HEX to CMYK',
    shortDescription: 'Convert screen HEX colors into print-ready CMYK ink percentages.',
    category: 'Convert',
  },
  {
    slug: 'hsl-to-hex',
    href: '/hsl-to-hex',
    name: 'HSL to HEX',
    shortDescription: 'Convert Hue, Saturation, and Lightness values into 6-digit HEX codes.',
    category: 'Convert',
  },
  {
    slug: 'hsl-to-rgb',
    href: '/hsl-to-rgb',
    name: 'HSL to RGB',
    shortDescription: 'Translate HSL hue, saturation, and lightness into 0–255 RGB channels.',
    category: 'Convert',
  },
  {
    slug: 'rgb-to-cmyk',
    href: '/rgb-to-cmyk',
    name: 'RGB to CMYK',
    shortDescription: 'Convert screen RGB channel values into print-ready CMYK ink percentages.',
    category: 'Convert',
  },
  {
    slug: 'cmyk-to-rgb',
    href: '/cmyk-to-rgb',
    name: 'CMYK to RGB',
    shortDescription: 'Translate print CMYK ink percentages into screen RGB channel values.',
    category: 'Convert',
  },
  {
    slug: 'cmyk-to-hex',
    href: '/cmyk-to-hex',
    name: 'CMYK to HEX',
    shortDescription: 'Convert print CMYK ink percentages into 6-digit web HEX color codes.',
    category: 'Convert',
  },
  {
    slug: 'rgb-to-hsv',
    href: '/rgb-to-hsv',
    name: 'RGB to HSV',
    shortDescription: 'Convert 0–255 RGB channels into Hue, Saturation, and Value (HSB).',
    category: 'Convert',
  },
  {
    slug: 'hsv-to-rgb',
    href: '/hsv-to-rgb',
    name: 'HSV to RGB',
    shortDescription: 'Translate Hue, Saturation, and Value (HSB) into 0–255 RGB channels.',
    category: 'Convert',
  },
];

export const TOOLS: ToolItem[] = [...MAIN_TOOLS, ...CONVERTER_TOOLS];

export function getToolBySlug(slug: string): ToolItem | undefined {
  return TOOLS.find((t) => t.slug === slug);
}

export function getRelatedTools(slug: string, limit = 4): ToolItem[] {
  const current = getToolBySlug(slug);
  const others = TOOLS.filter((t) => t.slug !== slug);
  if (!current) return others.slice(0, limit);
  const sameCategory = others.filter((t) => t.category === current.category);
  const rest = others.filter((t) => t.category !== current.category);
  return [...sameCategory, ...rest].slice(0, limit);
}
