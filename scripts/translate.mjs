import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'node-html-parser';

const root = process.cwd();
const distDir = path.join(root, 'dist');
const cacheDir = path.join(root, 'src/i18n/translation-cache');
const locales = ['es', 'ja', 'fr', 'de', 'pt', 'ko', 'it'];
const skipTags = new Set(['script', 'style', 'noscript', 'svg', 'code', 'pre', 'kbd', 'samp', 'template']);
const attrNames = [
  'title',
  'placeholder',
  'aria-label',
  'alt',
  'data-error-message',
  'data-name',
  'data-copied-label',
  'data-palette-label',
  'data-color-label',
  'data-colors-label',
  'data-empty-message',
];
const metaKeys = new Set([
  'description',
  'og:title',
  'og:description',
  'og:image:alt',
  'twitter:title',
  'twitter:description',
  'twitter:image:alt',
]);
const schemaSkipKeys = new Set([
  '@context',
  '@type',
  '@id',
  'url',
  'item',
  'image',
  'logo',
  'priceCurrency',
  'operatingSystem',
  'applicationCategory',
  'inLanguage',
  'sameAs',
  'mainEntityOfPage',
]);

function collectHtmlFiles(dir, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (full === distDir) {
        collectHtmlFiles(full, acc);
      } else if (entry.name !== '_astro' && !locales.includes(entry.name)) {
        collectHtmlFiles(full, acc);
      }
    } else if (entry.name.endsWith('.html')) {
      acc.push(full);
    }
  }
  return acc;
}

function normalize(value) {
  return value.replace(/\s+/g, ' ').trim();
}

function isTranslatable(value) {
  if (!value) return false;
  if (/^<!doctype\b/i.test(value)) return false;
  if (value.length < 2) return false;
  if (!/[A-Za-z]/.test(value)) return false;
  if (/^(https?:|mailto:|#|\/)/.test(value)) return false;
  if (/^[#0-9a-fA-F\s(),.%+/-]+$/.test(value)) return false;
  if (/^[A-Z0-9]{2,6}$/.test(value)) return false;
  return true;
}

function collectSchemaStrings(value, acc) {
  if (typeof value === 'string') {
    if (isTranslatable(value)) acc.add(normalize(value));
  } else if (Array.isArray(value)) {
    value.forEach((item) => collectSchemaStrings(item, acc));
  } else if (value && typeof value === 'object') {
    for (const [key, item] of Object.entries(value)) {
      if (schemaSkipKeys.has(key)) continue;
      collectSchemaStrings(item, acc);
    }
  }
}

function extractStrings() {
  const strings = new Set();
  const files = collectHtmlFiles(distDir);
  for (const file of files) {
    const html = fs.readFileSync(file, 'utf8');
    const dom = parse(html, { comment: false, blockTextElements: { script: true, style: true } });

    const walk = (node) => {
      if (node.nodeType === 3) {
        const value = normalize(node.rawText ?? node.text ?? '');
        if (isTranslatable(value)) strings.add(value);
        return;
      }
      if (node.nodeType !== 1) return;
      const tag = (node.rawTagName || '').toLowerCase();
      if (skipTags.has(tag)) return;
      if (node.hasAttribute('data-locale-link')) return;
      if (node.getAttribute('translate') === 'no') return;
      for (const attr of attrNames) {
        const value = node.getAttribute(attr);
        if (value) {
          const normalized = normalize(value);
          if (isTranslatable(normalized)) strings.add(normalized);
        }
      }
      if (tag === 'meta') {
        const name = node.getAttribute('name') || node.getAttribute('property') || '';
        if (metaKeys.has(name)) {
          const value = normalize(node.getAttribute('content') || '');
          if (isTranslatable(value)) strings.add(value);
        }
      }
      for (const child of node.childNodes) walk(child);
    };
    walk(dom);

    const scripts = dom.querySelectorAll('script[type="application/ld+json"]');
    for (const script of scripts) {
      try {
        const data = JSON.parse(script.rawText);
        collectSchemaStrings(data, strings);
      } catch {}
    }
  }
  return [...strings].sort();
}

async function translateBatch(texts, lang, attempt = 1) {
  const q = texts.join('\n');
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${lang}&dt=t&q=${encodeURIComponent(q)}`;
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': 'Mozilla/5.0' },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const translated = data[0].map((segment) => segment[0]).join('');
    const lines = translated.replace(/\n$/, '').split('\n');
    if (lines.length === texts.length) return lines;
    if (texts.length > 1) {
      const half = Math.ceil(texts.length / 2);
      const left = await translateBatch(texts.slice(0, half), lang);
      const right = await translateBatch(texts.slice(half), lang);
      return [...left, ...right];
    }
    return [translated.trim()];
  } catch (error) {
    if (attempt < 4) {
      await new Promise((resolve) => setTimeout(resolve, 1000 * attempt));
      return translateBatch(texts, lang, attempt + 1);
    }
    throw error;
  }
}

async function translateAll(strings, lang) {
  const cacheFile = path.join(cacheDir, `${lang}.json`);
  const cache = fs.existsSync(cacheFile) ? JSON.parse(fs.readFileSync(cacheFile, 'utf8')) : {};
  const missing = strings.filter((text) => !(text in cache));
  console.log(`${lang}: ${strings.length} strings, ${missing.length} missing`);
  const batches = [];
  let current = [];
  let currentLength = 0;
  for (const text of missing) {
    if (current.length > 0 && currentLength + text.length + 1 > 1200) {
      batches.push(current);
      current = [];
      currentLength = 0;
    }
    current.push(text);
    currentLength += text.length + 1;
    if (current.length >= 40) {
      batches.push(current);
      current = [];
      currentLength = 0;
    }
  }
  if (current.length > 0) batches.push(current);

  for (let i = 0; i < batches.length; i++) {
    const batch = batches[i];
    const translated = await translateBatch(batch, lang);
    batch.forEach((text, index) => {
      cache[text] = translated[index];
    });
    if (i % 10 === 0 || i === batches.length - 1) {
      console.log(`${lang}: batch ${i + 1}/${batches.length}`);
      fs.mkdirSync(cacheDir, { recursive: true });
      fs.writeFileSync(cacheFile, JSON.stringify(cache, null, 2));
    }
    await new Promise((resolve) => setTimeout(resolve, 150));
  }
  fs.mkdirSync(cacheDir, { recursive: true });
  fs.writeFileSync(cacheFile, JSON.stringify(cache, null, 2));
  return cache;
}

const mode = process.argv[2] || 'extract';
const strings = extractStrings();
console.log(`Extracted ${strings.length} unique strings`);
if (mode === 'extract') {
  fs.mkdirSync(cacheDir, { recursive: true });
  fs.writeFileSync(path.join(cacheDir, 'source.json'), JSON.stringify(strings, null, 2));
} else if (mode === 'translate') {
  const targetLangs = process.argv[3] ? [process.argv[3]] : locales;
  for (const lang of targetLangs) {
    await translateAll(strings, lang);
  }
}
