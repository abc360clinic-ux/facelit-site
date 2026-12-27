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

// Landing pages: no site menu, just the logo and one button. The footer comes from a live page (so it matches the
// rest of the site) but keeps only this page's clinic, and its logo and clinic name are not links.
const shell = JSON.parse(readFileSync(pageFile("locations__trivandrum"), "utf8"));
const top = shell.bodyHtml.slice(0, shell.bodyHtml.indexOf("<header")), foot = shell.bodyHtml.slice(shell.bodyHtml.indexOf("</main>") + 7);
const LOGO = '<img src="/wp-content/themes/facelit/assets/facelit-logo.svg" alt="Facelit" width="200" height="63">';
const footer = (c) => {
  const items = foot.match(/<li class="footer-clinics__item">[^]*?<\/li>/g) ?? [];
  const mine = items.filter((li) => li.includes(`tel:${c.tel}"`));
  if (items.length !== 3 || mine.length !== 1) throw new Error("footer clinic list changed: " + c.slug);
  let html = foot;
  items.forEach((li) => { if (li !== mine[0]) html = html.replace(li, ""); });
  html = html.replace(/<a href="\/locations\/[^"]*" class="footer-clinics__name">\s*([^<]*?)\s*<svg[^]*?<\/a>/, '<p class="footer-clinics__name">$1</p>')
    .replace(">Clinics</p>", ">Clinic</p>").replace("Same care at every Facelit outlet.", "Visit us")
    .replace(/<a href="\/" class="([^"]*)" aria-label="Facelit">([^]*?)<\/a>/, '<span class="$1">$2</span>');
  if (/\/locations\/|every Facelit outlet|href="\/"/.test(html)) throw new Error("footer still links away: " + c.slug);
  return html;
};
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
    bodyHtml: `${top}<main id="mf"><style>${css}</style>\n<header class="lp"><div class="wrap">${LOGO}<button type="button" class="mbtn sm" data-mf-open>Talk to an Expert</button></div></header>\n${body(c)}\n<script>${js}</script></main>${footer(c)}`,
  };
  writeFileSync(pageFile(`medifacials__${c.slug}`), JSON.stringify(page));
  if (!index.includes(path)) index.push(path);
  console.log(path);
}
writeFileSync(indexUrl, JSON.stringify(index.sort(), null, 1));
