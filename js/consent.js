(function () {
  var STORAGE_KEY = "edyoucate_consent_v1";
  var COOKIE_NAME = "edyoucate_consent";
  var CLARITY_ID = "zm8w6g5chq";
  var META_PIXEL_ID = "402878592104160";
  var lastFocusedEl = null;

  function getDefaultState() {
    return {
      essential: true,
      analytics: false,
      marketing: false,
      saved: false,
      updatedAt: null,
    };
  }

  function readConsent() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        return {
          essential: true,
          analytics: parsed.analytics === true,
          marketing: parsed.marketing === true,
          saved: true,
          updatedAt: parsed.updatedAt || null,
        };
      }
    } catch (e) {}
    return getDefaultState();
  }

  function writeConsent(state) {
    var payload = {
      essential: true,
      analytics: !!state.analytics,
      marketing: !!state.marketing,
      saved: true,
      updatedAt: new Date().toISOString(),
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (e) {}
    try {
      var cookieVal = encodeURIComponent(
        "e:1|a:" + (payload.analytics ? "1" : "0") + "|m:" + (payload.marketing ? "1" : "0")
      );
      var secure = location.protocol === "https:" ? "; Secure" : "";
      document.cookie =
        COOKIE_NAME + "=" + cookieVal + "; path=/; max-age=15552000; SameSite=Lax" + secure;
    } catch (e) {}
    return payload;
  }

  function updateGoogleConsentMode(state) {
    window.dataLayer = window.dataLayer || [];
    function gtag() {
      window.dataLayer.push(arguments);
    }
    gtag("consent", "update", {
      ad_storage: state.marketing ? "granted" : "denied",
      ad_user_data: state.marketing ? "granted" : "denied",
      ad_personalization: state.marketing ? "granted" : "denied",
      analytics_storage: state.analytics ? "granted" : "denied",
      functionality_storage: "granted",
      personalization_storage: "granted",
      security_storage: "granted",
    });
    window.dataLayer.push({
      event: "consent_update",
      analytics_consent: state.analytics ? "granted" : "denied",
      marketing_consent: state.marketing ? "granted" : "denied",
    });
  }

  function loadClarityOnce() {
    if (window.__edyoucateClarityLoaded || typeof window.clarity === "function") return;
    window.__edyoucateClarityLoaded = true;
    (function (c, l, a, r, i, t, y) {
      c[a] =
        c[a] ||
        function () {
          (c[a].q = c[a].q || []).push(arguments);
        };
      t = l.createElement(r);
      t.async = 1;
      t.src = "https://www.clarity.ms/tag/" + i;
      y = l.getElementsByTagName(r)[0];
      y.parentNode.insertBefore(t, y);
    })(window, document, "clarity", "script", CLARITY_ID);
  }

  function loadMetaPixelOnce() {
    if (window.__edyoucateMetaPixelLoaded || typeof window.fbq === "function") return;
    window.__edyoucateMetaPixelLoaded = true;
    !(function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = true;
      n.version = "2.0";
      n.queue = [];
      t = b.createElement(e);
      t.async = true;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");

    window.fbq("init", META_PIXEL_ID);
    window.fbq("track", "PageView");
  }

  function applyConsent(state, isUserAction) {
    if (isUserAction) {
      updateGoogleConsentMode(state);
    }
    if (state.analytics) {
      loadClarityOnce();
    }
    if (state.marketing) {
      loadMetaPixelOnce();
    }
  }

  function createBannerMarkup() {
    if (document.getElementById("cookie-consent-banner")) return;

    var banner = document.createElement("div");
    banner.id = "cookie-consent-banner";
    banner.setAttribute("role", "dialog");
    banner.setAttribute("aria-modal", "false");
    banner.setAttribute("aria-labelledby", "cookie-banner-title");
    banner.className =
      "fixed bottom-4 left-4 right-4 md:left-6 md:right-auto md:max-w-xl z-[70] bg-[#171731] text-white border border-white/15 rounded-2xl p-5 shadow-2xl hidden";
    banner.innerHTML =
      '<div class="flex flex-col gap-4">' +
      '  <div>' +
      '    <h2 id="cookie-banner-title" class="font-poppins text-sm font-bold text-white mb-1">Cookie &amp; Privacy Preferences</h2>' +
      '    <p class="text-xs text-white/80 leading-relaxed">' +
      '      We use essential cookies to keep this site working, and optional analytics and marketing cookies to understand traffic and improve counselling services. You can change or withdraw your consent anytime.' +
      "    </p>" +
      "  </div>" +
      '  <div class="flex flex-wrap items-center gap-2.5">' +
      '    <button type="button" id="cc-accept-all" class="bg-[#E50000] hover:bg-[#C70000] text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-colors focus:outline-none focus:ring-2 focus:ring-white">Accept all</button>' +
      '    <button type="button" id="cc-essentials-only" class="bg-white/10 hover:bg-white/20 text-white text-xs font-semibold px-4 py-2.5 rounded-xl border border-white/15 transition-colors focus:outline-none focus:ring-2 focus:ring-white">Essentials only</button>' +
      '    <button type="button" id="cc-customize" class="text-white/90 hover:text-white underline text-xs font-semibold px-2 py-2 focus:outline-none focus:ring-2 focus:ring-white rounded-lg">Customize preferences</button>' +
      "  </div>" +
      "</div>";

    var modal = document.createElement("div");
    modal.id = "cookie-consent-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-labelledby", "cc-modal-title");
    modal.className =
      "fixed inset-0 z-[80] bg-black/60 backdrop-blur-sm hidden items-center justify-center p-4";
    modal.innerHTML =
      '<div class="bg-white text-[#1A1A1A] rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-gray-200 max-h-[90vh] overflow-y-auto">' +
      '  <div class="flex items-start justify-between gap-4 mb-4">' +
      '    <div>' +
      '      <h2 id="cc-modal-title" class="font-poppins text-lg font-bold text-[#171731]">Manage Cookie Preferences</h2>' +
      '      <p class="text-xs text-gray-600 mt-1">Choose which optional cookie categories you want to allow.</p>' +
      "    </div>" +
      '    <button type="button" id="cc-modal-close" aria-label="Close cookie preferences" class="w-9 h-9 rounded-lg border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-[#E50000]">' +
      '      <i class="ti ti-x text-lg" aria-hidden="true"></i>' +
      "    </button>" +
      "  </div>" +
      '  <div class="space-y-3 mb-6">' +
      '    <div class="p-3.5 rounded-xl border border-gray-200 bg-gray-50 flex items-start justify-between gap-4">' +
      '      <div>' +
      '        <div class="text-sm font-bold text-[#171731]">Essential Cookies</div>' +
      '        <p class="text-xs text-gray-600 mt-0.5">Required for site navigation, form operation, and saving your privacy choices.</p>' +
      "      </div>" +
      '      <span class="text-[11px] font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full shrink-0">Always Active</span>' +
      "    </div>" +
      '    <label for="cc-toggle-analytics" class="p-3.5 rounded-xl border border-gray-200 flex items-start justify-between gap-4 cursor-pointer hover:border-gray-300">' +
      '      <div>' +
      '        <span class="text-sm font-bold text-[#171731] block">Analytics Cookies</span>' +
      '        <span class="text-xs text-gray-600 block mt-0.5">Helps us measure page performance and usability (Google Analytics &amp; Microsoft Clarity).</span>' +
      "      </div>" +
      '      <input id="cc-toggle-analytics" type="checkbox" class="mt-1 h-5 w-5 accent-[#E50000] rounded cursor-pointer" />' +
      "    </label>" +
      '    <label for="cc-toggle-marketing" class="p-3.5 rounded-xl border border-gray-200 flex items-start justify-between gap-4 cursor-pointer hover:border-gray-300">' +
      '      <div>' +
      '        <span class="text-sm font-bold text-[#171731] block">Marketing Cookies</span>' +
      '        <span class="text-xs text-gray-600 block mt-0.5">Supports campaign attribution and ad measurement (Meta Pixel &amp; Google Ads consent signals).</span>' +
      "      </div>" +
      '      <input id="cc-toggle-marketing" type="checkbox" class="mt-1 h-5 w-5 accent-[#E50000] rounded cursor-pointer" />' +
      "    </label>" +
      "  </div>" +
      '  <div class="flex flex-wrap items-center justify-end gap-2.5">' +
      '    <button type="button" id="cc-modal-reject" class="px-4 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#E50000]">Essentials only</button>' +
      '    <button type="button" id="cc-modal-save" class="px-4 py-2.5 rounded-xl bg-[#171731] hover:bg-[#232347] text-white text-xs font-bold focus:outline-none focus:ring-2 focus:ring-[#E50000]">Save preferences</button>' +
      '    <button type="button" id="cc-modal-accept" class="px-4 py-2.5 rounded-xl bg-[#E50000] hover:bg-[#C70000] text-white text-xs font-bold focus:outline-none focus:ring-2 focus:ring-[#171731]">Accept all</button>' +
      "  </div>" +
      "</div>";

    document.body.appendChild(banner);
    document.body.appendChild(modal);

    document.getElementById("cc-accept-all").addEventListener("click", function () {
      saveAndClose({ analytics: true, marketing: true });
    });
    document.getElementById("cc-essentials-only").addEventListener("click", function () {
      saveAndClose({ analytics: false, marketing: false });
    });
    document.getElementById("cc-customize").addEventListener("click", function () {
      openPreferences();
    });
    document.getElementById("cc-modal-close").addEventListener("click", closeModal);
    document.getElementById("cc-modal-reject").addEventListener("click", function () {
      saveAndClose({ analytics: false, marketing: false });
    });
    document.getElementById("cc-modal-accept").addEventListener("click", function () {
      saveAndClose({ analytics: true, marketing: true });
    });
    document.getElementById("cc-modal-save").addEventListener("click", function () {
      saveAndClose({
        analytics: document.getElementById("cc-toggle-analytics").checked,
        marketing: document.getElementById("cc-toggle-marketing").checked,
      });
    });

    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !modal.classList.contains("hidden")) {
        closeModal();
      }
    });
  }

  function showBanner() {
    var banner = document.getElementById("cookie-consent-banner");
    if (banner) banner.classList.remove("hidden");
  }

  function hideBanner() {
    var banner = document.getElementById("cookie-consent-banner");
    if (banner) banner.classList.add("hidden");
  }

  function openPreferences() {
    createBannerMarkup();
    lastFocusedEl = document.activeElement;
    var state = readConsent();
    var aEl = document.getElementById("cc-toggle-analytics");
    var mEl = document.getElementById("cc-toggle-marketing");
    if (aEl) aEl.checked = state.analytics;
    if (mEl) mEl.checked = state.marketing;
    var modal = document.getElementById("cookie-consent-modal");
    if (modal) {
      modal.classList.remove("hidden");
      modal.classList.add("flex");
      var closeBtn = document.getElementById("cc-modal-close");
      if (closeBtn) closeBtn.focus();
    }
  }

  function closeModal() {
    var modal = document.getElementById("cookie-consent-modal");
    if (modal) {
      modal.classList.add("hidden");
      modal.classList.remove("flex");
    }
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function saveAndClose(prefs) {
    var saved = writeConsent(prefs);
    applyConsent(saved, true);
    hideBanner();
    closeModal();
  }

  function init() {
    createBannerMarkup();
    var current = readConsent();
    if (current.saved) {
      applyConsent(current, false);
    } else {
      showBanner();
    }

    document.addEventListener("click", function (e) {
      var trigger = e.target.closest("[data-open-consent]");
      if (trigger) {
        e.preventDefault();
        openPreferences();
      }
    });
  }

  window.edyoucateConsent = {
    getState: readConsent,
    hasConsent: function (category) {
      if (category === "essential") return true;
      var s = readConsent();
      return !!s[category];
    },
    openPreferences: openPreferences,
    setConsent: function (prefs) {
      return saveAndClose(prefs);
    },
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
