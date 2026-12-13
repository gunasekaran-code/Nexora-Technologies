/* Generates public/sitemap.xml for the routes declared in src/main.jsx.
 *
 *   node scripts/sitemap.mjs https://Nexora Technologies.in
 *
 * Run it from frontend/, once, after the domain is live -- and again whenever
 * a route is added. It reads main.jsx rather than keeping its own list, so a
 * new <Route> cannot be silently left out of the sitemap.
 *
 * Kept as a script rather than a build step on purpose: a sitemap listing a
 * host that is not yet serving the site is worse than no sitemap, so this
 * only runs when someone passes a real domain.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, "..");

const site = process.argv[2]?.replace(/\/+$/, "");

if (!site || !/^https?:\/\/[^/]+$/.test(site)) {
  console.error("Usage: node scripts/sitemap.mjs https://your-domain");
  process.exit(1);
}

const main = fs.readFileSync(path.join(root, "src/main.jsx"), "utf8");

/* Every <Route path="..."> except the "*" catch-all, which is a redirect and
   must never be listed as a real URL. */
const routes = [...main.matchAll(/<Route\s+path="([^"]+)"/g)]
  .map((m) => m[1])
  .filter((p) => p !== "*");

if (routes.length === 0) {
  console.error("No routes found in src/main.jsx -- has the file moved?");
  process.exit(1);
}

const today = new Date().toISOString().slice(0, 10);

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...routes.map((route) =>
    [
      "  <url>",
      `    <loc>${site}${route}</loc>`,
      `    <lastmod>${today}</lastmod>`,
      /* The homepage is the entry point; the rest are equal to each other. */
      `    <priority>${route === "/" ? "1.0" : "0.8"}</priority>`,
      "  </url>",
    ].join("\n"),
  ),
  "</urlset>",
  "",
].join("\n");

const out = path.join(root, "public/sitemap.xml");

fs.writeFileSync(out, xml);

console.log(`Wrote ${routes.length} routes to public/sitemap.xml`);
for (const route of routes) console.log(`  ${site}${route}`);
console.log("\nNext: set SITE_URL in src/seo.jsx and the Sitemap: line in public/robots.txt");
