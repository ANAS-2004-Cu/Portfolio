import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

// A ring that trails the mouse and grows over things you can press.
export default function Cursor() {
  const x = useSpring(useMotionValue(-100), { stiffness: 500, damping: 34 });
  const y = useSpring(useMotionValue(-100), { stiffness: 500, damping: 34 });
  const [big, setBig] = useState(false);

  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setBig(e.target instanceof Element && !!e.target.closest('a,button'));
    };
    addEventListener('pointermove', move, { passive: true });
    return () => removeEventListener('pointermove', move);
  }, [x, y]);

  return <motion.div className={`cursor ${big ? 'big' : ''}`} style={{ x, y }} aria-hidden="true" />;
}
