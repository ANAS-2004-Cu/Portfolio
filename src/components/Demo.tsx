import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { spring, useT } from '../i18n';
import { Magnet, Reveal } from './ui';

// Optimistic UI: the order is on screen before it is "saved".
interface Order { n: number; saved: boolean }

export default function Demo() {
  const t = useT();
  const [online, setOnline] = useState(true);
  const [orders, setOrders] = useState<Order[]>([]);
  const next = useRef(1);
  const waiting = orders.filter((o) => !o.saved).length;

  useEffect(() => {
    if (!online) return;
    const oldest = [...orders].reverse().find((o) => !o.saved);
    if (!oldest) return;
    const timer = setTimeout(
      () => setOrders((list) => list.map((o) => (o.n === oldest.n ? { ...o, saved: true } : o))),
      700,
    );
    return () => clearTimeout(timer);
  }, [online, orders]);

  const add = () => {
    const n = next.current++;
    // Keep the list short, but never drop an order that is not saved yet.
    setOrders((list) => [{ n, saved: false }, ...list].filter((o, i) => i < 4 || !o.saved));
  };

  return (
    <section id="offline" className="wrap section demo">
      <Reveal>
        <h2>{t('Cut the internet. Keep selling.', 'اقطع النت. وكمّل بيع.')}</h2>
        <p className="say">{t('A small simulation of how I like apps to behave: an order shows up the moment you tap, then syncs when the connection is back.', 'محاكاة صغيرة للطريقة اللي بحب التطبيقات تشتغل بيها: الأوردر يظهر أول ما تدوس، ويتزامن لما النت يرجع.')}</p>
      </Reveal>
      <Reveal delay={0.1} className={`pos ${online ? '' : 'cut'}`}>
        <button type="button" role="switch" aria-checked={online} className="net" onClick={() => setOnline(!online)}>
          <span className="knob"><motion.i layout transition={spring} /></span>
          {t('Internet', 'النت')}
        </button>
        <Magnet as="button" type="button" onClick={add}>{t('New order', 'أوردر جديد')}</Magnet>
        <p className="state" role="status">
          {!online ? t(`Offline. ${waiting} waiting to sync.`, `مفيش نت. ${waiting} مستنيين المزامنة.`)
            : waiting ? t(`Syncing ${waiting}…`, `بيزامن ${waiting}…`) : t('Online. Everything is saved.', 'متصل. كله محفوظ.')}
        </p>
        <ol>
          <AnimatePresence initial={false}>
            {orders.map((o) => (
              <motion.li
                key={o.n} layout className={o.saved ? 'saved' : ''} transition={spring}
                initial={{ opacity: 0, y: -24, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
              >
                <b>{t(`Order ${o.n}`, `أوردر ${o.n}`)}</b>
                <span>{o.saved ? t('Saved', 'اتحفظ') : t('On this device', 'على الجهاز')}</span>
              </motion.li>
            ))}
          </AnimatePresence>
        </ol>
        {!orders.length && <p className="empty">{t('No orders yet. Add one.', 'لسه مفيش أوردرات. ضيف واحد.')}</p>}
      </Reveal>
    </section>
  );
}
