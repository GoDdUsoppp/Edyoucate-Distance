function switchTab(el, type) {
  document.querySelectorAll(".audience-panel").forEach((p) => {
    const isActive = p.dataset.panel === type;
    p.setAttribute("aria-pressed", String(isActive));

    if (isActive) {
      p.className =
        "audience-panel group relative text-left p-8 sm:p-10 transition-all duration-400 bg-[linear-gradient(135deg,#171731_0%,#232347_40%,#E50000_100%)] text-white";
    } else {
      p.className =
        "audience-panel group relative text-left p-8 sm:p-10 transition-all duration-400 bg-white text-brand-text border-l border-gray-200";
    }
    const tagEl = p.querySelector(".mt-6");
    if (isActive) {
      tagEl.className =
        "mt-6 inline-flex items-center gap-1.5 text-xs font-semibold bg-white/15 px-3.5 py-1.5 rounded-full backdrop-blur-md";
      tagEl.innerHTML = 'Viewing this path <i class="ti ti-arrow-right" aria-hidden="true"></i>';
      const icon = p.querySelector(".w-12");
      icon.className =
        "w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center mb-6 text-xl backdrop-blur-md text-white";
      const para = p.querySelector("p");
      para.className = "text-sm text-white/85 leading-relaxed max-w-sm";
      const strongTag = p.querySelector("strong");
      if (strongTag) strongTag.className = "text-white";
    } else {
      tagEl.className =
        "mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-red group-hover:gap-2.5 transition-all";
      tagEl.innerHTML =
        'Tap to view this path <i class="ti ti-arrow-right" aria-hidden="true"></i>';
      const icon = p.querySelector(".w-12");
      icon.className =
        "w-12 h-12 rounded-2xl bg-[rgba(229,0,0,0.08)] flex items-center justify-center mb-6 text-xl text-brand-red";
      const para = p.querySelector("p");
      para.className = "text-sm text-brand-muted leading-relaxed max-w-sm";
      const strongTag = p.querySelector("strong");
      if (strongTag) strongTag.className = "text-brand-dark";
    }
  });

  const pc = document.getElementById("pain-content");
  if (!pc) return;
  const cardClass =
    "bg-white border border-gray-200 border-t-4 border-t-brand-red rounded-2xl p-6 hover:-translate-y-1 hover:shadow-lg transition-all duration-250";
  const iconClass =
    "w-10 h-10 rounded-xl bg-[rgba(229,0,0,0.08)] flex items-center justify-center mb-4 text-brand-red text-lg";
  const titleClass = "text-sm font-semibold text-brand-text mb-1.5";
  const textClass = "text-xs text-brand-muted leading-relaxed";

  if (type === "professional") {
    pc.innerHTML = `
        <div class="${cardClass}"><div class="${iconClass}"><i class="ti ti-trending-up" aria-hidden="true"></i></div><h3 class="${titleClass}">Need a degree for career progression?</h3><p class="${textClass}">Compare recognized online MBA or PG options designed to fit around full-time work without leaving your current job.</p></div>
        <div class="${cardClass}"><div class="${iconClass}"><i class="ti ti-calendar-off" aria-hidden="true"></i></div><h3 class="${titleClass}">No time for daily campus classes?</h3><p class="${textClass}">Study through weekend live sessions, recorded lectures and digital materials with flexible semester schedules.</p></div>
        <div class="${cardClass}"><div class="${iconClass}"><i class="ti ti-coin" aria-hidden="true"></i></div><h3 class="${titleClass}">Comparing total cost and EMIs?</h3><p class="${textClass}">Review semester fees, exam charges, and university payment plans upfront before applying so there are no surprises.</p></div>
        <div class="${cardClass}"><div class="${iconClass}"><i class="ti ti-award" aria-hidden="true"></i></div><h3 class="${titleClass}">How do employers &amp; regulators view online degrees?</h3><p class="${textClass}">Degrees from UGC-DEB recognised universities carry equivalence per UGC regulations; always verify programme and session approval on deb.ugc.ac.in.</p></div>`;
  } else {
    pc.innerHTML = `
        <div class="${cardClass}"><div class="${iconClass}"><i class="ti ti-clock" aria-hidden="true"></i></div><h3 class="${titleClass}">Could not attend regular college?</h3><p class="${textClass}">Online and ODL programmes let you study from Surat or anywhere while balancing family or work commitments.</p></div>
        <div class="${cardClass}"><div class="${iconClass}"><i class="ti ti-coin" aria-hidden="true"></i></div><h3 class="${titleClass}">Looking for transparent fee comparisons?</h3><p class="${textClass}">Compare total programme costs, registration charges, exam fees, and university instalment options before you decide.</p></div>
        <div class="${cardClass}"><div class="${iconClass}"><i class="ti ti-certificate" aria-hidden="true"></i></div><h3 class="${titleClass}">How to check if an online degree is valid?</h3><p class="${textClass}">Verify the university, exact programme, mode (Online or ODL), and academic session directly on the official UGC-DEB portal (deb.ugc.ac.in).</p></div>
        <div class="${cardClass}"><div class="${iconClass}"><i class="ti ti-map-pin" aria-hidden="true"></i></div><h3 class="${titleClass}">Unsure which university fits your eligibility?</h3><p class="${textClass}">Visit our Ghod Dod Road or Kamrej offices in Surat or book a free counselling call for independent, pressure-free comparison.</p></div>`;
  }
}

function toggleFaq(btn) {
  const item = btn.closest(".faq-item");
  const answer = item?.querySelector(".faq-answer");
  const icon = btn.querySelector(".faq-chevron");
  if (!answer) return;
  const willOpen = answer.classList.contains("hidden");
  answer.classList.toggle("hidden", !willOpen);
  btn.setAttribute("aria-expanded", String(willOpen));
  if (icon) {
    icon.style.transform = willOpen ? "rotate(180deg)" : "rotate(0deg)";
  }
}

function filterFaqs(query) {
  const q = query.trim().toLowerCase();
  const items = document.querySelectorAll("#faq-list .faq-item");
  let visibleCount = 0;
  items.forEach((item) => {
    const match = (item.dataset.q || "").includes(q);
    item.classList.toggle("hidden", !match);
    if (match) visibleCount++;
  });
  document.getElementById("faq-empty")?.classList.toggle("hidden", visibleCount > 0);
}

function toggleGallery() {
  const cards = document.querySelectorAll(".expandable-card");
  const btn = document.getElementById("uni-toggle-btn");
  const btnText = document.getElementById("uni-btn-text");
  const icon = document.getElementById("uni-btn-icon");
  if (!cards.length) return;

  const isExpanded = !cards[0].classList.contains("hidden");

  if (isExpanded) {
    cards.forEach((el) => {
      el.classList.add("hidden");
      el.classList.remove("flex");
    });
    if (btnText) btnText.innerText = "View all 24 Universities";
    if (btn) btn.setAttribute("aria-expanded", "false");
    if (icon) icon.className = "ti ti-chevron-down text-lg transition-transform duration-300";
    document.getElementById("universities")?.scrollIntoView({ behavior: "smooth" });
  } else {
    cards.forEach((el) => {
      el.classList.remove("hidden");
      el.classList.add("flex");
    });
    if (btnText) btnText.innerText = "View less";
    if (btn) btn.setAttribute("aria-expanded", "true");
    if (icon) icon.className = "ti ti-chevron-up text-lg transition-transform duration-300";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const videoPlayBtn = document.getElementById("hero-video-play");
  const videoWrap = document.getElementById("hero-video-facade");
  if (videoPlayBtn && videoWrap) {
    videoPlayBtn.addEventListener("click", () => {
      const videoId = videoWrap.getAttribute("data-video-id") || "HN9bDbp0dNM";
      const iframe = document.createElement("iframe");
      iframe.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1`;
      iframe.title = "edYOUcate Online and Distance Education Admission Guidance Video";
      iframe.className = "w-full h-full rounded-[16px] border-none shadow-inner";
      iframe.allow =
        "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      iframe.allowFullscreen = true;
      videoWrap.innerHTML = "";
      videoWrap.appendChild(iframe);
      if (window.edyoucateTrack) {
        window.edyoucateTrack.bookCounselling("hero_video_play");
      }
    });
  }
});
