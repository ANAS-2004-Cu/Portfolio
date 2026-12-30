import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import Backdrop from '../components/Backdrop.jsx';
import { Contact, Skills } from '../components/More.jsx';
import { Magnet } from '../components/ui.jsx';
import { soft, useT } from '../i18n.js';
import { projects } from '../data.js';
import { Bar, shot, useSheet } from './shared.jsx';
import './tunnel.css';

const GAP = 1400;
const stops = projects.length + 1;

// One gate per stop. The camera moves forward, so each gate grows, passes and fades.
function Gate({ i, progress, children }) {
  const z = useTransform(progress, (v) => v * (stops - 1) * GAP - i * GAP);
  const opacity = useTransform(z, [-0.65 * GAP, -0.1 * GAP, 250, 600], [0, 1, 0.8, 0]);
  const pointerEvents = useTransform(z, (v) => (Math.abs(v) < GAP / 2 ? 'auto' : 'none'));
  const visibility = useTransform(opacity, (v) => (v < 0.02 ? 'hidden' : 'visible'));
  return <motion.div className="tn-gate" style={{ z, opacity, pointerEvents, visibility }}>{children}</motion.div>;
}

export default function Tunnel(props) {
  const t = useT();
  const calm = useReducedMotion();
  const [open, sheet] = useSheet();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 22 });
  const spin = useTransform(p, [0, 1], [0, 90]);

  const gates = [
    <div className="tn-hello" key="hello">
      <h1>{t('Anas Gamal', 'أنس جمال')}</h1>
      <p className="role">{t('Backend & Full-Stack Developer', 'مطور باك إند وفول ستاك')}</p>
      <p>{t('Scroll to fly through my work', 'انزل وطير جوه الشغل')} ↓</p>
    </div>,
    ...projects.map((pr) => (
      <article className="tn-card" key={pr.id}>
        <img src={shot(pr)} alt="" />
        <h2 dir="ltr">{pr.name}</h2>
        <p>{t(pr.one)}</p>
        <Magnet as="button" type="button" onClick={() => open(pr)}>{t('The full story', 'الحكاية كاملة')}</Magnet>
      </article>
    )),
  ];

  return (
    <>
      <Backdrop theme={props.theme} />
      <Bar {...props} />
      <main>
        {calm ? (
          <section id="work" className="tn-calm">{gates}</section>
        ) : (
          <section id="work" ref={ref} className="tn" style={{ height: `${stops * 100}svh` }}>
            <div className="tn-stick">
              <motion.div className="tn-rings" style={{ rotate: spin }} aria-hidden="true" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={soft}>
                {[1, 2, 3, 4, 5, 6].map((n) => <i key={n} style={{ '--n': n }} />)}
              </motion.div>
              {gates.map((g, i) => <Gate key={g.key} i={i} progress={p}>{g}</Gate>)}
            </div>
          </section>
        )}
        <Skills />
        <Contact />
      </main>
      {sheet}
    </>
  );
}
