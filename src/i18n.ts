import { createContext, useContext } from 'react';
import type { Lang as Language, Pair } from './types';

export const Lang = createContext<Language>('en');

// t('English', 'عربي') or t(['English', 'عربي'])
export function useT() {
  const lang = useContext(Lang);
  return (en: string | Pair, ar = ''): string => {
    const [a, b] = Array.isArray(en) ? en : [en, ar];
    return lang === 'ar' ? b : a;
  };
}

export const spring = { type: 'spring' as const, stiffness: 260, damping: 24 };
export const soft = { type: 'spring' as const, stiffness: 120, damping: 18 };
export const asset = (path: string) => import.meta.env.BASE_URL + path;
