import { useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { Contact, Skills } from '../components/More.jsx';
import { Magnet, Reveal } from '../components/ui.jsx';
import { spring, useT } from '../i18n.js';
import { projects } from '../data.js';
import { Bar, shot, useSheet } from './shared.jsx';
import './deck.css';

// A card that leans toward the pointer and shrinks back as the next one covers it.
function Card({ p, i, progress, onOpen }) {
  const t = useT();
  const calm = useReducedMotion();
  const n = projects.length;
  const scale = useTransform(progress, [i / n, 1], [1, calm ? 1 : 1 - (n - 1 - i) * 0.05]);
  const rx = useSpring(useMotionValue(0), spring);
  const ry = useSpring(useMotionValue(0), spring);
  const tilt = (e) => {
    if (calm || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 10);
    rx.set(((e.clientY - r.top) / r.height - 0.5) * -10);
  };
  return (
    <div className="dk-slot" style={{ '--i': i }}>
      <motion.article style={{ scale, rotateX: rx, rotateY: ry, '--tone': p.tone }} onPointerMove={tilt} onPointerLeave={() => { rx.set(0); ry.set(0); }}>
        <div>
          <b dir="ltr">0{i + 1}</b>
          <h3 dir="ltr">{p.name}</h3>
          <p>{t(p.one)}</p>
          <Magnet as="button" type="button" onClick={() => onOpen(p)}>{t('The full story', 'الحكاية كاملة')}</Magnet>
        </div>
        <img src={shot(p)} alt="" />
      </motion.article>
    </div>
  );
}

export default function Deck(props) {
  const t = useT();
  const [open, sheet] = useSheet();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const mid = (projects.length - 1) / 2;
  return (
    <>
      <Bar {...props} />
      <main>
        <section id="home" className="dk-hero">
          <h1>{t('Anas Gamal', 'أنس جمال')}</h1>
          <p className="role">{t('Backend & Full-Stack Developer', 'مطور باك إند وفول ستاك')}</p>
          <div className="hand" dir="ltr">
            {projects.map((p, i) => (
              <motion.button
                type="button" key={p.id} aria-label={p.name} onClick={() => open(p)}
                initial={{ x: 0, y: 200, rotate: 0, opacity: 0 }}
                animate={{ x: `${(i - mid) * 62}%`, y: Math.abs(i - mid) * 22, rotate: (i - mid) * 9, opacity: 1 }}
                whileHover={{ y: -34, scale: 1.08, zIndex: 9 }} transition={{ ...spring, delay: 0.15 * i }}
              >
                <img src={shot(p)} alt="" />
              </motion.button>
            ))}
          </div>
        </section>
        <section id="work" className="wrap dk-work">
          <Reveal><h2>{t('Selected work', 'أهم الشغل')}</h2></Reveal>
          <div ref={ref}>
            {projects.map((p, i) => <Card key={p.id} p={p} i={i} progress={scrollYProgress} onOpen={open} />)}
          </div>
        </section>
        <Skills />
        <Contact />
      </main>
      {sheet}
    </>
  );
}
