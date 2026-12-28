// /glp1-trivandrum/: same page as facelittreatments.in/glp1-trivandrum (design, copy, photos), but standalone on
// facelit.in: leads go to facelit.in's /api/* and /thank-you/. Run: node scripts/glp1-trivandrum/build.mjs
import { readFileSync, writeFileSync } from "node:fs";
const read = (f) => readFileSync(new URL(f, import.meta.url), "utf8");
const path = "/glp1-trivandrum/", url = `https://facelit.in${path}`, image = "https://facelit.in/ad-assets/glp1-trivandrum/glp-hero.webp";
const title = "GLP-1 Weight Loss Treatment in Trivandrum | Doctor-Supervised | Facelit";
const description = "Doctor-supervised GLP-1 weight loss in Trivandrum. Consultation and tests first, a plan built around Kerala food, regular reviews. Facelit, Kowdiar.";
writeFileSync(new URL("../../content/pages/glp1-trivandrum.json", import.meta.url), JSON.stringify({
  path, bodyClass: "", standaloneCss: read("page.css"),
  head: { title, description, robots: "noindex, nofollow", canonical: url,
    og: { locale: "en_US", type: "website", title, description, url, site_name: "Facelit", image },
    tw: { card: "summary_large_image", title, description, image }, jsonld: [] },
  bodyHtml: `${read("page.html")}<script>${read("page.js")}</script>\n<script src="/ad-assets/glp1-trivandrum/lazy-embeds.js" defer></script>`,
}));
const indexUrl = new URL("../../content/index.json", import.meta.url), index = JSON.parse(readFileSync(indexUrl, "utf8"));
if (!index.includes(path)) index.push(path);
writeFileSync(indexUrl, JSON.stringify(index.sort(), null, 1));
