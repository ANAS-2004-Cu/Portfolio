import { createContext, useContext } from 'react';

export const Lang = createContext('en');

// t('English', 'عربي') or t(['English', 'عربي'])
export function useT() {
  const lang = useContext(Lang);
  return (en, ar) => {
    const [a, b] = Array.isArray(en) ? en : [en, ar];
    return lang === 'ar' ? b : a;
  };
}

export const spring = { type: 'spring', stiffness: 260, damping: 24 };
export const soft = { type: 'spring', stiffness: 120, damping: 18 };
export const EMAIL = 'anslahga2@gmail.com';
export const GH = 'https://github.com/ANAS-2004-Cu';
export const asset = (path) => import.meta.env.BASE_URL + path;
