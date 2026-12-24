/* 소메뉴 탭 */
(() => {
  const tab = document.querySelector('.sub-tab');
  const links = [...tab.querySelectorAll('a')];
  const panels = [...document.querySelectorAll('main > section[data-tab]')];
  const alias = { 'gfrp-lockbolt': 'gfrp-dowel', 'gfrp-dev': 'gfrp-dowel' };
  const show = () => {
    const hash = location.hash.slice(1);
    const id = alias[hash] || hash;
    const link = links.find(a => a.hash === '#' + id) || links[0];
    const key = link.hash.slice(1);
    links.forEach(a => { a.classList.toggle('is-on', a === link); a === link ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); });
    panels.forEach(p => p.classList.toggle('is-off', !p.dataset.tab.split(' ').includes(key)));
  };
  const move = () => {
    if (!location.hash) return;
    const cate = document.querySelector('.cate-tab');
    scrollTo({ top: cate.offsetTop - 90, behavior: 'instant' });
  };
  addEventListener('hashchange', () => { show(); move(); });
  show();
  addEventListener('load', () => requestAnimationFrame(move));
})();
