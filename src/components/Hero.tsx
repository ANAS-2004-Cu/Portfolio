import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type Variants } from 'motion/react';
import { asset, soft, spring, useT } from '../i18n';
import { profile, wall } from '../data';
import { Magnet } from './ui';

const list: Variants = { show: { transition: { staggerChildren: 0.1 } } };
const item: Variants = { hide: { opacity: 0, y: 30, filter: 'blur(10px)' }, show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: soft } };
const word: Variants = { hide: { y: '115%', rotate: 8 }, show: { y: 0, rotate: 0, transition: spring } };

const { roles } = profile;

function Typed() {
  const t = useT();
  const calm = useReducedMotion();
  const [{ i, n, back }, set] = useState({ i: 0, n: 0, back: false });
  const text = t(roles[i]);

  useEffect(() => {
    if (calm) return;
    const full = !back && n >= text.length;
    const timer = setTimeout(() => {
      if (full) set({ i, n, back: true });
      else if (back && n === 0) set({ i: (i + 1) % roles.length, n: 0, back: false });
      else set({ i, n: n + (back ? -1 : 1), back });
    }, full ? 1600 : back ? 30 : 65);
    return () => clearTimeout(timer);
  }, [i, n, back, text, calm]);

  return (
    <>
      <span className="sr">{roles.map((r) => t(r)).join(', ')}</span>
      <span aria-hidden="true">{calm ? text : text.slice(0, n)}<i className="caret" /></span>
    </>
  );
}

// A tilted wall of the real projects that lays flat as you scroll into it.
export function Wall() {
  const ref = useRef<HTMLDivElement>(null);
  const calm = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const rotateX = useTransform(p, [0, 0.55], [calm ? 0 : 38, 0]);
  const rotateZ = useTransform(p, [0, 0.55], [calm ? 0 : -9, 0]);
  const scale = useTransform(p, [0, 0.55], [calm ? 1 : 1.12, 1]);
  const left = useTransform(p, [0, 1], calm ? [0, 0] : [0, -520]);
  const right = useTransform(p, [0, 1], calm ? [0, 0] : [-520, 0]);

  return (
    <div className="wall" ref={ref} dir="ltr" aria-hidden="true">
      <motion.div className="plane" style={{ rotateX, rotateZ, scale }}>
        {wall.map((row, i) => (
          <motion.div className="wall-row" key={i} style={{ x: i === 1 ? right : left }}>
            {row.map((s) => <img key={s} src={asset(`img/${s}`)} alt="" width="460" height="288" />)}
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

export default function Hero() {
  const t = useT();
  return (
    <section id="home" className="hero">
      <motion.div className="intro wrap" variants={list} initial="hide" animate="show">
        <motion.p className="badge" variants={item}>
          <img src={asset(`img/${profile.photo}`)} alt="" width="40" height="40" />
          <i />
          {t(profile.availability)}
        </motion.p>
        <h1>
          {t(profile.name).split(' ').map((w, i) => (
            <span className="mask" key={w}>
              <motion.span className={i ? 'shine' : ''} variants={word}>{w}</motion.span>{' '}
            </span>
          ))}
        </h1>
        <motion.p className="role" variants={item}><Typed /></motion.p>
        <motion.p className="lead" variants={item}>{t(profile.intro)}</motion.p>
        <motion.p className="actions" variants={item}>
          <Magnet href="#work">{t('See the work', 'شوف الشغل')}</Magnet>
          <Magnet href="#contact" className="ghost">{t('Work with me', 'اشتغل معايا')}</Magnet>
        </motion.p>
      </motion.div>
      <Wall />
    </section>
  );
}
