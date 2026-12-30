import { useRef, useState, type CSSProperties } from 'react';
import type { Project } from '../types';
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { soft, useT } from '../i18n';
import { also, projects } from '../data';
import { Magnet, Reveal, Shot, external, spot } from './ui';
import Sheet from './Sheet';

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

function Stage({ p }: { p: Project }) {
  const ref = useRef<HTMLDivElement>(null);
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
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => { mx.set(0); my.set(0); }}
    >
      {p.desk ? (
        <motion.div className={p.phone ? 'screen' : 'screen solo'} style={{ rotateX, rotateY }}>
          <Shot {...p.desk} />
        </motion.div>
      ) : p.diagram ? <Modules /> : null}
      {p.phone && (
        <motion.div className="phone" style={{ y: phoneY }}>
          <Shot {...p.phone} />
        </motion.div>
      )}
    </div>
  );
}

// Each project is a full-width scene: the screenshot grows into place as it arrives.
function Scene({ p, onOpen }: { p: Project; onOpen: (p: Project) => void }) {
  const t = useT();
  const ref = useRef<HTMLElement>(null);
  const calm = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 20%'] });
  const grow = useSpring(scrollYProgress, { stiffness: 100, damping: 24 });
  const scale = useTransform(grow, [0, 1], [calm ? 1 : 0.82, 1]);
  const rotateX = useTransform(grow, [0, 1], [calm ? 0 : 22, 0]);

  return (
    <article id={p.id} ref={ref} className="project" style={{ '--tone': p.tone } as CSSProperties} {...spot}>
      <Reveal className="info">
        <h3 dir="ltr">{p.name}</h3>
        <div>
          <p className="one">{t(p.one)}</p>
          <ul className="chips" dir="ltr">{p.tags.map((x) => <li key={x}>{x}</li>)}</ul>
          <p className="actions">
            <Magnet as="button" type="button" aria-haspopup="dialog" onClick={() => onOpen(p)}>{t('The full story', 'الحكاية كاملة')}</Magnet>
            {p.links.map((l) => <Magnet key={l.href} className="ghost" href={l.href} {...external}>{t(l.label)}</Magnet>)}
          </p>
        </div>
      </Reveal>
      <motion.div className="rise" style={{ scale, rotateX }}>
        <Stage p={p} />
      </motion.div>
    </article>
  );
}

export default function Work() {
  const t = useT();
  const [open, setOpen] = useState<Project | null>(null);

  return (
    <section id="work" className="wrap section">
      <Reveal><h2>{t('Selected work', 'أهم الشغل')}</h2></Reveal>
      <div className="stack">
        {projects.map((p) => <Scene key={p.id} p={p} onOpen={setOpen} />)}
      </div>
      {also.length > 0 && (
        <Reveal className="also">
          <h3>{t('Also', 'كمان')}</h3>
          {also.map((x) => (
            <p key={x.text[0]}>{x.href && <><a href={x.href} {...external}>{x.name}</a>: </>}{t(x.text)}</p>
          ))}
        </Reveal>
      )}
      <Sheet project={open} onClosed={() => setOpen(null)} />
    </section>
  );
}
