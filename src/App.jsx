import { lazy, Suspense, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Lang } from './i18n.js';
import Switcher, { looks } from './Switcher.jsx';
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
  os: lazy(() => import('./variants/Os.jsx')),
  cinema: lazy(() => import('./variants/Cinema.jsx')),
  orbit: lazy(() => import('./variants/Orbit.jsx')),
  fusion: lazy(() => import('./variants/Fusion.jsx')),
  tunnel: lazy(() => import('./variants/Tunnel.jsx')),
  galaxy: lazy(() => import('./variants/Galaxy.jsx')),
  deck: lazy(() => import('./variants/Deck.jsx')),
  portrait: lazy(() => import('./variants/Portrait.jsx')),
};
const query = new URLSearchParams(location.search);
// The switcher shows only in preview builds or with ?pick
const picking = import.meta.env.MODE === 'preview' || query.has('pick');
const asked = query.get('style');
const first = looks.some(([id]) => id === asked) ? asked : 'space';

function read(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}
function write(key, value) {
  try { localStorage.setItem(key, value); } catch { /* private mode */ }
}

export default function App() {
  const [style, setStyle] = useState(first);
  const Variant = variants[style];
  const [lang, setLang] = useState(() =>
    new URLSearchParams(location.search).get('lang') === 'ar' ? 'ar' : read('lang') || 'en');
  const [theme, setTheme] = useState(() =>
    new URLSearchParams(location.search).get('theme') === 'light' ? 'light' : read('theme') || 'dark');

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);
  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
  useEffect(() => {
    if (Variant) document.documentElement.dataset.style = style;
    else delete document.documentElement.dataset.style;
    scrollTo({ top: 0, behavior: 'instant' });
  }, [style, Variant]);
  const switcher = picking && <Switcher style={style} onPick={setStyle} />;

  const toggleLang = () => { const v = lang === 'ar' ? 'en' : 'ar'; setLang(v); write('lang', v); };

  const toggleTheme = () => { const v = theme === 'dark' ? 'light' : 'dark'; setTheme(v); write('theme', v); };

  if (Variant) {
    return (
      <Lang.Provider value={lang}>
        <MotionConfig reducedMotion="user">
          <Suspense fallback={null}><Variant theme={theme} onTheme={toggleTheme} onLang={toggleLang} /></Suspense>
          {switcher}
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
        {switcher}
      </MotionConfig>
    </Lang.Provider>
  );
}
