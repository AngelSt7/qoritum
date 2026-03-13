let rafId: number;

function initCarousel() {
  const INTERVAL = 3000;
  const slides = document.querySelectorAll<HTMLElement>('.service-slide');
  const visuals = document.querySelectorAll<HTMLElement>('.visual-slide');
  const dots = document.querySelectorAll<HTMLButtonElement>('.dot');
  const fill = document.getElementById('progress-fill');

  if (!slides.length || !fill) return;

  let current = 0;
  let startTime = performance.now();

  function goTo(idx: number) {
    if (!slides[current]) return;

    slides[current].setAttribute('aria-hidden', 'true');
    dots[current].setAttribute('aria-selected', 'false');
    [slides, visuals, dots].forEach(list => list[current].classList.remove('active'));

    current = (idx + slides.length) % slides.length;

    [slides, visuals, dots].forEach(list => list[current].classList.add('active'));
    slides[current].setAttribute('aria-hidden', 'false');
    dots[current].setAttribute('aria-selected', 'true');

    startTime = performance.now();
    fill!.style.width = '0%';
  }

  function tick(now: number) {
    const elapsed = now - startTime;
    fill!.style.width = Math.min((elapsed / INTERVAL) * 100, 100) + '%';

    if (elapsed >= INTERVAL) goTo(current + 1);
    rafId = requestAnimationFrame(tick);
  }

  dots.forEach((dot, idx) => dot.addEventListener('click', () => goTo(idx)));

  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    rafId = requestAnimationFrame(tick);
  }

  document.querySelector('.dots')?.addEventListener('keydown', (e) => {
    const key = (e as KeyboardEvent).key;
    if (key === 'ArrowRight') goTo(current + 1);
    if (key === 'ArrowLeft') goTo(current - 1);
  });
}

initCarousel();

document.addEventListener('astro:page-load', () => {
  if (rafId) cancelAnimationFrame(rafId);
  initCarousel();
});

document.addEventListener('astro:before-swap', () => {
  if (rafId) cancelAnimationFrame(rafId);
});