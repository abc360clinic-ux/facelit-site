// 1. Kit pages: compact mobile layout + bottom lead form below the FAQs (scripts/treatment-kit/compact.mjs).
// 2. Treatment/location articles (marketing_page sitemap) and /laser-hair-reduction/: bottom lead form only,
//    with the concern chips of the treatment the article is about.
// Every form has its own ID (lead-<slug>), sent with the lead as "source".
// Usage: node scripts/compact/apply.mjs [--dir <pages folder>]   Idempotent. Rerun after any page build (kit, blog/build.mjs, seo scripts).
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { compactBody, treatmentName } from "../treatment-kit/compact.mjs";
import { cheerio, kitConcerns, placeLeadForm } from "../treatment-kit/lead-form.mjs";

const root = fileURLToPath(new URL("../../", import.meta.url));
const di = process.argv.indexOf("--dir"); // --dir <folder>: run on another copy of content/pages
const dir = di > 0 ? path.resolve(process.argv[di + 1]) : path.join(root, "content/pages");
const load = (html) => cheerio.load(html, { xml: { xmlMode: false, decodeEntities: false } }, false);
const isKit = (b) => /<main class="cp[ "]/.test(b);
const pages = fs.readdirSync(dir).filter((f) => f.endsWith(".json")).map((f) => ({ f: path.join(dir, f), page: JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")) }));
const save = ({ f, page }, body) => { if (body === page.bodyHtml) return false; page.bodyHtml = body; fs.writeFileSync(f, JSON.stringify(page)); return true; };
let n = 0;

// 1. kit pages (also collects each treatment's name + concerns for the articles)
const kit = {};
for (const p of pages) {
  if (!isKit(p.page.bodyHtml)) continue;
  if (save(p, compactBody(p.page.bodyHtml, p.page.path))) { n++; console.log("kit", p.page.path); }
  const $ = load(p.page.bodyHtml);
  kit[p.page.path] = { treatment: treatmentName($("main h1").first().text(), p.page.path), concerns: kitConcerns($) };
}
kit["/laser-hair-reduction/"] = { treatment: "Laser Hair Removal", concerns: ["Face & upper lip", "Underarms", "Arms", "Legs", "Bikini line", "Full body"] };

// 2. article pages -> the treatment they're about (first match wins)
const MAP = [
  [/laser-hair|lhr/, "/laser-hair-reduction/"], [/gfc/, "/gfc-hair-treatment/"], [/qr-?678/, "/qr678-hair-growth/"],
  [/exosome.*hair/, "/exosomes-hair-treatments/"], [/exosome/, "/exosomes-skin-treatment/"], [/mnrf/, "/mnrf-treatment/"],
  [/prp.*(hair|thinning)|hair.*prp/, "/hair-prp/"], [/prp/, "/prp-face-treatment/"], [/hifu|jawline/, "/hifu/"],
  [/botox/, "/botox-treatments/"], [/profhilo/, "/profhilo-treatment/"], [/filler|skin-booster|restylane|salmon-dna|pdrn/, "/hydrating-fillers-treatment/"],
  [/glutathione|iv-|-iv$|vitamin-drip/, "/glutathione-iv-drip/"], [/co2|acne-scar/, "/co2-fractional-laser/"], [/micro-?needling/, "/microneedling/"],
  [/cm-slim/, "/cm-slim/"], [/hydrafacial|facial|glow/, "/hydrafacial-treatments/"], [/peel/, "/chemical-peel-treatment/"],
  [/weight|obesity/, "/obesity-and-weight-management/"], [/hair|scalp/, "/best-hair-treatments/"],
  [/anti-?aging|ageing|wrinkle|under-eye|dark-circles/, "/anti-aging-treatments/"], [/skin|acne|pigment|melasma|tan|sun|bridal|bride|wedding|brightening|tag/, "/skin-treatments/"],
];
const cap = JSON.parse(fs.readFileSync(path.join(root, "content/wp-sitemap-capture.json"), "utf8")).sitemaps;
const articleUrls = new Set(cap.find((s) => s.file.includes("marketing_page")).urls.map((u) => decodeURIComponent(new URL(u.loc).pathname)));
articleUrls.add("/laser-hair-reduction/");
for (const p of pages) {
  const b = p.page.bodyHtml, url = p.page.path;
  if (isKit(b) || !articleUrls.has(decodeURIComponent(url))) continue;
  const target = url === "/laser-hair-reduction/" ? url : (MAP.find(([re]) => re.test(url)) || [])[1];
  const info = (target && kit[target]) || { treatment: "General enquiry", concerns: ["Skin", "Hair", "Anti-ageing", "Body & weight"] };
  const s = b.indexOf("<main"), e = b.indexOf("</main>") + 7;
  if (s < 0 || e < 7) continue;
  const $ = load(b.slice(s, e)), $main = $("main").first();
  const $faqSec = $main.find(".ba-faq").first().closest("section");
  const $secs = $main.children("section").not("#enquire");
  const $after = $faqSec.length ? $faqSec : $secs.eq($secs.length - 2); // no FAQ: just before the closing CTA
  if (!$after.length) { console.log("skip (no anchor)", url); continue; }
  placeLeadForm($, $main, $after, { path: url, treatment: info.treatment, concerns: info.concerns });
  if (save(p, b.slice(0, s) + $.html() + b.slice(e))) { n++; console.log("article", url, "->", info.treatment); }
}
console.log(n, "page(s) changed");
