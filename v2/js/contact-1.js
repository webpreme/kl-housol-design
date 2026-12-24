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

/* 등장 효과 */
const reveals = [...document.querySelectorAll('[data-reveal]')];
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: .15 });
  reveals.forEach(r => io.observe(r));
} else reveals.forEach(r => r.classList.add('is-in'));

/* 주소 복사 */

/* 페이지 이동: 없는 페이지만 토스트 안내 */
(() => {
  const READY = ['greeting', 'history', 'patent', 'certificate', 'report', 'prd-water', 'prd-sheet', 'prd-panel', 'location', 'application', 'case', 'prd-gfrp', 'contact']; // 로컬(file://)에서 확인할 완성 페이지 목록
  const toast = document.createElement('div');
  toast.className = 'toast'; toast.setAttribute('role', 'status'); toast.setAttribute('aria-live', 'polite');
  document.body.appendChild(toast);
  let timer = null;
  const show = window.showToast = msg => { toast.textContent = msg; toast.classList.add('is-show'); clearTimeout(timer); timer = setTimeout(() => toast.classList.remove('is-show'), 2200); };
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

/* 문의 폼 (시안: 필수값 확인 후 안내만) */
const form = document.querySelector('.form-section .form');
if (form) {
  const fileBox = form.querySelector('.file-box');
  fileBox.querySelector('input').addEventListener('change', e => { const f = e.target.files[0]; fileBox.querySelector('i').textContent = f ? f.name : '도면·사진 등 (10MB 이하)'; });
  form.addEventListener('submit', e => {
    e.preventDefault();
    let first = null;
    form.querySelectorAll('[required]').forEach(el => {
      const bad = el.type === 'checkbox' ? !el.checked : !el.value.trim() || (el.type === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(el.value));
      (el.type === 'checkbox' ? el.closest('.check') : el).classList.toggle('is-error', bad);
      if (bad && !first) first = el;
    });
    if (first) { window.showToast(first.type === 'checkbox' ? '개인정보 수집·이용에 동의해 주세요.' : '필수 항목을 확인해 주세요.'); first.focus(); return; }
    window.showToast('시안 화면입니다. 문의는 전송되지 않습니다.');
  });
  form.addEventListener('input', e => e.target.classList.remove('is-error'));
  form.addEventListener('change', e => { const c = e.target.closest('.check'); if (c) c.classList.remove('is-error'); });
}
