import type { CSSProperties } from 'react';
import { asset, useT } from '../i18n';
import { about, profile } from '../data';
import { Reveal, spot } from './ui';

export default function About() {
  const t = useT();
  return (
    <section id="about" className="wrap section">
      <Reveal><h2>{t('About me', 'عني')}</h2></Reveal>
      <div className="bento">
        <Reveal className="tile photo" {...spot}>
          <img src={asset(`img/${profile.photo}`)} alt={t(profile.name)} width="560" height="560" loading="lazy" />
        </Reveal>
        <Reveal className="tile story" delay={0.05} {...spot}>
          <p className="big">{t(about.big)}</p>
          <p>{t(about.small)}</p>
        </Reveal>
        <Reveal className="tile orbit" delay={0.1} {...spot}>
          <div className="rings" dir="ltr">
            <b>{'</>'}</b>
            {about.rings.map((ring, r) => (
              <ul key={r} className={`ring r${r}`}>
                {ring.map((x, i) => <li key={x} style={{ '--a': `${(360 / ring.length) * i}deg` } as CSSProperties}><span>{x}</span></li>)}
              </ul>
            ))}
          </div>
        </Reveal>
        {about.facts.map((f, i) => (
          <Reveal className="tile fact" key={f.title[0]} delay={0.05 * (i + 1)} {...spot}>
            <h3>{t(f.title)}</h3>
            <p>{t(f.text)}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
