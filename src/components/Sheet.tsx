import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useDragControls } from 'motion/react';
import { spring, useT } from '../i18n';
import { external } from './ui';
import type { Project } from '../types';

// Bottom sheet on phones, centred panel on desktop. <dialog> keeps focus inside.
export default function Sheet({ project, onClosed }: { project: Project | null; onClosed: () => void }) {
  const t = useT();
  const dialog = useRef<HTMLDialogElement>(null);
  const drag = useDragControls();
  const [shown, setShown] = useState(false);
  const [phone, setPhone] = useState(false);
  const close = () => setShown(false);

  useEffect(() => {
    const el = dialog.current;
    if (!project || !el) return;
    setPhone(matchMedia('(max-width: 700px)').matches);
    if (!el.open) el.showModal();
    setShown(true);
  }, [project]);

  const hidden = phone ? { y: '100%' } : { y: 60, opacity: 0, scale: 0.94 };

  return (
    <dialog
      ref={dialog} aria-labelledby="sheet-title"
      onCancel={(e) => { e.preventDefault(); close(); }}
      onClick={(e) => e.target === dialog.current && close()}
    >
      <AnimatePresence onExitComplete={() => { dialog.current?.close(); onClosed(); }}>
        {shown && project && (
          <motion.div
            className="panel" initial={hidden} animate={{ y: 0, opacity: 1, scale: 1 }} exit={hidden}
            transition={spring} drag={phone ? 'y' : false} dragListener={false} dragControls={drag}
            dragConstraints={{ top: 0, bottom: 0 }} dragElastic={{ top: 0, bottom: 0.8 }}
            onDragEnd={(_, info) => (info.offset.y > 110 || info.velocity.y > 600) && close()}
          >
            {phone && <div className="grab" aria-hidden="true" onPointerDown={(e) => drag.start(e)} />}
            <div className="panel-head">
              <h2 id="sheet-title" dir="ltr">{project.name}</h2>
              <button type="button" className="round text" onClick={close}>{t('Close', 'إغلاق')}</button>
            </div>
            <div className="panel-body">
              <dl>
                <dt>{t('Problem', 'المشكلة')}</dt><dd>{t(project.problem)}</dd>
                <dt>{t('What I built', 'اللي بنيته')}</dt><dd>{t(project.built)}</dd>
                <dt>{t('Where it stands', 'وصل لفين')}</dt><dd>{t(project.status)}</dd>
              </dl>
              <p className="actions">
                {project.links.map((l) => <a key={l.href} className="btn ghost" href={l.href} {...external}>{t(l.label)}</a>)}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </dialog>
  );
}
