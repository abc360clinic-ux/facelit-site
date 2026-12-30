// /microneedling/: treatment and concern photos (Indian skin, the clinic's Dermapen 4), photo tiles in the plan finder,
// booking button per concern. Works on the finished page JSON, idempotent. Run after build.mjs.
// Usage: node scripts/microneedling/photos.mjs [page.json]
import fs from "fs";
import { fileURLToPath } from "url";
import { cheerio } from "../treatment-kit/lead-form.mjs";
import { finderCss, heroCss, heroStrip, pickerCss, pickerJs, slug } from "../treatment-kit/photo-picker.mjs";

const file = process.argv[2] || fileURLToPath(new URL("../../content/pages/microneedling.json", import.meta.url));
const page = JSON.parse(fs.readFileSync(file, "utf8"));
const s = page.bodyHtml.indexOf("<main"), e = page.bodyHtml.indexOf("</main>") + 7;
const $ = cheerio.load(page.bodyHtml.slice(s, e), { xml: { xmlMode: false, decodeEntities: false } }, false);
const N = "/wp-content/uploads/2026/12/", J = "/wp-content/uploads/2026/07/";
const need = ($el, what) => { if (!$el.length) throw new Error("Not found: " + what); return $el; };
const set = ($img, src, alt, w, h) => need($img, alt).attr({ src, alt, width: w, height: h });
const T = { scars: "peel-concern-scars", pores: "peel-concern-pores", lines: "co2-concern-loose-skin", pigment: "peel-concern-melasma", stretch: "microneedling-concern-stretch-marks", undereye: "microneedling-concern-under-eye", pen: "microneedling-concern-pen", prp: "microneedling-concern-prp", serum: "exosome-concern-serum", dull: "peel-concern-dull" };
const thumb = (k, cls = "") => `<img${cls ? ` class="${cls}"` : ""} src="${N}${T[k]}.webp" alt="" width="220" height="220" loading="lazy" decoding="async">`;

heroStrip($, { src: N + "microneedling-dermapen-4-indian-woman.webp", alt: "Microneedling with Dermapen 4 on an Indian woman's cheek", w: 1500, h: 997, title: "Dermapen 4 microneedling", sub: "The professional pen used at Facelit", points: ["Depth set for your skin", "New sterile needles every time", "No heat"] });

const PEN = [N + "dermapen-4-microneedling-pen.webp", "Dermapen 4 microneedling pen held by a gloved doctor", 1000, 748];
const CLOSE = [N + "microneedling-treatment-cheek-close-up.webp", "Close-up of microneedling on an Indian woman's cheek with the Dermapen 4 needle tip", 1000, 748];
const ov = $("#overview img");
set(ov.eq(0), ...CLOSE);
set(ov.eq(1), J + "188-4-6.webp", "Acne marks and uneven texture on brown Indian skin before microneedling", 1080, 1080);

/* device card: picture of the pen on top */
const $card = need($("#device .cp-mcard"), "device card");
$card.find(".mn-pen").remove();
$card.prepend(`<img class="mn-pen" src="${PEN[0]}" alt="${PEN[1]}" width="${PEN[2]}" height="${PEN[3]}" loading="lazy" decoding="async">`);

/* photos by concern: [src, alt, w, h] */
const P = {
  scars: [N + "acne-scars-pitted-indian-man.webp", "Pitted acne scars on an Indian man's cheek before microneedling", 1000, 753],
  pores: [N + "open-pores-blackheads-indian-skin.webp", "Open pores on the nose and cheek, brown Indian skin", 1000, 749],
  lines: [N + "wrinkles-ageing-skin-indian-woman.webp", "Indian woman with fine lines and dull skin before microneedling", 1200, 900],
  pigment: [N + "melasma-pigmentation-indian-skin.webp", "Pigmentation and dark marks on an Indian woman's cheek", 1200, 900],
  texture: [J + "233-5.webp", "Rough, uneven skin texture on the cheek", 1080, 1080],
  stretch: [J + "147-9.webp", "Stretch marks on the tummy, brown skin", 1080, 1080],
  undereye: [N + "crepey-under-eye-skin-fine-lines.webp", "Thin, crepey under-eye skin with fine lines on an Indian woman", 900, 675],
};
/* finder: photo tiles. The chip text stays the same, so the lead form and pop-up still match it. */
const $chips = need($("#finder button[data-c]"), "finder chips");
$chips.parent().addClass("xf-tiles");
$chips.each((_, b) => {
  const $b = $(b), k = $b.attr("data-c"), label = $b.text().trim();
  if (!P[k]) throw new Error("No photo for " + k);
  $b.html(`${thumb(k)}<span>${label}</span>`);
  set($(`#finder [data-r="${k}"] img`), ...P[k]);
});

/* packages: round photo on each card */
const cardPhoto = { "Single Session": "pen", "3-Session Course": "pores", "6-Session Course": "scars", "Microneedling + PRP": "prp", "Microneedling + Exosomes": "serum", "Microneedling + PDRN": "lines", "Under-eye Microneedling": "undereye", "Stretch Mark Microneedling": "stretch" };
const ids = new Set();
$("#plans .cp-peel").each((_, el) => {
  const name = $(el).find("h3").text().trim(), k = cardPhoto[name], id = slug("mn", name);
  if (!k) throw new Error("No photo for " + name);
  $(el).attr("id", id); ids.add(id);
  $(el).find(".pk-thumb").remove();
  $(el).find(".cp-peel-top").prepend(thumb(k, "pk-thumb"));
});

/* concern tabs: [photo, words on the button, matching package, finder chip the booking form pre-selects] */
const concerns = [
  ["scars", "acne scars", "Microneedling + PRP", "scars"], ["pores", "open pores", "3-Session Course", "pores"], ["lines", "fine lines", "Microneedling + Exosomes", "lines"],
  ["pigment", "dark marks", "6-Session Course", "pigment"], ["texture", "uneven skin", "3-Session Course", "lines"], ["stretch", "stretch marks", "Stretch Mark Microneedling", "stretch"], ["undereye", "under-eye skin", "Under-eye Microneedling", "undereye"],
];
const $panels = $("#concerns [data-panel]");
if ($panels.length !== concerns.length) throw new Error("Concern tabs changed");
concerns.forEach(([k, words, card, chip], i) => {
  const $p = $panels.eq(i), id = slug("mn", card);
  if (!ids.has(id)) throw new Error("No package card: " + card);
  set($p.find("img").first(), ...P[k]);
  $p.find(".pk-cta,.pk-see").remove();
  need($p.find(".cp-rec"), "recommendation box").prepend(`<div class="pk-see"><small>Your microneedling plan</small><a class="cp-tag pk-to" href="#${id}">${card}</a></div>`)
    .after(`<a class="pk-cta" href="/appointment/" data-concern="${$chips.filter(`[data-c="${chip}"]`).text().trim()}">Book microneedling for ${words}</a>`);
});

set($("#p-process-0 img"), N + "dermatologist-consultation-kerala-clinic.webp", "Doctor examining an Indian woman's skin before microneedling", 1200, 800);
set($("#p-process-1 img"), ...CLOSE);
set($("#p-process-2 img"), J + "707-skin-care.webp", "Indian woman applying moisturiser during microneedling aftercare", 1080, 1080);

$("#pk-css,#pk-js").remove();
$("#finder").prepend(`<style id="pk-css">${pickerCss(3, 6) + finderCss + heroCss}
.cp-mcard{overflow:hidden}
.mn-pen{display:block;width:calc(100% + 3.5rem);max-width:none;height:auto;aspect-ratio:3/2;object-fit:cover;margin:-1.75rem -1.75rem .35rem}</style>`);
$("#concerns").append(`<script id="pk-js">${pickerJs}</script>`);

const body = page.bodyHtml.slice(0, s) + $.html() + page.bodyHtml.slice(e);
if (body === page.bodyHtml) console.log("no change");
else { page.bodyHtml = body; fs.writeFileSync(file, JSON.stringify(page)); console.log("updated", page.path); }
