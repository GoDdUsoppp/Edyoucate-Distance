const MAX_BODY_BYTES = 32768;

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isTruthyConsent(val) {
  if (val === true || val === 1) return true;
  if (typeof val !== "string") return false;
  const norm = val.trim().toLowerCase();
  return norm === "true" || norm === "yes" || norm === "on" || norm === "1";
}

function wantsJson(req) {
  const accept = (req.headers.accept || "").toLowerCase();
  const ct = (req.headers["content-type"] || "").toLowerCase();
  return accept.includes("application/json") || ct.includes("application/json");
}

function readRequestBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on("data", (chunk) => {
      total += chunk.length;
      if (total > MAX_BODY_BYTES) {
        reject(Object.assign(new Error("Payload too large"), { statusCode: 413 }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

function parsePayload(raw, contentType) {
  if (contentType.includes("application/json")) {
    return raw ? JSON.parse(raw) : {};
  }
  if (contentType.includes("application/x-www-form-urlencoded")) {
    const params = new URLSearchParams(raw);
    const out = {};
    for (const [k, v] of params.entries()) {
      out[k] = v;
    }
    return out;
  }
  if (raw && raw.trim().startsWith("{")) {
    return JSON.parse(raw);
  }
  const params = new URLSearchParams(raw || "");
  const out = {};
  for (const [k, v] of params.entries()) {
    out[k] = v;
  }
  return out;
}

function sendHtmlFallback(res, statusCode, { title, heading, bodyHtml }) {
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(`<!doctype html>
<html lang="en-IN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="robots" content="noindex, nofollow" />
  <title>${escapeHtml(title)} | edYOUcate</title>
  <link rel="stylesheet" href="/css/style.css?v=20261230c" />
</head>
<body class="bg-[#F4F5F8] text-[#111827] antialiased min-h-screen flex items-center justify-center p-4">
  <main class="max-w-xl w-full bg-white rounded-3xl border border-gray-200 shadow-xl p-6 sm:p-8">
    <p class="text-xs font-bold uppercase tracking-widest text-[#c81e1e] mb-2">edYOUcate Counselling</p>
    <h1 class="text-2xl font-bold text-[#171731] mb-4">${escapeHtml(heading)}</h1>
    <div class="text-sm text-gray-700 leading-relaxed space-y-3">${bodyHtml}</div>
    <div class="mt-6 pt-5 border-t border-gray-200 flex flex-wrap gap-3">
      <a href="/#faq-form" class="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#171731] text-white text-sm font-semibold hover:opacity-90">
        Back to Counselling Form
      </a>
      <a href="tel:08866230077" class="inline-flex items-center justify-center px-5 py-2.5 rounded-full border border-gray-300 text-sm font-semibold text-[#171731] hover:bg-gray-50">
        Call 08866230077
      </a>
    </div>
  </main>
</body>
</html>`);
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.statusCode = 405;
    res.setHeader("Allow", "POST");
    res.setHeader("Cache-Control", "no-store");
    if (wantsJson(req)) {
      res.setHeader("Content-Type", "application/json; charset=utf-8");
      res.end(JSON.stringify({ accepted: false, message: "Only POST requests are allowed." }));
      return;
    }
    sendHtmlFallback(res, 405, {
      title: "Method Not Allowed",
      heading: "Please submit the enquiry form via POST",
      bodyHtml: "<p>For your privacy, enquiries cannot be submitted via URL parameters. Please return to the form and submit again.</p>",
    });
    return;
  }

  res.setHeader("Cache-Control", "no-store");

  let payload = {};
  try {
    const raw = await readRequestBody(req);
    const contentType = (req.headers["content-type"] || "").toLowerCase();
    payload = parsePayload(raw, contentType);
  } catch (err) {
    const code = err && err.statusCode ? err.statusCode : 400;
    if (wantsJson(req)) {
      res.statusCode = code;
      res.setHeader("Content-Type", "application/json; charset=utf-8");
      res.end(JSON.stringify({ accepted: false, message: "Invalid enquiry payload." }));
      return;
    }
    sendHtmlFallback(res, code, {
      title: "Invalid Submission",
      heading: "We could not read your form submission",
      bodyHtml: "<p>Please return to the form and verify all required fields before submitting again.</p>",
    });
    return;
  }

  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const phone = typeof payload.phone === "string" ? payload.phone.trim() : "";
  const digits = phone.replace(/\D/g, "");
  const status = typeof payload.status === "string" ? payload.status.trim() : "";
  const branch = typeof payload.branch === "string" ? payload.branch.trim() : "ghod_dod_road";
  const studyMode = typeof payload.study_mode === "string" ? payload.study_mode.trim() : "distance";
  const level = typeof payload.education_level === "string"
    ? payload.education_level.trim()
    : typeof payload.level === "string"
      ? payload.level.trim()
      : "";
  const stream = typeof payload.stream === "string" ? payload.stream.trim() : "";
  const programme = typeof payload.programme === "string"
    ? payload.programme.trim()
    : typeof payload.course === "string"
      ? payload.course.trim()
      : "";
  const hasConsent = isTruthyConsent(payload.consent);

  const invalidFields = [];
  if (!name) invalidFields.push("form-name");
  if (digits.length < 10 || digits.length > 13) invalidFields.push("form-wa");
  if (!status) invalidFields.push("form-status");
  if (!branch) invalidFields.push("form-branch");
  if (!level) invalidFields.push("form-level");
  if (!hasConsent) invalidFields.push("form-consent");

  if (invalidFields.length > 0) {
    const message = !hasConsent
      ? "Please tick the consent checkbox agreeing to the Privacy Policy before submitting."
      : digits.length > 0 && (digits.length < 10 || digits.length > 13)
        ? "Please enter a valid 10-digit WhatsApp or phone number and complete all required fields."
        : "Please complete all required fields before submitting.";

    if (wantsJson(req)) {
      res.statusCode = 400;
      res.setHeader("Content-Type", "application/json; charset=utf-8");
      res.end(JSON.stringify({ accepted: false, invalidFields, message }));
      return;
    }

    sendHtmlFallback(res, 400, {
      title: "Consent & Required Fields",
      heading: "Please complete all required fields and consent",
      bodyHtml: `<p>${escapeHtml(message)}</p>`,
    });
    return;
  }

  const crmWebhookUrl = process.env.CRM_WEBHOOK_URL || "";
  const crmConfigured = Boolean(crmWebhookUrl);

  // Anonymized operational log only — never log personal information or CRM credentials
  console.info(
    JSON.stringify({
      type: "enquiry_post",
      consentGranted: true,
      branch,
      studyMode,
      crmConfigured,
    })
  );

  const targetWaNumber = branch === "kamrej" ? "918866230088" : "918866230077";

  if (!crmConfigured) {
    if (wantsJson(req)) {
      res.statusCode = 200;
      res.setHeader("Content-Type", "application/json; charset=utf-8");
      res.end(
        JSON.stringify({
          accepted: false,
          crmConfigured: false,
          fallback: "whatsapp_handoff",
          message: "Direct CRM integration is not active yet; continue via WhatsApp handoff.",
        })
      );
      return;
    }

    const waHref = `https://wa.me/${targetWaNumber}`;
    sendHtmlFallback(res, 200, {
      title: "Connect with edYOUcate",
      heading: "Connect via WhatsApp or Phone to Complete Your Request",
      bodyHtml: `<p>Your POST request and Privacy Policy consent were verified without exposing details in the URL.</p>
        <p>Automated CRM forwarding is not enabled on this server, so please message our ${branch === "kamrej" ? "Kamrej" : "Surat Head Office"} team on <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="text-[#c81e1e] font-semibold underline">WhatsApp</a>, call <a href="tel:${branch === "kamrej" ? "08866230088" : "08866230077"}" class="text-[#c81e1e] font-semibold underline">${branch === "kamrej" ? "08866230088" : "08866230077"}</a>, or email <a href="mailto:info@edyoucate.in" class="text-[#c81e1e] font-semibold underline">info@edyoucate.in</a>.</p>`,
    });
    return;
  }

  try {
    const headers = {
      "Content-Type": "application/json",
      Accept: "application/json",
    };
    if (process.env.CRM_API_KEY) {
      headers["Authorization"] = `Bearer ${process.env.CRM_API_KEY}`;
    }

    const upstream = await fetch(crmWebhookUrl, {
      method: "POST",
      headers,
      body: JSON.stringify({
        name,
        phone,
        status,
        branch,
        study_mode: studyMode,
        education_level: level,
        stream,
        programme,
        consent: true,
        consent_version: "2026-12-30",
        page_path: typeof payload.page_path === "string" ? payload.page_path : "/",
        site_host: typeof payload.site_host === "string" ? payload.site_host : "online.edyoucate.in",
      }),
    });

    const upstreamJson = await upstream.json().catch(() => null);
    const crmAccepted = Boolean(
      upstream.ok &&
        (!upstreamJson ||
          upstreamJson.accepted !== false)
    );

    if (!crmAccepted) {
      throw new Error("CRM rejected enquiry");
    }

    if (wantsJson(req)) {
      res.statusCode = 200;
      res.setHeader("Content-Type", "application/json; charset=utf-8");
      res.end(
        JSON.stringify({
          accepted: true,
          crmForwarded: true,
          appointmentConfirmed: Boolean(upstreamJson && upstreamJson.appointmentConfirmed === true),
        })
      );
      return;
    }

    sendHtmlFallback(res, 200, {
      title: "Enquiry Submitted",
      heading: "Your counselling enquiry has been received",
      bodyHtml: "<p>Thank you. Our counsellor will contact you via phone or WhatsApp during office hours (Mon–Sat, 10:30 AM – 6:00 PM IST).</p>",
    });
  } catch {
    if (wantsJson(req)) {
      res.statusCode = 502;
      res.setHeader("Content-Type", "application/json; charset=utf-8");
      res.end(
        JSON.stringify({
          accepted: false,
          message: "Unable to forward enquiry to CRM right now.",
        })
      );
      return;
    }

    sendHtmlFallback(res, 502, {
      title: "Submission Unavailable",
      heading: "We could not forward your enquiry automatically",
      bodyHtml: `<p>Please message us directly on <a href="https://wa.me/${targetWaNumber}" target="_blank" rel="noopener noreferrer" class="text-[#c81e1e] font-semibold underline">WhatsApp</a>, call <a href="tel:08866230077" class="text-[#c81e1e] font-semibold underline">08866230077</a>, or email <a href="mailto:info@edyoucate.in" class="text-[#c81e1e] font-semibold underline">info@edyoucate.in</a>.</p>`,
    });
  }
};
