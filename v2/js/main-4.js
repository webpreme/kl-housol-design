/* 토스트: 연결 페이지 없는 링크 안내 */
(() => {
  const toast = document.createElement('div');
  toast.className = 'toast'; toast.setAttribute('role', 'status'); toast.setAttribute('aria-live', 'polite');
  document.body.appendChild(toast);
  let timer = null;
  const showToast = msg => { toast.textContent = msg; toast.classList.add('is-show'); clearTimeout(timer); timer = setTimeout(() => toast.classList.remove('is-show'), 2200); };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href="#"]:not(.logo)');
    if (!a) return;
    e.preventDefault();
    showToast('현재는 메인페이지 시안만 작업되었습니다.');
  });
})();
