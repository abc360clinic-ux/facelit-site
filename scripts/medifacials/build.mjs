// Google Ads landing pages: /medifacials/<clinic>/ for the three clinics. Copy and treatments follow the clinic's
// medifacials ad page; header, footer, lead form handling (site.js), call/WhatsApp dock, photos, reviews and Google
// ratings are facelit.in's own. noindex: they would compete with the treatment and location pages in search.
// Run: node scripts/medifacials/build.mjs   (self-contained; the kit/compact/meta scripts don't touch these pages)
import { readFileSync, writeFileSync } from "node:fs";
import { body } from "./template.mjs";

const read = (f) => readFileSync(new URL(f, import.meta.url), "utf8");
const pageFile = (n) => new URL(`../../content/pages/${n}.json`, import.meta.url);
// every selector is scoped to #mf so nothing leaks into (or from) the site's own styles
const scope = (css) => css.replace(/\/\*[^]*?\*\//g, "").replace(/(^|[{}])\s*([^{}@]+?)\s*\{/g, (m, a, sel) =>
  /^(from|to|\d+%)$/.test(sel.trim()) ? m : `${a}${sel.split(",").map((s) => (s.trim() === "&" ? "#mf" : `#mf ${s.trim()}`)).join(",")}{`).replace(/\n\s*/g, "");
const css = scope(read("page.css")), js = read("page.js").replace(/^\s*\/\*.*\*\/\s*$/gm, "");

const CLINICS = [
  { slug: "trivandrum", loc: "Trivandrum", city: "Trivandrum", area: "Kowdiar", address: "C 10, Jawahar Nagar, Kowdiar, Thiruvananthapuram",
    tel: "+917356657222", phone: "+91 73566 57222", rating: "4.9", reviews: "100+",
    query: "Facelit Aesthetic and Longevity Clinic, Kowdiar, Thiruvananthapuram" },
  { slug: "karunagappally", loc: "Karunagappalli", city: "Karunagappally", area: "Lalaji Junction", address: "Building No. 1205, First Floor, GG Plaza, Pada South, Lalaji Junction, Karunagappally",
    tel: "+917994773222", phone: "+91 79947 73222", rating: "5.0", reviews: "23",
    query: "Facelit Aesthetic and Longevity Clinic, Karunagappally" },
  { slug: "guruvayur", loc: "Guruvayur", city: "Guruvayur", area: "Pancharamukku", address: "1st Floor, MVK Jahas Arcade, Pancharamukku, Guruvayur",
    tel: "+919895111059", phone: "+91 98951 11059", rating: "4.9", reviews: "18",
    query: "Facelit Skin Hair & Wellness Clinic Guruvayur" },
];

// header and footer come from a live page, so they stay the same as the rest of the site
const shell = JSON.parse(readFileSync(pageFile("locations__trivandrum"), "utf8"));
const before = shell.bodyHtml.slice(0, shell.bodyHtml.indexOf("<main")), after = shell.bodyHtml.slice(shell.bodyHtml.indexOf("</main>") + 7);
const indexUrl = new URL("../../content/index.json", import.meta.url);
const index = JSON.parse(readFileSync(indexUrl, "utf8"));

for (const c of CLINICS) {
  const path = `/medifacials/${c.slug}/`, url = `https://facelit.in${path}`;
  const title = `Medifacials in ${c.city} | Facelit Aesthetic & Longevity Clinic`;
  const description = `Doctor-led medifacials, HydraFacial and customized skin treatments at Facelit, ${c.area}, ${c.city}, Kerala.`;
  const image = "https://facelit.in/wp-content/uploads/2026/12/medifacial-hero-glowing-skin.webp";
  const page = {
    path, bodyClass: "page relative min-h-full bg-cream-deep text-ink antialiased",
    head: { title, description, robots: "noindex, follow, max-image-preview:large", canonical: url,
      og: { locale: "en_US", type: "website", title, description, url, site_name: "Facelit", image },
      tw: { card: "summary_large_image", title, description, image }, jsonld: [] },
    bodyHtml: `${before}<main id="mf"><style>${css}</style>\n${body(c)}\n<script>${js}</script></main>${after}`,
  };
  writeFileSync(pageFile(`medifacials__${c.slug}`), JSON.stringify(page));
  if (!index.includes(path)) index.push(path);
  console.log(path);
}
writeFileSync(indexUrl, JSON.stringify(index.sort(), null, 1));
