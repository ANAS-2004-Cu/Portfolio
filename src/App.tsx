import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Lang } from './i18n';
import type { Lang as Language } from './types';
import type { Theme } from './components/Nav';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Backdrop from './components/Backdrop';
import Cursor from './components/Cursor';
import About from './components/About';
import Work from './components/Work';
import Demo from './components/Demo';
import Crew from './components/Crew';
import { Skills, Contact } from './components/More';

// ?lang=ar and ?theme=light make shareable links
const query = new URLSearchParams(location.search);

function read(key: string) {
  try { return localStorage.getItem(key); } catch { return null; }
}
function write(key: string, value: string) {
  try { localStorage.setItem(key, value); } catch { /* private mode */ }
}

export default function App() {
  const [lang, setLang] = useState<Language>(() => ((query.get('lang') ?? read('lang')) === 'ar' ? 'ar' : 'en'));
  const [theme, setTheme] = useState<Theme>(() => ((query.get('theme') ?? read('theme')) === 'light' ? 'light' : 'dark'));

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);
  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);

  const toggleLang = () => { const v: Language = lang === 'ar' ? 'en' : 'ar'; setLang(v); write('lang', v); };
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
