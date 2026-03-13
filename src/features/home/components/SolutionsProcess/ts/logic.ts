function initServiceHovers() {
    const spItems = document.querySelectorAll<HTMLElement>('.sp-item');
    const baseImg = document.getElementById('sp-base-img') as HTMLImageElement;
    const slotImgs = document.querySelectorAll<HTMLImageElement>('[data-slot]');

    if (!spItems.length || !baseImg) return;

    const observerInstance = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                (e.target as HTMLElement).classList.add('visible');
                observerInstance.unobserve(e.target);
            }
        });
    }, { threshold: 0.2 });

    spItems.forEach(el => observerInstance.observe(el));

    let active: HTMLImageElement | null = null;

    spItems.forEach((item, i) => {
        item.addEventListener('mouseenter', () => {
            if (active) active.classList.add('hidden-img');
            baseImg.classList.add('hidden-img');

            active = slotImgs[i];
            if (active) active.classList.remove('hidden-img');
        });

        item.addEventListener('mouseleave', () => {
            if (active) active.classList.add('hidden-img');
            active = null;
            baseImg.classList.remove('hidden-img');
        });
    });
}

initServiceHovers();

document.addEventListener('astro:page-load', initServiceHovers);