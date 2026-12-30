import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Lang } from './i18n.js';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Marquee from './components/Marquee.jsx';
import Work from './components/Work.jsx';
import Demo from './components/Demo.jsx';
import { Skills, Contact } from './components/More.jsx';

function read(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}
function write(key, value) {
  try { localStorage.setItem(key, value); } catch { /* private mode */ }
}

export default function App() {
  const [lang, setLang] = useState(() =>
    new URLSearchParams(location.search).get('lang') === 'ar' ? 'ar' : read('lang') || 'en');
  const [theme, setTheme] = useState(() =>
    read('theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);
  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);

  return (
    <Lang.Provider value={lang}>
      <MotionConfig reducedMotion="user">
        <Nav
          theme={theme}
          onTheme={() => { const v = theme === 'dark' ? 'light' : 'dark'; setTheme(v); write('theme', v); }}
          onLang={() => { const v = lang === 'ar' ? 'en' : 'ar'; setLang(v); write('lang', v); }}
        />
        <main>
          <Hero />
          <Marquee />
          <Work />
          <Demo />
          <Skills />
          <Contact />
        </main>
      </MotionConfig>
    </Lang.Provider>
  );
}
