import { motion, useMotionValue, useSpring } from 'motion/react';
import { useState } from 'react';
import { asset, soft, spring, useT } from '../i18n.js';
import { projects, skills } from '../data.js';
import { Reveal } from '../components/ui.jsx';
import { Contact } from '../components/More.jsx';
import { Bar, shot, useSheet } from './shared.jsx';
import './editorial.css';

export default function Editorial({ onLang }) {
  const t = useT();
  const [open, sheet] = useSheet();
  const [hover, setHover] = useState(null);
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 26 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 26 });

  return (
    <>
      <Bar onLang={onLang} />
      <main>
        <section id="home" className="wrap ed-hero">
          <h1>
            {t('Anas Gamal', 'أنس جمال').split(' ').map((w, i) => (
              <span className="line" key={w}>
                <motion.span initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ ...spring, delay: i * 0.12 }}>{w}</motion.span>
              </span>
            ))}
          </h1>
          <motion.figure initial={{ clipPath: 'inset(100% 0 0 0)' }} animate={{ clipPath: 'inset(0% 0 0 0)' }} transition={{ ...soft, delay: 0.3 }}>
            <img src={asset('img/me.jpg')} alt={t('Anas Gamal', 'أنس جمال')} width="560" height="560" />
          </motion.figure>
          <div className="ed-intro">
            <p className="role">{t('Backend & Full-Stack Developer', 'مطور باك إند وفول ستاك')}</p>
            <p>{t('I turn everyday business problems into apps that are fast, cheap to run, and keep working when the internet doesn’t.', 'بحوّل مشاكل الشغل اليومية لتطبيقات سريعة، تشغيلها رخيص، وتفضل شغالة حتى لو النت مش مساعد.')}</p>
            <p className="open">{t('Open to internships, jobs and freelance', 'متاح للتدريب والشغل والفريلانس')}</p>
          </div>
        </section>

        <div className="ed-ribbon" dir="ltr" aria-hidden="true">
          <div>{[0, 1].map((n) => <span key={n}>{skills.flatMap(([, l]) => l).join('  /  ')}  /  </span>)}</div>
        </div>

        <section id="work" className="wrap section" onPointerMove={(e) => { x.set(e.clientX); y.set(e.clientY); }}>
          <h2>{t('Selected work', 'أهم الشغل')}</h2>
          <ul className="ed-list" onPointerLeave={() => setHover(null)}>
            {projects.map((p) => (
              <Reveal key={p.id}>
                <li>
                  <button type="button" onClick={() => open(p)} onPointerEnter={(e) => e.pointerType === 'mouse' && setHover(p)}>
                    <span className="name" dir="ltr">{p.name}</span>
                    <span className="one">{t(p.one)}</span>
                    <img src={shot(p)} alt="" loading="lazy" />
                  </button>
                </li>
              </Reveal>
            ))}
          </ul>
          <motion.div className="ed-peek" style={{ x, y }} animate={{ opacity: hover ? 1 : 0, scale: hover ? 1 : 0.6 }} aria-hidden="true">
            {hover && <img src={shot(hover)} alt="" />}
          </motion.div>
        </section>
        <Contact />
      </main>
      {sheet}
    </>
  );
}
