const fs = require("node:fs");
const path = require("node:path");

const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";
const KEY_FILENAME = "10f27473eab241a3b43fced8184695f7.txt";
const ROOT_DIR = path.resolve(__dirname, "..");

const SITES = {
  online: "https://online.edyoucate.in",
  www: "https://www.edyoucate.in",
  blog: "https://blog.edyoucate.in",
};

function getKey() {
  const keyPath = path.join(ROOT_DIR, KEY_FILENAME);
  return fs.readFileSync(keyPath, "utf8").trim();
}

function extractLocsFromXml(xml) {
  const matches = xml.match(/<loc>([^<]+)<\/loc>/gi) || [];
  return [...new Set(matches.map((m) => m.replace(/<\/?loc>/gi, "").trim()))];
}

async function fetchLiveSitemapUrls(origin) {
  const res = await fetch(`${origin}/sitemap.xml`, {
    headers: { Accept: "application/xml, text/xml" },
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch ${origin}/sitemap.xml: HTTP ${res.status}`);
  }
  const xml = await res.text();
  return extractLocsFromXml(xml);
}

async function submitHostToIndexNow(origin, urlList, key) {
  const host = new URL(origin).hostname;
  const keyLocation = `${origin}/${key}.txt`;

  const keyCheck = await fetch(keyLocation);
  if (!keyCheck.ok) {
    throw new Error(`Key verification URL ${keyLocation} returned HTTP ${keyCheck.status}`);
  }
  const keyBody = (await keyCheck.text()).trim();
  if (keyBody !== key) {
    throw new Error(`Key file mismatch at ${keyLocation}`);
  }

  const payload = {
    host,
    key,
    keyLocation,
    urlList,
  };

  const response = await fetch(INDEXNOW_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json; charset=utf-8",
    },
    body: JSON.stringify(payload),
  });

  const bodyText = await response.text();
  return {
    origin,
    host,
    keyLocation,
    urlCount: urlList.length,
    status: response.status,
    statusText: response.statusText,
    body: bodyText.slice(0, 300),
  };
}

async function main() {
  const args = process.argv.slice(2);
  const allSites = args.includes("--all-sites");
  const customUrls = args.filter((a) => a.startsWith("https://"));
  const key = getKey();

  if (customUrls.length > 0) {
    const byOrigin = new Map();
    for (const u of customUrls) {
      const origin = new URL(u).origin;
      if (!byOrigin.has(origin)) byOrigin.set(origin, []);
      byOrigin.get(origin).push(u);
    }
    const results = [];
    for (const [origin, urls] of byOrigin.entries()) {
      results.push(await submitHostToIndexNow(origin, urls, key));
    }
    console.log(JSON.stringify(results, null, 2));
    return;
  }

  const targets = allSites ? [SITES.online, SITES.www, SITES.blog] : [SITES.online];
  const results = [];
  for (const origin of targets) {
    const urls = await fetchLiveSitemapUrls(origin);
    results.push(await submitHostToIndexNow(origin, urls, key));
  }
  console.log(JSON.stringify(results, null, 2));
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
