import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { spring, useT } from '../i18n';
import { profile, skills } from '../data';
import { Magnet, Reveal, external, spot } from './ui';

export function Skills() {
  const t = useT();
  return (
    <section id="skills" className="wrap section">
      <Reveal><h2>{t('Skills', 'المهارات')}</h2></Reveal>
      <div className="skills">
        {skills.map(([title, items], i) => (
          <Reveal className="skill" key={title[0]} delay={(i % 2) * 0.1} {...spot}>
            <h3>{t(title)}</h3>
            <motion.ul
              className="chips big" dir="ltr" initial="hide" whileInView="show" viewport={{ once: true }}
              transition={{ staggerChildren: 0.05 }}
            >
              {items.map((x) => (
                <motion.li key={x} variants={{ hide: { opacity: 0, scale: 0.6 }, show: { opacity: 1, scale: 1, transition: spring } }} whileHover={{ y: -4 }}>{x}</motion.li>
              ))}
            </motion.ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Contact() {
  const t = useT();
  const [state, setState] = useState<'' | 'ok' | 'fail'>('');
  const timer = useRef(0);

  // Confirm at once, roll back if the clipboard refuses.
  async function copy() {
    clearTimeout(timer.current);
    setState('ok');
    try {
      await navigator.clipboard.writeText(profile.email);
      timer.current = window.setTimeout(() => setState(''), 2500);
    } catch {
      setState('fail');
    }
  }

  return (
    <section id="contact" className="wrap section contact">
      <Reveal className="cta">
        <h2>{t('Have something that needs building?', 'عندك حاجة محتاجة تتبني؟')}</h2>
        <p className="mail" dir="ltr"><a href={`mailto:${profile.email}`}>{profile.email}</a></p>
        <p className="actions">
          <Magnet as="button" type="button" onClick={copy}>{t('Copy email', 'انسخ الإيميل')}</Magnet>
          <Magnet className="ghost" href={profile.github} {...external}>GitHub</Magnet>
          <Magnet className="ghost" href={profile.linkedin} {...external}>LinkedIn</Magnet>
          <Magnet className="ghost" href={profile.telegram} {...external}>Telegram</Magnet>
        </p>
        <p className="copied" role="status">
          {state === 'ok' && t('Copied', 'اتنسخ')}
          {state === 'fail' && t('Could not copy. Select the address above.', 'النسخ منفعش. حدد العنوان اللي فوق.')}
        </p>
      </Reveal>
    </section>
  );
}
