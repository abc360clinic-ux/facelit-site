// /exosomes-skin-treatment/: treatment and concern photos, photo tiles in the plan finder, booking button per concern.
// Works on the finished page JSON, idempotent. Run after build.mjs.
// Usage: node scripts/exosomes-skin/photos.mjs [page.json]
import fs from "fs";
import { fileURLToPath } from "url";
import { cheerio } from "../treatment-kit/lead-form.mjs";
import { pickerCss, pickerJs, slug } from "../treatment-kit/photo-picker.mjs";

const file = process.argv[2] || fileURLToPath(new URL("../../content/pages/exosomes-skin-treatment.json", import.meta.url));
const page = JSON.parse(fs.readFileSync(file, "utf8"));
const s = page.bodyHtml.indexOf("<main"), e = page.bodyHtml.indexOf("</main>") + 7;
const $ = cheerio.load(page.bodyHtml.slice(s, e), { xml: { xmlMode: false, decodeEntities: false } }, false);
const N = "/wp-content/uploads/2026/12/", J = "/wp-content/uploads/2026/07/", A = "/wp-content/uploads/2026/08/";
const need = ($el, what) => { if (!$el.length) throw new Error("Not found: " + what); return $el; };
const set = ($img, src, alt, w, h, pos) => { need($img, alt).attr({ src, alt, width: w, height: h }); if (pos) $img.attr("style", `object-position:${pos}`); };
const T = { lines: "peel-concern-lines", scars: "peel-concern-scars", dull: "peel-concern-dull", pigment: "peel-concern-melasma", sensitive: "exosome-concern-redness", recovery: "exosome-concern-laser", glow: "exosome-concern-serum", pores: "peel-concern-pores" };
const thumb = (k, cls = "") => `<img${cls ? ` class="${cls}"` : ""} src="${N}${T[k]}.webp" alt="" width="220" height="220" loading="lazy" decoding="async">`;

const hero = "exosome-skin-treatment-indian-woman.webp", heroAlt = "Doctor applying exosome serum to an Indian woman's cheek during an exosome skin treatment";
$("img.cp-hero-m, .cp-hero-d img").each((_, x) => set($(x), N + hero, heroAlt, 1500, 998, "88% center"));

const ov = $("#overview img");
set(ov.eq(0), N + "exosome-serum-dropper-cheek.webp", "Close-up of exosome serum being dropped onto the cheek", 1000, 748);
ov.eq(1).attr("alt", "Indian woman with firm, even-toned skin");

/* photos by concern: [src, alt, w, h] */
const P = {
  lines: [N + "fine-lines-crows-feet-indian-skin.webp", "Fine lines and crow's feet around the eye on Indian skin", 1000, 749],
  scars: [N + "acne-scars-pitted-indian-man.webp", "Acne scars and marks on an Indian man's cheek", 1000, 753],
  dull: [N + "dull-tanned-skin-indian-woman.webp", "Indian woman checking her dull, dehydrated skin in a mirror", 1200, 900],
  pigment: [N + "melasma-pigmentation-indian-skin.webp", "Pigmentation and sun damage on the cheek of an Indian woman", 1200, 900],
  sensitive: [J + "172-Sensitive-Redness-Prone-Skin1.webp", "Close-up of sensitive, redness-prone skin on the cheek", 1080, 1080],
  recovery: [N + "co2-laser-handpiece-treatment-cheek.webp", "Laser treatment on an Indian woman's cheek, after which exosomes are applied to help healing", 1000, 748],
  pores: [N + "open-pores-blackheads-indian-skin.webp", "Open pores and rough texture on brown Indian skin", 1000, 749],
};
/* finder: photo tiles. The chip text stays the same, so the lead form and pop-up still match it. */
const $chips = need($("#finder [data-c]"), "finder chips");
$chips.parent().addClass("xf-tiles");
$chips.each((_, b) => {
  const $b = $(b), k = $b.attr("data-c"), label = $b.text().trim();
  if (!P[k]) throw new Error("No photo for " + k);
  $b.html(`${thumb(k)}<span>${label}</span>`);
  set(need($(`#finder [data-r="${k}"] img`), "finder card " + k), ...P[k]);
});

/* concern tabs: photo, link to the matching treatment, booking button */
const concerns = [
  ["lines", "fine lines", "Microneedling with Exosomes"], ["scars", "acne scars", "MNRF with Exosomes"], ["dull", "dull skin", "Exosome Glow Facial"],
  ["pigment", "pigmentation", "Microneedling with Exosomes"], ["sensitive", "sensitive skin", "Exosome Glow Facial"], ["pores", "open pores", "Microneedling with Exosomes"],
];
const cardPhoto = { "Single Session": "glow", "6-Session Package": "lines", "Exosome Glow Facial": "glow", "Microneedling with Exosomes": "pores", "MNRF with Exosomes": "scars", "CO2 Laser with Exosome Recovery": "recovery" };
const ids = new Set();
$("#plans .cp-peel").each((_, el) => {
  const name = $(el).find("h3").text().trim(), k = cardPhoto[name];
  if (!k) throw new Error("No photo for " + name);
  $(el).attr("id", slug("exo", name)); ids.add(slug("exo", name));
  $(el).find(".pk-thumb").remove();
  $(el).find(".cp-peel-top").prepend(thumb(k, "pk-thumb"));
});
const $panels = $("#concerns [data-panel]");
if ($panels.length !== concerns.length) throw new Error("Concern tabs changed");
const chipFor = (k) => $(`#finder [data-c="${k}"]`).text().trim(); // name used in the lead form
concerns.forEach(([k, words, card], i) => {
  const $p = $panels.eq(i), id = slug("exo", card);
  if (!ids.has(id)) throw new Error("No treatment card: " + card);
  set($p.find("img").first(), ...P[k]);
  $p.find(".pk-cta,.pk-see").remove();
  need($p.find(".cp-rec"), "recommendation box").prepend(`<div class="pk-see"><small>Your exosome treatment</small><a class="cp-tag pk-to" href="#${id}">${card}</a></div>`)
    .after(`<a class="pk-cta" href="/appointment/" data-concern="${chipFor(k) || "Not sure yet"}">Book a consultation for ${words}</a>`);
});

set($("#p-process-0 img"), N + "dermatologist-consultation-kerala-clinic.webp", "Doctor examining an Indian woman's skin before exosome treatment", 1200, 800);
set($("#p-process-1 img"), N + "exosome-serum-dropper-cheek.webp", "Doctor applying exosome serum to the skin during a session", 1000, 748);
set($("#p-process-2 img"), J + "707-skin-care.webp", "Indian woman applying moisturiser after an exosome skin treatment", 1080, 1080);

const css = pickerCss(3, 6) + `
.xf-tiles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.6rem}
.xf-tiles button{display:flex;flex-direction:column;align-items:stretch;gap:.45rem;padding:.35rem .35rem .6rem;border-radius:1rem;font-size:.76rem;line-height:1.25;text-align:center}
.xf-tiles img{display:block;width:100%;height:auto;aspect-ratio:1;object-fit:cover;border-radius:.75rem}
.xf-tiles button[aria-pressed="true"]{font-weight:600;box-shadow:0 0 0 2px #d9b48c}
@media(max-width:767px){.xf-tiles img{aspect-ratio:6/5}}
@media(max-width:359px){.xf-tiles{gap:.4rem}.xf-tiles button{font-size:.68rem;padding:.25rem .25rem .5rem}}
@media(min-width:768px){.xf-tiles{grid-template-columns:repeat(6,minmax(0,1fr));gap:.8rem}.xf-tiles button{font-size:.82rem}}
@media(min-width:768px) and (max-width:1023px){.xf-tiles{gap:.6rem}.xf-tiles button{font-size:.7rem}}`;
$("#pk-css,#pk-js").remove();
$("#finder").prepend(`<style id="pk-css">${css}</style>`);
$("#concerns").append(`<script id="pk-js">${pickerJs}</script>`);

const body = page.bodyHtml.slice(0, s) + $.html() + page.bodyHtml.slice(e);
if (body === page.bodyHtml) console.log("no change");
else { page.bodyHtml = body; fs.writeFileSync(file, JSON.stringify(page)); console.log("updated", page.path); }
