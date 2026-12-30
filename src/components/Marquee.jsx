import { useEffect, useRef, useState } from 'react';
import { asset } from '../i18n.js';
import { skills } from '../data.js';

const shots = [
  ['onestock-d', 'd'], ['airbridge-m', 'm'], ['plusaxis-d', 'd'], ['onestock-m', 'm'],
  ['space-d', 'd'], ['space-m', 'm'], ['airbridge-d', 'd'],
];
const tools = skills.flatMap(([, items]) => items);

// Each row holds its content twice so the loop has no seam.
export default function Marquee() {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting));
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <div className={`strip ${on ? '' : 'off'}`} ref={ref} aria-hidden="true" dir="ltr">
      <div className="track">
        {[0, 1].map((n) => (
          <div key={n}>{shots.map(([s, k]) => <img key={s} className={k} src={asset(`img/${s}.webp`)} alt="" />)}</div>
        ))}
      </div>
      <div className="track words">
        {[0, 1].map((n) => <div key={n}>{tools.map((x) => <span key={x}>{x}</span>)}</div>)}
      </div>
    </div>
  );
}
