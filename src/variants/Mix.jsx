import Backdrop from '../components/Backdrop.jsx';
import Cursor from '../components/Cursor.jsx';
import Nav from '../components/Nav.jsx';
import Hero from '../components/Hero.jsx';
import About from '../components/About.jsx';
import Demo from '../components/Demo.jsx';
import { Skills, Contact } from '../components/More.jsx';
import { Reveal } from '../components/ui.jsx';
import { useT } from '../i18n.js';
import { projects } from '../data.js';
import { Box, ProjectBox } from './Bento.jsx';
import { useSheet } from './shared.jsx';

// The strongest parts together: moving sky, 3D wall, bento about and a projects grid.
export default function Mix({ theme, onTheme, onLang }) {
  const t = useT();
  const [open, sheet] = useSheet();
  return (
    <>
      <Backdrop theme={theme} />
      <Cursor />
      <Nav theme={theme} onTheme={onTheme} onLang={onLang} />
      <main>
        <Hero />
        <About />
        <section id="work" className="wrap section">
          <Reveal><h2>{t('Selected work', 'أهم الشغل')}</h2></Reveal>
          <div className="bn">
            {projects.map((p, i) => <ProjectBox key={p.id} p={p} i={i} onOpen={open} />)}
          </div>
        </section>
        <Demo />
        <Skills />
        <Contact />
      </main>
      {sheet}
    </>
  );
}
