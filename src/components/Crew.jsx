import { useEffect, useRef, useState } from 'react';
import { useT } from '../i18n.js';

// A crew of named cursors "builds" the page in front of the visitor.
const names = ['Anas', 'React', 'Node', 'SQL', 'Redis', 'Expo', 'Kotlin', 'Java', 'Express', 'Firebase', 'SQLite', 'Python'];

export default function Crew({ redo }) {
  const t = useT();
  const run = useRef(null);
  const [turn, setTurn] = useState(0);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (calm) return;
    let gone = false;
    scrollTo({ top: 0, behavior: 'instant' });
    Promise.all([import('cursor-crew'), document.fonts.ready]).then(([{ crew }]) => {
      if (!gone) run.current = crew(null, { names, speed: 0.9, boxColor: '#8fb8ff' });
    });
    return () => { gone = true; run.current?.destroy(); };
  }, [turn, redo, calm]);

  if (calm) return null;
  return (
    <button type="button" className="crew-again" data-crew-ignore onClick={() => setTurn((n) => n + 1)}>
      ↻ {t('Build it again', 'ابنيها تاني')}
    </button>
  );
}
