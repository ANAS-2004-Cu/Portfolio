import { useRef, useState } from 'react';
import {
  motion, useAnimationFrame, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity,
} from 'motion/react';
import { asset, EMAIL, GH, soft, spring, useT } from '../i18n.js';
import { projects } from '../data.js';
import { external, Magnet, Reveal } from '../components/ui.jsx';
import { Bar, shot, useSheet } from './shared.jsx';
import './portrait.css';

// The huge name never stops; scrolling speeds it up and flips its direction.
function Marquee({ text }) {
  const calm = useReducedMotion();
  const pos = useMotionValue(0);
  const dir = useRef(-1);
  const { scrollY } = useScroll();
  const speed = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 300 });
  useAnimationFrame((_, ms) => {
    if (calm) return;
    const v = speed.get();
    if (v) dir.current = v > 0 ? -1 : 1;
    pos.set((pos.get() + dir.current * (ms / 1000) * (4 + Math.min(Math.abs(v) / 80, 30))) % 50);
  });
  // two identical halves, so wrapping at 50% is invisible
  const x = useTransform(pos, (v) => `${v > 0 ? v - 50 : v}%`);
  return (
    <div className="pt-marquee" dir="ltr" aria-hidden="true">
      <motion.div style={{ x }}>{[0, 1, 2, 3].map((i) => <span key={i} dir="auto">{text} — </span>)}</motion.div>
    </div>
  );
}

export default function Portrait(props) {
  const t = useT();
  const [open, sheet] = useSheet();
  const [hover, setHover] = useState(null);
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 24 });
  const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 24 });
  const hero = useRef(null);
  const calm = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: hero, offset: ['start start', 'end start'] });
  const drop = useTransform(scrollYProgress, [0, 1], [0, calm ? 0 : 160]);
  const foot = useRef(null);
  const f = useScroll({ target: foot, offset: ['start end', 'start start'] }).scrollYProgress;
  const curve = useTransform(f, [0, 1], [calm ? 0 : 160, 0]);

  return (
    <>
      <Bar {...props} />
      <main>
        <section id="home" ref={hero} className="pt-hero">
          <h1 className="sr">{t('Anas Gamal', 'أنس جمال')}</h1>
          <motion.div className="pt-photo" style={{ y: drop }}>
            <motion.img src={asset('img/me.jpg')} alt={t('Anas Gamal', 'أنس جمال')} initial={{ scale: 1.25, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={soft} />
          </motion.div>
          <motion.p className="pt-pill" initial={{ x: -120, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ ...spring, delay: 0.5 }}>
            {t('Based in Cairo, Egypt', 'من القاهرة، مصر')} <i aria-hidden="true">🌍</i>
          </motion.p>
          <motion.p className="pt-role" initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ ...spring, delay: 0.6 }}>
            <span aria-hidden="true">↘</span>{t('Backend & Full-Stack Developer', 'مطور باك إند وفول ستاك')}
          </motion.p>
          <Marquee text={t('Anas Gamal', 'أنس جمال')} />
        </section>

        <section className="wrap pt-about">
          <Reveal><p className="pt-big">{t('I turn everyday business problems into apps that are fast, cheap to run, and keep working when the internet doesn’t.', 'بحوّل مشاكل الشغل اليومية لتطبيقات سريعة، تشغيلها رخيص، وتفضل شغالة حتى لو النت مش مساعد.')}</p></Reveal>
          <Reveal delay={0.1}>
            <p>{t('Computer Science at Cairo University. Open to internships, jobs and freelance.', 'علوم حاسب في جامعة القاهرة. متاح للتدريب والشغل والفريلانس.')}</p>
            <Magnet href="#work" className="pt-round">{t('My work', 'شغلي')}</Magnet>
          </Reveal>
        </section>

        <section id="work" className="wrap pt-work" onPointerMove={(e) => { x.set(e.clientX); y.set(e.clientY); }}>
          <h2>{t('Recent work', 'آخر الشغل')}</h2>
          <ul onPointerLeave={() => setHover(null)}>
            {projects.map((p) => (
              <li key={p.id}>
                <Reveal>
                  <button type="button" onClick={() => open(p)} onPointerEnter={(e) => e.pointerType === 'mouse' && setHover(p)}>
                    <span dir="ltr">{p.name}</span>
                    <small>{t(p.one)}</small>
                    <img src={shot(p)} alt="" loading="lazy" />
                  </button>
                </Reveal>
              </li>
            ))}
          </ul>
          <motion.div className="pt-peek" style={{ x, y }} animate={{ scale: hover ? 1 : 0 }} transition={spring} aria-hidden="true">
            {projects.map((p) => (
              <motion.figure key={p.id} style={{ background: p.tone }} animate={{ y: `${(projects.indexOf(p) - Math.max(0, projects.indexOf(hover))) * 100}%` }} transition={soft}>
                <img src={shot(p)} alt="" />
              </motion.figure>
            ))}
            <b>{t('View', 'افتح')}</b>
          </motion.div>
        </section>

        <footer id="contact" ref={foot} className="pt-foot">
          <motion.div className="pt-curve" style={{ height: curve }} aria-hidden="true" />
          <div className="wrap">
            <h2><img src={asset('img/me.jpg')} alt="" />{t('Let’s work together', 'تعالى نشتغل سوا')}</h2>
            <Magnet href={`mailto:${EMAIL}`} className="pt-round">{t('Get in touch', 'كلمني')}</Magnet>
            <p dir="ltr">
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <a href={GH} {...external}>GitHub</a>
              <a href="https://linkedin.com/in/ans2004" {...external}>LinkedIn</a>
            </p>
          </div>
        </footer>
      </main>
      {sheet}
    </>
  );
}
