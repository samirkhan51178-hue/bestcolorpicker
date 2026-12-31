import {
  defaultLang,
  languages,
  localeCodes,
  ogLocales,
  showDefaultLang,
  siteUrl,
  type Lang,
} from './config';
import { ui, type UIKey } from './ui';
import { homeContent } from './content';
import type { HomeContent } from './types';

export { languages, defaultLang, localeCodes, ogLocales, siteUrl, type Lang };

export function getLangFromUrl(url: URL | string): Lang {
  const pathname = typeof url === 'string' ? url : url.pathname;
  const [, segment] = pathname.split('/');
  if (segment && segment in languages) {
    return segment as Lang;
  }
  return defaultLang;
}

export function useTranslations(lang: Lang) {
  return function t(key: UIKey): string {
    return (ui[lang] as Record<string, string>)[key] ?? ui[defaultLang][key];
  };
}

export function localizePath(path: string, lang: Lang = defaultLang): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (!showDefaultLang && lang === defaultLang) {
    return normalized;
  }
  if (normalized === '/') {
    return `/${lang}/`;
  }
  return `/${lang}${normalized}`;
}

export function useTranslatedPath(lang: Lang = defaultLang) {
  return function translatePath(path: string, targetLang: Lang = lang): string {
    return localizePath(path, targetLang);
  };
}

export function getPathWithoutLocale(url: URL | string): string {
  const pathname = typeof url === 'string' ? url : url.pathname;
  const segments = pathname.split('/').filter(Boolean);
  if (segments.length > 0 && segments[0] in languages) {
    segments.shift();
    return segments.length > 0 ? `/${segments.join('/')}` : '/';
  }
  return segments.length > 0 ? `/${segments.join('/')}` : '/';
}

export function getLocalizedHref(path: string, lang: Lang = defaultLang): string {
  return localizePath(path, lang);
}

export function getHomeHref(lang: Lang = defaultLang): string {
  return localizePath('/', lang);
}

export function getHomeContent(lang: Lang): HomeContent {
  return homeContent[lang] ?? homeContent[defaultLang];
}

function toAbsoluteUrl(path: string): string {
  return `${siteUrl}${path.startsWith('/') ? path : `/${path}`}`;
}

export interface HreflangLink {
  hreflang: string;
  href: string;
}

export function getHreflangLinks(path: string): HreflangLink[] {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  const links: HreflangLink[] = localeCodes.map((lang) => ({
    hreflang: lang,
    href: toAbsoluteUrl(localizePath(normalized, lang)),
  }));
  links.push({
    hreflang: 'x-default',
    href: toAbsoluteUrl(localizePath(normalized, defaultLang)),
  });
  return links;
}

export function getLanguageChoices(
  currentLang: Lang,
  currentPath = '/',
): { code: Lang; label: string; href: string; active: boolean }[] {
  const normalized = currentPath.startsWith('/') ? currentPath : `/${currentPath}`;
  return localeCodes.map((code) => ({
    code,
    label: languages[code],
    href: localizePath(normalized, code),
    active: code === currentLang,
  }));
}
