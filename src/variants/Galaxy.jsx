import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import Backdrop from '../components/Backdrop.jsx';
import Cursor from '../components/Cursor.jsx';
import { Contact, Skills } from '../components/More.jsx';
import { Magnet, Reveal } from '../components/ui.jsx';
import { asset, spring, useT } from '../i18n.js';
import { projects } from '../data.js';
import { Bar, shot, useSheet } from './shared.jsx';
import './galaxy.css';

// Projects circle around the photo like planets. Pointing at the system stops it.
function System({ onOpen }) {
  const ref = useRef(null);
  const held = useRef(false);
  useEffect(() => {
    const planets = [...ref.current.querySelectorAll('.planet')];
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let turn = 0.6;
    let frame = 0;
    const draw = () => {
      const { clientWidth: w, clientHeight: h } = ref.current;
      if (!held.current && !calm) turn += 0.0035;
      planets.forEach((el, i) => {
        const a = turn + (i * Math.PI * 2) / planets.length;
        const depth = Math.sin(a);
        const x = Math.cos(a) * (w / 2 - el.offsetWidth / 2);
        const y = depth * (h / 2 - el.offsetHeight / 2);
        el.style.transform = `translate(-50%,-50%) translate(${x}px,${y}px) scale(${0.8 + (depth + 1) * 0.15})`;
        el.style.zIndex = depth > 0 ? 3 : 1;
      });
      frame = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(frame);
  }, []);
  const t = useT();
  const hold = (v) => () => { held.current = v; };

  return (
    <div className="system" ref={ref} dir="ltr" onPointerEnter={hold(true)} onPointerLeave={hold(false)} onFocus={hold(true)} onBlur={hold(false)}>
      <i className="path" aria-hidden="true" />
      <motion.img className="sun" src={asset('img/me.jpg')} alt={t('Anas Gamal', 'أنس جمال')} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={spring} />
      {projects.map((p) => (
        <button type="button" className="planet" key={p.id} onClick={() => onOpen(p)} style={{ '--tone': p.tone }}>
          <img src={shot(p)} alt="" />
          <span>{p.name}</span>
        </button>
      ))}
    </div>
  );
}

export default function Galaxy(props) {
  const t = useT();
  const [open, sheet] = useSheet();
  return (
    <>
      <Backdrop theme={props.theme} />
      <Cursor />
      <Bar {...props} />
      <main>
        <section id="home" className="wrap gx-hero">
          <h1>{t('Anas Gamal', 'أنس جمال')}</h1>
          <p className="role">{t('Backend & Full-Stack Developer', 'مطور باك إند وفول ستاك')}</p>
          <System onOpen={open} />
          <p>{t('Pick a planet to open its project.', 'دوس على أي كوكب عشان تفتح المشروع.')}</p>
        </section>
        <section id="work" className="wrap gx-list">
          <Reveal><h2>{t('Selected work', 'أهم الشغل')}</h2></Reveal>
          {projects.map((p, i) => (
            <Reveal key={p.id}>
              <article className={i % 2 ? 'flip' : ''}>
                <img src={shot(p)} alt="" />
                <div>
                  <h3 dir="ltr">{p.name}</h3>
                  <p>{t(p.one)}</p>
                  <Magnet as="button" type="button" onClick={() => open(p)}>{t('The full story', 'الحكاية كاملة')}</Magnet>
                </div>
              </article>
            </Reveal>
          ))}
        </section>
        <Skills />
        <Contact />
      </main>
      {sheet}
    </>
  );
}
