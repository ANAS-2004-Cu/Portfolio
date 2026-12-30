import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { asset, spring, useT } from '../i18n.js';
import { projects, skills } from '../data.js';
import { Contact } from '../components/More.jsx';
import { Magnet, Reveal } from '../components/ui.jsx';
import { Bar, shot, useSheet } from './shared.jsx';
import './orbit.css';

const words = skills.flatMap(([, l]) => l);

// Technologies on a globe that turns by itself and follows the pointer.
export function Globe() {
  const ref = useRef(null);
  useEffect(() => {
    const items = [...ref.current.children];
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let ry = 0;
    let rx = -0.25;
    let vy = 0.004;
    let vx = 0;
    let frame = 0;
    const move = (e) => {
      vy = (e.clientX / innerWidth - 0.5) * 0.02;
      vx = (e.clientY / innerHeight - 0.5) * 0.008;
    };
    const draw = () => {
      const R = ref.current.clientWidth * 0.44;
      ry += vy;
      rx = Math.max(-0.9, Math.min(0.9, rx + vx));
      items.forEach((el, i) => {
        const phi = Math.acos(1 - (2 * (i + 0.5)) / items.length);
        const th = i * 2.39996 + ry;
        const x = Math.sin(phi) * Math.cos(th);
        const y0 = Math.cos(phi);
        const z0 = Math.sin(phi) * Math.sin(th);
        const y = y0 * Math.cos(rx) - z0 * Math.sin(rx);
        const z = y0 * Math.sin(rx) + z0 * Math.cos(rx);
        el.style.transform = `translate(-50%,-50%) translate(${x * R}px,${y * R}px) scale(${0.7 + (z + 1) * 0.25})`;
        el.style.opacity = 0.25 + (z + 1) * 0.375;
        el.style.zIndex = Math.round((z + 1) * 50);
      });
      if (!calm) frame = requestAnimationFrame(draw);
    };
    draw();
    addEventListener('pointermove', move, { passive: true });
    return () => { cancelAnimationFrame(frame); removeEventListener('pointermove', move); };
  }, []);
  return <div className="globe" ref={ref} dir="ltr" aria-label={words.join(', ')}>{words.map((w) => <span key={w}>{w}</span>)}</div>;
}

export default function Orbit(props) {
  const t = useT();
  const [open, sheet] = useSheet();
  const [at, setAt] = useState(0);
  const n = projects.length;
  const go = (d) => setAt((a) => a + d);
  const current = projects[((at % n) + n) % n];

  return (
    <>
      <Bar {...props} />
      <main>
        <section id="home" className="wrap or-hero">
          <motion.div initial={{ opacity: 0, x: -60 }} animate={{ opacity: 1, x: 0 }} transition={spring}>
            <img src={asset('img/me.jpg')} alt={t('Anas Gamal', 'أنس جمال')} width="88" height="88" />
            <h1>{t('Anas Gamal', 'أنس جمال')}</h1>
            <p className="role">{t('Backend & Full-Stack Developer', 'مطور باك إند وفول ستاك')}</p>
            <p>{t('I turn everyday business problems into apps that are fast, cheap to run, and keep working when the internet doesn’t.', 'بحوّل مشاكل الشغل اليومية لتطبيقات سريعة، تشغيلها رخيص، وتفضل شغالة حتى لو النت مش مساعد.')}</p>
            <p className="actions"><Magnet href="#work">{t('See the work', 'شوف الشغل')}</Magnet><Magnet href="#contact" className="ghost">{t('Work with me', 'اشتغل معايا')}</Magnet></p>
          </motion.div>
          <Globe />
        </section>
        <section id="work" className="or-work">
          <Reveal><h2>{t('Selected work', 'أهم الشغل')}</h2></Reveal>
          <div className="ring-stage" dir="ltr">
            <motion.div
              className="carousel" animate={{ rotateY: at * -(360 / n) }} transition={{ type: 'spring', stiffness: 70, damping: 16 }}
              onPanEnd={(_, info) => Math.abs(info.offset.x) > 50 && go(info.offset.x < 0 ? 1 : -1)}
            >
              {projects.map((p, i) => (
                <button type="button" key={p.id} style={{ '--a': `${(360 / n) * i}deg` }} tabIndex={p === current ? 0 : -1} onClick={() => (p === current ? open(p) : go(i - (((at % n) + n) % n)))}>
                  <img src={shot(p)} alt={p.name} draggable="false" />
                </button>
              ))}
            </motion.div>
          </div>
          <div className="or-info">
            <Magnet as="button" type="button" className="ghost" onClick={() => go(-1)} aria-label={t('Previous', 'السابق')}>‹</Magnet>
            <motion.div key={current.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h3 dir="ltr">{current.name}</h3>
              <p>{t(current.one)}</p>
              <Magnet as="button" type="button" onClick={() => open(current)}>{t('The full story', 'الحكاية كاملة')}</Magnet>
            </motion.div>
            <Magnet as="button" type="button" className="ghost" onClick={() => go(1)} aria-label={t('Next', 'التالي')}>›</Magnet>
          </div>
        </section>
        <Contact />
      </main>
      {sheet}
    </>
  );
}
