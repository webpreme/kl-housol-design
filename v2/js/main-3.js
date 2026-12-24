/* 헤더: 화면 상단 끝에 마우스를 대면 다시 표시 */
addEventListener('mousemove', e => { if (e.clientY <= 24) header.classList.remove('is-hide'); }, { passive: true });
