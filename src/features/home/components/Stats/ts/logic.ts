function initStats() {
    const items = document.querySelectorAll<HTMLElement>('.stat-item');
    if (!items.length) return;

    function countUp(el: HTMLElement, target: number, duration = 1200) {
        const span = el.querySelector<HTMLElement>('.count-value');
        if (!span) return;
        const start = performance.now();
        const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const ease = 1 - Math.pow(1 - progress, 3);
            span.textContent = Math.floor(ease * target).toString();
            if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target as HTMLElement;
            el.style.animationPlayState = 'running';

            const targetValue = parseInt(el.getAttribute('data-count') || '100');
            countUp(el, targetValue);

            observer.unobserve(el);
        });
    }, { threshold: 0.3 });

    items.forEach((el) => observer.observe(el));
}

initStats();
document.addEventListener('astro:page-load', initStats);