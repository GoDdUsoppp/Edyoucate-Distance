document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const counters = document.querySelectorAll(".stat-counter");
  counters.forEach((counter) => {
    const targetStr = counter.getAttribute("data-target") || "";
    if (prefersReducedMotion) {
      counter.textContent = targetStr;
      return;
    }

    const digits = targetStr.split("");
    counter.innerHTML = "";
    counter.classList.add("odo-wrap");

    digits.forEach((digit, index) => {
      const col = document.createElement("div");
      col.className = "odo-col";
      const finalDigit = parseInt(digit, 10);

      if (isNaN(finalDigit)) {
        col.innerHTML = `<div class="odo-digit">${digit}</div>`;
        col.dataset.offset = 0;
      } else {
        col.style.transitionDuration = `${1.4 + index * 0.25}s`;
        let stripHTML = "";
        const spins = 1;
        for (let i = 0; i < spins; i++) {
          for (let j = 0; j <= 9; j++) {
            stripHTML += `<div class="odo-digit">${j}</div>`;
          }
        }
        for (let j = 0; j <= finalDigit; j++) {
          stripHTML += `<div class="odo-digit">${j}</div>`;
        }
        col.innerHTML = stripHTML;
        col.dataset.offset = spins * 10 + finalDigit;
      }
      counter.appendChild(col);
    });
  });

  if (!prefersReducedMotion) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cols = entry.target.querySelectorAll(".odo-col");
            cols.forEach((col) => {
              const offset = col.dataset.offset;
              col.style.transform = `translateY(-${offset * 1.1}em)`;
            });
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );

    const statsSection = document.getElementById("stats-section");
    if (statsSection) observer.observe(statsSection);
  }

  const initParticles = () => {
    if (
      prefersReducedMotion ||
      window.innerWidth < 768 ||
      typeof particlesJS === "undefined" ||
      !document.getElementById("particles-js")
    ) {
      return;
    }

    particlesJS("particles-js", {
      particles: {
        number: { value: 45, density: { enable: true, value_area: 900 } },
        color: { value: "#E50000" },
        shape: { type: "circle" },
        opacity: { value: 0.5, random: false },
        size: { value: 2.5, random: true },
        line_linked: {
          enable: true,
          distance: 140,
          color: "#ffffff",
          opacity: 0.16,
          width: 1,
        },
        move: {
          enable: true,
          speed: 1.4,
          direction: "none",
          random: false,
          straight: false,
          out_mode: "out",
          bounce: false,
        },
      },
      interactivity: {
        detect_on: "canvas",
        events: {
          onhover: { enable: true, mode: "grab" },
          onclick: { enable: false },
          resize: true,
        },
        modes: {
          grab: { distance: 180, line_linked: { opacity: 0.6 } },
        },
      },
      retina_detect: false,
    });
  };

  if ("requestIdleCallback" in window) {
    window.requestIdleCallback(initParticles, { timeout: 2000 });
  } else {
    setTimeout(initParticles, 1200);
  }
});
