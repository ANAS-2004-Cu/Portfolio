import { useEffect, useRef, useState } from 'react';
import { useT } from '../i18n';
import { crew as settings } from '../data';
import type { Lang } from '../types';

const forced = new URLSearchParams(location.search).has('crew');

function firstVisit(): boolean {
  try { return !sessionStorage.getItem('crew'); } catch { return true; }
}

// A crew of named cursors "builds" the page in front of the visitor.
export default function Crew({ lang }: { lang: Lang }) {
  const t = useT();
  const run = useRef<ReturnType<typeof import('cursor-crew').crew> | null>(null);
  const [turn, setTurn] = useState(() => (forced || settings.play === 'always' || firstVisit() ? 1 : 0));
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const off = calm || (settings.play === 'off' && !forced);

  useEffect(() => {
    if (off || !turn) return;
    let gone = false;
    scrollTo({ top: 0, behavior: 'instant' });
    Promise.all([import('cursor-crew'), document.fonts.ready]).then(([{ crew }]) => {
      if (gone) return;
      run.current = crew(null, { names: settings.names, speed: 0.9, boxColor: '#8fb8ff' });
      try { sessionStorage.setItem('crew', '1'); } catch { /* private mode */ }
    });
    return () => { gone = true; run.current?.destroy(); };
  }, [turn, off]);

  // New text means new sizes: end a running build instead of replaying it.
  useEffect(() => () => run.current?.destroy(), [lang]);

  if (off) return null;
  return (
    <button type="button" className="crew-again" data-crew-ignore onClick={() => setTurn((n) => n + 1)}>
      ↻ {t('Build it again', 'ابنيها تاني')}
    </button>
  );
}
