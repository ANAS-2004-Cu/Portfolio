import { lazy, Suspense, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Lang } from './i18n.js';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Backdrop from './components/Backdrop.jsx';
import Cursor from './components/Cursor.jsx';
import About from './components/About.jsx';
import Work from './components/Work.jsx';
import Demo from './components/Demo.jsx';
import { Skills, Contact } from './components/More.jsx';

// Alternative looks, picked with ?style=
const variants = {
  editorial: lazy(() => import('./variants/Editorial.jsx')),
  bento: lazy(() => import('./variants/Bento.jsx')),
  brutal: lazy(() => import('./variants/Brutal.jsx')),
  mix: lazy(() => import('./variants/Mix.jsx')),
  sidebar: lazy(() => import('./variants/Sidebar.jsx')),
  terminal: lazy(() => import('./variants/Terminal.jsx')),
};
const style = new URLSearchParams(location.search).get('style');
const Variant = Object.hasOwn(variants, style) ? variants[style] : null;
if (Variant) document.documentElement.dataset.style = style;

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
    new URLSearchParams(location.search).get('theme') === 'light' ? 'light' : read('theme') || 'dark');

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);
  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);

  const toggleLang = () => { const v = lang === 'ar' ? 'en' : 'ar'; setLang(v); write('lang', v); };

  const toggleTheme = () => { const v = theme === 'dark' ? 'light' : 'dark'; setTheme(v); write('theme', v); };

  if (Variant) {
    return (
      <Lang.Provider value={lang}>
        <MotionConfig reducedMotion="user">
          <Suspense fallback={null}><Variant theme={theme} onTheme={toggleTheme} onLang={toggleLang} /></Suspense>
        </MotionConfig>
      </Lang.Provider>
    );
  }

  return (
    <Lang.Provider value={lang}>
      <MotionConfig reducedMotion="user">
        <Backdrop theme={theme} />
        <Cursor />
        <Nav
          theme={theme}
          onTheme={toggleTheme}
          onLang={toggleLang}
        />
        <main>
          <Hero />
          <About />
          <Work />
          <Demo />
          <Skills />
          <Contact />
        </main>
      </MotionConfig>
    </Lang.Provider>
  );
}
