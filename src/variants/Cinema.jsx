import { useLayoutEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { asset, spring, useT } from '../i18n.js';
import { projects } from '../data.js';
import { Contact, Skills } from '../components/More.jsx';
import { Magnet } from '../components/ui.jsx';
import { Bar, shot, useSheet } from './shared.jsx';
import './cinema.css';

// The name zooms past as you scroll.
export function Intro() {
  const t = useT();
  const calm = useReducedMotion();
  const ref = useRef(null);
  const a = useScroll({ target: ref, offset: ['start start', 'end end'] }).scrollYProgress;
  const scale = useTransform(a, [0, 1], [1, calm ? 1 : 5]);
  const fade = useTransform(a, [0, 0.6], [1, calm ? 1 : 0]);
  const photo = useTransform(a, [0, 1], [calm ? 1 : 0.55, 1]);

  return (
    <section id="home" ref={ref} className="cn-intro">
      <div className="cn-stick">
        <motion.img src={asset('img/me.jpg')} alt="" style={{ opacity: photo }} />
        <motion.h1 style={{ scale, opacity: fade }} initial={{ letterSpacing: '.3em' }} animate={{ letterSpacing: '-.04em' }} transition={{ duration: 1.4 }}>{t('Anas Gamal', 'أنس جمال')}</motion.h1>
        <motion.div className="cn-sub" style={{ opacity: fade }}>
          <p>{t('Backend & Full-Stack Developer', 'مطور باك إند وفول ستاك')}</p>
          <p>{t('Apps that are fast, cheap to run, and keep working when the internet doesn’t.', 'تطبيقات سريعة، تشغيلها رخيص، وتفضل شغالة حتى من غير نت.')}</p>
          <p className="scroll">{t('Scroll', 'انزل')} ↓</p>
        </motion.div>
      </div>
    </section>
  );
}

// Projects slide sideways while you scroll down.
export function Reel({ onOpen }) {
  const t = useT();
  const reel = useRef(null);
  const track = useRef(null);
  const [travel, setTravel] = useState(0);
  const rtl = t('ltr', 'rtl') === 'rtl';
  useLayoutEffect(() => {
    const measure = () => setTravel(Math.max(0, track.current.scrollWidth - innerWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track.current);
    addEventListener('resize', measure);
    return () => { ro.disconnect(); removeEventListener('resize', measure); };
  }, []);

  const b = useScroll({ target: reel, offset: ['start start', 'end end'] }).scrollYProgress;
  const bp = useSpring(b, { stiffness: 120, damping: 28 });
  const x = useTransform(bp, (v) => (rtl ? v : -v) * travel);

  return (
    <section id="work" ref={reel} className="cn-reel" style={{ height: `calc(100svh + ${travel}px)` }}>
      <div className="cn-stick">
        <motion.div className="cn-track" ref={track} style={{ x }}>
          <h2>{t('Selected work', 'أهم الشغل')}</h2>
          {projects.map((p) => (
            <motion.article key={p.id} whileHover={{ scale: 1.02 }} transition={spring} style={{ '--tone': p.tone }}>
              <img src={shot(p)} alt="" />
              <div>
                <h3 dir="ltr">{p.name}</h3>
                <p>{t(p.one)}</p>
                <Magnet as="button" type="button" onClick={() => onOpen(p)}>{t('The full story', 'الحكاية كاملة')}</Magnet>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default function Cinema(props) {
  const [open, sheet] = useSheet();
  return (
    <>
      <Bar {...props} />
      <main>
        <Intro />
        <Reel onOpen={open} />
        <Skills />
        <Contact />
      </main>
      {sheet}
    </>
  );
}
