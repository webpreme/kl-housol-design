/* 헤더 */
const header = document.getElementById('header');
const solid = header.dataset.solid === 'true';
const onScroll = () => header.classList.toggle('is-white', solid || scrollY > innerHeight - 120);
addEventListener('scroll', onScroll); onScroll();
const gnbLis = [...header.querySelectorAll('.gnb > li')];
gnbLis.forEach(li => li.addEventListener('mouseenter', () => { header.classList.add('is-open'); gnbLis.forEach(l => l.classList.toggle('is-on', l === li)); }));
header.addEventListener('mouseleave', () => { header.classList.remove('is-open'); gnbLis.forEach(l => l.classList.remove('is-on')); });

/* 전체메뉴 */
const allMenu = document.getElementById('all-menu');
const menuToggle = open => { allMenu.classList.toggle('is-open', open); allMenu.setAttribute('aria-hidden', String(!open)); document.documentElement.style.overflow = open ? 'hidden' : ''; };
header.querySelector('.btn-menu').addEventListener('click', () => menuToggle(true));
allMenu.querySelector('.btn-close').addEventListener('click', () => menuToggle(false));
addEventListener('keydown', e => { if (e.key === 'Escape') menuToggle(false); });

/* 헤더: 스크롤 내리면 숨김, 올리면 표시 */
let lastY = scrollY;
addEventListener('scroll', () => {
  const y = scrollY, d = y - lastY;
  if (Math.abs(d) < 6) return;
  const locked = header.classList.contains('is-open') || document.getElementById('all-menu').classList.contains('is-open');
  header.classList.toggle('is-hide', d > 0 && y > 160 && !locked);
  lastY = y;
}, { passive: true });

/* 히어로 (자동 재생 · 인디케이터) */
const hero = document.querySelector('.hero-section');
hero.querySelectorAll('h1 .word').forEach(w => { w.innerHTML = [...w.textContent].map((c, i) => `<span class="ch">${c}</span>`).join(''); });
hero.querySelectorAll('h1 .ch').forEach((c, i) => { c.style.transitionDelay = (.3 + i * .05) + 's'; });
const slides = [...hero.querySelectorAll('.slide')];
const sNames = [...hero.querySelectorAll('.side-name li')];
const sBars = [...hero.querySelectorAll('.side-bar button')];
const sNum = hero.querySelector('.side-num b');
let sIdx = 0, sTimer = null;
const slideGo = i => {
  if (i === sIdx) return;
  const prev = sIdx; sIdx = i;
  slides.forEach((s, k) => { s.classList.toggle('is-prev', k === prev); s.classList.toggle('is-on', k === i); });
  sNames.forEach((n, k) => { n.classList.toggle('is-on', k === i); n.classList.toggle('is-prev', k === prev); });
  sBars.forEach((b, k) => { b.classList.remove('is-on'); b.classList.toggle('is-done', k < i); });
  void sBars[i].offsetWidth; sBars[i].classList.add('is-on');
  sNum.textContent = String(i + 1).padStart(2, '0');
  heroPlay();
};
const heroPlay = () => { clearTimeout(sTimer); sTimer = setTimeout(() => slideGo((sIdx + 1) % slides.length), 6000); };
sBars.forEach((b, i) => b.addEventListener('click', () => slideGo(i)));
heroPlay();
requestAnimationFrame(() => requestAnimationFrame(() => hero.classList.add('is-ready')));
/* 히어로 스크롤 패럴랙스 */
const heroBg = hero.querySelector('.hero-bg'), heroTitle = hero.querySelector('.hero-title');
let heroTick = false;
addEventListener('scroll', () => {
  if (heroTick) return; heroTick = true;
  requestAnimationFrame(() => {
    const hh = hero.offsetHeight, y = Math.min(scrollY, hh), p = y / hh;
    heroBg.style.transform = `translateY(${p * hh * .18}px)`;
    heroTitle.style.transform = `translateY(${-heroTitle.offsetHeight * .4 * Math.min(p / .7, 1)}px)`;
    heroTitle.style.opacity = Math.max(1 - p / .7, 0);
    heroTick = false;
  });
}, { passive: true });

/* 제품 시리즈 카드 (호버·클릭·포커스로 펼침) */
const accs = [...document.querySelectorAll('.product-section .acc-card')];
accs.forEach(c => ['mouseenter', 'focus', 'click'].forEach(ev => c.addEventListener(ev, () => accs.forEach(x => x.classList.toggle('is-on', x === c)))));

/* 스크롤 따라 글자 채움 (모든 섹션 제목 공통) */
const fills = [...document.querySelectorAll('[data-fill]')].map(el => {
  el.innerHTML = el.innerHTML.split(/<br\s*\/?>/i).map(l => l.trim().split(/\s+/).map(w => `<span class="w">${w}</span>`).join(' ')).join('<br>');
  return { el, words: [...el.querySelectorAll('.w')] };
});
const fillTick = () => {
  const vh = innerHeight;
  fills.forEach(({ el, words }) => {
    const r = el.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (vh * .85 - r.top) / (vh * .4 + r.height * .5)));
    const n = Math.round(p * words.length);
    words.forEach((w, i) => w.classList.toggle('is-lit', i < n));
  });
};
addEventListener('scroll', fillTick, { passive: true }); fillTick();

/* 등장 효과 (transform·opacity) */
const reveals = [...document.querySelectorAll('[data-reveal]')];
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: .15 });
  reveals.forEach(r => io.observe(r));
} else reveals.forEach(r => r.classList.add('is-in'));
