import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { spring, useT } from '../i18n';
import type { Pair } from '../types';
import { profile } from '../data';

export type Theme = 'light' | 'dark';

const links: [id: string, label: Pair][] = [
  ['about', ['About', 'عني']],
  ['work', ['Work', 'الشغل']],
  ['offline', ['Demo', 'تجربة']],
  ['skills', ['Skills', 'المهارات']],
  ['contact', ['Contact', 'تواصل']],
];

interface NavProps {
  theme: Theme;
  onTheme: () => void;
  onLang: () => void;
}

export default function Nav({ theme, onTheme, onLang }: NavProps) {
  const t = useT();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  const [active, setActive] = useState('');

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    ['home', ...links.map(([id]) => id)].forEach((id) => io.observe(document.getElementById(id)!));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <motion.div className="progress" style={{ scaleX: progress }} />
      <header className="top">
        <a className="brand" href="#home" dir="ltr">{profile.name[0]}</a>
        <nav aria-label={t('Main', 'الرئيسية')}>
          <ul className="menu">
            {links.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} aria-current={active === id ? 'true' : undefined}>
                  {active === id && <motion.span layoutId="pill" className="pill" transition={spring} />}
                  <span>{t(label)}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <motion.button
          type="button" className="round" onClick={onTheme} whileTap={{ scale: 0.9 }}
          aria-label={theme === 'dark' ? t('Light theme', 'الوضع الفاتح') : t('Dark theme', 'الوضع الغامق')}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.svg
              key={theme} viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor"
              strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"
              initial={{ rotate: -90, scale: 0 }} animate={{ rotate: 0, scale: 1 }}
              exit={{ rotate: 90, scale: 0 }} transition={spring}
            >
              {theme === 'dark'
                ? <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19" /></>
                : <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z" />}
            </motion.svg>
          </AnimatePresence>
        </motion.button>
        <button type="button" className="round text" onClick={onLang}>{t('العربية', 'English')}</button>
      </header>
    </>
  );
}
