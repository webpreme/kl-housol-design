(() => {
  const box = document.querySelector('.map-section .map');
  if (!box) return;
  if (!(window.daum && daum.roughmap && daum.roughmap.Lander)) return;   // 로드 실패 시 이미지 유지
  box.classList.add('is-kakao');
  new daum.roughmap.Lander({ timestamp: '1797311425133', key: '63e5jodqnhx', mapWidth: String(box.clientWidth), mapHeight: '560' }).render();
})();
