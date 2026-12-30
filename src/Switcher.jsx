import { useState } from 'react';

export const looks = [
  ['space', 'الفضاء'], ['mix', 'الخليط'], ['editorial', 'المجلة'], ['bento', 'Bento'], ['brutal', 'Brutalist'],
  ['sidebar', 'العمود الجانبي'], ['terminal', 'Terminal'], ['os', 'نظام تشغيل'], ['cinema', 'سينما'], ['orbit', 'كوكب 3D'],
  ['fusion', 'دمج 1+9+10'], ['tunnel', 'النفق'], ['galaxy', 'المجرة'], ['deck', 'الكروت'], ['portrait', 'الصورة الكبيرة'],
];

export default function Switcher({ style, onPick }) {
  const [open, setOpen] = useState(false);
  const i = looks.findIndex(([id]) => id === style);
  return (
    <div className="switcher" dir="rtl">
      {open && (
        <ul>
          {looks.map(([id, name], n) => (
            <li key={id}><button type="button" aria-pressed={id === style} onClick={() => { onPick(id); setOpen(false); }}>{n + 1}. {name}</button></li>
          ))}
        </ul>
      )}
      <button type="button" className="main" aria-expanded={open} onClick={() => setOpen(!open)}>الشكل {i + 1}: {looks[i][1]} ▴</button>
    </div>
  );
}
