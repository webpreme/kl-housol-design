/* 사선 분할: 마우스가 사선 왼쪽/오른쪽 어느 쪽인지 */
document.querySelectorAll('.field-section .field').forEach(card => {
  card.addEventListener('mousemove', e => { const r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; card.dataset.side = x < .62 - .24 * y ? 'a' : 'b'; });
  card.addEventListener('mouseleave', () => delete card.dataset.side);
});
