import { Language, LocalizedText } from '../types/curriculum';
import { TranslationDict } from './types';
import { uz } from './uz';
import { ru } from './ru';
import { en } from './en';

export const dictionaries: Record<Language, TranslationDict> = {
  uz,
  ru,
  en,
};

export function getLocalizedText(text: LocalizedText, lang: Language): string {
  return text[lang] || text.uz;
}

export type { TranslationDict };
