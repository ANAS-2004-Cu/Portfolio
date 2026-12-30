import { useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { GH, soft, useT } from '../i18n.js';
import { projects } from '../data.js';
import { Magnet, Reveal, Shot, external } from './ui.jsx';
import Sheet from './Sheet.jsx';

function Modules() {
  return (
    <div className="modules" dir="ltr" role="img" aria-label="Diagram: an assistant made of 16 modules, with safety checks kept apart from the AI agent">
      <div className="cells">
        {Array.from({ length: 16 }, (_, i) => (
          <motion.i
            key={i} initial={{ scale: 0, rotate: -30 }} whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }} transition={{ ...soft, delay: i * 0.035 }}
          ><b style={{ animationDelay: `${i * 0.3}s` }} /></motion.i>
        ))}
      </div>
      <div className="pair"><span>AI agent</span><span className="safe">Safety checks</span></div>
    </div>
  );
}

function Stage({ p }) {
  const ref = useRef(null);
  const calm = useReducedMotion();
  const mx = useSpring(useMotionValue(0), soft);
  const my = useSpring(useMotionValue(0), soft);
  const rotateY = useTransform(mx, [-0.5, 0.5], [-8, 8]);
  const rotateX = useTransform(my, [-0.5, 0.5], [7, -7]);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const phoneY = useTransform(scrollYProgress, [0, 1], calm ? [0, 0] : [30, -30]);

  return (
    <div
      ref={ref} className="stage"
      onPointerMove={(e) => {
        if (calm || e.pointerType !== 'mouse') return;
        const r = ref.current.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => { mx.set(0); my.set(0); }}
    >
      {p.desk ? (
        <motion.div className={p.phone ? 'screen' : 'screen solo'} style={{ rotateX, rotateY }}>
          <Shot {...p.desk} />
        </motion.div>
      ) : <Modules />}
      {p.phone && (
        <motion.div className="phone" style={{ y: phoneY }}>
          <Shot {...p.phone} />
        </motion.div>
      )}
    </div>
  );
}

// Cards stick and stack; each one shrinks a little as the next arrives.
function Card({ p, index, progress, onOpen }) {
  const t = useT();
  const calm = useReducedMotion();
  const n = projects.length;
  const scale = useTransform(progress, [index / n, 1], [1, calm ? 1 : 1 - (n - 1 - index) * 0.04]);

  return (
    <motion.article id={p.id} className="project" style={{ scale, '--i': index, '--tone': p.tone }}>
      <Stage p={p} />
      <Reveal className="info">
        <h3 dir="ltr">{p.name}</h3>
        <p className="one">{t(p.one)}</p>
        <ul className="chips" dir="ltr">{p.tags.map((x) => <li key={x}>{x}</li>)}</ul>
        <p className="actions">
          <Magnet as="button" type="button" aria-haspopup="dialog" onClick={() => onOpen(p)}>{t('The full story', 'الحكاية كاملة')}</Magnet>
          {p.links.map((l) => <Magnet key={l.href} className="ghost" href={l.href} {...external}>{t(l.label)}</Magnet>)}
        </p>
      </Reveal>
    </motion.article>
  );
}

export default function Work() {
  const t = useT();
  const ref = useRef(null);
  const [open, setOpen] = useState(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  return (
    <section id="work" className="wrap section">
      <Reveal><h2>{t('Selected work', 'أهم الشغل')}</h2></Reveal>
      <div ref={ref} className="stack">
        {projects.map((p, i) => <Card key={p.id} p={p} index={i} progress={scrollYProgress} onOpen={setOpen} />)}
      </div>
      <Reveal className="also">
        <h3>{t('Also', 'كمان')}</h3>
        <p>{t('A browser extension with an admin dashboard for activation keys and usage credits (private code).', 'إضافة متصفح بلوحة تحكم لمفاتيح التفعيل ورصيد الاستخدام (الكود خاص).')}</p>
        <p><a href={`${GH}/Azkari`} {...external}>Azkari</a>: {t('an Arabic adhkar app in React Native, with other contributors.', 'تطبيق أذكار عربي بـ React Native، مع مساهمين تانيين.')}</p>
      </Reveal>
      <Sheet project={open} onClosed={() => setOpen(null)} />
    </section>
  );
}
