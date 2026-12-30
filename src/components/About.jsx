import { asset, useT } from '../i18n.js';
import { Reveal, spot } from './ui.jsx';

const orbit = [
  ['TypeScript', 'Node.js', 'React', 'SQL'],
  ['Kotlin', 'Expo', 'Redis', 'Python', 'Firebase', 'Workers'],
];

export default function About() {
  const t = useT();
  return (
    <section id="about" className="wrap section">
      <Reveal><h2>{t('About me', 'عني')}</h2></Reveal>
      <div className="bento">
        <Reveal className="tile photo" {...spot}>
          <img src={asset('img/me.jpg')} alt={t('Anas Gamal', 'أنس جمال')} width="560" height="560" loading="lazy" />
        </Reveal>
        <Reveal className="tile story" delay={0.05} {...spot}>
          <p className="big">{t('I’m a Computer Science student at Cairo University who likes shipping things people can actually open and use.', 'طالب علوم حاسب في جامعة القاهرة، وبحب أطلع حاجات الناس تقدر تفتحها وتستخدمها فعلاً.')}</p>
          <p>{t('Class of 2027. Based in Cairo.', 'دفعة 2027. من القاهرة.')}</p>
        </Reveal>
        <Reveal className="tile orbit" delay={0.1} {...spot}>
          <div className="rings" dir="ltr">
            <b>{'</>'}</b>
            {orbit.map((ring, r) => (
              <ul key={r} className={`ring r${r}`}>
                {ring.map((x, i) => <li key={x} style={{ '--a': `${(360 / ring.length) * i}deg` }}><span>{x}</span></li>)}
              </ul>
            ))}
          </div>
        </Reveal>
        <Reveal className="tile fact" delay={0.05} {...spot}>
          <h3>{t('Offline first', 'شغال من غير نت')}</h3>
          <p>{t('Local data, sync when the connection returns.', 'البيانات على الجهاز، والمزامنة لما النت يرجع.')}</p>
        </Reveal>
        <Reveal className="tile fact" delay={0.1} {...spot}>
          <h3>{t('Cheap to run', 'تشغيله رخيص')}</h3>
          <p>{t('OneStock runs on free plans.', 'OneStock شغال على خطط مجانية.')}</p>
        </Reveal>
        <Reveal className="tile fact" delay={0.15} {...spot}>
          <h3>{t('Arabic and English', 'عربي وإنجليزي')}</h3>
          <p>{t('Right-to-left is part of the design, not a patch.', 'اتجاه اليمين للشمال جزء من التصميم، مش ترقيع.')}</p>
        </Reveal>
      </div>
    </section>
  );
}
