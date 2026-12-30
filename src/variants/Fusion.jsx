import Backdrop from '../components/Backdrop.jsx';
import Cursor from '../components/Cursor.jsx';
import { Wall } from '../components/Hero.jsx';
import { Contact } from '../components/More.jsx';
import { Reveal } from '../components/ui.jsx';
import { useT } from '../i18n.js';
import { Intro, Reel } from './Cinema.jsx';
import { Globe } from './Orbit.jsx';
import { Bar, useSheet } from './shared.jsx';
import './fusion.css';

// The three favourites in one page: cinema name, moving sky and 3D wall, sideways work, skill globe.
export default function Fusion(props) {
  const t = useT();
  const [open, sheet] = useSheet();
  return (
    <>
      <Backdrop theme={props.theme} />
      <Cursor />
      <Bar {...props} />
      <main>
        <Intro />
        <Wall />
        <Reel onOpen={open} />
        <section className="wrap fu-globe">
          <Reveal><h2>{t('What I build with', 'بشتغل بإيه')}</h2></Reveal>
          <Globe />
        </section>
        <Contact />
      </main>
      {sheet}
    </>
  );
}
