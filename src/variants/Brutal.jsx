import { motion } from 'motion/react';
import { useRef } from 'react';
import { asset, spring, useT } from '../i18n.js';
import { projects, skills } from '../data.js';
import { Contact } from '../components/More.jsx';
import { Bar, shot, useSheet } from './shared.jsx';
import './brutal.css';

const stickers = [
  ['React', 6, 12, -12, '#ff7ac6'], ['Node.js', 80, 8, 9, '#7ee787'], ['Kotlin', 10, 70, 8, '#8ab4ff'],
  ['SQL', 84, 62, -10, '#ffd33d'], ['Expo', 70, 84, 6, '#ff9d5c'], ['TypeScript', 22, 88, -5, '#7ee787'],
];

export default function Brutal({ onLang }) {
  const t = useT();
  const area = useRef(null);
  const [open, sheet] = useSheet();
  return (
    <>
      <Bar onLang={onLang} />
      <main>
        <section id="home" ref={area} className="br-hero">
          {stickers.map(([name, x, y, r, c], i) => (
            <motion.span
              key={name} className="sticker" drag dragConstraints={area} whileDrag={{ scale: 1.2 }}
              style={{ left: `${x}%`, top: `${y}%`, background: c }}
              initial={{ scale: 0, rotate: 0 }} animate={{ scale: 1, rotate: r }} transition={{ ...spring, delay: 0.3 + i * 0.08 }}
            >{name}</motion.span>
          ))}
          <motion.img
            src={asset('img/me.jpg')} alt={t('Anas Gamal', 'أنس جمال')} width="560" height="560"
            initial={{ scale: 0, rotate: -20 }} animate={{ scale: 1, rotate: -4 }} transition={spring}
          />
          <h1>{t('Anas Gamal', 'أنس جمال')}</h1>
          <p className="role">{t('Backend & Full-Stack Developer', 'مطور باك إند وفول ستاك')}</p>
          <p className="open">{t('Open to internships, jobs and freelance', 'متاح للتدريب والشغل والفريلانس')}</p>
          <p className="hint">{t('Drag the stickers', 'اسحب الملصقات')}</p>
        </section>

        <div className="br-tape" dir="ltr" aria-hidden="true">
          <div>{[0, 1].map((n) => <span key={n}>{skills.flatMap(([, l]) => l).join(' ★ ')} ★ </span>)}</div>
        </div>

        <section id="work" className="wrap section">
          <h2>{t('Stuff I built', 'حاجات بنيتها')}</h2>
          <div className="br-grid">
            {projects.map((p, i) => (
              <motion.button
                type="button" key={p.id} className={`br-card c${i}`} onClick={() => open(p)}
                initial={{ opacity: 0, y: 80, rotate: i % 2 ? 6 : -6 }} whileInView={{ opacity: 1, y: 0, rotate: i % 2 ? 1.5 : -1.5 }}
                whileHover={{ rotate: 0, scale: 1.03 }} viewport={{ once: true }} transition={spring}
              >
                <img src={shot(p)} alt="" loading="lazy" />
                <strong dir="ltr">{p.name}</strong>
                <span>{t(p.one)}</span>
              </motion.button>
            ))}
          </div>
        </section>
        <Contact />
      </main>
      {sheet}
    </>
  );
}
