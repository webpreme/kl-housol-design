/* 헤더: 메가메뉴 (main-f 그대로) */
const header = document.getElementById('header');
const gnbLis = [...header.querySelectorAll('.gnb > li')];
gnbLis.forEach(li => li.addEventListener('mouseenter', () => { header.classList.add('is-open'); gnbLis.forEach(l => l.classList.toggle('is-on', l === li)); }));
header.addEventListener('mouseleave', () => { header.classList.remove('is-open'); gnbLis.forEach(l => l.classList.remove('is-on')); });

/* 전체메뉴 (main-f 그대로) */
const allMenu = document.getElementById('all-menu');
const menuToggle = open => { allMenu.classList.toggle('is-open', open); allMenu.setAttribute('aria-hidden', String(!open)); document.documentElement.style.overflow = open ? 'hidden' : ''; };
header.querySelector('.btn-menu').addEventListener('click', () => menuToggle(true));
allMenu.querySelector('.btn-close').addEventListener('click', () => menuToggle(false));
addEventListener('keydown', e => { if (e.key === 'Escape') menuToggle(false); });

/* 헤더: 스크롤 내리면 숨김, 올리면 표시 / 상단에 마우스 대면 표시 (main-f 그대로) */
let lastY = scrollY;
addEventListener('scroll', () => {
  const y = scrollY, d = y - lastY;
  if (Math.abs(d) < 6) return;
  const locked = header.classList.contains('is-open') || allMenu.classList.contains('is-open');
  header.classList.toggle('is-hide', d > 0 && y > 160 && !locked);
  lastY = y;
}, { passive: true });
addEventListener('mousemove', e => { if (e.clientY <= 24) header.classList.remove('is-hide'); }, { passive: true });

/* 헤더: 서브비주얼 위에서는 투명, 지나면 흰색 */
const visual = document.getElementById('sub-visual');
const headTone = () => header.classList.toggle('is-white', scrollY > visual.offsetHeight - 90);
addEventListener('scroll', headTone, { passive: true }); headTone();
requestAnimationFrame(() => visual.classList.add('is-ready'));

/* 구조도: 단면도 ↔ 표 연동 (섹션마다) */
document.querySelectorAll('.structure-section').forEach(sec => {
  const els = [...sec.querySelectorAll('.stack .ly'), ...sec.querySelectorAll('tr[data-ly]')];
  const on = i => { sec.classList.toggle('is-hover', i !== null); els.forEach(el => el.classList.toggle('is-on', +el.dataset.ly === i)); };
  els.forEach(el => { el.addEventListener('mouseenter', () => on(+el.dataset.ly)); el.addEventListener('mouseleave', () => on(null)); });
});

/* 표준 규격 연동 */
document.querySelectorAll('.st-std').forEach(std => {
  const els = [...std.querySelectorAll('[data-ly]')];
  const on = i => { std.classList.toggle('is-hover', i !== null); els.forEach(el => el.classList.toggle('is-on', +el.dataset.ly === i)); };
  els.forEach(el => { el.addEventListener('mouseenter', () => on(+el.dataset.ly)); el.addEventListener('mouseleave', () => on(null)); });
});

/* 등장 효과 */
const reveals = [...document.querySelectorAll('[data-reveal]')];
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: .15 });
  reveals.forEach(r => io.observe(r));
} else reveals.forEach(r => r.classList.add('is-in'));

/* 페이지 이동: 없는 페이지만 토스트 안내 */
(() => {
  const READY = ['greeting', 'history', 'patent', 'certificate', 'report', 'prd-water', 'prd-sheet', 'prd-panel', 'location', 'application', 'case', 'prd-gfrp', 'contact']; // 로컬(file://)에서 확인할 완성 페이지 목록
  const toast = document.createElement('div');
  toast.className = 'toast'; toast.setAttribute('role', 'status'); toast.setAttribute('aria-live', 'polite');
  document.body.appendChild(toast);
  let timer = null;
  const show = msg => { toast.textContent = msg; toast.classList.add('is-show'); clearTimeout(timer); timer = setTimeout(() => toast.classList.remove('is-show'), 2200); };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a) return;
    const href = a.getAttribute('href');
    if (href === '#') { e.preventDefault(); show('준비 중인 링크입니다.'); return; }
    const page = (href.match(/^([\w-]+)\.html$/) || [])[1];
    if (!page) return;
    if (location.protocol === 'file:') {
      if (!READY.includes(page)) { e.preventDefault(); show('아직 작업되지 않은 페이지입니다.'); }
      return;
    }
    e.preventDefault();
    fetch(href, { method: 'HEAD' }).then(r => r.ok ? (location.href = href) : show('아직 작업되지 않은 페이지입니다.')).catch(() => show('아직 작업되지 않은 페이지입니다.'));
  });
})();


/* 제품 사진 확대 보기: 같은 제품 사진끼리 넘김 */
const viewer = document.getElementById('viewer');
const vImg = viewer.querySelector('img'), vTit = viewer.querySelector('figcaption strong'), vSub = viewer.querySelector('figcaption span');
let views = [], vIdx = 0;
const vShow = i => { vIdx = (i + views.length) % views.length; const t = views[vIdx]; vImg.src = t.querySelector('img').src; vImg.alt = t.querySelector('img').alt; vTit.textContent = t.dataset.title; vSub.textContent = views.length > 1 ? `${t.dataset.sub} (${vIdx + 1} / ${views.length})` : t.dataset.sub; };
const vToggle = open => { viewer.classList.toggle('is-open', open); viewer.setAttribute('aria-hidden', String(!open)); document.documentElement.style.overflow = open ? 'hidden' : ''; };
document.querySelectorAll('[data-view]').forEach(t => t.addEventListener('click', () => {
  views = [...document.querySelectorAll(`[data-view="${t.dataset.view}"]`)];
  viewer.classList.toggle('is-single', views.length < 2);
  vShow(views.indexOf(t)); vToggle(true);
}));
viewer.querySelector('.v-prev').addEventListener('click', () => vShow(vIdx - 1));
viewer.querySelector('.v-next').addEventListener('click', () => vShow(vIdx + 1));
viewer.querySelector('.v-close').addEventListener('click', () => vToggle(false));
viewer.addEventListener('click', e => { if (e.target === viewer) vToggle(false); });
addEventListener('keydown', e => {
  if (!viewer.classList.contains('is-open')) return;
  if (e.key === 'Escape') vToggle(false);
  if (views.length > 1 && e.key === 'ArrowLeft') vShow(vIdx - 1);
  if (views.length > 1 && e.key === 'ArrowRight') vShow(vIdx + 1);
});
