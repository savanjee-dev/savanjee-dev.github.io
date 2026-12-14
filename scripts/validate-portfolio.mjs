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
  assert.ok(html.includes("<title>") && html.includes("</title>"), `${file}: missing document title`);
  assert.ok(html.includes('name="viewport"'), `${file}: missing responsive viewport`);
  assert.ok(html.includes("<main"), `${file}: missing main landmark`);
  assert.ok(/href="\\/assets\\/site\\.css(?:\\?[^"]*)?"/.test(html), `${file}: missing shared stylesheet`);
  assert.ok(/src="\\/assets\\/site\\.js(?:\\?[^"]*)?"/.test(html), `${file}: missing shared interaction script`);
  assert.ok(html.includes("data-theme-toggle"), `${file}: missing theme control`);
  assert.ok(html.includes("data-menu-toggle"), `${file}: missing responsive navigation control`);
}

const css = readFileSync("assets/site.css", "utf8");
assert.ok(css.includes("@media"), "Shared stylesheet must include responsive/adaptive media rules");
assert.ok(css.includes("prefers-reduced-motion"), "Stylesheet must respect reduced-motion preferences");

const js = readFileSync("assets/site.js", "utf8");
assert.ok(js.includes("data-theme-toggle"), "Theme interaction is missing");
assert.ok(js.includes("data-menu-toggle"), "Mobile navigation interaction is missing");
assert.ok(js.includes("prefers-reduced-motion"), "Reveal animations must respect reduced motion");

const sitemap = readFileSync("sitemap.xml", "utf8");
for (const route of ["/", "/about/", "/projects/", "/experiments/", "/contact/", "/photography/", "/archive/"]) {
  assert.ok(sitemap.includes(`https://savanjee-dev.github.io${route}</loc>`), `Sitemap is missing ${route}`);
}

console.log(`Portfolio validation passed: ${requiredPages.length} pages, ${sharedAssets.length} shared assets, adaptive themes, navigation, motion preferences and sitemap.`);
