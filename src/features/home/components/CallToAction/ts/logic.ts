function initCTAAnimations() {
const box = document.querySelector<HTMLElement>(".cta-box");
const items = document.querySelectorAll<HTMLElement>(".info-item");

if (!box && items.length === 0) return;

const observer = new IntersectionObserver(
    (entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
        entry.target.classList.remove(
            "opacity-0",
            "translate-y-8",
            "translate-y-4"
        );
        observer.unobserve(entry.target);
        }
    });
    },
    { threshold: 0.3 }
);

if (box) observer.observe(box);

items.forEach((el) => {
    el.style.transitionDelay = el.style.getPropertyValue("--d") || "0s";
    observer.observe(el);
});
}

initCTAAnimations();
document.addEventListener('astro:page-load', initCTAAnimations);