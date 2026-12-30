import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { asset, EMAIL, GH, spring, useT } from '../i18n.js';
import { projects, skills } from '../data.js';
import { external, Reveal } from '../components/ui.jsx';
import { Bar, shot, useSheet } from './shared.jsx';
import './terminal.css';

// Tap a command (or type it) and the terminal answers.
export default function Terminal(props) {
  const t = useT();
  const [open, sheet] = useSheet();
  const [log, setLog] = useState(['whoami']);
  const [text, setText] = useState('');
  const screen = useRef(null);
  useEffect(() => { screen.current.scrollTop = screen.current.scrollHeight; }, [log]);

  const answers = {
    whoami: () => <p>{t('Anas Gamal, backend & full-stack developer in Cairo. Open to internships, jobs and freelance.', 'أنس جمال، مطور باك إند وفول ستاك من القاهرة. متاح للتدريب والشغل والفريلانس.')}</p>,
    projects: () => <ul>{projects.map((p) => <li key={p.id}><button type="button" onClick={() => open(p)} dir="ltr">./{p.name}</button> <span>{t(p.one)}</span></li>)}</ul>,
    skills: () => <ul>{skills.map(([h, l]) => <li key={h[0]}><b>{t(h)}:</b> <span dir="ltr">{l.join(', ')}</span></li>)}</ul>,
    contact: () => <p dir="ltr"><a href={`mailto:${EMAIL}`}>{EMAIL}</a>  <a href={GH} {...external}>github</a>  <a href="https://linkedin.com/in/ans2004" {...external}>linkedin</a></p>,
  };
  const run = (cmd) => setLog((l) => (cmd === 'clear' ? [] : [...l, cmd].slice(-8)));

  return (
    <>
      <Bar {...props} />
      <main className="wrap tm">
        <section id="home" className="tm-hero">
          <img src={asset('img/me.jpg')} alt={t('Anas Gamal', 'أنس جمال')} width="96" height="96" />
          <h1>{t('Anas Gamal', 'أنس جمال')}<i /></h1>
          <motion.div className="term" initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={spring}>
            <div className="term-bar" dir="ltr">anas@cairo: ~/portfolio</div>
            <div className="term-screen" ref={screen} aria-live="polite">
              {log.map((c, i) => (
                <motion.div key={`${i}-${c}`} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
                  <p className="cmd" dir="ltr">$ {c}</p>
                  {Object.hasOwn(answers, c) ? answers[c]() : <p>{t('command not found. Try: whoami, projects, skills, contact', 'أمر غير معروف. جرّب: whoami, projects, skills, contact')}</p>}
                </motion.div>
              ))}
            </div>
            <form dir="ltr" onSubmit={(e) => { e.preventDefault(); if (text.trim()) run(text.trim().toLowerCase()); setText(''); }}>
              <span>$</span>
              <input value={text} onChange={(e) => setText(e.target.value)} aria-label={t('Command', 'أمر')} placeholder="projects" autoCapitalize="off" autoComplete="off" spellCheck="false" />
            </form>
          </motion.div>
          <p className="cmds" dir="ltr">{['whoami', 'projects', 'skills', 'contact', 'clear'].map((c) => <button type="button" key={c} onClick={() => run(c)}>{c}</button>)}</p>
        </section>
        <section id="work" className="tm-work">
          {projects.map((p) => (
            <Reveal key={p.id}>
              <button type="button" onClick={() => open(p)}>
                <b dir="ltr">~/{p.name}</b>
                <img src={shot(p)} alt="" loading="lazy" />
                <span>{t(p.one)}</span>
              </button>
            </Reveal>
          ))}
        </section>
        <section id="contact" className="tm-end">{answers.contact()}</section>
      </main>
      {sheet}
    </>
  );
}
