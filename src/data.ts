// ═══ كل محتوى الموقع في الملف ده. الشرح: docs/GUIDE.ar.md ═══
// Every piece of content on the site is in this file.
// Each sentence is written twice: ['English', 'عربي'].

import type { About, CrewSettings, Note, Pair, Profile, Project, Shot } from './types';

export const profile: Profile = {
  name: ['Anas Gamal', 'أنس جمال'],
  email: 'anslahga2@gmail.com',
  github: 'https://github.com/ANAS-2004-Cu',
  linkedin: 'https://linkedin.com/in/ans2004',
  telegram: 'https://t.me/ans2004123',
  photo: 'me.jpg', // in public/img/
  availability: ['Open to internships, jobs and freelance', 'متاح للتدريب والشغل والـ Freelance'],
  intro: ['I turn everyday business problems into apps that are fast, cheap to run, and keep working when the internet doesn’t.', 'بحوّل مشاكل الشغل اليومية لتطبيقات سريعة، تشغيلها رخيص، وتفضل شغالة حتى لو النت مش مساعد.'],
  // Typed one after another under the name
  roles: [
    ['Backend developer', 'Backend Developer'],
    ['Full-stack developer', 'Full-Stack Developer'],
    ['React Native app builder', 'React Native Developer'],
  ],
};

export const about: About = {
  big: ['I’m a Computer Science student at Cairo University who likes shipping things people can actually open and use.', 'طالب Computer Science في جامعة القاهرة، وبحب أطلع حاجات الناس تقدر تفتحها وتستخدمها فعلاً.'],
  small: ['Class of 2027. Based in Cairo.', 'دفعة 2027. من القاهرة.'],
  // The two rings of technologies that turn
  rings: [
    ['TypeScript', 'Node.js', 'React', 'SQL'],
    ['Kotlin', 'Expo', 'Redis', 'Python', 'Firebase', 'Workers'],
  ],
  facts: [
    { title: ['Offline first', 'Offline First'], text: ['Local data, sync when the connection returns.', 'البيانات على الجهاز، والمزامنة لما النت يرجع.'] },
    { title: ['Cheap to run', 'تشغيله رخيص'], text: ['OneStock runs on free plans.', 'OneStock شغال على خطط مجانية.'] },
    { title: ['Arabic and English', 'عربي وإنجليزي'], text: ['Right-to-left is part of the design, not a patch.', 'اتجاه اليمين للشمال جزء من التصميم، مش ترقيع.'] },
  ],
};

// Cursor Crew: 'first-visit' (مرة في أول زيارة) | 'always' (كل مرة) | 'off' (مقفول)
export const crew: CrewSettings = {
  play: 'first-visit',
  names: ['Anas', 'React', 'Node', 'SQL', 'Redis', 'Expo', 'Kotlin', 'Java', 'Express', 'Firebase', 'SQLite', 'Python'],
};

// The tilted wall of screenshots on the first screen: files from public/img/
export const wall: string[][] = [
  ['onestock-d.webp', 'space-d.webp', 'plusaxis-d.webp', 'space-mail.webp', 'airbridge-d.webp'],
  ['space-pad.webp', 'onestock-cats.webp', 'airbridge-d.webp', 'space-ttt.webp', 'onestock-d.webp'],
  ['plusaxis-d.webp', 'space-mail.webp', 'onestock-cats.webp', 'space-d.webp', 'space-pad.webp'],
];

// Short mentions under the projects
export const also: Note[] = [
  { text: ['A browser extension with an admin dashboard for activation keys and usage credits (private code).', 'إضافة متصفح بلوحة تحكم لمفاتيح التفعيل ورصيد الاستخدام (الكود خاص).'] },
  { name: 'Azkari', href: 'https://github.com/ANAS-2004-Cu/Azkari', text: ['an Arabic adhkar app in React Native, with other contributors.', 'تطبيق أذكار عربي بـ React Native، مع مساهمين تانيين.'] },
];

const desk = (src: string, alt: string, h = 800): Shot => ({ src, alt, w: 1280, h });
const phone = (src: string, alt: string): Shot => ({ src, alt, w: 600, h: 1022 });
const code = (repo: string) => ({ label: ['Code', 'Code'] as Pair, href: `${profile.github}/${repo}` });

export const projects: Project[] = [
  {
    id: 'onestock', name: 'OneStock', tone: '#22b8e0',
    desk: desk('onestock-d.webp', 'OneStock web store home page'),
    phone: phone('onestock-m.webp', 'OneStock on a phone screen'),
    one: ['A shop app and website that run without paying for servers.', 'تطبيق وموقع لمحل، من غير ما يدفع تمن Servers.'],
    tags: ['Expo', 'React Native', 'Firebase', 'Cloudflare Workers'],
    problem: ['A small shop needs a phone app and a website, without paying for servers.', 'محل صغير محتاج تطبيق موبايل وموقع، من غير ما يدفع تمن Servers.'],
    built: ["One codebase for Android, iOS and web, with an admin panel, coupons, Arabic and English. Orders are priced and stock is updated on the server, not on the customer's device.", 'Codebase واحد لـ Android وiOS والـ Web، وAdmin Panel وكوبونات وعربي وإنجليزي. تسعير الطلب وخصم المخزون بيحصلوا على الـ Server، مش على جهاز العميل.'],
    status: ['Web version is deployed. Runs on free plans.', 'نسخة الـ Web منشورة، وشغال على خطط مجانية.'],
    links: [{ label: ['Live site', 'الموقع'], href: 'https://onestock-store--anous.expo.app' }, code('OneStock')],
  },
  {
    id: 'airbridge', name: 'AirBridge', tone: '#ff7a3d',
    desk: desk('airbridge-d.webp', 'AirBridge transfer screen on desktop'),
    phone: phone('airbridge-m.webp', 'AirBridge on a phone screen'),
    one: ['Move a file between two devices with a short code. No sign-in.', 'انقل ملف بين جهازين بكود قصير، من غير تسجيل دخول.'],
    tags: ['TypeScript', 'React', 'Vercel Functions', 'Redis', 'Web Crypto'],
    problem: ['Moving a file or a snippet between two devices usually means signing in somewhere.', 'نقل ملف أو نص بين جهازين غالباً محتاج تسجيل دخول في مكان ما.'],
    built: ['Transfer by short code, link or QR, up to 200 MB, with optional end-to-end encryption and self-destructing shares. It is one tool inside my web workspace.', 'نقل بـ Code قصير أو Link أو QR لحد 200 MB، وEnd-to-End Encryption لو حبيت، ومشاركة بتتمسح لوحدها. وهي أداة جوه مساحة الشغل بتاعتي.'],
    status: ['Live and free to try.', 'شغال أونلاين وتقدر تجربه.'],
    links: [{ label: ['Try it', 'جربه'], href: 'https://anous-space.vercel.app/airbridge' }, code('ANOUS-SPACE')],
  },
  {
    id: 'anous-space', name: 'ANOUS-SPACE', tone: '#8b5cf6',
    desk: desk('space-d.webp', 'ANOUS-SPACE home screen with its tools and games'),
    phone: phone('space-m.webp', 'ANOUS-SPACE on a phone screen'),
    one: ['A collection of simple tools and games in one place.', 'مجمّع أدوات بسيطة وألعاب في مكان واحد.'],
    tags: ['TypeScript', 'React', 'Vite', 'Vercel'],
    problem: ['Small everyday tasks end up scattered across many sites full of sign-ups.', 'الحاجات الصغيرة اليومية بتتوزع على مواقع كتير وكلها عايزة تسجيل.'],
    built: ['One workspace with file transfer, disposable email, a scratchpad and small games such as Tic-Tac-Toe and Bank El Haz. Arabic and English, keyboard friendly.', 'مساحة واحدة فيها نقل ملفات وبريد مؤقت ومفكرة وألعاب خفيفة زي إكس أو وبنك الحظ. عربي وإنجليزي، وسهلة بالـ Keyboard.'],
    status: ['Live and free to use.', 'شغال ومجاني.'],
    links: [{ label: ['Open it', 'افتحه'], href: 'https://anous-space.vercel.app' }, code('ANOUS-SPACE')],
  },
  {
    id: 'plusaxis', name: 'PlusAxis', tone: '#ff4d6a',
    desk: desk('plusaxis-d.webp', 'PlusAxis shop screen with demo data', 640),
    one: ['A local-first core for shops and tutoring centres.', 'Local-first Core للمحلات والسناتر، يشتغل حتى من غير نت.'],
    tags: ['TypeScript', 'Node.js', 'SQLite'],
    problem: ['Shops and tutoring centres lose money when the internet drops or records get edited.', 'المحلات والسناتر بتخسر لما النت يقطع أو السجلات تتعدل.'],
    built: ['A shared core that runs on a local machine with optional cloud sync. Entries are only added, never edited, and money is stored as integers.', 'Core مشترك بيشتغل على جهاز في المكان، والمزامنة مع الـ Cloud اختيارية. العمليات بتتضاف بس ومابتتعدلش، والفلوس أرقام صحيحة.'],
    status: ['In development. Covered by 28 passing tests.', 'تحت التطوير. عليه 28 اختبار ناجحين.'],
    links: [code('plusaxis-core')],
  },
  {
    id: 'wameed', name: 'WAMEED Vision', tone: '#2fe0a5',
    diagram: true, // no screenshot yet: draws the modules diagram instead
    one: ['An offline Android assistant for blind and low-vision users.', 'مساعد Android بيشتغل Offline للمكفوفين وضعاف البصر.'],
    tags: ['Kotlin', 'Android', 'On-device AI'],
    problem: ['Blind and low-vision users need help that works without internet.', 'المكفوفين وضعاف البصر محتاجين مساعدة تشتغل من غير نت.'],
    built: ['An offline Android assistant split into 16 modules, with safety checks separated from the AI agent.', 'مساعد Android بيشتغل Offline متقسم لـ 16 Module، وفحوصات الأمان فيه منفصلة عن الـAI agent.'],
    status: ['In development.', 'تحت التطوير.'],
    links: [code('WAMEED-Vision')],
  },
];

export const skills: [Pair, string[]][] = [
  [['Languages', 'اللغات'], ['TypeScript', 'JavaScript', 'Kotlin', 'Java', 'Python', 'C++', 'SQL']],
  [['Backend', 'Backend'], ['Node.js', 'Express', 'REST APIs', 'Cloudflare Workers', 'Vercel Functions']],
  [['Apps & web', 'التطبيقات والويب'], ['React', 'React Native', 'Expo', 'Android']],
  [['Data', 'البيانات'], ['SQLite', 'Oracle', 'Firestore', 'Redis']],
];
