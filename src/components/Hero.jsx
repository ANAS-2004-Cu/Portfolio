import { useRef } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform, useReducedMotion } from 'motion/react';
import { soft, spring, useT } from '../i18n.js';
import { Magnet, Shot } from './ui.jsx';

const list = { show: { transition: { staggerChildren: 0.09 } } };
const item = { hide: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: soft } };
const word = { hide: { y: '110%' }, show: { y: 0, transition: spring } };

export default function Hero() {
  const t = useT();
  const ref = useRef(null);
  const calm = useReducedMotion();
  const mx = useSpring(useMotionValue(0), soft);
  const my = useSpring(useMotionValue(0), soft);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const lift = useTransform(scrollYProgress, [0, 1], [0, calm ? 0 : -90]);
  const farX = useTransform(mx, (v) => v * -40);
  const farY = useTransform(my, (v) => v * -30);
  const nearX = useTransform(mx, (v) => v * 46);
  const nearY = useTransform(my, (v) => v * 34);

  function move(e) {
    if (calm || e.pointerType !== 'mouse') return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
    ref.current.style.setProperty('--px', `${e.clientX - r.left}px`);
    ref.current.style.setProperty('--py', `${e.clientY - r.top}px`);
  }

  return (
    <section id="home" ref={ref} className="hero" onPointerMove={move}>
      <div className="grid-bg" aria-hidden="true" />
      <div className="wrap hero-in">
        <motion.div className="intro" variants={list} initial="hide" animate="show">
          <motion.p className="badge" variants={item}>{t('Open to internships, jobs and freelance', 'متاح للتدريب والشغل والفريلانس')}</motion.p>
          <h1>
            {t('Anas Gamal', 'أنس جمال').split(' ').map((w, i) => (
              <span className="mask" key={w}>
                <motion.span className={i ? 'accent' : ''} variants={word}>{w}</motion.span>{' '}
              </span>
            ))}
          </h1>
          <motion.p className="role" variants={item}>{t('Backend & Full-Stack Developer', 'مطور باك إند وفول ستاك')}</motion.p>
          <motion.p className="lead" variants={item}>{t('I turn everyday business problems into apps that are fast, cheap to run, and keep working when the internet doesn’t.', 'بحوّل مشاكل الشغل اليومية لتطبيقات سريعة، تشغيلها رخيص، وتفضل شغالة حتى لو النت مش مساعد.')}</motion.p>
          <motion.p className="actions" variants={item}>
            <Magnet href="#work">{t('See the work', 'شوف الشغل')}</Magnet>
            <Magnet href="#contact" className="ghost">{t('Work with me', 'اشتغل معايا')}</Magnet>
          </motion.p>
          <motion.p className="muted" variants={item}>{t('Computer Science, Cairo University, class of 2027', 'علوم حاسب، جامعة القاهرة، دفعة 2027')}</motion.p>
        </motion.div>

        <motion.div className="visual" style={{ y: lift }}>
          <motion.div className="float back" style={{ x: farX, y: farY }} aria-hidden="true">
            <Shot src="onestock-d.webp" alt="" w={1280} h={800} eager />
          </motion.div>
          <motion.div
            className="portrait" initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ ...soft, delay: 0.15 }}
          >
            <Shot src="me.jpg" alt={t('Anas Gamal', 'أنس جمال')} w={560} h={560} eager />
          </motion.div>
          <motion.div className="float front" style={{ x: nearX, y: nearY }} aria-hidden="true">
            <Shot src="airbridge-m.webp" alt="" w={600} h={1022} eager />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
