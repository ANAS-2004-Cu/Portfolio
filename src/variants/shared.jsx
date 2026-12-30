import { useState } from 'react';
import { asset, useT } from '../i18n.js';
import Sheet from '../components/Sheet.jsx';
import './bar.css';

export function Bar({ onLang }) {
  const t = useT();
  return (
    <header className="vbar">
      <a className="brand" href="#home" dir="ltr">Anas Gamal</a>
      <a href="#work">{t('Work', 'الشغل')}</a>
      <a href="#contact">{t('Contact', 'تواصل')}</a>
      <button type="button" onClick={onLang}>{t('العربية', 'English')}</button>
    </header>
  );
}

export function useSheet() {
  const [open, setOpen] = useState(null);
  return [setOpen, <Sheet project={open} onClosed={() => setOpen(null)} />];
}

export const shot = (p) => asset(`img/${p.desk ? p.desk.src : 'space-ttt.webp'}`);
