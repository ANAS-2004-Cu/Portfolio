import { useEffect, useRef } from 'react';

// Drifting points that link up near each other and near the mouse.
export default function Backdrop({ theme }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ink = theme === 'dark' ? '190,210,255' : '40,50,90';
    const mouse = { x: -999, y: -999 };
    let dots = [];
    let frame = 0;
    let w = 0;
    let h = 0;

    function size() {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = innerWidth;
      h = innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = Array.from({ length: Math.min(110, Math.round((w * h) / 13000)) }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.28, vy: (Math.random() - 0.5) * 0.28,
        r: Math.random() * 1.6 + 0.4,
      }));
    }

    function line(a, b, max, alpha) {
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d > max) return;
      ctx.strokeStyle = `rgba(${ink},${(1 - d / max) * alpha})`;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = `rgba(${ink},.55)`;
      dots.forEach((d, i) => {
        if (!calm) {
          d.x = (d.x + d.vx + w) % w;
          d.y = (d.y + d.vy + h) % h;
        }
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, 7);
        ctx.fill();
        for (let j = i + 1; j < dots.length; j++) line(d, dots[j], 110, 0.16);
        line(d, mouse, 190, 0.55);
      });
      if (!calm) frame = requestAnimationFrame(draw);
    }

    const move = (e) => { mouse.x = e.clientX; mouse.y = e.clientY; };
    const resize = () => { cancelAnimationFrame(frame); size(); draw(); };
    size();
    draw();
    addEventListener('pointermove', move, { passive: true });
    addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('pointermove', move);
      removeEventListener('resize', resize);
    };
  }, [theme]);

  return (
    <div className="backdrop" aria-hidden="true">
      <i className="aurora a" /><i className="aurora b" /><i className="aurora c" />
      <canvas ref={ref} />
    </div>
  );
}
