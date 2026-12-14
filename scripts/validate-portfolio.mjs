import { existsSync, readFileSync } from "node:fs";
import { strict as assert } from "node:assert";

const requiredPages = [
  "index.html",
  "about/index.html",
  "projects/index.html",
  "experiments/index.html",
  "contact/index.html",
  "photography/index.html",
  "archive/index.html",
];
const sharedAssets = [
  "assets/site.css",
  "assets/site.js",
  "assets/loader/drishyam-loader.js",
  "assets/loader/three.min.js",
  "assets/loader/SVGLoader.js",
];
const requiredFiles = [...requiredPages, ...sharedAssets, "sitemap.xml"];
for (const file of requiredFiles) {
  assert.ok(existsSync(file), `Missing required portfolio file: ${file}`);
}

for (const file of requiredPages) {
  const html = readFileSync(file, "utf8");
  assert.match(html, /<title>[^<]+<\\/title>/i, `${file}: missing document title`);
  assert.match(html, /<meta[^>]+name=["']viewport["']/i, `${file}: missing responsive viewport`);
  assert.match(html, /<main\\b/i, `${file}: missing main landmark`);
  assert.match(html, /href=["']\\/assets\\/site\\.css["']/i, `${file}: missing shared stylesheet`);
  assert.match(html, /src=["']\\/assets\\/site\\.js["']/i, `${file}: missing shared interaction script`);
  assert.match(html, /data-theme-toggle/, `${file}: missing theme control`);
  assert.match(html, /data-menu-toggle/, `${file}: missing responsive navigation control`);
}

const css = readFileSync("assets/site.css", "utf8");
assert.match(css, /@media\\s*\\(/, "Shared stylesheet must include responsive/adaptive media rules");
assert.match(css, /prefers-reduced-motion/, "Stylesheet must respect reduced-motion preferences");

const js = readFileSync("assets/site.js", "utf8");
assert.match(js, /data-theme-toggle/, "Theme interaction is missing");
assert.match(js, /data-menu-toggle/, "Mobile navigation interaction is missing");
assert.match(js, /prefers-reduced-motion/, "Reveal animations must respect reduced motion");

const sitemap = readFileSync("sitemap.xml", "utf8");
for (const route of ["/", "/about/", "/projects/", "/experiments/", "/contact/", "/photography/", "/archive/"]) {
  assert.ok(sitemap.includes(`https://savanjee-dev.github.io${route}</loc>`), `Sitemap is missing ${route}`);
}

console.log(`Portfolio validation passed: ${requiredPages.length} pages, ${sharedAssets.length} shared assets, adaptive themes, navigation, motion preferences and sitemap.`);
