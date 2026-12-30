const root = document.documentElement;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const say = (en, ar) => (root.lang === 'ar' ? ar : en);
root.classList.add('js');

// Language
const langBtn = $('#lang');
function setLang(l) {
  root.lang = l;
  root.dir = l === 'ar' ? 'rtl' : 'ltr';
  langBtn.textContent = l === 'ar' ? 'English' : 'العربية';
  try { localStorage.lang = l; } catch {}
  render();
}
langBtn.onclick = () => setLang(root.lang === 'ar' ? 'en' : 'ar');

// Skeletons: a shimmer until each screenshot arrives
$$('.shot img').forEach(img => {
  const done = () => img.parentElement.classList.add('loaded');
  if (img.complete) done();
  else { img.onload = done; img.onerror = done; }
});

// Reveal on scroll. Only elements still below the fold are hidden first.
const seen = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.remove('pending');
  seen.unobserve(e.target);
}), { rootMargin: '0px 0px -8% 0px' });
$$('[data-reveal]').forEach(el => {
  if (el.getBoundingClientRect().top < innerHeight) return;
  el.classList.add('pending');
  seen.observe(el);
});

// Stop looping motion while it is off screen
const strip = $('.strip');
new IntersectionObserver(([e]) => strip.classList.toggle('off', !e.isIntersecting)).observe(strip);

// Screenshots lean toward the pointer, buttons lean a little too
if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const lean = (el, target, strength) => {
    el.addEventListener('pointermove', e => {
      if (calm.matches) return;
      const r = el.getBoundingClientRect();
      target.style.setProperty('--x', ((e.clientX - r.left) / r.width - .5) * strength);
      target.style.setProperty('--y', ((e.clientY - r.top) / r.height - .5) * strength);
    });
    el.addEventListener('pointerleave', () => {
      target.style.removeProperty('--x');
      target.style.removeProperty('--y');
    });
  };
  $$('.stage').forEach(s => lean(s, s, 1));
  $$('.magnet').forEach(b => lean(b, b, 8));
}

// Bottom sheet with project details
const sheet = $('#sheet');
$$('.open-sheet').forEach(btn => btn.onclick = () => {
  const card = btn.closest('.project');
  $('#sheet-title').textContent = $('h3', card).textContent;
  const links = $$('.actions a', card).map(a => a.cloneNode(true));
  const row = document.createElement('p');
  row.className = 'actions';
  row.append(...links);
  $('#sheet-body').replaceChildren($('.more dl', card).cloneNode(true), row);
  sheet.showModal();
});
function closeSheet() {
  if (!sheet.open) return;
  sheet.classList.add('closing');
  setTimeout(() => {
    sheet.close();
    sheet.classList.remove('closing');
    sheet.style.translate = '';
  }, calm.matches ? 0 : 220);
}
$('#close').onclick = closeSheet;
sheet.addEventListener('cancel', e => { e.preventDefault(); closeSheet(); });
sheet.addEventListener('click', e => { if (e.target === sheet) closeSheet(); });

// Drag the sheet down to dismiss it (phones)
let start = null;
const handles = [$('.grab'), $('header', sheet)];
handles.forEach(h => {
  h.addEventListener('pointerdown', e => {
    if (e.target.closest('button') || innerWidth > 700) return;
    start = e.clientY;
    h.setPointerCapture(e.pointerId);
    sheet.classList.add('dragging');
  });
  h.addEventListener('pointermove', e => {
    if (start !== null) sheet.style.translate = `0 ${Math.max(0, e.clientY - start)}px`;
  });
  const end = e => {
    if (start === null) return;
    const far = e.clientY - start > 110;
    start = null;
    sheet.classList.remove('dragging');
    if (far) closeSheet();
    else sheet.style.translate = '';
  };
  h.addEventListener('pointerup', end);
  h.addEventListener('pointercancel', end);
});

// Offline demo: optimistic UI. The order is on screen before it is "saved".
const online = $('#online');
const list = $('#orders');
let count = 0;
function render() {
  const waiting = $$('li:not(.synced)', list).length;
  $('#netstate').textContent = online.checked
    ? (waiting ? say(`Syncing ${waiting}…`, `بيزامن ${waiting}…`) : say('Online. Everything is saved.', 'متصل. كله محفوظ.'))
    : say(`Offline. ${waiting} waiting to sync.`, `مفيش نت. ${waiting} مستنيين المزامنة.`);
  $$('li', list).forEach(li => {
    li.firstChild.textContent = say(`Order ${li.dataset.n}`, `أوردر ${li.dataset.n}`);
    li.lastChild.textContent = li.classList.contains('synced') ? say('Saved', 'اتحفظ') : say('On this device', 'على الجهاز');
  });
}
function sync(li, delay = 900) {
  setTimeout(() => {
    if (!online.checked || !li.isConnected) return;
    li.classList.add('synced');
    render();
  }, delay);
}
$('#order').onclick = () => {
  const li = document.createElement('li');
  li.dataset.n = ++count;
  li.append(document.createElement('b'), document.createElement('span'));
  list.prepend(li);
  if (list.children.length > 4) {
    const old = $$('li.synced', list).pop();
    if (old) old.remove();
  }
  render();
  sync(li);
};
online.onchange = () => {
  render();
  if (online.checked) $$('li:not(.synced)', list).reverse().forEach((li, i) => sync(li, 500 + i * 220));
};

// Copy email: confirm at once, roll back if the clipboard refuses
let timer;
$('#copy').onclick = async () => {
  const out = $('#copied');
  clearTimeout(timer);
  out.textContent = say('Copied', 'اتنسخ');
  try {
    await navigator.clipboard.writeText('anslahga2@gmail.com');
    timer = setTimeout(() => (out.textContent = ''), 2500);
  } catch {
    out.textContent = say('Could not copy. Select the address above.', 'النسخ منفعش. حدد العنوان اللي فوق.');
  }
};

let saved;
try { saved = localStorage.lang; } catch {}
if (new URLSearchParams(location.search).get('lang') === 'ar' || saved === 'ar') setLang('ar');
else render();
