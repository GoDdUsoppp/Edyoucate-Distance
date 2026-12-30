const fs = require("node:fs");
const path = require("node:path");

const SITE_ORIGIN = "https://online.edyoucate.in";
const ROOT_DIR = path.resolve(__dirname, "..");
const OUTPUT_FILE = path.join(ROOT_DIR, "sitemap.xml");

const IGNORED_DIRS = new Set([
  ".git",
  ".vscode",
  "api",
  "node_modules",
  "css",
  "js",
  "images",
  "og",
  "scripts",
]);

const IGNORED_FILES = new Set([
  "404.html",
  "google51562e7d1192c303.html",
]);

function collectHtmlPages(dir, entries = []) {
  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    if (item.isDirectory()) {
      if (!IGNORED_DIRS.has(item.name)) {
        collectHtmlPages(path.join(dir, item.name), entries);
      }
      continue;
    }

    if (!item.isFile() || !item.name.endsWith(".html")) continue;
    if (IGNORED_FILES.has(item.name)) continue;

    const fullPath = path.join(dir, item.name);
    const html = fs.readFileSync(fullPath, "utf8");

    // Exclude noindex or meta-refresh redirect pages
    if (/<meta[^>]+name=["']robots["'][^>]+content=["'][^"']*noindex/i.test(html)) {
      continue;
    }
    if (/<meta[^>]+http-equiv=["']refresh["']/i.test(html)) {
      continue;
    }

    const relPath = path.relative(ROOT_DIR, fullPath).replace(/\\/g, "/");
    let urlPath = "/";
    if (relPath !== "index.html") {
      if (relPath.endsWith("/index.html")) {
        urlPath = "/" + relPath.slice(0, -"index.html".length);
      } else {
        urlPath = "/" + relPath;
      }
    }

    // Prefer self-referencing canonical URL if present and on the same origin
    const canonicalMatch = html.match(
      /<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i
    );
    let loc = SITE_ORIGIN + urlPath;
    if (canonicalMatch && canonicalMatch[1].startsWith(SITE_ORIGIN)) {
      const candidate = canonicalMatch[1].split("#")[0].split("?")[0];
      if (!candidate.endsWith("/index.html")) {
        loc = candidate;
      }
    }

    const stat = fs.statSync(fullPath);
    const lastmod = stat.mtime.toISOString().slice(0, 10);

    let priority = "0.8";
    let changefreq = "monthly";
    if (urlPath === "/") {
      priority = "1.0";
      changefreq = "weekly";
    } else if (urlPath === "/ug-programmes/" || urlPath === "/pg-programmes/") {
      priority = "0.9";
      changefreq = "weekly";
    }

    entries.push({ loc, lastmod, changefreq, priority });
  }
  return entries;
}

function buildSitemapXml(entries) {
  const seen = new Set();
  const unique = entries
    .filter((e) => {
      if (seen.has(e.loc)) return false;
      seen.add(e.loc);
      return true;
    })
    .sort((a, b) => {
      if (a.loc === SITE_ORIGIN + "/") return -1;
      if (b.loc === SITE_ORIGIN + "/") return 1;
      return a.loc.localeCompare(b.loc);
    });

  const urlNodes = unique
    .map(
      (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlNodes}
</urlset>
`;
}

const pages = collectHtmlPages(ROOT_DIR);
const xml = buildSitemapXml(pages);
fs.writeFileSync(OUTPUT_FILE, xml, "utf8");
console.log(`Generated sitemap.xml with ${pages.length} URL(s).`);
