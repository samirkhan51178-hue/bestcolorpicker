import type { Lang } from '../config';
import type { HomeContent } from '../types';
import { en } from './en';
import { es } from './es';
import { ja } from './ja';
import { fr } from './fr';
import { de } from './de';
import { pt } from './pt';
import { ko } from './ko';
import { it } from './it';

export const homeContent: Record<Lang, HomeContent> = {
  en,
  es,
  ja,
  fr,
  de,
  pt,
  ko,
  it,
};
