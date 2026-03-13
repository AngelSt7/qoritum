function initProcessAnimation() {
  const cards = document.querySelectorAll<HTMLElement>('.pt-card');
  const progItems = document.querySelectorAll<HTMLElement>('.pt-prog-item');

  if (!cards.length) return;

  const observerTransform = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const card = entry.target as HTMLElement;
      const idx = parseInt(card.dataset.card ?? '0');

      card.style.transitionDelay = `${idx * 0.08}s`;
      card.classList.add('visible');

      progItems.forEach((p, i) => {
        if (i <= idx) p.classList.add('active');
      });

      observerTransform.unobserve(card);
    });
  }, { threshold: 0.35 });

  cards.forEach(el => observerTransform.observe(el));
}

initProcessAnimation();
document.addEventListener('astro:page-load', initProcessAnimation);