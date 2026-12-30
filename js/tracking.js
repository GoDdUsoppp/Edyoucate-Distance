(function () {
  var formStarted = {};
  var PII_KEYS = new Set([
    "name",
    "full_name",
    "student_name",
    "phone",
    "mobile",
    "whatsapp",
    "email",
    "message",
    "notes",
  ]);

  function getUtmContext() {
    var ctx = {};
    try {
      var sp = new URLSearchParams(window.location.search);
      ["utm_source", "utm_medium", "utm_campaign"].forEach(function (k) {
        var v = sp.get(k);
        if (v) ctx[k] = v.slice(0, 80);
      });
    } catch (e) {}
    return ctx;
  }

  function sanitizeParams(params) {
    var clean = {};
    if (!params) return clean;
    Object.keys(params).forEach(function (k) {
      if (!PII_KEYS.has(k.toLowerCase())) {
        clean[k] = params[k];
      }
    });
    return clean;
  }

  function pushEvent(eventName, params) {
    window.dataLayer = window.dataLayer || [];
    var payload = Object.assign(
      {
        event: eventName,
        site_host: window.location.hostname || "online.edyoucate.in",
        page_path: window.location.pathname || "/",
      },
      getUtmContext(),
      sanitizeParams(params)
    );
    window.dataLayer.push(payload);
  }

  window.edyoucateTrack = {
    viewService: function (service, category) {
      pushEvent("view_service", {
        service: service || "online_distance_counselling",
        service_category: category || "higher_education_guidance",
      });
    },
    formStart: function (formId) {
      var key = formId || "counselling_form";
      if (formStarted[key]) return;
      formStarted[key] = true;
      pushEvent("form_start", {
        form_id: key,
        service: document.body.getAttribute("data-service") || "degree_finder",
      });
    },
    formError: function (formId, errorFields) {
      pushEvent("form_error", {
        form_id: formId || "counselling_form",
        error_fields: Array.isArray(errorFields) ? errorFields.join(",") : "unknown",
      });
    },
    generateLead: function (meta) {
      if (!meta || meta.leadAccepted !== true) return;
      pushEvent("generate_lead", {
        service: meta.service || "counselling_enquiry",
        study_mode: meta.studyMode || "unknown",
        branch: meta.branch || "surat",
        programme_level: meta.level || "unspecified",
      });
    },
    whatsappClick: function (context) {
      pushEvent("whatsapp_click", {
        intent_type: "enquiry_intent",
        cta_location: (context && context.location) || "link",
        branch: (context && context.branch) || "ghod_dod_road",
        service: (context && context.service) || "counselling",
      });
    },
    clickToCall: function (branch, location) {
      pushEvent("click_to_call", {
        intent_type: "enquiry_intent",
        branch: branch || "ghod_dod_road",
        cta_location: location || "footer",
      });
    },
    bookCounselling: function (meta) {
      if (!meta || meta.appointmentConfirmed !== true) return;
      pushEvent("book_counselling", {
        service: meta.service || "counselling_appointment",
        branch: meta.branch || "surat",
        study_mode: meta.studyMode || "unspecified",
      });
    },
  };

  document.addEventListener("DOMContentLoaded", function () {
    var serviceAttr = document.body.getAttribute("data-service");
    if (serviceAttr) {
      window.edyoucateTrack.viewService(
        serviceAttr,
        document.body.getAttribute("data-service-category") || "programme_page"
      );
    }

    document.addEventListener("click", function (e) {
      var telLink = e.target.closest('a[href^="tel:"]');
      if (telLink) {
        var href = telLink.getAttribute("href") || "";
        var branch = href.indexOf("08866230088") !== -1 ? "kamrej" : "ghod_dod_road";
        window.edyoucateTrack.clickToCall(
          branch,
          telLink.getAttribute("data-cta-location") || "page_link"
        );
        return;
      }

      var waLink = e.target.closest('a[href*="wa.me"], a[href*="whatsapp.com"]');
      if (waLink) {
        var waHref = waLink.getAttribute("href") || "";
        var waBranch = waHref.indexOf("8866230088") !== -1 ? "kamrej" : "ghod_dod_road";
        window.edyoucateTrack.whatsappClick({
          location: waLink.getAttribute("data-cta-location") || "whatsapp_link",
          branch: waBranch,
          service: waHref.indexOf("channel") !== -1 ? "whatsapp_channel" : "counselling",
        });
      }
    });
  });

  var seenCspKeys = {};
  document.addEventListener("securitypolicyviolation", function (ev) {
    var blocked = ev.blockedURI || "inline";
    if (blocked.indexOf("http") === 0) {
      try {
        blocked = new URL(blocked).origin;
      } catch (e) {}
    }
    var directive = ev.effectiveDirective || ev.violatedDirective || "unknown";
    var key = directive + "|" + blocked;
    if (seenCspKeys[key]) return;
    seenCspKeys[key] = true;

    pushEvent("csp_violation", {
      effective_directive: directive,
      blocked_origin: blocked.slice(0, 120),
      disposition: ev.disposition || "report",
    });
  });
})();
