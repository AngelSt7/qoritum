const initNavbar = () => {

  const navbar = document.getElementById("navbar");
  const btn = document.getElementById("menu-btn");
  const overlay = document.getElementById("menu-overlay");
  const menu = document.getElementById("mobile-menu");
  const closeBtn = document.getElementById("menu-close");
  const lines = document.querySelectorAll(".hamburger-line");

  if (!navbar) return;

  let lastScroll = 0;

  function handleScroll() {

    const currentScroll = window.scrollY;

    if (currentScroll > lastScroll && currentScroll > 80) {
      navbar!.style.transform = "translateY(-100%)";
    } else {
      navbar!.style.transform = "translateY(0)";
    }

    if (currentScroll > 50) {
      navbar!.classList.add("bg-white/80", "backdrop-blur-md", "shadow-sm");
      navbar!.classList.remove("bg-transparent");
    } else {
      navbar!.classList.remove("bg-white/80", "backdrop-blur-md", "shadow-sm");
      navbar!.classList.add("bg-transparent");
    }

    lastScroll = currentScroll;
  }

  window.addEventListener("scroll", handleScroll);

  if (!btn || !menu || !overlay || !closeBtn) return;

  function openMenu() {

    menu!.classList.remove("translate-y-full");

    overlay!.classList.remove("opacity-0", "pointer-events-none");
    overlay!.classList.add("opacity-100");

    document.body.style.overflow = "hidden";

    (lines[0] as HTMLElement).style.transform =
      "translateY(6.5px) rotate(45deg)";

    (lines[1] as HTMLElement).style.opacity = "0";

    (lines[2] as HTMLElement).style.transform =
      "translateY(-6.5px) rotate(-45deg)";
  }

  function closeMenu() {

    menu!.classList.add("translate-y-full");

    overlay!.classList.add("opacity-0", "pointer-events-none");
    overlay!.classList.remove("opacity-100");

    document.body.style.overflow = "";

    (lines[0] as HTMLElement).style.transform = "";
    (lines[1] as HTMLElement).style.opacity = "1";
    (lines[2] as HTMLElement).style.transform = "";
  }

  btn.addEventListener("click", openMenu);
  closeBtn.addEventListener("click", closeMenu);
  overlay.addEventListener("click", closeMenu);

  document.querySelectorAll("[data-menu-link]").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });
};

const scrollToHash = () => {

  const hash = window.location.hash;

  if (!hash) return;

  const element = document.querySelector(hash);

  if (!element) return;

  setTimeout(() => {

    element.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

  }, 100);
};

const init = () => {
  initNavbar();
  scrollToHash();
};

init();

document.addEventListener("astro:page-load", init);