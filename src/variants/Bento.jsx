import { motion } from 'motion/react';
import { asset, EMAIL, GH, spring, useT } from '../i18n.js';
import { projects, skills } from '../data.js';
import { external, spot } from '../components/ui.jsx';
import { Bar, shot, useSheet } from './shared.jsx';
import './bento.css';

export const Box = ({ className, i = 0, as = 'div', children, ...props }) => {
  const Tag = motion[as];
  return (
    <Tag
      {...props} {...spot} className={`box ${className}`}
      initial={{ opacity: 0, scale: 0.9, y: 30 }} whileInView={{ opacity: 1, scale: 1, y: 0 }}
      whileHover={{ y: -6 }} viewport={{ once: true }} transition={{ ...spring, delay: i * 0.05 }}
    >
      {children}
    </Tag>
  );
};

export function ProjectBox({ p, i, onOpen, id }) {
  const t = useT();
  return (
    <Box as="button" type="button" id={id} i={i} className={`work w${i}`} style={{ '--tone': p.tone }} onClick={() => onOpen(p)}>
      <strong dir="ltr">{p.name}</strong>
      <span>{t(p.one)}</span>
      <img src={shot(p)} alt="" loading="lazy" />
    </Box>
  );
}

export default function Bento(props) {
  const t = useT();
  const [open, sheet] = useSheet();
  return (
    <>
      <Bar {...props} />
      <main className="wrap bn">
        <Box className="hello" i={0} id="home">
          <p className="open">{t('Open to internships, jobs and freelance', 'متاح للتدريب والشغل والفريلانس')}</p>
          <h1>{t('Hi, I’m Anas Gamal.', 'أهلاً، أنا أنس جمال.')}</h1>
          <p>{t('Backend & full-stack developer. I turn everyday business problems into apps that are fast, cheap to run, and keep working when the internet doesn’t.', 'مطور باك إند وفول ستاك. بحوّل مشاكل الشغل اليومية لتطبيقات سريعة، تشغيلها رخيص، وتفضل شغالة حتى لو النت مش مساعد.')}</p>
        </Box>
        <Box className="me" i={1}><img src={asset('img/me.jpg')} alt={t('Anas Gamal', 'أنس جمال')} width="560" height="560" /></Box>
        <Box className="uni" i={2}><b>2027</b><span>{t('Computer Science, Cairo University', 'علوم حاسب، جامعة القاهرة')}</span></Box>
        <Box className="stack-box" i={3}>
          <div dir="ltr">{skills.flatMap(([, l]) => l).map((x) => <span key={x}>{x}</span>)}</div>
        </Box>
        {projects.map((p, i) => <ProjectBox key={p.id} id={i ? undefined : 'work'} p={p} i={i} onOpen={open} />)}
        <Box className="talk" id="contact">
          <h2>{t('Let’s build something', 'يلا نبني حاجة')}</h2>
          <p><a className="btn" href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
        </Box>
        <Box as="a" className="link" href={GH} {...external}>GitHub</Box>
        <Box as="a" className="link" href="https://linkedin.com/in/ans2004" {...external}>LinkedIn</Box>
      </main>
      {sheet}
    </>
  );
}
