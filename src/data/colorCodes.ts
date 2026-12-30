export interface ColorCodeFAQ {
  question: string;
  answer: string;
}

export interface ColorCode {
  name: string;
  hex: string;
  code?: string;
}

export interface ShadesGuide {
  color: string;
  intro: string[];
  names: string[];
  light: string[];
  bright: string[];
  dark: string[];
  codes: string[];
  cssExample: {
    selector: string;
    declaration: string;
  };
  pairings: string[];
}

export interface ColorCodePage {
  slug: string;
  name: string;
  h1?: string;
  label: string;
  badge: string;
  title: string;
  description: string;
  subtitle: string;
  intro: string[];
  faqs: ColorCodeFAQ[];
  colors: ColorCode[];
  guide?: ShadesGuide;
  showCode?: boolean;
  disclaimer?: string;
}

const PLATFORM_DISCLAIMER = 'Not affiliated with or endorsed by Mojang, Microsoft or Roblox.';

export const COLOR_CODE_PAGES: ColorCodePage[] = [
  {
    slug: 'minecraft',
    name: 'Minecraft Color Codes',
    label: '16 COLORS',
    badge: '§ and & codes',
    title: 'Minecraft Color Codes: All 16 § & & Codes List, HEX & RGB',
    description:
      'Complete Minecraft color codes list with all 16 § and & chat codes, HEX, RGB, and HSL values. Interactive Minecraft color codes generator for chat, signs, MOTD, and commands.',
    subtitle: 'All 16 Minecraft color codes (§ and &) with HEX, RGB, and HSL values — click any swatch to copy.',
    showCode: true,
    disclaimer: PLATFORM_DISCLAIMER,
    intro: [
      'Minecraft uses a section sign (§) or ampersand (&) followed by a single hex character (0–9 or a–f) to style text in chat, signs, books, item names, and server MOTDs. This interactive Minecraft color codes list includes all 16 classic chat colors alongside their exact HEX, RGB, and HSL values.',
      'Click any color tile above to preview it live and copy the section sign (§), ampersand (&), HEX, RGB, or HSL value in one click—making this page a fast, browser-based Minecraft color codes generator for builders, server admins, and plugin developers.',
    ],
    faqs: [
      {
        question: 'What are the Minecraft color codes?',
        answer:
          'Minecraft color codes are short formatting codes that change the color of text in the game. Each code starts with a section sign (§) followed by one hex digit, such as §6 for Gold, and the set covers 16 classic text colors. Many servers and plugins also accept & in place of §, depending on their setup.',
      },
      {
        question: 'What are all 16 colors in Minecraft?',
        answer:
          'The 16 Minecraft chat colors are Black (§0), Dark Blue (§1), Dark Green (§2), Dark Aqua (§3), Dark Red (§4), Dark Purple (§5), Gold (§6), Gray (§7), Dark Gray (§8), Blue (§9), Green (§a), Aqua (§b), Red (§c), Light Purple (§d), Yellow (§e), and White (§f). These are the classic colors listed on this page, with HEX, RGB, and HSL values on each swatch.',
      },
      {
        question: 'How do I use color codes in Minecraft?',
        answer:
          'Place the code directly before the text you want to color, such as §6Welcome! for Gold, and the color stays active until another code, §r, or a new line. In vanilla Java Edition, players cannot type § codes in chat, signs, or books, while servers and plugins may add colored text using § or & where they support it. Bedrock Edition handles codes differently, so check how they work on your version and device.',
      },
      {
        question: 'How do I use color codes in Minecraft chat?',
        answer:
          'In vanilla Java Edition, players cannot type § codes in chat; colored chat is provided by servers and plugins, which often accept & instead of § when configured. On Bedrock Edition, § codes can be typed in chat on platforms where you can enter the § character, so results can vary by device. Check with the server or your game version before relying on a code.',
      },
      {
        question: 'How do I use color codes in Minecraft Java Edition?',
        answer:
          'In vanilla Java Edition, players cannot type § codes in chat, signs, or books; signs are colored with dye, so § codes are not a player-controlled option there. Java servers can use plugins to color chat and text, and commands such as /tellraw and /title accept JSON text components with colors and HEX values in Java 1.16 and newer.',
      },
      {
        question: 'How do I use color codes on signs and books?',
        answer:
          'In vanilla Java Edition, players cannot type § codes on signs or in books; apply dye to color a sign, and books stay plain text unless changed by commands or add-ons. Bedrock Edition behaves differently and may allow § codes in text fields on some platforms, so test it on your device before relying on it.',
      },
      {
        question: 'How do I add color codes to a server MOTD?',
        answer:
          'For a Java Edition server, open server.properties and edit the motd= line, writing § as \\u00A7 with color codes such as motd=\\u00A76Gold \\u00A7bAqua. Save the file and restart the server so the new MOTD appears in the server list.',
      },
      {
        question: 'What color is &4 in Minecraft?',
        answer:
          '&4 is Dark Red, which has the HEX value #AA0000 and the section sign code §4. The ampersand form works only on servers or plugins that support & codes, so use §4 when a setup expects the section sign.',
      },
    ],
    colors: [
      { name: 'Black', hex: '#000000', code: '§0' },
      { name: 'Dark Blue', hex: '#0000AA', code: '§1' },
      { name: 'Dark Green', hex: '#00AA00', code: '§2' },
      { name: 'Dark Aqua', hex: '#00AAAA', code: '§3' },
      { name: 'Dark Red', hex: '#AA0000', code: '§4' },
      { name: 'Dark Purple', hex: '#AA00AA', code: '§5' },
      { name: 'Gold', hex: '#FFAA00', code: '§6' },
      { name: 'Gray', hex: '#AAAAAA', code: '§7' },
      { name: 'Dark Gray', hex: '#555555', code: '§8' },
      { name: 'Blue', hex: '#5555FF', code: '§9' },
      { name: 'Green', hex: '#55FF55', code: '§a' },
      { name: 'Aqua', hex: '#55FFFF', code: '§b' },
      { name: 'Red', hex: '#FF5555', code: '§c' },
      { name: 'Light Purple', hex: '#FF55FF', code: '§d' },
      { name: 'Yellow', hex: '#FFFF55', code: '§e' },
      { name: 'White', hex: '#FFFFFF', code: '§f' },
    ],
  },
  {
    slug: 'roblox',
    name: 'Roblox Color Codes',
    label: 'BRICKCOLORS',
    badge: 'BrickColor names',
    title: 'Roblox Color Codes: BrickColor HEX & RGB Values List',
    description:
      'Complete Roblox color codes list with BrickColor names, HEX and RGB values. Copy any Roblox color code for Roblox Studio builds, scripts, and UI.',
    subtitle:
      'Browse the full Roblox color codes list with BrickColor names, HEX and RGB values — click any swatch to copy.',
    disclaimer: PLATFORM_DISCLAIMER,
    intro: [
      'This Roblox color codes list pairs 43 popular BrickColor names with their exact HEX and RGB values. Roblox parts normally use BrickColor names in Studio, while scripts, interfaces, and design tools prefer numeric values. Having every Roblox color code in one visual reference makes it easy to match colors across a build and your game UI.',
      'Select any swatch to preview the color and view its Roblox color codes hex, rgb, and hsl values side by side. Copy a value with one click for Roblox Studio properties, Color3 scripts, CSS, or design files. This browser-based reference works on desktop and mobile. Open any color in the full Color Picker to fine-tune it.',
    ],
    faqs: [
      {
        question: 'What color codes does Roblox use?',
        answer:
          'Roblox uses BrickColor names for its built-in palette colors on parts and Color3 values for custom colors in Studio properties and Luau scripts. This page lists 43 BrickColor entries with their HEX, RGB, and HSL values so you can preview and copy them.',
      },
      {
        question: 'What are Roblox BrickColor codes?',
        answer:
          'Roblox BrickColor codes are predefined color names, each tied to a fixed RGB value, such as Bright Red (#C4281C) and Really Red (#FF0000) on this page. In scripts, use the exact official capitalization, for example BrickColor.new("Bright red") or BrickColor.new("Really red"), because BrickColor names are case-sensitive.',
      },
      {
        question: 'How do I change a part\'s color in Roblox Studio?',
        answer:
          'In Roblox Studio, select a Part, open the Properties window, and set the Color property to a Color3 value or the BrickColor property to a named BrickColor. In a script, you can use part.Color = Color3.fromRGB(255, 0, 0) or part.BrickColor = BrickColor.new("Really red").',
      },
      {
        question: 'How do I use a HEX color code in Roblox?',
        answer:
          'Use Color3.fromHex() with the hash included, for example part.Color = Color3.fromHex("#FF0000"), to apply a HEX code in a Luau script. BrickColor.new() does not take HEX strings, so choose a BrickColor by its exact name or use Color3 when you want to apply a HEX value.',
      },
      {
        question: 'How do I use an RGB color code in Roblox?',
        answer:
          'Use Color3.fromRGB(r, g, b) with channel values from 0 to 255, for example part.Color = Color3.fromRGB(255, 0, 0). If you prefer a standard palette color, BrickColor.new("Really red") represents the same RGB 255, 0, 0 values.',
      },
      {
        question: 'What is the difference between BrickColor and Color3?',
        answer:
          'BrickColor is a named entry from Roblox\'s built-in palette, while Color3 stores red, green, and blue channels directly and can represent custom colors. Use BrickColor.new("Really red") for a standard BrickColor, or Color3.fromRGB(255, 0, 0) and Color3.fromHex("#FF0000") when you need custom values.',
      },
      {
        question: 'What is the RGB value of Really Red in Roblox?',
        answer:
          'Really Red has the RGB value rgb(255, 0, 0) and the HEX code #FF0000. In Luau, that is Color3.fromRGB(255, 0, 0), Color3.fromHex("#FF0000"), or BrickColor.new("Really red").',
      },
      {
        question: 'Are these Roblox color codes free to use?',
        answer:
          'Yes, this Roblox color codes page is free to use for browsing and copying values into your projects. It is an independent reference and is not affiliated with or endorsed by Roblox.',
      },
    ],
    colors: [
      { name: 'White', hex: '#F2F3F3' },
      { name: 'Grey', hex: '#A1A5A2' },
      { name: 'Light Yellow', hex: '#F9E999' },
      { name: 'Brick Yellow', hex: '#D7C59A' },
      { name: 'Light Green (Mint)', hex: '#C2DAB8' },
      { name: 'Light Reddish Violet', hex: '#E8BAC8' },
      { name: 'Pastel Blue', hex: '#80BBDB' },
      { name: 'Nougat', hex: '#CC8E69' },
      { name: 'Bright Red', hex: '#C4281C' },
      { name: 'Bright Blue', hex: '#0D69AC' },
      { name: 'Bright Yellow', hex: '#F5CD30' },
      { name: 'Black', hex: '#1B2A35' },
      { name: 'Dark Grey', hex: '#6D6E6C' },
      { name: 'Dark Green', hex: '#287F47' },
      { name: 'Medium Green', hex: '#A1C48C' },
      { name: 'Bright Green', hex: '#4B974B' },
      { name: 'Bright Violet', hex: '#6B327C' },
      { name: 'Bright Orange', hex: '#DA8541' },
      { name: 'Gold', hex: '#DCBC81' },
      { name: 'Dark Red', hex: '#7B2E2F' },
      { name: 'Reddish Brown', hex: '#694028' },
      { name: 'Medium Stone Grey', hex: '#A3A2A5' },
      { name: 'Dark Stone Grey', hex: '#635F62' },
      { name: 'Light Stone Grey', hex: '#E5E4DF' },
      { name: 'Turquoise', hex: '#79B5B5' },
      { name: 'Brown', hex: '#7C5C46' },
      { name: 'Beige', hex: '#CABFA3' },
      { name: 'Institutional White', hex: '#F8F8F8' },
      { name: 'Really Black', hex: '#111111' },
      { name: 'Really Red', hex: '#FF0000' },
      { name: 'New Yeller', hex: '#FFFF00' },
      { name: 'Really Blue', hex: '#0000FF' },
      { name: 'Navy Blue', hex: '#002060' },
      { name: 'Cyan', hex: '#04AFEC' },
      { name: 'Magenta', hex: '#AA00AA' },
      { name: 'Pink', hex: '#FF66CC' },
      { name: 'Teal', hex: '#12EED4' },
      { name: 'Toothpaste', hex: '#00FFFF' },
      { name: 'Lime Green', hex: '#00FF00' },
      { name: 'Lavender', hex: '#8C5B9F' },
      { name: 'Pastel Green', hex: '#CCFFCC' },
      { name: 'Royal Purple', hex: '#6225D1' },
      { name: 'Hot Pink', hex: '#FF00BF' },
    ],
  },
  {
    slug: 'pink',
    name: 'Pink Color Codes',
    h1: 'Shades of Pink',
    label: 'ROSE TONES',
    badge: 'CSS color names',
    title: 'Shades of Pink: Pink Color Codes with HEX, RGB & HSL',
    description:
      'Browse 18 shades of pink with HEX, RGB, and HSL pink color codes. Compare Light Pink, Hot Pink, Deep Pink, and Lavender Blush, then copy any code in one click.',
    subtitle:
      'Explore 18 different shades of pink with names and pink color codes in HEX, RGB and HSL, from light pink to hot pink and deep pink.',
    intro: [
      'This tool brings together 18 shades of pink in one interactive list, pairing each named pink color code with exact HEX, RGB, and HSL values. From light pink color codes and hot pink color codes to deep pink color codes, the palette covers the different shades of pink used in websites, branding, UI, illustration, and digital art. Use the swatches above to compare shade names side by side and find the right shade of pink for your project.',
      'Click any tile to preview the shades of pink color, then copy its HEX, RGB, or HSL value in one click. You can also open any shade in the Color Picker to create custom tints, tones, and harmonies.',
    ],
    faqs: [
      {
        question: 'What are the different shades of pink?',
        answer:
          'The different shades of pink on this page range from pale Misty Rose (#FFE4E1) and Lavender Blush (#FFF0F5) to vivid Hot Pink (#FF69B4) and Magenta (#FF00FF), with 18 named colors in total. Each swatch includes its HEX, RGB, and HSL values so you can compare and copy them.',
      },
      {
        question: 'What are 10 popular shades of pink?',
        answer:
          'Ten popular shades of pink on this page include Pink (#FFC0CB), Light Pink (#FFB6C1), Hot Pink (#FF69B4), Deep Pink (#FF1493), Medium Violet Red (#C71585), Pale Violet Red (#DB7093), Misty Rose (#FFE4E1), Lavender Blush (#FFF0F5), Salmon (#FA8072), and Magenta (#FF00FF). Each one appears as a swatch above with its HEX, RGB, and HSL values.',
      },
      {
        question: 'What is the difference between light pink and hot pink?',
        answer:
          'Light Pink (#FFB6C1, rgb(255, 182, 193)) is a pale, soft pink, while Hot Pink (#FF69B4, rgb(255, 105, 180)) is brighter, more saturated, and much more vivid. Use Light Pink for gentle backgrounds and Hot Pink for bold accents where contrast allows.',
      },
      {
        question: 'What is the darkest shade of pink on this page?',
        answer:
          'Medium Violet Red (#C71585, rgb(199, 21, 133)) is the darkest shade of pink on this page. It is deeper than Deep Pink (#FF1493) and Pale Violet Red (#DB7093), so it works well for text, borders, or dark accents.',
      },
      {
        question: 'What colors go well with pink?',
        answer:
          'Pink goes well with neutrals such as white, cream, gray, and navy, and it also pairs nicely with greens like sage or mint for contrast. For softer palettes, pair pale pinks with lavender or plum, and use vivid pinks with charcoal or teal for stronger contrast.',
      },
      {
        question: 'What is the pink color code?',
        answer:
          'The standard pink color code is #FFC0CB, which converts to rgb(255, 192, 203). Select the Pink swatch above to preview it and copy its HEX, RGB, or HSL value.',
      },
      {
        question: 'What is the HEX code for hot pink?',
        answer:
          'Hot Pink has the HEX code #FF69B4, which converts to rgb(255, 105, 180). For a deeper option on this page, Deep Pink is #FF1493.',
      },
      {
        question: 'What is the HEX code for light pink?',
        answer:
          'Light Pink has the HEX code #FFB6C1, which converts to rgb(255, 182, 193). For a paler shade on this page, try Misty Rose (#FFE4E1) or Lavender Blush (#FFF0F5).',
      },
    ],
    colors: [
      { name: 'Pink', hex: '#FFC0CB' },
      { name: 'Light Pink', hex: '#FFB6C1' },
      { name: 'Hot Pink', hex: '#FF69B4' },
      { name: 'Deep Pink', hex: '#FF1493' },
      { name: 'Medium Violet Red', hex: '#C71585' },
      { name: 'Pale Violet Red', hex: '#DB7093' },
      { name: 'Misty Rose', hex: '#FFE4E1' },
      { name: 'Lavender Blush', hex: '#FFF0F5' },
      { name: 'Light Coral', hex: '#F08080' },
      { name: 'Salmon', hex: '#FA8072' },
      { name: 'Light Salmon', hex: '#FFA07A' },
      { name: 'Rosy Brown', hex: '#BC8F8F' },
      { name: 'Thistle', hex: '#D8BFD8' },
      { name: 'Plum', hex: '#DDA0DD' },
      { name: 'Orchid', hex: '#DA70D6' },
      { name: 'Violet', hex: '#EE82EE' },
      { name: 'Magenta', hex: '#FF00FF' },
      { name: 'Indian Red', hex: '#CD5C5C' },
    ],
    guide: {
      color: 'pink',
      intro: [
        'Pink sits between red and violet, and its range is unusually wide: a barely-there blush can anchor a calm interface, while a saturated hot pink can accent a call to action. This guide organizes the 18 pink shades on this page into light, bright, and dark groups, explains how the names fit together, and shows how to apply the HEX, RGB, and HSL values in your own work. Use the swatches above to preview and copy any code.',
      ],
      names: [
        'The 18 shades fall into three loose groups rather than a strict system. Light pinks add white to the hue and read as blush, rose-tinted white, and soft lilac-pink. Bright pinks keep saturation high and move from warm coral-pink to cool violet-pink, which is why two swatches can feel very different even when both are labeled pink. Dark pinks lower lightness or mute the color with gray, producing dusty rose, berry, and muted earth-rose tones.',
        'Because the collection mixes standard CSS names with adjacent warm and cool hues, compare swatches by hue and lightness instead of trusting the name alone. The tiles above pair every name with its exact code so you can match a shade to a design role quickly.',
      ],
      light: [
        'Seven shades in this palette are light enough for large surfaces. Lavender Blush (<code class="font-mono text-xs text-ink">#FFF0F5</code>), at 97% lightness, is almost white with a pink hint, while Misty Rose (<code class="font-mono text-xs text-ink">#FFE4E1</code>) sits at 94% and leans slightly warm. Pink (<code class="font-mono text-xs text-ink">#FFC0CB</code>) and Light Pink (<code class="font-mono text-xs text-ink">#FFB6C1</code>) are the familiar pastels, both around 86–88% lightness, and work well for cards, alert backgrounds, and hero panels. Thistle (<code class="font-mono text-xs text-ink">#D8BFD8</code>) and Plum (<code class="font-mono text-xs text-ink">#DDA0DD</code>) shift toward violet at 80% and 75% lightness, while Light Salmon (<code class="font-mono text-xs text-ink">#FFA07A</code>) brings a peach edge at 74%. Charcoal text (<code class="font-mono text-xs text-ink">#171717</code>) clears 8.6:1 or better on all seven, so it makes a reliable label color on these pale surfaces.',
      ],
      bright: [
        'The bright group is where pink becomes an accent color. Hot Pink (<code class="font-mono text-xs text-ink">#FF69B4</code>) mixes full saturation with 71% lightness, so it stays vivid without feeling neon, while Deep Pink (<code class="font-mono text-xs text-ink">#FF1493</code>) drops to 54% lightness and reads as an intense magenta-pink. Magenta (<code class="font-mono text-xs text-ink">#FF00FF</code>) is the purest and most electric option here at 50% lightness. For cooler, softer brights, Violet (<code class="font-mono text-xs text-ink">#EE82EE</code>) and Orchid (<code class="font-mono text-xs text-ink">#DA70D6</code>) lean toward violet at roughly 300° hue. Light Coral (<code class="font-mono text-xs text-ink">#F08080</code>) and Salmon (<code class="font-mono text-xs text-ink">#FA8072</code>) bring warmth and a coral note, making them useful for decorative highlights, icon fills, and illustration. None of the seven reaches 4.5:1 against white, so avoid using them for text or links on light backgrounds; use them for borders, accents, and button fills with dark charcoal text (4.9:1 to 7.7:1), and test contrast before placing any label on them.',
      ],
      dark: [
        'Four shades cover the deeper end. Medium Violet Red (<code class="font-mono text-xs text-ink">#C71585</code>) is the darkest here at 43% lightness and 81% saturation; it works for headings, button fills with white text, and bold borders, and its 5.4:1 contrast against white clears AA for normal text. Pale Violet Red (<code class="font-mono text-xs text-ink">#DB7093</code>) is a softer dusty rose at 65% lightness, and Indian Red (<code class="font-mono text-xs text-ink">#CD5C5C</code>) adds a warm brick-rose cast at 58%; Rosy Brown (<code class="font-mono text-xs text-ink">#BC8F8F</code>) is the most muted at 65% lightness and 25% saturation. Those three measure only 3.1:1, 4.0:1, and 2.8:1 against white, so do not use them for text or links on light backgrounds; instead, use them for borders, fills behind dark charcoal text (5.8:1, 4.5:1, and 6.4:1), and accents on pale surfaces.',
      ],
      codes: [
        'Every swatch in the panel can be copied as HEX, RGB, or HSL, and the three values describe exactly the same color. Pink, the first card, is <code class="font-mono text-xs text-ink">#FFC0CB</code> in HEX, <code class="font-mono text-xs text-ink">rgb(255, 192, 203)</code> in RGB, and <code class="font-mono text-xs text-ink">hsl(350, 100%, 88%)</code> in HSL. Here is that shade as a badge background behind dark text:',
        'Use the HEX string when you are pasting into a stylesheet, a token file, or a design app\'s color field; the six digits travel easily between tools. Choose RGB when a canvas, shader, or translucent overlay needs separate channel numbers, and reach for HSL when you want to create a pressed state by lowering lightness while keeping the pink\'s hue and saturation intact. On a white page, <code class="font-mono text-xs text-ink">#FFC0CB</code> is a surface color rather than a text color—charcoal text on it measures 11.7:1—so keep pink fills behind readable dark labels. Need a format that is not on the list? Run it through our <a href="/hex-to-rgb" class="text-link hover:underline">HEX to RGB</a>, <a href="/rgb-to-hex" class="text-link hover:underline">RGB to HEX</a>, or <a href="/hex-to-hsl" class="text-link hover:underline">HEX to HSL</a> converter.',
      ],
      cssExample: {
        selector: '.pink-badge',
        declaration: 'background-color: #FFC0CB;',
      },
      pairings: [
        'Because pink already carries warmth, it pairs best with colors that either calm it down or echo its hue. Crisp white, cream, warm gray, and navy keep bright pinks from overwhelming a layout, while charcoal text on pale pink surfaces stays readable at 8.6:1 or better. For soft palettes, combine pale pinks with lavender or soft purple from the same cool side of the palette, or add sage and mint for a gentle complementary balance. Vivid pinks stand out against deep teal or forest green, and a single metallic gold or rose-gold accent can make the brighter shades feel more polished. Explore neighboring collections in the <a href="/color-library" class="text-link hover:underline">Color Library</a> or open any shade in the Color Picker to test pairings.',
      ],
    },
  },
  {
    slug: 'red',
    name: 'Red Color Codes',
    h1: 'Shades of Red',
    label: 'WARM REDS',
    badge: 'CSS color names',
    title: 'Shades of Red: Red Color Codes with HEX, RGB & HSL',
    description:
      'Explore 18 different shades of red with names and shades of red hex codes in RGB and HSL. Compare dark shades of red like Maroon and Dark Red with Crimson and Tomato.',
    subtitle:
      'Explore 18 different shades of red with names and color codes in HEX, RGB and HSL, from dark red and maroon to crimson and tomato.',
    intro: [],
    faqs: [
      {
        question: 'What are the different shades of red?',
        answer:
          'Different shades of red range from pale Misty Rose (#FFE4E1) and Light Coral (#F08080) to vivid Red (#FF0000) and deep Maroon (#800000). This page shows 18 named reds, including Crimson, Fire Brick, Tomato, Orange Red, and warm reddish browns like Sienna.',
      },
      {
        question: 'What are 10 popular shades of red?',
        answer:
          'Ten popular shades of red on this page are Red (#FF0000), Dark Red (#8B0000), Crimson (#DC143C), Fire Brick (#B22222), Maroon (#800000), Indian Red (#CD5C5C), Tomato (#FF6347), Orange Red (#FF4500), Coral (#FF7F50), and Salmon (#FA8072). Click any swatch above to view and copy its HEX, RGB, and HSL codes.',
      },
      {
        question: 'How many shades of red are there?',
        answer:
          'There is no fixed number of shades of red because digital screens can display millions of subtle red variations across RGB and HSL values. This page features 18 standard named shades of red so you can compare distinct light, bright, and dark tones side by side.',
      },
      {
        question: 'What is the darkest shade of red on this page?',
        answer:
          'Maroon (#800000, rgb(128, 0, 0)) is the darkest shade of red on this page, with 25% lightness in HSL. Dark Red (#8B0000, rgb(139, 0, 0)) is the next darkest option.',
      },
      {
        question: 'What is the difference between red, crimson and maroon?',
        answer:
          'Red (#FF0000, rgb(255, 0, 0)) is a pure, fully saturated primary red. Crimson (#DC143C, rgb(220, 20, 60)) is slightly cooler with a touch of blue, while Maroon (#800000, rgb(128, 0, 0)) is much darker at half the red brightness.',
      },
      {
        question: 'What colors go well with red?',
        answer:
          'Red pairs cleanly with crisp neutrals like white, cream, charcoal, and navy for high-contrast layouts. For warmer palettes, combine red with gold, sand, or warm brown, or use teal and sage green for complementary contrast.',
      },
      {
        question: 'What is the red color code?',
        answer:
          'The standard red color code is #FF0000, which equals rgb(255, 0, 0) and hsl(0, 100%, 50%). Select the Red card above to preview it and copy any format in one click.',
      },
      {
        question: 'What is the HEX code for dark red?',
        answer:
          'Dark Red has the HEX code #8B0000, which converts to rgb(139, 0, 0). If you need an even deeper shade on this page, Maroon is #800000.',
      },
      {
        question: 'What is the HEX code for crimson?',
        answer:
          'Crimson has the HEX code #DC143C, which converts to rgb(220, 20, 60). It sits between pure Red (#FF0000) and Fire Brick (#B22222) in brightness.',
      },
    ],
    colors: [
      { name: 'Red', hex: '#FF0000' },
      { name: 'Dark Red', hex: '#8B0000' },
      { name: 'Crimson', hex: '#DC143C' },
      { name: 'Fire Brick', hex: '#B22222' },
      { name: 'Indian Red', hex: '#CD5C5C' },
      { name: 'Light Coral', hex: '#F08080' },
      { name: 'Salmon', hex: '#FA8072' },
      { name: 'Dark Salmon', hex: '#E9967A' },
      { name: 'Tomato', hex: '#FF6347' },
      { name: 'Coral', hex: '#FF7F50' },
      { name: 'Orange Red', hex: '#FF4500' },
      { name: 'Maroon', hex: '#800000' },
      { name: 'Rosy Brown', hex: '#BC8F8F' },
      { name: 'Misty Rose', hex: '#FFE4E1' },
      { name: 'Light Salmon', hex: '#FFA07A' },
      { name: 'Brown', hex: '#A52A2A' },
      { name: 'Saddle Brown', hex: '#8B4513' },
      { name: 'Sienna', hex: '#A0522D' },
    ],
    guide: {
      color: 'red',
      intro: [
        'Red carries more visual weight than almost any other hue, which makes it powerful for alerts, calls to action, and brand accents—and easy to overdo. This guide organizes the 18 red and red-adjacent shades on this page into light, bright, and dark groups, explains the naming patterns, and shows how to use the HEX, RGB, and HSL values in CSS and design tools. Preview any swatch above to copy its code in one click.',
      ],
      names: [
        'The 18 names mix pure reds, warm orange-leaning reds, cool crimson, and earthy red-browns. Rather than one linear scale, think of the collection as three overlapping families: soft coral and salmon tones lightened toward pink, saturated signal reds near full chroma, and deeper brick, maroon, and wood tones. Some names describe temperature—crimson reads cooler because it carries a small blue channel, while coral and tomato sit close to orange. Earthy names such as sienna and saddle brown extend red into terracotta territory.',
        'Because the tiles above pair each name with its exact HEX, RGB, and HSL values, compare hue and lightness side by side instead of relying on the label alone.',
      ],
      light: [
        'Six shades sit at the lighter, softer end. Misty Rose (<code class="font-mono text-xs text-ink">#FFE4E1</code>) is the palest at 94% lightness, a warm blush-white that works as a tinted background or error surface. Light Salmon (<code class="font-mono text-xs text-ink">#FFA07A</code>), Light Coral (<code class="font-mono text-xs text-ink">#F08080</code>), and Salmon (<code class="font-mono text-xs text-ink">#FA8072</code>) are all around 71–74% lightness with high saturation, giving them a fresh coral character that suits illustrations, tinted panels, and hover states. Dark Salmon (<code class="font-mono text-xs text-ink">#E9967A</code>) is slightly muted at 70% lightness and 72% saturation, while Rosy Brown (<code class="font-mono text-xs text-ink">#BC8F8F</code>) is the quietest of the group at 65% lightness and just 25% saturation. Charcoal text (<code class="font-mono text-xs text-ink">#171717</code>) clears 6.3:1 or better on all six, so it is a safe label color when these shades are used as backgrounds.',
      ],
      bright: [
        'Five shades deliver the strongest signal. Red (<code class="font-mono text-xs text-ink">#FF0000</code>) is fully saturated at 50% lightness, the reference point for pure red, and Orange Red (<code class="font-mono text-xs text-ink">#FF4500</code>) matches its lightness while shifting the hue toward orange for urgent alerts and notification badges. Tomato (<code class="font-mono text-xs text-ink">#FF6347</code>) and Coral (<code class="font-mono text-xs text-ink">#FF7F50</code>) keep full saturation but raise lightness to 64% and 66%, making them warmer and more approachable for accent fills and playful branding. Crimson (<code class="font-mono text-xs text-ink">#DC143C</code>) sits at 47% lightness with a cooler 348° hue and slightly lower saturation, which gives it a more formal, editorial feel. Against white, Crimson is the only one of the five that reaches 4.5:1 for normal text (5.0:1); Red (4.0:1) and Orange Red (3.4:1) clear only the 3:1 large-text threshold, and Tomato (2.95:1) and Coral (2.5:1) fall below it. Use non-Crimson shades for fills, borders, and accents, and test any label placed on them.',
      ],
      dark: [
        'Seven shades provide depth and weight. Maroon (<code class="font-mono text-xs text-ink">#800000</code>) is the darkest at 25% lightness, closely followed by Dark Red (<code class="font-mono text-xs text-ink">#8B0000</code>) at 27%; both hold full saturation and clear AA with white text (11.0:1 and 10.0:1), making them reliable for buttons, banners, and error text on light backgrounds. Saddle Brown (<code class="font-mono text-xs text-ink">#8B4513</code>) at 31% lightness and Sienna (<code class="font-mono text-xs text-ink">#A0522D</code>) at 40% shift toward wood and terracotta, while Brown (<code class="font-mono text-xs text-ink">#A52A2A</code>) and Fire Brick (<code class="font-mono text-xs text-ink">#B22222</code>) keep a warmer red core at 41–42% lightness. Indian Red (<code class="font-mono text-xs text-ink">#CD5C5C</code>) is the lightest of this group at 58% lightness with muted 53% saturation, bridging toward dusty rose; at 4.0:1 on white it is better used for borders, accents, or fills with dark charcoal text (4.5:1) than for normal-size text or links on light backgrounds. In dark mode, the pale shades from the light group above remain the safer choices for text, while these deep tones suit surfaces and borders.',
      ],
      codes: [
        'Above, each red card exposes its exact HEX, RGB, and HSL numbers, so switching formats never requires guesswork. Pure Red is written <code class="font-mono text-xs text-ink">#FF0000</code>, <code class="font-mono text-xs text-ink">rgb(255, 0, 0)</code>, or <code class="font-mono text-xs text-ink">hsl(0, 100%, 50%)</code> depending on where it will be used. Lower down in the palette, Dark Red (<code class="font-mono text-xs text-ink">#8B0000</code>) makes a practical destructive-action fill that clears AA with white text (10.0:1):',
        'Stylesheets, SVG fills, and JSON color tokens usually call for the HEX form, while RGB works better for per-channel math, canvas drawing, and alpha blending with rgba(). HSL is the easiest format for building a consistent family of states—change only the lightness value to step from a light tint to a deep shade. Contrast matters with red: at 4.0:1 on white, <code class="font-mono text-xs text-ink">#FF0000</code> falls short of AA for ordinary text and links, whereas Crimson (<code class="font-mono text-xs text-ink">#DC143C</code>) reaches 5.0:1 and is the safer choice for small type on a white background. The <a href="/hex-to-rgb" class="text-link hover:underline">HEX to RGB</a>, <a href="/rgb-to-hex" class="text-link hover:underline">RGB to HEX</a>, and <a href="/hex-to-hsl" class="text-link hover:underline">HEX to HSL</a> converters cover any red not shown here.',
      ],
      cssExample: {
        selector: '.delete-button',
        declaration: 'background-color: #8B0000;',
      },
      pairings: [
        'Red works best when balanced with calm neutrals or deliberate contrast. Crisp white, off-white, warm cream, charcoal, and navy let bright reds stand out without overwhelming a layout, while deep reds pair naturally with gold, sand, and warm brown. For a classic grounded palette, combine deep reds with navy and brass, or pair true red with charcoal and a single warm neutral. If you want complementary contrast, add sage, mint, or deep teal and let red stay the dominant accent. In interface work, reserve vivid reds for accent fills, primary action backgrounds, and status indicators, and check label contrast on each surface while neutral surfaces carry the rest of the page. Browse the <a href="/color-library" class="text-link hover:underline">Color Library</a> for related palettes or open a shade in the Color Picker to test combinations.',
      ],
    },
  },
  {
    slug: 'yellow',
    name: 'Yellow Color Codes',
    h1: 'Shades of Yellow',
    label: 'SUNNY YELLOWS',
    badge: 'CSS + popular names',
    title: 'Shades of Yellow: HEX, RGB & HSL Color Values',
    description:
      'Compare 26 shades of yellow with their names and HEX, RGB, and HSL values, from Light Yellow and Lemon Yellow to Gold, Dark Yellow, and Olive. Copy any code in one click.',
    subtitle:
      'Explore 26 different shades of yellow with names and color codes in HEX, RGB and HSL, from light yellow and lemon to gold and dark yellow.',
    intro: [
      'This collection brings together 26 yellow shades with their exact HEX, RGB, and HSL values, grouped into light, bright, and dark sets for easy comparison.',
      'Use the swatches above to preview any shade and copy its code in one click, or open it in the Color Picker to fine-tune it.',
    ],
    faqs: [
      {
        question: 'What are the different shades of yellow?',
        answer:
          'Yellow shades range from pale creams like Light Yellow (#FFFFE0) to vivid brights like Neon Yellow (#E6FF00) and deeper tones such as Dark Goldenrod (#B8860B). This page groups 26 named shades into light, bright, and dark sets so you can compare them side by side.',
      },
      {
        question: 'What are some names for shades of yellow?',
        answer:
          'Names on this page include Yellow, Bright Yellow, Neon Yellow, Lemon Yellow, Light Yellow, Butter Yellow, Gold, Dark Yellow, and Olive. There are 26 named shades in total, each paired with its HEX, RGB, and HSL values.',
      },
      {
        question: 'How many shades of yellow are there?',
        answer:
          'There is no fixed number of shades of yellow, because screens can display millions of subtle variations. This page shows 26 named yellow and yellow-adjacent shades, grouped into 13 light, 7 bright, and 6 dark colors.',
      },
      {
        question: 'What is the HEX code for pure yellow?',
        answer:
          'Pure yellow is #FFFF00, which converts to rgb(255, 255, 0) and hsl(60, 100%, 50%). It is listed as Yellow on this page and sits in the bright group.',
      },
      {
        question: 'What is the HEX code for light yellow?',
        answer:
          'Light Yellow is #FFFFE0, which converts to rgb(255, 255, 224) and hsl(60, 100%, 94%). Related pale shades on this page include Lemon Chiffon (#FFFACD), Cornsilk (#FFF8DC), and Papaya Whip (#FFEFD5).',
      },
      {
        question: 'What is the HEX code for dark yellow?',
        answer:
          'Dark Yellow is #D4A017, which converts to rgb(212, 160, 23) and hsl(43, 80%, 46%). Related deeper options on this page include Dark Goldenrod (#B8860B), Goldenrod (#DAA520), and Olive (#808000).',
      },
      {
        question: 'What is the difference between yellow and gold?',
        answer:
          'Yellow (#FFFF00) is a pure, fully saturated hue, while Gold (#FFD700) is a warmer, slightly orange-leaning yellow with a richer, metallic feel in design. Both sit at 50% HSL lightness, but Gold has a lower hue angle of 51° compared with 60° for Yellow.',
      },
      {
        question: 'What colors go well with yellow?',
        answer:
          'Yellow pairs well with charcoal, navy, and deep brown for strong contrast, and with cream or white when you use dark text nearby. Sage green, teal, and soft grey also balance bright yellows, while purple or lavender adds a bold complementary accent.',
      },
    ],
    colors: [
      { name: 'Yellow', hex: '#FFFF00' },
      { name: 'Bright Yellow', hex: '#FFEA00' },
      { name: 'Neon Yellow', hex: '#E6FF00' },
      { name: 'Lemon Yellow', hex: '#FFF44F' },
      { name: 'Light Yellow', hex: '#FFFFE0' },
      { name: 'Butter Yellow', hex: '#FFF1A8' },
      { name: 'Aesthetic Yellow', hex: '#F6E7A1' },
      { name: 'Lemon Chiffon', hex: '#FFFACD' },
      { name: 'Pale Goldenrod', hex: '#EEE8AA' },
      { name: 'Khaki', hex: '#F0E68C' },
      { name: 'Dark Khaki', hex: '#BDB76B' },
      { name: 'Gold', hex: '#FFD700' },
      { name: 'Goldenrod', hex: '#DAA520' },
      { name: 'Dark Goldenrod', hex: '#B8860B' },
      { name: 'Dark Yellow', hex: '#D4A017' },
      { name: 'Cornsilk', hex: '#FFF8DC' },
      { name: 'Wheat', hex: '#F5DEB3' },
      { name: 'Moccasin', hex: '#FFE4B5' },
      { name: 'Papaya Whip', hex: '#FFEFD5' },
      { name: 'Blanched Almond', hex: '#FFEBCD' },
      { name: 'Bisque', hex: '#FFE4C4' },
      { name: 'Navajo White', hex: '#FFDEAD' },
      { name: 'Tan', hex: '#D2B48C' },
      { name: 'Olive', hex: '#808000' },
      { name: 'Yellow Green', hex: '#9ACD32' },
      { name: 'Green Yellow', hex: '#ADFF2F' },
    ],
    guide: {
      color: 'yellow',
      intro: [
        'Yellow is the most luminous hue on the color wheel, and small changes in lightness or saturation move it from soft cream to sharp lemon to earthy olive. This guide organizes the 26 yellow shades on this page into light, bright, and dark groups, explains how their names relate, and shows how to use the HEX, RGB, and HSL values in your work. Preview any swatch above to inspect a shade and copy its code in one click.',
      ],
      names: [
        'Yellow is unusual because many named yellows are tints or shades of the same narrow band of hues, yet they can look very different. The 26 names here fall into three practical families: pale tints mixed toward white, such as cream, chiffon, and almond tones; vivid yellows near full saturation, including the pure, bright, neon, and lemon end of the palette; and deeper or greyer tones where lightness drops or neutral gray mutes the color.',
        'The collection also mixes standard CSS names with common design names and nearby yellow-greens, so some swatches lean warm and golden while others pull toward green. Each tile pairs the name with its exact values, making it easier to compare by hue, saturation, and lightness rather than by label alone.',
      ],
      light: [
        'Thirteen shades make up the light group, and all of them work as backgrounds, fills, or soft highlights rather than body text. Light Yellow (<code class="font-mono text-xs text-ink">#FFFFE0</code>) and Cornsilk (<code class="font-mono text-xs text-ink">#FFF8DC</code>) sit at 93–94% lightness and read almost as warm white, while Papaya Whip (<code class="font-mono text-xs text-ink">#FFEFD5</code>), Lemon Chiffon (<code class="font-mono text-xs text-ink">#FFFACD</code>), and Blanched Almond (<code class="font-mono text-xs text-ink">#FFEBCD</code>) add subtle orange or lemon casts around 90–92% lightness.',
        'Bisque (<code class="font-mono text-xs text-ink">#FFE4C4</code>), Moccasin (<code class="font-mono text-xs text-ink">#FFE4B5</code>), and Navajo White (<code class="font-mono text-xs text-ink">#FFDEAD</code>) bring a slightly peachier warmth at 84–88%, and Butter Yellow (<code class="font-mono text-xs text-ink">#FFF1A8</code>) keeps full saturation at 83%. Wheat (<code class="font-mono text-xs text-ink">#F5DEB3</code>) and Aesthetic Yellow (<code class="font-mono text-xs text-ink">#F6E7A1</code>) are a little more muted, making them calm choices for panels and packaging, while Pale Goldenrod (<code class="font-mono text-xs text-ink">#EEE8AA</code>) at 67% saturation and Khaki (<code class="font-mono text-xs text-ink">#F0E68C</code>) at 75% lightness round out the cream and khaki end. Use dark brown, charcoal, or near-black text on every one of these pale shades; light text disappears against them.',
      ],
      bright: [
        'Seven shades carry the saturated, high-energy end of the palette. Yellow (<code class="font-mono text-xs text-ink">#FFFF00</code>), Bright Yellow (<code class="font-mono text-xs text-ink">#FFEA00</code>), Neon Yellow (<code class="font-mono text-xs text-ink">#E6FF00</code>), and Gold (<code class="font-mono text-xs text-ink">#FFD700</code>) all sit at 50% lightness with full saturation, but their hue angles spread from warm gold at 51° through pure yellow at 60° to a cooler, slightly green neon at 66°.',
        'Lemon Yellow (<code class="font-mono text-xs text-ink">#FFF44F</code>) keeps full saturation while raising lightness to 65%, giving it a softer, sunnier feel. Green Yellow (<code class="font-mono text-xs text-ink">#ADFF2F</code>) and Yellow Green (<code class="font-mono text-xs text-ink">#9ACD32</code>) push the hue toward green at 84° and 80°, with Yellow Green reducing saturation to 61% for a more natural chartreuse. These shades are best for buttons, badges, icons, and small accents; because they are so bright, pair them with dark text and test contrast before using them on large text blocks.',
      ],
      dark: [
        'Six shades add depth, warmth, and a more earthy character. Goldenrod (<code class="font-mono text-xs text-ink">#DAA520</code>), Dark Yellow (<code class="font-mono text-xs text-ink">#D4A017</code>), and Dark Goldenrod (<code class="font-mono text-xs text-ink">#B8860B</code>) share a hue near 43° but step down in lightness from 49% to 46% and 38%, moving from bright mustard to a deep ochre.',
        'Dark Khaki (<code class="font-mono text-xs text-ink">#BDB76B</code>) lowers saturation to 38% at 58% lightness, making it the quietest option for borders and muted panels, while Tan (<code class="font-mono text-xs text-ink">#D2B48C</code>) shifts warmer and lighter at 69% lightness with 44% saturation for a soft sand tone. Olive (<code class="font-mono text-xs text-ink">#808000</code>) is the darkest shade on the page at 25% lightness, and its full saturation keeps it from looking grey. Use these deeper yellows for headings, outlined buttons, charts, and grounding accents against paler tones.',
      ],
      codes: [
        'Each swatch gives the same color in HEX, RGB, and HSL so you can copy the format that fits your project. Yellow, the base swatch in this collection, is <code class="font-mono text-xs text-ink">#FFFF00</code> in HEX, <code class="font-mono text-xs text-ink">rgb(255, 255, 0)</code> in RGB, and <code class="font-mono text-xs text-ink">hsl(60, 100%, 50%)</code> in HSL. One CSS rule is enough to apply it:',
        'HEX is compact for stylesheets, CSS variables, design tokens, and SVG fills. RGB is useful when you need separate channels or transparency, and HSL makes it easy to create hover and pressed states by lowering lightness while keeping hue and saturation steady. Yellow needs extra care with text contrast: yellow text is hard to read on white, and even saturated bright yellows should carry dark text rather than white on top of them. Use dark brown, charcoal, or near-black labels on light and bright yellows, and reserve yellow text for dark backgrounds where it stands out. The copy buttons in the panel above work for all three formats, and our <a href="/hex-to-rgb" class="text-link hover:underline">HEX to RGB</a>, <a href="/rgb-to-hex" class="text-link hover:underline">RGB to HEX</a>, and <a href="/hex-to-hsl" class="text-link hover:underline">HEX to HSL</a> converters handle any value you need to translate.',
      ],
      cssExample: {
        selector: '.yellow-highlight',
        declaration: 'background-color: #FFFF00;',
      },
      pairings: [
        'Because yellow reflects so much light, it works best beside colors that either anchor it or echo its warmth. Charcoal, navy, and deep brown give bright yellows strong contrast without competing for attention, while cream and soft grey keep pale yellows feeling calm. In softer palettes, pair butter or cream tones with sage green, olive, or a warm neutral for a natural, grounded look. Teal and blue-green provide a clean complementary contrast, and lavender or soft purple adds a bolder accent that balances yellow\'s energy. For branding, let one yellow carry the accent role and keep the rest of the palette neutral so the color stays effective. Explore neighboring collections in the <a href="/color-library" class="text-link hover:underline">Color Library</a> or open any shade in the Color Picker to test pairings.',
      ],
    },
  },
  {
    slug: 'blue',
    name: 'Blue Color Codes',
    h1: 'Shades of Blue',
    label: 'COOL BLUES',
    badge: 'CSS color names',
    title: 'Shades of Blue – Color Chart | The Color Picker',
    description:
      'Browse shades of blue from light to dark. Click any swatch to copy its HEX, RGB or HSL code for your website or design project.',
    subtitle:
      'Explore 18 different shades of blue with names and blue color codes in HEX, RGB and HSL, from light blue and baby blue to royal blue, sky blue and navy.',
    intro: [
      'Explore 18 shades of blue in one interactive list, with names and blue color codes in HEX, RGB, and HSL. From light shades of blue such as Alice Blue and Powder Blue to bright blues like Royal Blue and Dodger Blue and dark shades of blue like Navy and Midnight Blue, this palette covers the different shades of blue used on websites, in branding, UI, and digital art. Use the swatches above to compare all shades of blue side by side and find the right tone for your project.',
      'Click any tile to preview the shades of blue color and copy its blue color codes hex, rgb, or hsl value in one click. You can also open any shade in the Color Picker to build lighter or darker variants.',
    ],
    faqs: [
      {
        question: 'What are 5 shades of blue?',
        answer:
          'Five shades of blue on this page are Blue (#0000FF), Royal Blue (#4169E1), Sky Blue (#87CEEB), Light Blue (#ADD8E6), and Navy (#000080). They cover a range from a pale sky tint and soft pastel to vivid primary blue and deep navy. Click any swatch above to preview it and copy its HEX, RGB, or HSL value.',
      },
      {
        question: 'What are 10 different shades of blue?',
        answer:
          'Ten different shades of blue shown above are Blue (#0000FF), Royal Blue (#4169E1), Dodger Blue (#1E90FF), Deep Sky Blue (#00BFFF), Sky Blue (#87CEEB), Light Blue (#ADD8E6), Baby Blue (#89CFF0), Steel Blue (#4682B4), Dark Blue (#00008B), and Navy (#000080). The full palette contains 18 swatches, each with HEX, RGB, and HSL values you can copy in one click.',
      },
      {
        question: 'What are the names for shades of blue?',
        answer:
          'Names on this page include Blue, Royal Blue, Dodger Blue, Deep Sky Blue, Sky Blue, Light Sky Blue, Light Blue, Baby Blue, Powder Blue, Alice Blue, Steel Blue, Cornflower Blue, Slate Blue, Medium Blue, Dark Blue, Navy, Midnight Blue, and Dark Slate Blue. Some names are standard CSS color names, while others are widely used design labels for blue tints and tones. Each name is paired with its exact HEX, RGB, and HSL code in the swatches above.',
      },
      {
        question: 'What color is royal blue?',
        answer:
          'Royal Blue is #4169E1, which converts to rgb(65, 105, 225) and hsl(225, 73%, 57%). On this page it sits in the bright group as a vivid blue with a slight violet cast. White text on Royal Blue measures 4.85:1, so it passes AA for normal text.',
      },
      {
        question: 'What is the HEX code for blue?',
        answer:
          'The pure blue swatch is #0000FF, which converts to rgb(0, 0, 255) and hsl(240, 100%, 50%). It appears first in the palette above and clears 8.59:1 against white for normal text. Select the Blue tile to copy the HEX, RGB, or HSL value.',
      },
      {
        question: 'What are some light shades of blue?',
        answer:
          'Light shades of blue on this page include Alice Blue (#F0F8FF), Powder Blue (#B0E0E6), Light Blue (#ADD8E6), Light Sky Blue (#87CEFA), Sky Blue (#87CEEB), Baby Blue (#89CFF0), and Cornflower Blue (#6495ED). They range from barely tinted white to soft pastels with cyan or violet undertones. Use charcoal text on these pale surfaces, where contrast ranges from 6.03:1 to 16.71:1.',
      },
      {
        question: 'What are some dark shades of blue?',
        answer:
          'Dark shades of blue on this page are Navy (#000080), Dark Blue (#00008B), Midnight Blue (#191970), and Dark Slate Blue (#483D8B). They range from 25% to 39% HSL lightness and all work well with white text at 9.07:1 or better. Against white, they also clear AA as text colors.',
      },
      {
        question: 'How do I choose a good shade of blue for a website?',
        answer:
          'Start with the role the color needs to play: use pale tints such as Alice Blue or Powder Blue for backgrounds, mid-range blues for borders and accents, and deeper shades such as Navy or Royal Blue for buttons and headings with white text. Check contrast before committing, since lighter blues like Light Blue and Sky Blue fall below 4.5:1 against white and should stay behind dark charcoal text. Preview swatches above, copy the HEX, RGB, or HSL code, and open a shade in the Color Picker if you want to test variants.',
      },
    ],
    colors: [
      { name: 'Blue', hex: '#0000FF' },
      { name: 'Royal Blue', hex: '#4169E1' },
      { name: 'Dodger Blue', hex: '#1E90FF' },
      { name: 'Deep Sky Blue', hex: '#00BFFF' },
      { name: 'Sky Blue', hex: '#87CEEB' },
      { name: 'Light Sky Blue', hex: '#87CEFA' },
      { name: 'Light Blue', hex: '#ADD8E6' },
      { name: 'Baby Blue', hex: '#89CFF0' },
      { name: 'Powder Blue', hex: '#B0E0E6' },
      { name: 'Alice Blue', hex: '#F0F8FF' },
      { name: 'Steel Blue', hex: '#4682B4' },
      { name: 'Cornflower Blue', hex: '#6495ED' },
      { name: 'Slate Blue', hex: '#6A5ACD' },
      { name: 'Medium Blue', hex: '#0000CD' },
      { name: 'Dark Blue', hex: '#00008B' },
      { name: 'Navy', hex: '#000080' },
      { name: 'Midnight Blue', hex: '#191970' },
      { name: 'Dark Slate Blue', hex: '#483D8B' },
    ],
    guide: {
      color: 'blue',
      intro: [
        'Blue spans the widest temperature range of any hue on a screen, from icy near-white tints to electric primary blue and almost-black navy. The 18 swatches on this page mix familiar CSS color names with a few popular named blues, so the palette works for web interfaces, brand systems, illustration, and print-inspired layouts. The sections below group the shades by lightness, explain how the names relate, and show how to turn HEX, RGB, and HSL values into consistent CSS.',
      ],
      names: [
        'Unlike a pure monochrome ramp, the 18 names here belong to three overlapping families. The pale group reads as tinted white, the bright group holds saturated screen blues around 195° to 248° hue, and the dark group compresses lightness below 40% into navy and slate. Some labels describe a visual association—sky, baby, powder—while others, such as royal, dodger, cornflower, steel, and slate, come from older pigment, textile, and early web naming traditions.',
        'The swatches pair every name with exact codes, so two blues that feel similar on screen can still be separated by hue: sky blues lean toward cyan at roughly 200°, while royal and slate blues drift toward violet above 220°. Compare hue, saturation, and lightness rather than choosing by name alone.',
      ],
      light: [
        'Seven swatches form the light end. Alice Blue (<code class="font-mono text-xs text-ink">#F0F8FF</code>) is barely tinted at 97% HSL lightness, while Powder Blue (<code class="font-mono text-xs text-ink">#B0E0E6</code>) and Light Blue (<code class="font-mono text-xs text-ink">#ADD8E6</code>) sit around 79–80% lightness with gentle cyan undertones. Light Sky Blue (<code class="font-mono text-xs text-ink">#87CEFA</code>), Sky Blue (<code class="font-mono text-xs text-ink">#87CEEB</code>), and Baby Blue (<code class="font-mono text-xs text-ink">#89CFF0</code>) cluster near 74–75% lightness and feel airy without becoming white; Cornflower Blue (<code class="font-mono text-xs text-ink">#6495ED</code>) is the deepest of the group at 66% and shifts noticeably toward violet. All seven are background and surface colors rather than text colors on white, since each measures only 1.07:1 to 2.97:1 against white. Charcoal text (<code class="font-mono text-xs text-ink">#171717</code>) clears 6.03:1 or better on every one, so pair these pale blues with dark type for readable cards, alerts, and hero panels.',
      ],
      bright: [
        'Seven shades carry the stronger chroma. Blue (<code class="font-mono text-xs text-ink">#0000FF</code>) is fully saturated at 240° and 50% lightness, the reference point for pure blue. Royal Blue (<code class="font-mono text-xs text-ink">#4169E1</code>) keeps 73% saturation but adds a violet cast at 225° and 57% lightness, while Medium Blue (<code class="font-mono text-xs text-ink">#0000CD</code>) stays at 240° but darkens to 40% lightness. Deep Sky Blue (<code class="font-mono text-xs text-ink">#00BFFF</code>) and Dodger Blue (<code class="font-mono text-xs text-ink">#1E90FF</code>) lead toward cyan and feel brighter; Steel Blue (<code class="font-mono text-xs text-ink">#4682B4</code>) and Slate Blue (<code class="font-mono text-xs text-ink">#6A5ACD</code>) mute the intensity with lower saturation for a calmer, more editorial tone.',
        'Contrast matters in this group. Against white, Blue (8.59:1), Medium Blue (11.16:1), Slate Blue (5.31:1), and Royal Blue (4.85:1) clear AA for normal text, whereas Steel Blue (4.11:1), Dodger Blue (3.24:1), and Deep Sky Blue (2.12:1) do not. White text on Blue (8.59:1), Medium Blue (11.16:1), Royal Blue (4.85:1), and Slate Blue (5.31:1) is readable, but avoid white labels on Deep Sky Blue (2.12:1) and Dodger Blue (3.24:1).',
      ],
      dark: [
        'Four swatches provide the deepest tones. Navy (<code class="font-mono text-xs text-ink">#000080</code>) is darkest at 25% lightness, with Dark Blue (<code class="font-mono text-xs text-ink">#00008B</code>) at 27% and Midnight Blue (<code class="font-mono text-xs text-ink">#191970</code>) at 27% with slightly muted 64% saturation. Dark Slate Blue (<code class="font-mono text-xs text-ink">#483D8B</code>) is the lightest of the four at 39% lightness and carries a violet-slate cast. All four are strong choices for headings, navigation bars, borders, and buttons with white text: white measures 16.01:1 on Navy, 15.30:1 on Dark Blue, 14.85:1 on Midnight Blue, and 9.07:1 on Dark Slate Blue. Against white, the same four also clear AA comfortably as text colors (9.07:1 to 16.01:1), though charcoal text on them fails and should be avoided.',
      ],
      codes: [
        'Every tile above exposes the same blue as three linked formats. The pure Blue swatch is <code class="font-mono text-xs text-ink">#0000FF</code> in HEX, <code class="font-mono text-xs text-ink">rgb(0, 0, 255)</code> in RGB, and <code class="font-mono text-xs text-ink">hsl(240, 100%, 50%)</code> in HSL. Here is Royal Blue, one of the most requested shades on the page, applied as a button background with white text—a pairing that measures 4.85:1 and clears AA for normal-size labels:',
        'Use HEX for CSS variables, SVG fills, and design-tool color fields; use RGB when a canvas, shader, or rgba() overlay needs individual channels; and use HSL when you want to generate hover and pressed states by stepping lightness while keeping hue and saturation constant. On a white page, <code class="font-mono text-xs text-ink">#0000FF</code> measures 8.59:1 and can serve as link or body text color at normal size, while pale shades such as Light Blue (<code class="font-mono text-xs text-ink">#ADD8E6</code>) are surfaces only: charcoal text on Light Blue measures 11.73:1, but Light Blue text on white measures just 1.53:1. The <a href="/hex-to-rgb" class="text-link hover:underline">HEX to RGB</a>, <a href="/rgb-to-hex" class="text-link hover:underline">RGB to HEX</a>, and <a href="/hex-to-hsl" class="text-link hover:underline">HEX to HSL</a> converters cover any value you need to translate.',
      ],
      cssExample: {
        selector: '.blue-button',
        declaration: 'background-color: #4169E1;',
      },
      pairings: [
        'Blue is the coolest anchor in most palettes, so it balances warm accents without much effort. Crisp white, cream, warm gray, and charcoal keep a layout neutral and let a bright or royal blue carry the action; deep navy works especially well with gold, brass, tan, or warm sand for a classic, premium feel. For complementary contrast, place blue near orange, amber, peach, or terracotta, and keep the warmer hue in smaller accents so the blue stays dominant. Analogous palettes built from teal, turquoise, and soft green feel calm and coastal, while a near-white blue like Alice Blue or Powder Blue makes an easy canvas for long reading sections with charcoal text. Pair text and backgrounds with the contrast figures above, browse neighboring hue families in the <a href="/color-library" class="text-link hover:underline">Color Library</a>, or open a swatch in the Color Picker to test a palette.',
      ],
    },
  },
  {
    slug: 'green',
    name: 'Green Color Codes',
    h1: 'Shades of Green',
    label: 'FRESH GREENS',
    badge: 'CSS color names + sage',
    title: 'Shades of Green – Color Chart | The Color Picker',
    description:
      'Browse shades of green from light to dark, including sage. Click any swatch to copy its HEX, RGB or HSL code for your design project.',
    subtitle:
      'Explore 18 different shades of green with names and green color codes in HEX, RGB and HSL, from light green and mint to sage green, lime, forest green and dark green.',
    intro: [
      'Explore 18 shades of green in one interactive list, with names and green color codes in HEX, RGB, and HSL. From light green color codes such as Honeydew and Mint Cream to bright greens like Lime and Chartreuse and dark green color codes like Dark Green and Forest Green, this palette covers the different shades of green used on websites, in branding, UI, and digital art. Use the swatches above to compare all shades of green side by side and find the right tone for your project.',
      'Click any tile to preview the shades of green color and copy its green color codes hex, rgb, or hsl value in one click. You can also open any shade in the Color Picker to build lighter or darker variants.',
    ],
    faqs: [
      {
        question: 'What are 10 shades of green?',
        answer:
          'Ten shades of green on this page are Green (#008000), Dark Green (#006400), Forest Green (#228B22), Sea Green (#2E8B57), Light Green (#90EE90), Pale Green (#98FB98), Lime (#00FF00), Yellow Green (#9ACD32), Sage Green (#9CAF88), and Olive (#808000). The full palette has 18 swatches, each with HEX, RGB, and HSL values you can copy in one click. Click any tile above to preview it.',
      },
      {
        question: 'What are the names of different shades of green?',
        answer:
          'Names on this page include Green, Dark Green, Forest Green, Sea Green, Medium Sea Green, Light Green, Pale Green, Dark Sea Green, Sage Green, Honeydew, Mint Cream, Lime, Lime Green, Spring Green, Chartreuse, Yellow Green, Olive, and Dark Olive Green. Most are standard CSS color names, while Sage Green (#9CAF88) is a commonly used sage value rather than a CSS named color. Each swatch pairs the name with its exact codes.',
      },
      {
        question: 'What is the HEX code for dark green?',
        answer:
          'Dark Green is #006400, which converts to rgb(0, 100, 0) and hsl(120, 100%, 20%). It is the darkest swatch on this page and clears AA for normal text against white at 7.44:1. White text on Dark Green measures the same 7.44:1, so buttons and headings using it remain readable.',
      },
      {
        question: 'What is the HEX code for light green?',
        answer:
          'Light Green is #90EE90, which converts to rgb(144, 238, 144) and hsl(120, 73%, 75%). It is a pale pastel intended for backgrounds and fills, measuring only 1.42:1 against white as text. Charcoal text on Light Green measures 12.65:1, so dark labels stay easy to read on it.',
      },
      {
        question: 'What is the HEX code for sage green?',
        answer:
          'On this page Sage Green is #9CAF88, which converts to rgb(156, 175, 136) and hsl(89, 20%, 61%). Sage is not a CSS named color, so sage values vary between sources and may look greener, grayer, or lighter elsewhere. Treat #9CAF88 as a commonly used sage value; charcoal text on it measures 7.60:1, while it measures 2.36:1 against white as text.',
      },
      {
        question: 'What does "40 shades of green" mean?',
        answer:
          '"40 shades of green" is a phrase for the many greens of the Irish countryside, popularised by Johnny Cash\'s song "Forty Shades of Green". It is a poetic expression rather than a fixed color list or a standard palette. This page shows 18 selected green swatches, not 40.',
      },
      {
        question: 'How do I choose a shade of green for a website?',
        answer:
          'Choose by role: very pale greens such as Mint Cream or Honeydew work as backgrounds, Sage Green and Dark Sea Green suit muted panels and borders, and Dark Green or Green are reliable for text and buttons with white labels. Avoid placing pale or neon greens as normal text on white, since Light Green measures 1.42:1 and Lime 1.37:1 there. Preview swatches above, copy the HEX, RGB, or HSL value, and verify contrast before finalizing a palette.',
      },
    ],
    colors: [
      { name: 'Green', hex: '#008000' },
      { name: 'Dark Green', hex: '#006400' },
      { name: 'Forest Green', hex: '#228B22' },
      { name: 'Sea Green', hex: '#2E8B57' },
      { name: 'Medium Sea Green', hex: '#3CB371' },
      { name: 'Light Green', hex: '#90EE90' },
      { name: 'Pale Green', hex: '#98FB98' },
      { name: 'Dark Sea Green', hex: '#8FBC8F' },
      { name: 'Honeydew', hex: '#F0FFF0' },
      { name: 'Mint Cream', hex: '#F5FFFA' },
      { name: 'Lime', hex: '#00FF00' },
      { name: 'Lime Green', hex: '#32CD32' },
      { name: 'Spring Green', hex: '#00FF7F' },
      { name: 'Chartreuse', hex: '#7FFF00' },
      { name: 'Yellow Green', hex: '#9ACD32' },
      { name: 'Sage Green', hex: '#9CAF88' },
      { name: 'Olive', hex: '#808000' },
      { name: 'Dark Olive Green', hex: '#556B2F' },
    ],
    guide: {
      color: 'green',
      intro: [
        'Green sits between yellow and cyan on the color wheel, and that wide arc explains why two greens can look completely different: one is a yellow-leaning chartreuse, the next a cool mint, another a deep, earthy forest tone. The 18 swatches above organize familiar CSS greens into light, bright, and dark groups, with one commonly used sage value included because sage green color codes are often requested in design work even though sage is not a CSS keyword. Use the sections below to match a shade to a role, check contrast, and copy the exact values into CSS.',
      ],
      names: [
        'The names on this page come from three practical families. Pale, near-white greens such as Honeydew and Mint Cream read as tinted surfaces; saturated greens like Lime, Spring Green, and Chartreuse sit near full brightness; and the deeper end covers classic CSS Green, Dark Green, Forest Green, Sea Green, Olive, and Dark Olive Green. Sage Green (<code class="font-mono text-xs text-ink">#9CAF88</code>) is a commonly used sage value rather than a CSS named color, so different brands and palettes may use other sage codes; compare the exact swatch on the page when matching a project.',
        'Because several adjectives overlap—light, pale, dark, olive—the label alone is not enough to identify a shade. The tiles pair every name with its HEX, RGB, and HSL values so you can compare hue, saturation, and lightness directly.',
      ],
      light: [
        'Six shades form the light end. Mint Cream (<code class="font-mono text-xs text-ink">#F5FFFA</code>) and Honeydew (<code class="font-mono text-xs text-ink">#F0FFF0</code>) are barely tinted at 97–98% lightness and behave like soft whites, while Pale Green (<code class="font-mono text-xs text-ink">#98FB98</code>) and Light Green (<code class="font-mono text-xs text-ink">#90EE90</code>) are the familiar pastels at 79% and 75%. Dark Sea Green (<code class="font-mono text-xs text-ink">#8FBC8F</code>) is more muted at 65% lightness and 25% saturation, and Sage Green (<code class="font-mono text-xs text-ink">#9CAF88</code>) sits at 61% lightness with a warm, gray-green character; it is a commonly used sage value rather than a CSS named color. None of these six reaches 4.5:1 as text on white—their contrast ranges from 1.02:1 to 2.36:1—so use them as surfaces and pair them with charcoal text (<code class="font-mono text-xs text-ink">#171717</code>), which measures 7.60:1 on Sage Green and 17.56:1 on Mint Cream.',
      ],
      bright: [
        'Six shades deliver the high-energy end of the palette. Lime (<code class="font-mono text-xs text-ink">#00FF00</code>) and Spring Green (<code class="font-mono text-xs text-ink">#00FF7F</code>) are fully saturated at 50% lightness, with Spring Green\'s hue moving from 120° toward 150° for a cooler, mintier edge. Chartreuse (<code class="font-mono text-xs text-ink">#7FFF00</code>) swings the opposite way toward yellow at 90°, and Yellow Green (<code class="font-mono text-xs text-ink">#9ACD32</code>) sits at 80° with lower saturation, which makes it feel more natural. Lime Green (<code class="font-mono text-xs text-ink">#32CD32</code>) keeps 61% saturation at 120°, and Medium Sea Green (<code class="font-mono text-xs text-ink">#3CB371</code>) is the calmest of the group at 47% lightness and 147°. None of the six is readable as normal text on white (1.30:1 to 2.67:1); use them for fills, borders, charts, and accents, and place charcoal text on them, where contrast runs from 6.73:1 on Medium Sea Green to 13.84:1 on Chartreuse.',
      ],
      dark: [
        'Six shades provide depth. Dark Green (<code class="font-mono text-xs text-ink">#006400</code>) is the darkest at 20% lightness, followed by Green (<code class="font-mono text-xs text-ink">#008000</code>) and Olive (<code class="font-mono text-xs text-ink">#808000</code>) at 25%, Dark Olive Green (<code class="font-mono text-xs text-ink">#556B2F</code>) at 30%, Forest Green (<code class="font-mono text-xs text-ink">#228B22</code>) at 34%, and Sea Green (<code class="font-mono text-xs text-ink">#2E8B57</code>) at 36%. Olive shifts the hue to 60° for a yellow-brown cast, while Sea Green moves to 146° for a cooler, blue-green feel. Against white, Dark Green (7.44:1), Dark Olive Green (5.95:1), and Green (5.14:1) clear AA for normal text, but Forest Green (4.39:1), Sea Green (4.25:1), and Olive (4.20:1) fall just short and should be reserved for large text or non-text use. With white text on top, Dark Green (7.44:1), Dark Olive Green (5.95:1), and Green (5.14:1) also pass for normal labels, whereas the other three do not; charcoal text on any of these dark shades fails and should be avoided.',
      ],
      codes: [
        'Each swatch above exposes the same green in HEX, RGB, and HSL. Standard Green is <code class="font-mono text-xs text-ink">#008000</code>, <code class="font-mono text-xs text-ink">rgb(0, 128, 0)</code>, and <code class="font-mono text-xs text-ink">hsl(120, 100%, 25%)</code>, while Sage Green is <code class="font-mono text-xs text-ink">#9CAF88</code>, <code class="font-mono text-xs text-ink">rgb(156, 175, 136)</code>, and <code class="font-mono text-xs text-ink">hsl(89, 20%, 61%)</code>. Sage is not a CSS named color, so treat #9CAF88 as a commonly used sage value and remember that sage values vary between sources. Here is that muted green as a panel background behind charcoal text, a combination that measures 7.60:1:',
        'Use HEX for CSS variables, SVG fills, and design-tool color fields; use RGB when a canvas, shader, or rgba() overlay needs separate channel numbers; and use HSL when you want to create hover or pressed states by stepping lightness while keeping hue and saturation steady. On a white page, <code class="font-mono text-xs text-ink">#008000</code> measures 5.14:1 and clears AA as normal text, while Light Green (<code class="font-mono text-xs text-ink">#90EE90</code>) is a surface only: charcoal text on Light Green measures 12.65:1, but Light Green text on white measures just 1.42:1. The <a href="/hex-to-rgb" class="text-link hover:underline">HEX to RGB</a>, <a href="/rgb-to-hex" class="text-link hover:underline">RGB to HEX</a>, and <a href="/hex-to-hsl" class="text-link hover:underline">HEX to HSL</a> converters cover any value you need to translate.',
      ],
      cssExample: {
        selector: '.sage-panel',
        declaration: 'background-color: #9CAF88;',
      },
      pairings: [
        'Green behaves like a bridge between warm and cool, so its best partners depend on the shade. Soft whites, cream, warm beige, and sand keep sage and other muted greens calm and organic; charcoal and deep gray add structure and make bright limes and chartreuses feel deliberate rather than neon. For complementary contrast, combine green with coral, terracotta, peach, or warm gold, keeping the warmer accent smaller than the green field. Deep greens such as Forest Green and Dark Green look polished beside brass, tan, or navy, while cool greens like Sea Green and Medium Sea Green sit comfortably with teal, pale blue, and slate. Because lightness varies so much across this palette, choose text colors using the contrast figures above, browse neighboring families in the <a href="/color-library" class="text-link hover:underline">Color Library</a>, or open a swatch in the Color Picker to test combinations.',
      ],
    },
  },
  {
    slug: 'purple',
    name: 'Purple Color Codes',
    h1: 'Shades of Purple',
    label: 'DEEP PURPLES',
    badge: 'CSS color names + popular values',
    title: 'Shades of Purple – Color Chart | The Color Picker',
    description:
      'Browse shades of purple from soft lavender to deep indigo. Click any swatch to copy its HEX, RGB or HSL code for your design project.',
    subtitle:
      'Explore 18 different shades of purple with names and purple color codes in HEX, RGB and HSL, from light lavender and cute purple to violet, indigo and deep purple.',
    intro: [
      'Explore 18 shades of purple in one interactive list, with names and purple color codes in HEX, RGB, and HSL. From light shades of purple such as Lavender and Cute Purple to bright violets like Orchid and Blue Violet and dark shades of purple like Indigo and Deep Purple, this palette covers the different shades of purple used on websites, in branding, UI, and digital art. Use the swatches above to compare all shades of purple side by side and find the right tone for your project.',
      'Click any tile to preview the shades of purple color and copy its purple color codes hex, rgb, or hsl value in one click. You can also open any shade in the Color Picker to build lighter or darker variants.',
    ],
    faqs: [
      {
        question: 'What are common shades of purple?',
        answer:
          'Common shades of purple on this page include Purple (#800080), Lavender (#E6E6FA), Plum (#DDA0DD), Violet (#EE82EE), Indigo (#4B0082), Light Purple (#CBC3E3), Thistle (#D8BFD8), Medium Purple (#9370DB), Orchid (#DA70D6), and Deep Purple (#36013F). Each appears as a swatch above with its HEX, RGB, and HSL values. Click any tile to preview the shade and copy its code.',
      },
      {
        question: 'What are some fancy names for purple?',
        answer:
          'Fancy or descriptive names on this page include Lavender, Thistle, Plum, Orchid, Violet, Cute Purple, Aesthetic Purple, and Deep Purple. Names such as Cute Purple, Light Purple, Aesthetic Purple, and Deep Purple are popular design labels rather than CSS keywords, and each has a fixed value shown on its swatch. Select any of them above to copy the matching HEX, RGB, or HSL code.',
      },
      {
        question: 'What is the HEX and RGB code for purple?',
        answer:
          'The standard Purple swatch is #800080, which converts to rgb(128, 0, 128) and hsl(300, 100%, 25%). It appears first in the palette above and measures 9.42:1 against white, so it clears AA for normal text. White text on Purple measures the same 9.42:1.',
      },
      {
        question: 'What are some cute purple color codes?',
        answer:
          'Cute purple shades on this page include Lavender (#E6E6FA, rgb(230, 230, 250)), Cute Purple (#E0B0FF, rgb(224, 176, 255)), Light Purple (#CBC3E3, rgb(203, 195, 227)), Thistle (#D8BFD8, rgb(216, 191, 216)), and Plum (#DDA0DD, rgb(221, 160, 221)). They are soft pastels with high lightness, so they work best as backgrounds or card fills with charcoal text. Charcoal measures 8.66:1 on Plum and 14.57:1 on Lavender, while these shades measure only 1.23:1 to 2.07:1 against white as text.',
      },
      {
        question: 'What are some light shades of purple?',
        answer:
          'Light shades of purple on this page include Lavender (#E6E6FA), Cute Purple (#E0B0FF), Light Purple (#CBC3E3), Thistle (#D8BFD8), Plum (#DDA0DD), and Aesthetic Purple (#9D8EC7). They range from 94% to 67% HSL lightness, with Aesthetic Purple the most muted. Because all six measure below 4.5:1 against white, use charcoal text on them, where contrast runs from 6.08:1 to 14.57:1.',
      },
      {
        question: 'What is the darkest shade of purple?',
        answer:
          'Based on calculated luminance, Deep Purple (#36013F, rgb(54, 1, 63)) is the darkest shade on this page, with 13% HSL lightness and a relative luminance of 0.0116. It reaches 17.03:1 against white, so it works well as text and supports white labels on dark surfaces. This statement covers only the 18 swatches shown here, not every purple in existence.',
      },
      {
        question: 'Which purple is associated with royalty?',
        answer:
          'Tyrian purple, a dye historically associated with royalty and status in the ancient Mediterranean, is often linked to purple\'s regal reputation. There is no single official HEX code for royal purple, and modern palettes use different values. This page does not include a swatch labeled Royal Purple; its deep options include Indigo (#4B0082) and Deep Purple (#36013F).',
      },
    ],
    colors: [
      { name: 'Purple', hex: '#800080' },
      { name: 'Lavender', hex: '#E6E6FA' },
      { name: 'Cute Purple', hex: '#E0B0FF' },
      { name: 'Light Purple', hex: '#CBC3E3' },
      { name: 'Thistle', hex: '#D8BFD8' },
      { name: 'Plum', hex: '#DDA0DD' },
      { name: 'Aesthetic Purple', hex: '#9D8EC7' },
      { name: 'Violet', hex: '#EE82EE' },
      { name: 'Orchid', hex: '#DA70D6' },
      { name: 'Medium Purple', hex: '#9370DB' },
      { name: 'Medium Orchid', hex: '#BA55D3' },
      { name: 'Blue Violet', hex: '#8A2BE2' },
      { name: 'Slate Blue', hex: '#6A5ACD' },
      { name: 'Dark Violet', hex: '#9400D3' },
      { name: 'Dark Magenta', hex: '#8B008B' },
      { name: 'Dark Slate Blue', hex: '#483D8B' },
      { name: 'Indigo', hex: '#4B0082' },
      { name: 'Deep Purple', hex: '#36013F' },
    ],
    guide: {
      color: 'purple',
      intro: [
        'Purple is a blend of red and blue, and that mixed origin gives the hue an unusually broad range: a pale lilac can feel quiet and romantic, a saturated violet can feel electric, and an indigo can read almost black. The 18 swatches on this page bring together familiar CSS purple names, a few widely used design labels, and deep values such as Dark Magenta, Indigo, and Deep Purple. Use the sections below to see how the names group together, where each shade fits in an interface, and how to apply the exact purple color codes hex, rgb, and hsl values in your own work.',
      ],
      names: [
        'The 18 names here form three loose families. Soft pastels and tinted whites—Lavender, Cute Purple, Light Purple, Thistle, Plum, and Aesthetic Purple—are mostly created by adding white or gray to purple, so their lightness climbs or their saturation drops. The middle range keeps more chroma and shifts hue from red-purple to blue-purple: Violet, Orchid, Medium Orchid, Medium Purple, Blue Violet, and Slate Blue. The dark set includes Purple, Dark Violet, Dark Magenta, Dark Slate Blue, Indigo, and Deep Purple, where low lightness produces weight and depth.',
        'Some of these labels are standard CSS names, while Cute Purple, Light Purple, Aesthetic Purple, and Deep Purple are popular design names with fixed values shown in the swatches. Because hue moves widely across the group—from Slate Blue near 248° to Orchid near 302°—two swatches labeled purple can look noticeably warmer or cooler. Compare the exact swatch and its codes instead of relying on the name.',
      ],
      light: [
        'Six swatches form the light group. Lavender (<code class="font-mono text-xs text-ink">#E6E6FA</code>) is nearly white at 94% lightness, while Cute Purple (<code class="font-mono text-xs text-ink">#E0B0FF</code>) and Light Purple (<code class="font-mono text-xs text-ink">#CBC3E3</code>) sit at 85% and 83% with different temperatures: Cute Purple is vivid and pink-leaning, Light Purple is cooler and more muted. Thistle (<code class="font-mono text-xs text-ink">#D8BFD8</code>) and Plum (<code class="font-mono text-xs text-ink">#DDA0DD</code>) both sit around the 300° hue, with Plum carrying more saturation and a deeper 75% lightness; Aesthetic Purple (<code class="font-mono text-xs text-ink">#9D8EC7</code>) is the most muted at 67% lightness. These are cute purple color codes and pastel surfaces rather than text colors: on white, the six measure only 1.23:1 to 2.95:1. Pair them with charcoal text (<code class="font-mono text-xs text-ink">#171717</code>), which measures 6.08:1 on Aesthetic Purple and 14.57:1 on Lavender, for readable cards, chips, and section backgrounds.',
      ],
      bright: [
        'Six shades make up the brighter middle of the palette. Violet (<code class="font-mono text-xs text-ink">#EE82EE</code>) and Orchid (<code class="font-mono text-xs text-ink">#DA70D6</code>) are vivid, high-saturation purples at 72% and 65% lightness, with Orchid leaning slightly pinker at 302° hue. Medium Orchid (<code class="font-mono text-xs text-ink">#BA55D3</code>) and Medium Purple (<code class="font-mono text-xs text-ink">#9370DB</code>) lower lightness to 58% and 65% while keeping moderate saturation, giving them a softer glow. Blue Violet (<code class="font-mono text-xs text-ink">#8A2BE2</code>) shifts toward blue at 271°, and Slate Blue (<code class="font-mono text-xs text-ink">#6A5ACD</code>) is the coolest and most muted of the group at 248°. Contrast is uneven here: against white, Blue Violet (5.96:1) and Slate Blue (5.31:1) clear AA for normal text, while Medium Orchid (3.94:1), Medium Purple (3.76:1), Orchid (2.89:1), and Violet (2.32:1) do not. With charcoal text on top, Violet (7.74:1), Orchid (6.21:1), Medium Purple (4.76:1), and Medium Orchid (4.55:1) pass for normal labels, but Blue Violet (3.01:1) and Slate Blue (3.38:1) should not carry charcoal text.',
      ],
      dark: [
        'Six swatches supply the dark end. Deep Purple (<code class="font-mono text-xs text-ink">#36013F</code>) is the darkest at 13% lightness and a relative luminance of 0.0116, while Purple (<code class="font-mono text-xs text-ink">#800080</code>) and Indigo (<code class="font-mono text-xs text-ink">#4B0082</code>) both sit at 25% lightness with full saturation and different hue temperatures. Dark Magenta (<code class="font-mono text-xs text-ink">#8B008B</code>) follows at 27%, and Dark Slate Blue (<code class="font-mono text-xs text-ink">#483D8B</code>) and Dark Violet (<code class="font-mono text-xs text-ink">#9400D3</code>) round out the group at 39% and 41%. Every one of these dark shades clears 4.5:1 as text on white and supports white text at the same ratios: Purple 9.42:1, Dark Violet 6.56:1, Dark Magenta 8.50:1, Dark Slate Blue 9.07:1, Indigo 12.95:1, and Deep Purple 17.03:1. Charcoal text on any of them fails, so keep labels white or very light when these colors are used as backgrounds.',
      ],
      codes: [
        'Every card above presents the same purple as HEX, RGB, and HSL. The base Purple swatch is <code class="font-mono text-xs text-ink">#800080</code>, <code class="font-mono text-xs text-ink">rgb(128, 0, 128)</code>, and <code class="font-mono text-xs text-ink">hsl(300, 100%, 25%)</code>, while Lavender is <code class="font-mono text-xs text-ink">#E6E6FA</code>, <code class="font-mono text-xs text-ink">rgb(230, 230, 250)</code>, and <code class="font-mono text-xs text-ink">hsl(240, 67%, 94%)</code>. Here is Lavender applied as a card background, a pairing that measures 14.57:1 with charcoal text (#171717):',
        'Use HEX for CSS variables, SVG fills, and design-tool fields; use RGB when you need separate channels for canvas drawing or alpha blending; and use HSL when generating hover and pressed states by adjusting lightness while leaving hue and saturation untouched. On a white page, <code class="font-mono text-xs text-ink">#800080</code> measures 9.42:1 and is safe for normal body text, but Lavender (<code class="font-mono text-xs text-ink">#E6E6FA</code>) is a surface only: Lavender text on white measures just 1.23:1, while charcoal on Lavender measures 14.57:1. The <a href="/hex-to-rgb" class="text-link hover:underline">HEX to RGB</a>, <a href="/rgb-to-hex" class="text-link hover:underline">RGB to HEX</a>, and <a href="/hex-to-hsl" class="text-link hover:underline">HEX to HSL</a> converters cover any purple value you need to translate.',
      ],
      cssExample: {
        selector: '.lavender-card',
        declaration: 'background-color: #E6E6FA;',
      },
      pairings: [
        'Purple sits between red and blue, so it can lean either warm or cool and partners accordingly. Warm creams, off-white, sand, and pale gray calm the lighter lavenders and thistles, while charcoal and near-black give vivid violets and magentas a crisp editorial contrast. For a balanced complementary look, introduce yellow, gold, or soft chartreuse in small amounts; these sit opposite purple on the wheel and make it feel intentional. Deep purples such as Indigo and Deep Purple pair naturally with mint, sage, or muted teal for a jewel-toned palette, and with brass or warm gold for a richer, more formal mood. If you want an all-cool scheme, combine Slate Blue and Blue Violet with pale blue and lavender, keeping the lightest shades behind charcoal text. Check the contrast figures above, browse adjacent collections in the <a href="/color-library" class="text-link hover:underline">Color Library</a>, or open a swatch in the Color Picker to test a combination.',
      ],
    },
  },
  {
    slug: 'orange',
    name: 'Orange Color Codes',
    h1: 'Shades of Orange',
    label: 'CITRUS ORANGES',
    badge: 'CSS color names + popular values',
    title: 'Shades of Orange: Peach to Burnt Orange, HEX Codes',
    description:
      'Explore shades of orange from soft peach to tangy brights and earthy burnt tones. Copy HEX, RGB or HSL codes from any swatch.',
    subtitle:
      'Explore 18 shades of orange with names and orange color codes in HEX, RGB and HSL, from soft peach and light orange to bright orange, dark orange and burnt orange.',
    intro: [
      'Explore 18 shades of orange in one interactive list, with names and orange color codes in HEX, RGB, and HSL. From light orange color codes such as Peach Puff and Moccasin to bright oranges like Orange and Tomato and dark orange color codes such as Dark Orange and Burnt Orange, this palette covers the different shades of orange used on websites, in branding, UI, and digital art. Use the swatches above to compare all shades of orange side by side and find the right tone for your project.',
      'Click any tile to preview the shades of orange color and copy its orange color codes hex, rgb, or hsl value in one click. You can also open any shade in the Color Picker to build lighter or darker variants.',
    ],
    faqs: [
      {
        question: 'What are the shades of orange called?',
        answer:
          'Shades of orange on this page include Orange, Dark Orange, Burnt Orange, Light Orange, Peach Puff, Moccasin, Navajo White, Light Salmon, Cute Orange, Bright Orange, Neon Orange, Coral, Tomato, Orange Red, Goldenrod, Peru, Chocolate, and Sienna. The names mix standard CSS colors with commonly used labels such as Burnt Orange and Light Orange. Each swatch pairs the name with its exact HEX, RGB, and HSL codes.',
      },
      {
        question: 'What is a fancy name for orange?',
        answer:
          'Fancy orange names include tangerine, apricot, and amber, which describe warm orange tones but are not all CSS keywords. On this page you can browse named swatches such as Peach Puff, Moccasin, Goldenrod, Coral, and Sienna, each with its own exact code. If you need a tangerine, apricot, or amber value, compare it visually against the swatches above or open a shade in the Color Picker.',
      },
      {
        question: 'How many shades of orange are there?',
        answer:
          'There is no fixed number of shades of orange, because a screen can display millions of subtle variations between orange, peach, and brown. This page shows 18 selected orange swatches, grouped into light, bright, and dark tones for easy comparison. Each one includes HEX, RGB, and HSL values you can copy.',
      },
      {
        question: 'What is the color code for light orange?',
        answer:
          'Light Orange is #FFD580, which converts to rgb(255, 213, 128) and hsl(40, 100%, 75%). It is a commonly used light orange value rather than a CSS named color. Charcoal text on Light Orange measures 12.88:1, while Light Orange text on white measures only 1.39:1, so use it as a background with dark labels.',
      },
      {
        question: 'What is the color code for dark orange?',
        answer:
          'Dark Orange is #FF8C00, which converts to rgb(255, 140, 0) and hsl(33, 100%, 50%). Although CSS calls it Dark Orange, it remains quite bright and measures only 2.33:1 against white. Charcoal text on Dark Orange measures 7.69:1, so pair it with dark labels rather than normal white text.',
      },
      {
        question: 'What is the color code for burnt orange?',
        answer:
          'Burnt Orange is #CC5500, which converts to rgb(204, 85, 0) and hsl(25, 100%, 40%). It is a commonly used burnt orange value rather than a CSS named color, and burnt orange values vary between sources. Against white it measures 4.31:1, just short of AA for normal text, so reserve it for large display text, borders, or accents.',
      },
    ],
    colors: [
      { name: 'Orange', hex: '#FFA500' },
      { name: 'Dark Orange', hex: '#FF8C00' },
      { name: 'Burnt Orange', hex: '#CC5500' },
      { name: 'Light Orange', hex: '#FFD580' },
      { name: 'Peach Puff', hex: '#FFDAB9' },
      { name: 'Moccasin', hex: '#FFE4B5' },
      { name: 'Navajo White', hex: '#FFDEAD' },
      { name: 'Light Salmon', hex: '#FFA07A' },
      { name: 'Cute Orange', hex: '#FFB07C' },
      { name: 'Bright Orange', hex: '#FF7F11' },
      { name: 'Neon Orange', hex: '#FF5F1F' },
      { name: 'Coral', hex: '#FF7F50' },
      { name: 'Tomato', hex: '#FF6347' },
      { name: 'Orange Red', hex: '#FF4500' },
      { name: 'Goldenrod', hex: '#DAA520' },
      { name: 'Peru', hex: '#CD853F' },
      { name: 'Chocolate', hex: '#D2691E' },
      { name: 'Sienna', hex: '#A0522D' },
    ],
    guide: {
      color: 'orange',
      intro: [
        'Orange combines the warmth of red with the brightness of yellow, so its range stretches from nearly white peach through pure citrus to toasted brown. The 18 swatches on this page gather standard CSS oranges, a few common design values, and earthy tones that sit close to terracotta. The sections below explain how the names group, which shades work for surfaces or text, and how to reuse the HEX, RGB, and HSL values in CSS.',
      ],
      names: [
        'The names on this page fall into three practical clusters. Pale tones such as Peach Puff, Moccasin, Navajo White, and Light Orange read as soft peach or cream-orange surfaces; saturated tones like Orange, Bright Orange, Neon Orange, Tomato, Coral, and Orange Red carry the energy; and darker, earthier tones such as Burnt Orange, Goldenrod, Peru, Chocolate, and Sienna add weight. Light Salmon and Cute Orange bridge the pale and bright groups with softer saturation and lightness near 74%.',
        'Here is the shades of orange list in one place: Orange, Dark Orange, Burnt Orange, Light Orange, Peach Puff, Moccasin, Navajo White, Light Salmon, Cute Orange, Bright Orange, Neon Orange, Coral, Tomato, Orange Red, Goldenrod, Peru, Chocolate, and Sienna. Thirteen are standard CSS color names, while Burnt Orange, Light Orange, Cute Orange, Bright Orange, and Neon Orange are commonly used design labels rather than CSS keywords. Burnt orange color codes vary between sources, so match the exact swatch codes when you need consistent results.',
      ],
      light: [
        'Six swatches sit in the light group. Peach Puff (<code class="font-mono text-xs text-ink">#FFDAB9</code>) is the palest at 86% lightness, and Moccasin (<code class="font-mono text-xs text-ink">#FFE4B5</code>) and Navajo White (<code class="font-mono text-xs text-ink">#FFDEAD</code>) follow closely at 85% and 84%, giving warm cream-orange backgrounds. Light Orange (<code class="font-mono text-xs text-ink">#FFD580</code>) lands at 75% lightness with full saturation and a softer amber feel, while Light Salmon (<code class="font-mono text-xs text-ink">#FFA07A</code>) and Cute Orange (<code class="font-mono text-xs text-ink">#FFB07C</code>) sit near 74% with pink and peach undertones. None of these six reaches 4.5:1 as text on white—their contrast runs from 1.23:1 to 1.99:1—so keep them as fills and surfaces. Charcoal text (<code class="font-mono text-xs text-ink">#171717</code>) clears 9.02:1 or better on all six, making these light orange color codes reliable behind dark labels.',
      ],
      bright: [
        'Six shades form the high-energy group. Orange (<code class="font-mono text-xs text-ink">#FFA500</code>) is the reference CSS orange at 39° hue, 50% lightness, and full saturation, while Orange Red (<code class="font-mono text-xs text-ink">#FF4500</code>) also sits at 50% lightness but pushes the hue toward red at 16°. Bright Orange (<code class="font-mono text-xs text-ink">#FF7F11</code>, 53%) and Neon Orange (<code class="font-mono text-xs text-ink">#FF5F1F</code>, 56%) raise lightness slightly for a brighter glow, and Coral (<code class="font-mono text-xs text-ink">#FF7F50</code>, 66%) and Tomato (<code class="font-mono text-xs text-ink">#FF6347</code>, 64%) soften the intensity with pink-red warmth. Against white, all six fall below the 4.5:1 normal-text threshold, measuring 1.97:1 to 3.44:1; Orange Red is the strongest at 3.44:1 but still only meets the large-text level. With charcoal text, every one clears AA, from 5.21:1 on Orange Red to 9.08:1 on Orange, so use them as badges, buttons, and accent fills with dark labels.',
      ],
      dark: [
        'Six shades add depth, though they vary more than the label suggests. Dark Orange (<code class="font-mono text-xs text-ink">#FF8C00</code>) is still quite bright: despite its CSS name, it sits at 50% lightness and measures only 2.33:1 against white, so it works with charcoal text at 7.69:1 rather than white text. Burnt Orange (<code class="font-mono text-xs text-ink">#CC5500</code>) is a commonly used value at 40% lightness that measures 4.31:1 against white and 4.15:1 against charcoal, so it fails AA for normal text both ways and is best reserved for large display text, borders, or decorative surfaces. Goldenrod (<code class="font-mono text-xs text-ink">#DAA520</code>), Peru (<code class="font-mono text-xs text-ink">#CD853F</code>), and Chocolate (<code class="font-mono text-xs text-ink">#D2691E</code>) support charcoal labels at 8.01:1, 6.00:1, and 4.93:1 respectively, while Sienna (<code class="font-mono text-xs text-ink">#A0522D</code>) is the only one in this group that clears AA for normal white text at 5.62:1. Avoid charcoal text on Sienna, which drops to 3.19:1.',
      ],
      codes: [
        'Each tile above exposes the same color in HEX, RGB, and HSL. Orange, the first swatch, is <code class="font-mono text-xs text-ink">#FFA500</code> in HEX, <code class="font-mono text-xs text-ink">rgb(255, 165, 0)</code> in RGB, and <code class="font-mono text-xs text-ink">hsl(39, 100%, 50%)</code> in HSL. Here is Orange applied as a banner background with charcoal text, a pairing that measures 9.08:1:',
        'Use HEX for stylesheets, CSS variables, and SVG fills; use RGB when you need separate channels for canvas drawing or rgba() transparency; and use HSL when building hover and pressed states by decreasing lightness while keeping hue and saturation fixed. Contrast deserves attention with orange: <code class="font-mono text-xs text-ink">#FFA500</code> looks vivid but measures only 1.97:1 against white, so it is not suitable for normal text on white or as a button behind white labels. Pair it with charcoal text instead (9.08:1), or choose a darker shade such as Sienna (<code class="font-mono text-xs text-ink">#A0522D</code>) for white-text buttons at 5.62:1. The <a href="/hex-to-rgb" class="text-link hover:underline">HEX to RGB</a>, <a href="/rgb-to-hex" class="text-link hover:underline">RGB to HEX</a>, and <a href="/hex-to-hsl" class="text-link hover:underline">HEX to HSL</a> converters handle any value you need to translate.',
      ],
      cssExample: {
        selector: '.orange-banner',
        declaration: 'background-color: #FFA500;',
      },
      pairings: [
        'Orange is a warm, outgoing color, so it works best when the rest of the palette gives it room. Cream, off-white, warm gray, and charcoal keep bright oranges from feeling loud, while navy or deep blue adds a crisp complementary contrast that makes citrus tones pop. For softer, earthy combinations, place Peach Puff or Light Orange next to sage, olive, or sand, and pair Burnt Orange and Sienna with chocolate brown, terracotta, and muted gold. A cool counterpoint such as teal or pale aqua can balance Neon Orange or Orange Red in small doses. Because so many oranges sit below 4.5:1 against white, choose text colors from the contrast figures above, browse adjacent collections in the <a href="/color-library" class="text-link hover:underline">Color Library</a>, or open a swatch in the Color Picker to test a combination.',
      ],
    },
  },
  {
    slug: 'pastel',
    name: 'Pastel Color Codes',
    label: 'SOFT PALETTES',
    badge: 'Soft pastel shades',
    title: 'Pastel Color Codes: Aesthetic, Cute & Rainbow Pastel Shades',
    description:
      'Browse pastel color codes with HEX and RGB values, from light and cute pastel to aesthetic, canvas, dark and rainbow pastel shades. Copy any color in one click.',
    subtitle:
      'Soft pastel color codes with HEX, RGB and HSL values, from light and cute pastel to aesthetic, canvas, dark and rainbow pastel shades.',
    intro: [
      'This pastel color codes list brings together 31 soft pastel shades with their exact HEX, RGB, and HSL values. From light pastel and cute pastel to aesthetic pastel, canvas pastel, dark pastel, and rainbow pastel palettes, the collection covers gentle pinks, mints, blues, and warm neutrals for websites, branding, UI, and digital art. Use the swatches above to compare pastel shades side by side and build a soft, cohesive palette.',
      'Click any tile to preview the color and view its pastel color codes hex, rgb, and hsl values. Copy a value with one click for CSS, design tools, or Tailwind, or open any pastel in the Color Picker to generate matching shades, tints, and tones.',
    ],
    faqs: [
      {
        question: 'What are the pastel color codes?',
        answer:
          'This page collects 31 soft pastel color codes with HEX, RGB, and HSL values, including Mint (#A8E6CF), Soft Pink (#FFD1DC), Baby Blue (#AEE1F9), and Lavender (#E6E6FA). Click any swatch above to preview a shade and copy its pastel color code.',
      },
      {
        question: 'What is a pastel color?',
        answer:
          'A pastel color is a soft, pale tint made by adding white to a base hue, giving it high lightness and low to medium saturation. On this page, examples include Mint (#A8E6CF), Peach (#FFDAB9), and Lavender (#E6E6FA).',
      },
      {
        question: 'Why is it called pastel?',
        answer:
          'The word pastel comes from the art medium: sticks of powdered pigment bound into a paste, used to make soft, light-toned drawings. The term traces through French pastel and Italian pastello to Latin pasta, meaning "paste" or "dough."',
      },
      {
        question: 'Can you give me a list of pastel colors?',
        answer:
          'A few pastel colors on this page are Mint (#A8E6CF), Peach (#FFDAB9), Lavender (#E6E6FA), Baby Blue (#AEE1F9), Soft Pink (#FFD1DC), and Lemon (#FFFACD). The full palette contains 31 shades, including Sky, Lilac, Seafoam, Butter, Rose, Sage, Apricot, Periwinkle, Cream, and Dark Pastel.',
      },
      {
        question: 'What is the color code for pastel pink?',
        answer:
          'The pink pastel shade on this page is Soft Pink, with HEX #FFD1DC and RGB rgb(255, 209, 220). Related pinks here include Rose (#FFC9DE) and Blush (#FFE0E6).',
      },
      {
        question: 'What is the color code for pastel blue?',
        answer:
          'The blue pastel shade on this page is Baby Blue, with HEX #AEE1F9 and RGB rgb(174, 225, 249). Other blue-leaning pastels in the palette include Sky (#CDEBFF), Powder Blue (#C7E3F4), and Ice Blue (#D9F1F7).',
      },
      {
        question: 'What is the color code for mint?',
        answer:
          'Mint is #A8E6CF, which converts to rgb(168, 230, 207). Related soft greens on this page include Seafoam (#B2F2E4), Sage (#C9DABF), and Pistachio (#D6F0C2).',
      },
      {
        question: 'What is the color code for lavender?',
        answer:
          'Lavender is #E6E6FA, which converts to rgb(230, 230, 250). Related purple pastels on this page include Lilac (#D8C8F0), Mauve (#E3C9E3), and Light Pastel (#F3E8FF).',
      },
      {
        question: 'How do I use a pastel color code in CSS?',
        answer:
          'To use these pastel colors in CSS, assign a HEX or RGB value to a property, for example background-color: #A8E6CF; or color: rgb(174, 225, 249);. Most of these pale shades work best with dark text for readable contrast.',
      },
      {
        question: 'Are these pastel color codes free to use?',
        answer:
          'Yes, these pastel color codes are available for you to copy into designs, websites, or apps for free. The page is an independent resource, and no official body endorses or sponsors it.',
      },
    ],
    colors: [
      { name: 'Mint', hex: '#A8E6CF' },
      { name: 'Peach', hex: '#FFDAB9' },
      { name: 'Lavender', hex: '#E6E6FA' },
      { name: 'Baby Blue', hex: '#AEE1F9' },
      { name: 'Soft Pink', hex: '#FFD1DC' },
      { name: 'Lemon', hex: '#FFFACD' },
      { name: 'Butter', hex: '#FFF1A8' },
      { name: 'Seafoam', hex: '#B2F2E4' },
      { name: 'Sky', hex: '#CDEBFF' },
      { name: 'Lilac', hex: '#D8C8F0' },
      { name: 'Rose', hex: '#FFC9DE' },
      { name: 'Coral', hex: '#FFB3AE' },
      { name: 'Apricot', hex: '#FFD8B1' },
      { name: 'Sage', hex: '#C9DABF' },
      { name: 'Pistachio', hex: '#D6F0C2' },
      { name: 'Periwinkle', hex: '#C7D2FE' },
      { name: 'Blush', hex: '#FFE0E6' },
      { name: 'Cream', hex: '#FFF8E7' },
      { name: 'Vanilla', hex: '#FFF3C4' },
      { name: 'Powder Blue', hex: '#C7E3F4' },
      { name: 'Mauve', hex: '#E3C9E3' },
      { name: 'Ice Blue', hex: '#D9F1F7' },
      { name: 'Cotton Candy', hex: '#FFD4E5' },
      { name: 'Sand', hex: '#F4E4C8' },
      { name: 'Cloud', hex: '#F2F4F8' },
      { name: 'Buttercream', hex: '#FFF0C9' },
      { name: 'Light Pastel', hex: '#F3E8FF' },
      { name: 'Aesthetic Pastel', hex: '#E8D7E8' },
      { name: 'Canvas Pastel', hex: '#F3E5D0' },
      { name: 'Cute Pastel', hex: '#FFE5EC' },
      { name: 'Dark Pastel', hex: '#B39EB5' },
    ],
  },
];

const COLOR_CODES_HUB_SLUGS = new Set(['minecraft', 'roblox', 'pastel']);

export function isColorLibraryPage(slug: string): boolean {
  return !COLOR_CODES_HUB_SLUGS.has(slug);
}

export function getColorCodePageHref(slug: string): string {
  return isColorLibraryPage(slug)
    ? `/color-library/shades-of-${slug}`
    : `/${slug}-color-codes`;
}

export const COLOR_CODES_HUB_PAGES: ColorCodePage[] = COLOR_CODE_PAGES.filter(
  (page) => !isColorLibraryPage(page.slug),
);

export const COLOR_LIBRARY_PAGES: ColorCodePage[] = COLOR_CODE_PAGES.filter((page) =>
  isColorLibraryPage(page.slug),
);

export function getColorCodePage(slug: string): ColorCodePage | undefined {
  return COLOR_CODE_PAGES.find((page) => page.slug === slug);
}
