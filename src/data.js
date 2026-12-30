import { GH } from './i18n.js';

const desk = (src, alt, h = 800) => ({ src, alt, w: 1280, h });
const phone = (src, alt) => ({ src, alt, w: 600, h: 1022 });
const code = (repo) => ({ label: ['Code', 'الكود'], href: `${GH}/${repo}` });

export const projects = [
  {
    id: 'onestock', name: 'OneStock', tone: '#0e3b4a',
    desk: desk('onestock-d.webp', 'OneStock web store home page'),
    phone: phone('onestock-m.webp', 'OneStock on a phone screen'),
    one: ['A shop app and website that run without paying for servers.', 'تطبيق وموقع لمحل، من غير ما يدفع تمن سيرفرات.'],
    tags: ['Expo', 'React Native', 'Firebase', 'Cloudflare Workers'],
    problem: ['A small shop needs a phone app and a website, without paying for servers.', 'محل صغير محتاج تطبيق موبايل وموقع، من غير ما يدفع تمن سيرفرات.'],
    built: ["One codebase for Android, iOS and web, with an admin panel, coupons, Arabic and English. Orders are priced and stock is updated on the server, not on the customer's device.", 'كود واحد للأندرويد وiOS والويب، ولوحة تحكم وكوبونات وعربي وإنجليزي. تسعير الأوردر وخصم المخزون بيحصلوا على السيرفر، مش على جهاز العميل.'],
    status: ['Web version is deployed. Runs on free plans.', 'نسخة الويب منشورة، وشغال على خطط مجانية.'],
    links: [{ label: ['Live site', 'الموقع'], href: 'https://onestock-store--anous.expo.app' }, code('OneStock')],
  },
  {
    id: 'airbridge', name: 'AirBridge', tone: '#4a2213',
    desk: desk('airbridge-d.webp', 'AirBridge transfer screen on desktop'),
    phone: phone('airbridge-m.webp', 'AirBridge on a phone screen'),
    one: ['Move a file between two devices with a short code. No sign-in.', 'انقل ملف بين جهازين بكود قصير، من غير تسجيل دخول.'],
    tags: ['TypeScript', 'React', 'Vercel Functions', 'Redis', 'Web Crypto'],
    problem: ['Moving a file or a snippet between two devices usually means signing in somewhere.', 'نقل ملف أو نص بين جهازين غالباً محتاج تسجيل دخول في مكان ما.'],
    built: ['Transfer by short code, link or QR, up to 200 MB, with optional end-to-end encryption and self-destructing shares. It is one tool inside my web workspace.', 'نقل بكود قصير أو لينك أو QR لحد 200 ميجا، وتشفير من الطرف للطرف لو حبيت، ومشاركة بتتمسح لوحدها. وهي أداة جوه مساحة الشغل بتاعتي.'],
    status: ['Live and free to try.', 'شغال أونلاين وتقدر تجربه.'],
    links: [{ label: ['Try it', 'جربه'], href: 'https://anous-space.vercel.app/airbridge' }, code('ANOUS-SPACE')],
  },
  {
    id: 'plusaxis', name: 'PlusAxis', tone: '#4a1620',
    desk: desk('plusaxis-d.webp', 'PlusAxis shop screen with demo data', 640),
    one: ['A local-first core for shops and tutoring centres.', 'نواة للمحلات والسناتر تشتغل محلياً حتى من غير نت.'],
    tags: ['TypeScript', 'Node.js', 'SQLite'],
    problem: ['Shops and tutoring centres lose money when the internet drops or records get edited.', 'المحلات والسناتر بتخسر لما النت يقطع أو السجلات تتعدل.'],
    built: ['A shared core that runs on a local machine with optional cloud sync. Entries are only added, never edited, and money is stored as integers.', 'نواة مشتركة بتشتغل على جهاز في المكان، والمزامنة مع السحابة اختيارية. العمليات بتتضاف بس ومابتتعدلش، والفلوس أرقام صحيحة.'],
    status: ['In development. Covered by 28 passing tests.', 'تحت التطوير. عليه 28 اختبار ناجحين.'],
    links: [code('plusaxis-core')],
  },
  {
    id: 'wameed', name: 'WAMEED Vision', tone: '#123a30',
    one: ['An offline Android assistant for blind and low-vision users.', 'مساعد أندرويد أوفلاين للمكفوفين وضعاف البصر.'],
    tags: ['Kotlin', 'Android', 'On-device AI'],
    problem: ['Blind and low-vision users need help that works without internet.', 'المكفوفين وضعاف البصر محتاجين مساعدة تشتغل من غير نت.'],
    built: ['An offline Android assistant split into 16 modules, with safety checks separated from the AI agent.', 'مساعد أندرويد أوفلاين متقسم 16 موديول، وفحوصات الأمان فيه منفصلة عن الـAI agent.'],
    status: ['In development.', 'تحت التطوير.'],
    links: [code('WAMEED-Vision')],
  },
];

export const skills = [
  [['Languages', 'اللغات'], ['TypeScript', 'JavaScript', 'Kotlin', 'Java', 'Python', 'C++', 'SQL']],
  [['Backend', 'الباك إند'], ['Node.js', 'Express', 'REST APIs', 'Cloudflare Workers', 'Vercel Functions']],
  [['Apps & web', 'التطبيقات والويب'], ['React', 'React Native', 'Expo', 'Android']],
  [['Data', 'البيانات'], ['SQLite', 'Oracle', 'Firestore', 'Redis']],
];
