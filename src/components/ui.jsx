import { useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { asset, soft, spring } from '../i18n.js';

// Screenshot with a skeleton shimmer until it arrives.
export function Shot({ src, alt, w, h, className = '', eager }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <figure className={`shot ${loaded ? 'loaded' : ''} ${className}`}>
      <img
        src={asset(`img/${src}`)} alt={alt} width={w} height={h} decoding="async"
        loading={eager ? 'eager' : 'lazy'}
        ref={(el) => { if (el?.complete) setLoaded(true); }}
        onLoad={() => setLoaded(true)} onError={() => setLoaded(true)}
      />
    </figure>
  );
}

// A button or link that leans toward the mouse and springs back.
export function Magnet({ as = 'a', className = '', children, ...props }) {
  const x = useSpring(useMotionValue(0), spring);
  const y = useSpring(useMotionValue(0), spring);
  const Tag = motion[as];
  return (
    <Tag
      {...props} className={`btn ${className}`} style={{ x, y }} whileTap={{ scale: 0.95 }}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * 0.2);
        y.set((e.clientY - r.top - r.height / 2) * 0.3);
      }}
      onPointerLeave={() => { x.set(0); y.set(0); }}
    >
      {children}
    </Tag>
  );
}

export function Reveal({ children, delay = 0, ...props }) {
  return (
    <motion.div
      {...props}
      initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ ...soft, delay }}
    >
      {children}
    </motion.div>
  );
}

export const external = { target: '_blank', rel: 'noopener noreferrer' };

// Cards light up around the pointer.
export const spot = {
  onPointerMove: (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  },
};
