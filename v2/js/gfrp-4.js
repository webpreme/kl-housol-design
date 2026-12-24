/* 제품 갤러리 */
document.querySelectorAll('[data-gallery]').forEach(gallery => {
  const main = gallery.querySelector('.gallery-main');
  const nav = gallery.querySelector('.gallery-nav');
  const wrapper = nav.querySelector('.swiper-wrapper');
  main.querySelectorAll('.gallery-slide img').forEach((source, i) => {
    const button = document.createElement('button');
    const img = source.cloneNode();
    button.type = 'button';
    button.className = 'gallery-thumb swiper-slide';
    button.setAttribute('aria-label', `${i + 1}번 사진 보기`);
    img.alt = '';
    button.appendChild(img);
    wrapper.appendChild(button);
  });
  const grid = nav.classList.contains('is-grid');
  const thumbs = grid ? null : new Swiper(nav, {
    slidesPerView: 5,
    spaceBetween: 10,
    watchSlidesProgress: true,
    observer: true,
    observeParents: true
  });
  const swiper = new Swiper(main, {
    autoHeight: true,
    speed: 500,
    rewind: true,
    grabCursor: true,
    observer: true,
    observeParents: true,
    navigation: { prevEl: main.querySelector('.is-prev'), nextEl: main.querySelector('.is-next') },
    ...(grid ? {} : { thumbs: { swiper: thumbs } })
  });
  if (grid) {
    const items = [...wrapper.children];
    const mark = () => items.forEach((el, i) => el.classList.toggle('swiper-slide-thumb-active', i === swiper.activeIndex));
    items.forEach((el, i) => el.addEventListener('click', () => swiper.slideTo(i)));
    swiper.on('slideChange', mark); mark();
  }
  addEventListener('load', () => swiper.updateAutoHeight());
});
