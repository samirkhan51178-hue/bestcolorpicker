import { defineMiddleware } from 'astro:middleware';
import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'node-html-parser';

const locales = ['es', 'ja', 'fr', 'de', 'pt', 'ko', 'it'];
const localePattern = /^(es|ja|fr|de|pt|ko|it)$/;

const skipTags = new Set([
  'script',
  'style',
  'noscript',
  'svg',
  'code',
  'pre',
  'kbd',
  'samp',
  'template',
]);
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

const caches: Record<string, Record<string, string>> = {};
for (const locale of locales) {
  const file = path.join(process.cwd(), 'src', 'i18n', 'translation-cache', `${locale}.json`);
  caches[locale] = JSON.parse(fs.readFileSync(file, 'utf8'));
}

function normalize(value: string) {
  return value.replace(/\s+/g, ' ').trim();
}

function escapeText(value: string) {
  return value
    .replace(/&(?!(?:[a-zA-Z]+|#\d+|#x[0-9a-fA-F]+);)/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeAttr(value: string) {
  return value
    .replace(/&(?!(?:[a-zA-Z]+|#\d+|#x[0-9a-fA-F]+);)/g, '&amp;')
    .replace(/"/g, '&quot;');
}

function isTranslatable(value: string) {
  if (!value || value.length < 2) return false;
  if (!/[A-Za-z]/.test(value)) return false;
  if (/^(https?:|mailto:|#|\/)/.test(value)) return false;
  if (/^[#0-9a-fA-F\s(),.%+/-]+$/.test(value)) return false;
  if (/^[A-Z0-9]{2,6}$/.test(value)) return false;
  return true;
}

function translateCore(core: string, cache: Record<string, string>) {
  if (!isTranslatable(core)) return undefined;
  const normalized = normalize(core);
  return cache[normalized];
}

function translateTextValue(value: string, cache: Record<string, string>) {
  const match = value.match(/^(\s*)([\s\S]*?)(\s*)$/);
  if (!match) return value;
  const translated = translateCore(match[2], cache);
  if (!translated) return value;
  return `${match[1]}${escapeText(translated)}${match[3]}`;
}

function translateAttrValue(value: string, cache: Record<string, string>) {
  const translated = translateCore(value, cache);
  if (!translated) return value;
  return escapeAttr(translated);
}

function translateSchemaStrings(value: unknown, cache: Record<string, string>): unknown {
  if (typeof value === 'string') {
    return translateCore(value, cache) ?? value;
  }
  if (Array.isArray(value)) {
    return value.map((item) => translateSchemaStrings(item, cache));
  }
  if (value && typeof value === 'object') {
    const result: Record<string, unknown> = {};
    for (const [key, item] of Object.entries(value)) {
      result[key] = schemaSkipKeys.has(key) ? item : translateSchemaStrings(item, cache);
    }
    return result;
  }
  return value;
}

function localizeHref(href: string, locale: string) {
  if (!href || href.charAt(0) !== '/' || href.charAt(1) === '/') return href;
  if (localePattern.test(href.slice(1).split('/')[0])) return href;
  return `/${locale}${href === '/' ? '/' : href}`;
}

function translateHtml(html: string, locale: string) {
  const cache = caches[locale];
  if (!cache) return html;
  const dom = parse(html, {
    comment: false,
    blockTextElements: { script: true, style: true, noscript: true },
  });

  const walk = (node: any, skipped: boolean) => {
    if (node.nodeType === 3) {
      if (!skipped) {
        const raw = node.rawText ?? '';
        if (/^<!doctype\b/i.test(raw.trim())) return;
        const translated = translateTextValue(raw, cache);
        if (translated !== raw) node.rawText = translated;
      }
      return;
    }
    if (node.nodeType !== 1) return;

    const tag = (node.rawTagName || '').toLowerCase();
    let skip = skipped || skipTags.has(tag);
    if (node.getAttribute && node.hasAttribute && node.hasAttribute('data-locale-link')) skip = true;
    if (node.getAttribute && node.getAttribute('translate') === 'no') skip = true;

    if (node.getAttribute && !skip) {
      for (const attr of attrNames) {
        const value = node.getAttribute(attr);
        if (value) {
          const translated = translateAttrValue(value, cache);
          if (translated !== value) node.setAttribute(attr, translated);
        }
      }
      if (tag === 'meta') {
        const name = node.getAttribute('name') || node.getAttribute('property') || '';
        if (metaKeys.has(name)) {
          const value = node.getAttribute('content');
          if (value) {
            const translated = translateAttrValue(value, cache);
            if (translated !== value) node.setAttribute('content', translated);
          }
        }
      }
      if (tag === 'a') {
        const href = node.getAttribute('href');
        if (href) {
          const localized = localizeHref(href, locale);
          if (localized !== href) node.setAttribute('href', localized);
        }
      }
    }

    for (const child of node.childNodes) walk(child, skip);
  };
  walk(dom, false);

  for (const script of dom.querySelectorAll('script[type="application/ld+json"]')) {
    try {
      const original = script.rawText;
      const data = JSON.parse(original);
      const translated = translateSchemaStrings(data, cache);
      script.rawText = JSON.stringify(translated);
    } catch {}
  }

  return dom.toString();
}

export const onRequest = defineMiddleware(async (context, next) => {
  const match = context.url.pathname.match(/^\/(es|ja|fr|de|pt|ko|it)(\/|$)/);
  if (!match) return next();
  const response = await next();
  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('text/html')) return response;
  const html = await response.text();
  const translated = translateHtml(html, match[1]);
  const headers = new Headers(response.headers);
  headers.delete('content-length');
  return new Response(translated, {
    status: response.status,
    headers,
  });
});
