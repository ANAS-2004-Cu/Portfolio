import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useDragControls } from 'motion/react';
import { asset, EMAIL, GH, spring, useT } from '../i18n.js';
import { projects, skills } from '../data.js';
import { external, Shot } from '../components/ui.jsx';
import { Toggles, shot } from './shared.jsx';
import './os.css';

const apps = [
  ['about', ['About me', 'عني'], '👋'],
  ...projects.map((p) => [p.id, [p.name, p.name], null]),
  ['skills', ['Skills', 'المهارات'], '🧰'],
  ['contact', ['Contact', 'تواصل'], '✉️'],
];

function Body({ id }) {
  const t = useT();
  const p = projects.find((x) => x.id === id);
  if (p) {
    return (
      <>
        {p.desk ? <Shot {...p.desk} /> : <img src={shot(p)} alt="" />}
        <p className="big">{t(p.one)}</p>
        <dl>
          <dt>{t('Problem', 'المشكلة')}</dt><dd>{t(p.problem)}</dd>
          <dt>{t('What I built', 'اللي بنيته')}</dt><dd>{t(p.built)}</dd>
          <dt>{t('Where it stands', 'وصل لفين')}</dt><dd>{t(p.status)}</dd>
        </dl>
        <p className="actions">{p.links.map((l) => <a key={l.href} className="btn" href={l.href} {...external}>{t(l.label)}</a>)}</p>
      </>
    );
  }
  if (id === 'skills') return skills.map(([h, l]) => <div key={h[0]}><h3>{t(h)}</h3><p className="pills" dir="ltr">{l.map((x) => <span key={x}>{x}</span>)}</p></div>);
  if (id === 'contact') {
    return (
      <>
        <p className="big" dir="ltr"><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
        <p className="actions"><a className="btn" href={GH} {...external}>GitHub</a><a className="btn" href="https://linkedin.com/in/ans2004" {...external}>LinkedIn</a></p>
      </>
    );
  }
  return (
    <>
      <img className="face" src={asset('img/me.jpg')} alt="" />
      <p className="big">{t('Hi, I’m Anas. Backend & full-stack developer.', 'أهلاً، أنا أنس. مطور باك إند وفول ستاك.')}</p>
      <p>{t('Computer Science at Cairo University, class of 2027. I turn everyday business problems into apps that are fast, cheap to run, and keep working when the internet doesn’t.', 'علوم حاسب في جامعة القاهرة، دفعة 2027. بحوّل مشاكل الشغل اليومية لتطبيقات سريعة، تشغيلها رخيص، وتفضل شغالة حتى من غير نت.')}</p>
      <p className="ok">{t('Open to internships, jobs and freelance', 'متاح للتدريب والشغل والفريلانس')}</p>
    </>
  );
}

function Win({ id, title, z, index, area, onClose, onFocus }) {
  const t = useT();
  const drag = useDragControls();
  const small = matchMedia('(max-width: 700px)').matches;
  return (
    <motion.section
      className="win" role="dialog" aria-label={title} onPointerDown={onFocus}
      style={{ zIndex: z, ...(small ? {} : { left: `${18 + (index % 5) * 6}%`, top: `${6 + (index % 4) * 4}%` }) }}
      initial={{ opacity: 0, scale: 0.6, y: 120 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.6, y: 120 }}
      transition={spring} drag={!small} dragControls={drag} dragListener={false} dragMomentum={false} dragConstraints={area}
    >
      <header onPointerDown={(e) => !small && drag.start(e)}>
        <button type="button" onClick={onClose} aria-label={t('Close', 'إغلاق')}>✕</button>
        <b>{title}</b>
      </header>
      <div className="win-body"><Body id={id} /></div>
    </motion.section>
  );
}

export default function Os(props) {
  const t = useT();
  const area = useRef(null);
  const [wins, setWins] = useState(['about']);
  const [time, setTime] = useState(() => new Date());
  useEffect(() => { const i = setInterval(() => setTime(new Date()), 15000); return () => clearInterval(i); }, []);
  const show = (id) => setWins((w) => [...w.filter((x) => x !== id), id]);
  const close = (id) => setWins((w) => w.filter((x) => x !== id));

  return (
    <div className="os">
      <header className="os-bar">
        <b dir="ltr">Anas Gamal</b>
        <time>{time.toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit' })}</time>
        <Toggles {...props} />
      </header>
      <main className="desktop" ref={area}>
        <h1>{t('Anas Gamal', 'أنس جمال')}</h1>
        <ul className="icons">
          {apps.map(([id, label, icon], i) => {
            const p = projects.find((x) => x.id === id);
            return (
              <motion.li key={id} initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ ...spring, delay: i * 0.07 }}>
                <motion.button type="button" onClick={() => show(id)} whileHover={{ y: -8, scale: 1.08 }} whileTap={{ scale: 0.92 }}>
                  <span className="ico">{p ? <img src={shot(p)} alt="" /> : icon}</span>
                  {t(label)}
                </motion.button>
              </motion.li>
            );
          })}
        </ul>
        <AnimatePresence>
          {wins.map((id, i) => {
            const [, label] = apps.find(([a]) => a === id);
            return <Win key={id} id={id} title={t(label)} z={10 + i} index={apps.findIndex(([a]) => a === id)} area={area} onFocus={() => wins.at(-1) !== id && show(id)} onClose={() => close(id)} />;
          })}
        </AnimatePresence>
      </main>
    </div>
  );
}
