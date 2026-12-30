const navToggle = document.getElementById("nav-toggle");
const mobileMenu = document.getElementById("mobile-menu");
const navbar = document.getElementById("main-nav");
const icon = navToggle?.querySelector("i");

let isMenuOpen = false;
let lastScrollTop = 0;

function toggleMenu(forceState) {
  if (!mobileMenu || !navToggle) return;
  isMenuOpen = typeof forceState === "boolean" ? forceState : !isMenuOpen;
  navToggle.setAttribute("aria-expanded", String(isMenuOpen));

  if (isMenuOpen) {
    mobileMenu.style.maxHeight = mobileMenu.scrollHeight + "px";
    mobileMenu.style.opacity = "1";
    mobileMenu.style.pointerEvents = "auto";
    mobileMenu.setAttribute("aria-hidden", "false");
    if (icon) icon.className = "ti ti-x text-xl";
  } else {
    mobileMenu.style.maxHeight = "0";
    mobileMenu.style.opacity = "0";
    mobileMenu.style.pointerEvents = "none";
    mobileMenu.setAttribute("aria-hidden", "true");
    if (icon) icon.className = "ti ti-menu text-xl";
  }
}

navToggle?.addEventListener("click", () => toggleMenu());

mobileMenu?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    if (isMenuOpen) toggleMenu(false);
  });
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && isMenuOpen) {
    toggleMenu(false);
    navToggle?.focus();
  }
});

window.addEventListener(
  "scroll",
  () => {
    if (isMenuOpen || !navbar) return;
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    if (scrollTop > 80) {
      if (scrollTop > lastScrollTop) {
        navbar.style.transform = "translateY(-100%)";
      } else {
        navbar.style.transform = "translateY(0)";
      }
    } else {
      navbar.style.transform = "translateY(0)";
    }
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
  },
  { passive: true }
);
