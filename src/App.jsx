import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Lang } from './i18n.js';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Backdrop from './components/Backdrop.jsx';
import Cursor from './components/Cursor.jsx';
import About from './components/About.jsx';
import Work from './components/Work.jsx';
import Demo from './components/Demo.jsx';
import Crew from './components/Crew.jsx';
import { Skills, Contact } from './components/More.jsx';

// ?lang=ar and ?theme=light make shareable links
const query = new URLSearchParams(location.search);

function read(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}
function write(key, value) {
  try { localStorage.setItem(key, value); } catch { /* private mode */ }
}

export default function App() {
  const [lang, setLang] = useState(() => (query.get('lang') === 'ar' ? 'ar' : read('lang') || 'en'));
  const [theme, setTheme] = useState(() => (query.get('theme') === 'light' ? 'light' : read('theme') || 'dark'));

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);
  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);

  const toggleLang = () => { const v = lang === 'ar' ? 'en' : 'ar'; setLang(v); write('lang', v); };
  const toggleTheme = () => { const v = theme === 'dark' ? 'light' : 'dark'; setTheme(v); write('theme', v); };

  return (
    <Lang.Provider value={lang}>
      <MotionConfig reducedMotion="user">
        <Backdrop theme={theme} />
        <Cursor />
        <Nav theme={theme} onTheme={toggleTheme} onLang={toggleLang} />
        <main>
          <Hero />
          <About />
          <Work />
          <Demo />
          <Skills />
          <Contact />
        </main>
        <Crew lang={lang} />
      </MotionConfig>
    </Lang.Provider>
  );
}
