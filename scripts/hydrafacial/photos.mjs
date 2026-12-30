// /hydrafacial-treatments/: treatment and concern photos, photo tiles in the plan finder, booking button per concern.
// Works on the finished page JSON, idempotent. Run after build.mjs.
// Usage: node scripts/hydrafacial/photos.mjs [page.json]
import fs from "fs";
import { fileURLToPath } from "url";
import { cheerio } from "../treatment-kit/lead-form.mjs";
import { finderCss, pickerCss, pickerJs, slug } from "../treatment-kit/photo-picker.mjs";

const file = process.argv[2] || fileURLToPath(new URL("../../content/pages/hydrafacial-treatments.json", import.meta.url));
const page = JSON.parse(fs.readFileSync(file, "utf8"));
const s = page.bodyHtml.indexOf("<main"), e = page.bodyHtml.indexOf("</main>") + 7;
const $ = cheerio.load(page.bodyHtml.slice(s, e), { xml: { xmlMode: false, decodeEntities: false } }, false);
const N = "/wp-content/uploads/2026/12/", J = "/wp-content/uploads/2026/07/", A = "/wp-content/uploads/2026/08/";
const need = ($el, what) => { if (!$el.length) throw new Error("Not found: " + what); return $el; };
const set = ($img, src, alt, w, h, pos) => { need($img, alt).attr({ src, alt, width: w, height: h }); if (pos) $img.attr("style", `object-position:${pos}`); };
const T = { dull: "peel-concern-dull", pores: "peel-concern-pores", acne: "peel-concern-acne", pigment: "peel-concern-melasma", ageing: "peel-concern-lines", event: "hydrafacial-concern-event", wand: "hydrafacial-concern-wand", booster: "exosome-concern-serum" };
const thumb = (k, cls = "") => `<img${cls ? ` class="${cls}"` : ""} src="${N}${T[k]}.webp" alt="" width="220" height="220" loading="lazy" decoding="async">`;

/* hero: the clinic's real device beside the treatment photo, with a strip naming it. "FDA-cleared" is the wording used on the whole page. */
const heroPair = () => `<div class="hf-dev"><img src="${N}hydrafacial-elite-device.webp" alt="Original HydraFacial Elite device used at Facelit" width="750" height="1460" fetchpriority="high"></div><img class="hf-pic" src="${N}hydrafacial-treatment-indian-woman.webp" alt="HydraFacial treatment on an Indian woman with glowing skin, vortex tip gliding over her cheek" width="1500" height="997" fetchpriority="high"><p class="hf-cap"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M10 2.5l6 2.5v4.5c0 3.8-2.6 6.9-6 8-3.4-1.1-6-4.2-6-8V5z"/><path d="M7.3 10l1.9 1.9 3.6-3.8"/></svg><span><b>Original HydraFacial Elite</b><small>US FDA-cleared device, used at Facelit</small></span></p>`;
need($(".cp-hero .cp-hero-m"), "phone hero").replaceWith(`<div class="cp-hero-m hf">${heroPair()}</div>`);
need($(".cp-hero .cp-hero-d"), "desktop hero").addClass("hf").html(heroPair());

const CLOSE = [N + "hydrafacial-vortex-tip-cheek.webp", "Close-up of the HydraFacial suction tip cleaning and hydrating the cheek", 1000, 748];
const ov = $("#overview img");
set(ov.eq(0), ...CLOSE);
set(ov.eq(1), A + "skin-hero-1.webp", "Indian woman with fresh, hydrated skin", 1726, 1152);

/* photos by concern: [src, alt, w, h] */
const P = {
  dull: [N + "dull-tanned-skin-indian-woman.webp", "Indian woman checking her dull, tired skin before a HydraFacial", 1200, 900],
  pores: [N + "open-pores-blackheads-indian-skin.webp", "Blackheads and open pores on the nose and cheek, brown Indian skin", 1000, 749],
  acne: [N + "acne-pimples-marks-indian-skin.webp", "Oily, acne-prone skin with marks on an Indian woman's cheek", 1200, 904],
  pigment: [N + "melasma-pigmentation-indian-skin.webp", "Pigmentation and uneven skin tone on an Indian woman's cheek", 1200, 900],
  ageing: [N + "fine-lines-crows-feet-indian-skin.webp", "Fine lines and dryness around the eye on Indian skin", 1000, 749],
  event: [A + "hair-treatments-hero.webp", "Indian woman with glowing skin, ready for a big day", 2159, 1440],
  tan: [N + "sun-tan-indian-man-arm-face.webp", "Indian man with sun tan on his face and arm", 1000, 749],
  dry: [A + "How-to-Treat-Dry-and-Flaky-Skin-in-Winter1.webp", "Dry, flaky skin around the nose and mouth", 1080, 1080],
};
/* finder: photo tiles. The chip text stays the same, so the lead form and pop-up still match it. */
const $chips = need($("#finder [data-c]"), "finder chips").filter("button");
$chips.parent().addClass("xf-tiles");
$chips.each((_, b) => {
  const $b = $(b), k = $b.attr("data-c"), label = $b.text().trim();
  if (!P[k]) throw new Error("No photo for " + k);
  $b.html(`${thumb(k)}<span>${label}</span>`);
  set(need($(`#finder [data-r="${k}"] img`), "finder card " + k), ...P[k]);
});

/* packages: round photo on each card */
const cardPhoto = { "HydraFacial Elite": "wand", "HydraFacial Elite x3": "pores", "Hydra Platinum": "ageing", "Hydra-Medi Facial": "dull", "Hydra-Medi Facial x3": "wand", "Booster Add-on": "booster", "Bridal HydraFacial Series": "event", "Back HydraFacial": "wand" };
const ids = new Set();
$("#plans .cp-peel").each((_, el) => {
  const name = $(el).find("h3").text().trim(), k = cardPhoto[name], id = slug("hydra", name);
  if (!k) throw new Error("No photo for " + name);
  $(el).attr("id", id); ids.add(id);
  $(el).find(".pk-thumb").remove();
  $(el).find(".cp-peel-top").prepend(thumb(k, "pk-thumb"));
});

/* concern tabs: [photo, words on the button, matching package, finder chip the booking form pre-selects] */
const concerns = [
  ["dull", "dull skin", "HydraFacial Elite", "dull"], ["pores", "blackheads", "HydraFacial Elite x3", "pores"], ["acne", "oily skin", "HydraFacial Elite x3", "acne"],
  ["pigment", "pigmentation", "Booster Add-on", "pigment"], ["tan", "sun tan", "HydraFacial Elite", "pigment"], ["ageing", "fine lines", "Hydra Platinum", "ageing"], ["dry", "dry skin", "Hydra-Medi Facial", "ageing"],
];
const $panels = $("#concerns [data-panel]");
if ($panels.length !== concerns.length) throw new Error("Concern tabs changed");
concerns.forEach(([k, words, card, chip], i) => {
  const $p = $panels.eq(i), id = slug("hydra", card);
  if (!ids.has(id)) throw new Error("No package card: " + card);
  set($p.find("img").first(), ...P[k]);
  $p.find(".pk-cta,.pk-see").remove();
  need($p.find(".cp-rec"), "recommendation box").prepend(`<div class="pk-see"><small>Your HydraFacial</small><a class="cp-tag pk-to" href="#${id}">${card}</a></div>`)
    .after(`<a class="pk-cta" href="/appointment/" data-concern="${$chips.filter(`[data-c="${chip}"]`).text().trim()}">Book a HydraFacial for ${words}</a>`);
});

set($("#p-process-0 img"), N + "dermatologist-consultation-kerala-clinic.webp", "Skin check for an Indian woman before her HydraFacial", 1200, 800);
set($("#p-process-1 img"), ...CLOSE);
set($("#p-process-2 img"), J + "707-skin-care.webp", "Indian woman caring for her glowing skin after a HydraFacial", 1080, 1080);

const heroCss = `
.hf{overflow:hidden;grid-template-columns:31% 1fr;grid-template-rows:1fr auto;background:#fff}
div.cp-hero-m.hf{display:grid;aspect-ratio:auto;border:1px solid rgba(58,77,57,.14)}
.hf-dev{display:grid;place-items:center;min-height:0;padding:.7rem .45rem;background:#fff}
.hf-dev img{width:100%;height:100%;max-height:13.5rem;min-height:0!important;object-fit:contain}
.hf-pic{width:100%;height:14.75rem;object-fit:cover;object-position:82% center}
.hf-cap{grid-column:1/-1;display:flex;align-items:center;gap:.7rem;margin:0;padding:.7rem .95rem;background:var(--cp-forest);color:var(--cp-cream)}
.hf-cap svg{flex:none;width:1.7rem;height:1.7rem;color:#d9b48c}
.hf-cap b{display:block;font-size:.95rem;font-weight:500;line-height:1.25}
.hf-cap small{display:block;margin-top:.1rem;font-size:.78rem;opacity:.85}
@media(min-width:640px){.hf-pic{height:24rem}.hf-dev img{max-height:22rem}}
@media(min-width:1024px){div.cp-hero-m.hf{display:none}.cp-hero-d.hf{display:grid;grid-template-columns:36% 1fr;grid-template-rows:minmax(0,1fr) 20.5rem}.hf .hf-pic{grid-column:1/-1;grid-row:1;height:100%;min-height:0;object-position:70% 40%}.hf-dev{grid-row:2;padding:1.1rem}.hf-dev img{max-height:18.3rem}.hf-cap{grid-column:2;grid-row:2;flex-direction:column;align-items:flex-start;justify-content:center;gap:.9rem;padding:1.5rem 1.75rem}.hf-cap svg{width:2.4rem;height:2.4rem}.hf-cap b{font-size:1.2rem}.hf-cap small{margin-top:.35rem;font-size:.9rem;line-height:1.5;max-width:12rem}}`;
$("#pk-css,#pk-js").remove();
$("#finder").prepend(`<style id="pk-css">${pickerCss(3, 6) + finderCss + heroCss}</style>`);
$("#concerns").append(`<script id="pk-js">${pickerJs}</script>`);

const body = page.bodyHtml.slice(0, s) + $.html() + page.bodyHtml.slice(e);
if (body === page.bodyHtml) console.log("no change");
else { page.bodyHtml = body; fs.writeFileSync(file, JSON.stringify(page)); console.log("updated", page.path); }
