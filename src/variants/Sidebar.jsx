import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { asset, EMAIL, GH, spring, useT } from '../i18n.js';
import { projects, skills } from '../data.js';
import { external, Reveal, spot } from '../components/ui.jsx';
import { Toggles, shot, useSheet } from './shared.jsx';
import './sidebar.css';

const links = [['about', ['About', 'عني']], ['work', ['Work', 'الشغل']], ['skills', ['Skills', 'المهارات']]];

export default function Sidebar(props) {
  const t = useT();
  const [open, sheet] = useSheet();
  const [active, setActive] = useState('about');

  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-40% 0px -55% 0px' });
    links.forEach(([id]) => io.observe(document.getElementById(id)));
    return () => io.disconnect();
  }, []);

  return (
    <div className="sb wrap" onPointerMove={(e) => {
      document.body.style.setProperty('--sx', `${e.clientX}px`);
      document.body.style.setProperty('--sy', `${e.clientY}px`);
    }}>
      <header id="home">
        <img src={asset('img/me.jpg')} alt={t('Anas Gamal', 'أنس جمال')} width="112" height="112" />
        <h1>{t('Anas Gamal', 'أنس جمال')}</h1>
        <p className="role">{t('Backend & Full-Stack Developer', 'مطور باك إند وفول ستاك')}</p>
        <p className="mute">{t('I build apps that are fast, cheap to run, and keep working when the internet doesn’t.', 'ببني تطبيقات سريعة، تشغيلها رخيص، وتفضل شغالة حتى من غير نت.')}</p>
        <nav>
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={active === id ? 'on' : ''}>
              <motion.i animate={{ scaleX: active === id ? 1 : 0.35 }} transition={spring} />{t(label)}
            </a>
          ))}
        </nav>
        <p className="social"><a href={GH} {...external}>GitHub</a><a href="https://linkedin.com/in/ans2004" {...external}>LinkedIn</a><a href={`mailto:${EMAIL}`}>Email</a></p>
        <Toggles {...props} />
      </header>
      <main>
        <section id="about">
          <Reveal>
            <p>{t('I’m a Computer Science student at Cairo University, class of 2027. I like turning everyday business problems into products people can actually open and use.', 'طالب علوم حاسب في جامعة القاهرة، دفعة 2027. بحب أحوّل مشاكل الشغل اليومية لمنتجات الناس تفتحها وتستخدمها فعلاً.')}</p>
            <p className="ok">{t('Open to internships, jobs and freelance', 'متاح للتدريب والشغل والفريلانس')}</p>
          </Reveal>
        </section>
        <section id="work">
          {projects.map((p) => (
            <Reveal key={p.id}>
              <button type="button" className="sb-card" onClick={() => open(p)} {...spot}>
                <img src={shot(p)} alt="" loading="lazy" />
                <span>
                  <strong dir="ltr">{p.name}</strong>
                  <span className="mute">{t(p.one)}</span>
                  <span className="tags" dir="ltr">{p.tags.map((x) => <em key={x}>{x}</em>)}</span>
                </span>
              </button>
            </Reveal>
          ))}
        </section>
        <section id="skills">
          {skills.map(([title, items]) => (
            <Reveal key={title[0]}>
              <h2>{t(title)}</h2>
              <p className="tags" dir="ltr">{items.map((x) => <em key={x}>{x}</em>)}</p>
            </Reveal>
          ))}
        </section>
      </main>
      {sheet}
    </div>
  );
}
