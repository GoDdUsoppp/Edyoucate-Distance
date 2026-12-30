module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.statusCode = 405;
    res.setHeader("Allow", "POST");
    res.end();
    return;
  }

  try {
    const chunks = [];
    let totalBytes = 0;
    for await (const chunk of req) {
      totalBytes += chunk.length;
      if (totalBytes > 16384) {
        res.statusCode = 413;
        res.end();
        return;
      }
      chunks.push(chunk);
    }

    const raw = Buffer.concat(chunks).toString("utf8");
    const parsed = raw ? JSON.parse(raw) : {};
    const report = parsed["csp-report"] || (Array.isArray(parsed) && parsed[0] && parsed[0].body) || parsed;

    const safeOrigin = (val) => {
      if (!val || typeof val !== "string") return "";
      if (val === "inline" || val === "eval" || val === "self" || val === "data" || val === "blob") {
        return val;
      }
      try {
        return new URL(val).origin;
      } catch {
        return val.slice(0, 60);
      }
    };

    const safePath = (val) => {
      if (!val || typeof val !== "string") return "/";
      try {
        return new URL(val).pathname;
      } catch {
        return "/";
      }
    };

    // Anonymized operational log only (zero query strings or PII)
    console.info(
      JSON.stringify({
        type: "csp_report_only",
        directive: report["effective-directive"] || report.effectiveDirective || report["violated-directive"] || "unknown",
        blockedOrigin: safeOrigin(report["blocked-uri"] || report.blockedURL || ""),
        documentPath: safePath(report["document-uri"] || report.documentURL || ""),
      })
    );
  } catch {
    // Ignore malformed report payloads cleanly
  }

  res.statusCode = 204;
  res.end();
};
