export const languages = {
  en: 'English',
  es: 'Español',
  ja: '日本語',
  fr: 'Français',
  de: 'Deutsch',
  pt: 'Português',
  ko: '한국어',
  it: 'Italiano',
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'en';
export const showDefaultLang = false;

export const siteUrl = 'https://heycolorpicker.com';

export const localeCodes: Lang[] = Object.keys(languages) as Lang[];

export const ogLocales: Record<Lang, string> = {
  en: 'en_US',
  es: 'es_ES',
  ja: 'ja_JP',
  fr: 'fr_FR',
  de: 'de_DE',
  pt: 'pt_PT',
  ko: 'ko_KR',
  it: 'it_IT',
};

export const pathsWithTranslations = new Set<string>(['/']);
