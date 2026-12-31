import type { HomeContent } from '../types';

export const en: HomeContent = {
  meta: {
    title: 'Color Picker — Free Online HEX, RGB & Screen Color Picker',
    description:
      'Free online color picker to pick colors from the wheel, screen, or images. Copy HEX, RGB, HSL, HSV & OKLCH codes, build palettes, and check contrast.',
    ogImageAlt: 'Color Picker — pick colors online and copy HEX, RGB, and HSL codes',
  },
  hero: {
    title: 'Color Picker',
    subtitle:
      'Pick any color and copy its HEX, RGB, HSL, HSV, and OKLCH codes. Use this free online color picker on your screen or from an image — no signup, right in your browser.',
    badges: ['Free', 'No signup', 'Works in your browser'],
  },
  imageCta: {
    heading: 'Need a color from a photo or screenshot?',
    text: 'Upload, paste, or link any image to sample exact pixels with an 11×11 loupe.',
    button: 'Open Image Color Picker',
  },
  whatIs: {
    heading: 'What is a color picker?',
    paragraphs: [
      'A color picker is an interactive tool that turns the colors you see into exact digital values. Use this free color picker online to explore hue, saturation, and brightness on the color field, then get the HEX, RGB, HSL, HSV, and OKLCH codes for any shade. Whether you need a quick hex color picker for a website or an rgb color picker for CSS, every value updates live as you drag.',
      'Because this online color picker runs entirely in your browser, nothing you select is uploaded to a server. It works on Windows, macOS, Android, and iOS with no download or account. Designers, developers, students, and marketers can match brand colors, test contrast, and build palettes in seconds.',
    ],
    formatsHeading: 'Supported color formats',
    formats: [
      {
        name: 'HEX',
        description: 'Six-digit hexadecimal codes such as #FF5733, used across HTML, CSS, and design tools.',
      },
      {
        name: 'RGB',
        description: 'Red, Green, and Blue channels from 0 to 255, ideal for canvas graphics and dynamic styles.',
      },
      {
        name: 'HSL',
        description: 'Hue, Saturation, and Lightness — easy to reason about when building tints and UI themes.',
      },
      {
        name: 'HSV',
        description: 'Hue, Saturation, and Value, a model commonly used in graphics and color theory tools.',
      },
      {
        name: 'OKLCH',
        description: 'A perceptually uniform CSS color space for accessible, balanced, modern palettes.',
      },
    ],
  },
  ways: {
    heading: 'Ways to pick a color online',
    cards: [
      {
        title: 'HEX and RGB color picker',
        bodyHtml:
          'Type a 3-digit or 6-digit HEX code or drag the saturation field to dial in a shade. The hex color picker and rgb color picker update together, so you can copy the format your stylesheet needs. Need to switch formats? Open the <a href="/hex-to-rgb" class="text-link hover:underline">HEX to RGB</a> or <a href="/rgb-to-hex" class="text-link hover:underline">RGB to HEX</a> converter.',
      },
      {
        title: 'Random color picker',
        bodyHtml:
          'Stuck on ideas? Click Random to generate a fresh color instantly. Use the random color picker to explore unexpected combinations, then save the swatches you like to your palette strip and export them to CSS, Tailwind, SVG, or PNG.',
      },
      {
        title: 'Color picker from screen',
        bodyHtml:
          'Click Eyedropper to sample any pixel on your screen in supported browsers such as Chrome and Edge. If the eyedropper is unavailable, open the <a href="/image-color-picker" class="text-link hover:underline">Image Color Picker</a> to upload, paste, or link an image and zoom in with an 11×11 loupe.',
      },
      {
        title: 'Google color picker alternative',
        bodyHtml:
          'Searching for a google color picker often shows a basic widget in search results. That gives a quick HEX value, while this online color picker adds RGB, HSL, HSV, and OKLCH outputs, WCAG contrast checks, a saved palette, and export options — with no sign-up.',
      },
    ],
  },
  howTo: {
    heading: 'How to use Hey Color Picker',
    intro:
      'Follow three quick steps to get the exact color code you need. The picker updates in real time and checks white and black text contrast for you.',
    steps: [
      {
        step: 'STEP 1',
        title: 'Choose a color',
        text: 'Drag in the color field, slide the hue bar, type a HEX code, or click Random.',
      },
      {
        step: 'STEP 2',
        title: 'Copy the code',
        text: 'Copy HEX, RGB, HSL, HSV, or OKLCH values in one click and check white/black contrast.',
      },
      {
        step: 'STEP 3',
        title: 'Build a palette',
        text: 'Save favorite swatches to your palette strip and export CSS, Tailwind v4, SVG, or PNG.',
      },
    ],
  },
  otherTools: {
    heading: 'Other free color tools',
    cards: [
      {
        title: 'Image Color Picker',
        description: 'Upload, paste, or link an image to sample exact pixels and extract dominant palettes.',
      },
      {
        title: 'Color Converter',
        description: 'Convert between HEX, RGB, HSL, CMYK, and OKLCH with formulas and worked examples.',
      },
      {
        title: 'Color Codes',
        description: 'Browse named palettes with ready-made HEX, RGB, and HSL values you can copy in one click.',
      },
    ],
  },
  faq: {
    heading: 'Frequently asked questions',
    items: [
      {
        question: 'What is a color picker?',
        answer:
          'A color picker is an interactive tool that turns colors into exact digital values. Drag on the color field, adjust the hue slider, or enter a code, and the picker instantly shows the matching HEX, RGB, HSL, HSV, and OKLCH values so you can copy them into your design or code.',
      },
      {
        question: 'What is a color picker used for?',
        answer:
          'A color picker is used to choose, match, and convert colors for websites, apps, branding, illustrations, and documents. Designers and developers use it to find the exact HEX or RGB value of a color, build palettes, check text contrast, and keep colors consistent across a project.',
      },
      {
        question: 'How do I use a color picker?',
        answer:
          'Drag anywhere in the saturation and brightness field, move the hue slider, or type a 3-digit or 6-digit HEX code. Click Random for inspiration, or use the Eyedropper button in supported browsers to sample a color from your screen. Every format updates live so you can copy the value you need.',
      },
      {
        question: 'Is there a free color picker tool available?',
        answer:
          'Yes. This online color picker is completely free with no signup required. It runs directly in your browser, so your colors stay on your device and nothing is uploaded to a server.',
      },
      {
        question: 'What is an HSL color code?',
        answer:
          'An HSL color code defines a color using Hue (its angle on the color wheel, 0–360°), Saturation (how vivid it is, 0–100%), and Lightness (how dark or light it is, 0–100%). For example, hsl(11, 100%, 60%) matches #FF5733, and HSL is often easier to tweak when building tints, shades, and accessible UI themes.',
      },
      {
        question: 'What is a hex color code?',
        answer:
          'A HEX color code is a six-character base-16 representation of an sRGB color, prefixed with a # symbol, such as #FF5733. The first two digits set Red, the middle two set Green, and the last two set Blue, each ranging from 00 to FF (0 to 255).',
      },
      {
        question: 'What is an RGB color code?',
        answer:
          'An RGB color code defines a color by its Red, Green, and Blue light channels, each written as a number from 0 to 255. For example, rgb(255, 87, 51) is the same orange as #FF5733 in HEX, making RGB ideal for CSS, canvas graphics, and dynamic styles.',
      },
      {
        question: 'Can I use this as a color picker from screen?',
        answer:
          'Yes. Click Eyedropper in Chrome, Edge, or another browser that supports the EyeDropper API to sample any pixel on your screen. If your browser lacks support, paste a screenshot into the Image Color Picker.',
      },
      {
        question: 'Does it work on mobile?',
        answer:
          'Yes. The picker field, selected color block, and palette strip stack cleanly on mobile screens, and tapping any swatch copies its HEX code to your clipboard.',
      },
    ],
  },
};
