import { lazy, Suspense, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Lang } from './i18n.js';
import Switcher, { looks } from './Switcher.jsx';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Backdrop from './components/Backdrop.jsx';
import Cursor from './components/Cursor.jsx';
import Crew from './components/Crew.jsx';
import About from './components/About.jsx';
import Work from './components/Work.jsx';
import Demo from './components/Demo.jsx';
import { Skills, Contact } from './components/More.jsx';

// Alternative looks, picked with ?style= (left out of the Cursor Crew trial build)
const variants = import.meta.env.VITE_CREW ? {} : {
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
// The compare page passes its choices in the hash, which survives any host.
const query = new URLSearchParams(location.search || location.hash.slice(1));
const embedded = query.has('embed');
// Cursor Crew is on trial: ?crew, or a preview built with VITE_CREW=1
const crewOn = query.has('crew') || Boolean(import.meta.env.VITE_CREW);
// The switcher shows only in preview builds or with ?pick
const picking = !embedded && !import.meta.env.VITE_CREW && (import.meta.env.MODE === 'preview' || query.has('pick'));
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
    query.get('lang') === 'ar' ? 'ar' : read('lang') || 'en');
  const [theme, setTheme] = useState(() =>
    query.get('theme') || read('theme') || 'dark');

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
  // The compare page asks an embedded look to scroll itself, so motion can be watched side by side.
  useEffect(() => {
    if (!embedded) return;
    let frame = 0;
    const stop = () => cancelAnimationFrame(frame);
    const tour = (e) => {
      if (e.source !== window.parent || e.data !== 'tour') return;
      stop();
      scrollTo({ top: 0, behavior: 'instant' });
      const t0 = performance.now();
      const step = (now) => {
        const end = document.documentElement.scrollHeight - innerHeight;
        const k = Math.min(1, (now - t0) / 20000);
        scrollTo({ top: end * k, behavior: 'instant' });
        if (k < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    };
    addEventListener('message', tour);
    addEventListener('wheel', stop, { passive: true });
    addEventListener('touchstart', stop, { passive: true });
    return () => { stop(); removeEventListener('message', tour); removeEventListener('wheel', stop); removeEventListener('touchstart', stop); };
  }, []);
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
        {crewOn && <Crew redo={lang} />}
        {switcher}
      </MotionConfig>
    </Lang.Provider>
  );
}
