const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const year = document.querySelector('#year');

if (year) {
  year.textContent = new Date().getFullYear();
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.addEventListener('click', (event) => {
    if (event.target.tagName === 'A') {
      navLinks.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    }
  });
}

const welcome = document.querySelector('[data-welcome]');
if (welcome) {
  const slides = [...welcome.querySelectorAll('[data-slide]')];
  const play = welcome.querySelector('[data-play]');
  const count = welcome.querySelector('[data-count]');
  let index = 0;
  let timer;
  const show = (n) => {
    index = (n + slides.length) % slides.length;
    slides.forEach((slide, i) => { slide.hidden = i !== index; });
    count.textContent = `${index + 1} / ${slides.length}`;
  };
  const pause = () => {
    clearInterval(timer);
    timer = undefined;
    play.textContent = 'Play introduction';
  };
  play.addEventListener('click', () => {
    if (timer) { pause(); return; }
    if (index === slides.length - 1) show(0);
    play.textContent = 'Pause introduction';
    timer = setInterval(() => {
      if (index === slides.length - 1) { pause(); return; }
      show(index + 1);
    }, 8000);
  });
  welcome.querySelector('[data-prev]').addEventListener('click', () => { pause(); show(index - 1); });
  welcome.querySelector('[data-next]').addEventListener('click', () => { pause(); show(index + 1); });
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', pause);
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
}

const resourceTrack = document.querySelector('[data-resource-track]');
if (resourceTrack) {
  const prev = document.querySelector('[data-resource-prev]');
  const next = document.querySelector('[data-resource-next]');
  const update = () => {
    prev.disabled = resourceTrack.scrollLeft <= 2;
    next.disabled = resourceTrack.scrollLeft + resourceTrack.clientWidth >= resourceTrack.scrollWidth - 2;
  };
  const move = (direction) => {
    const card = resourceTrack.firstElementChild;
    resourceTrack.scrollBy({ left: direction * (card.offsetWidth + 16), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  };
  prev.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  resourceTrack.addEventListener('scroll', update, { passive: true });
  new ResizeObserver(update).observe(resourceTrack);
  update();
}
