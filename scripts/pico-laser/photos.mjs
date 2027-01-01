// /pico-450-laser/: treatment and concern photos with the clinic's PicoCare 450, labelled machine picture, photo tiles in
// the plan finder, booking button per concern. Works on the finished page JSON, idempotent. Run after build.mjs.
// Usage: node scripts/pico-laser/photos.mjs [page.json]
import fs from "fs";
import { fileURLToPath } from "url";
import { cheerio } from "../treatment-kit/lead-form.mjs";
import { finderCss, heroCss, heroStrip, machineCss, pickerCss, pickerJs, slug } from "../treatment-kit/photo-picker.mjs";

const file = process.argv[2] || fileURLToPath(new URL("../../content/pages/pico-450-laser.json", import.meta.url));
const page = JSON.parse(fs.readFileSync(file, "utf8"));
const s = page.bodyHtml.indexOf("<main"), e = page.bodyHtml.indexOf("</main>") + 7;
const $ = cheerio.load(page.bodyHtml.slice(s, e), { xml: { xmlMode: false, decodeEntities: false } }, false);
const N = "/wp-content/uploads/2026/12/", J = "/wp-content/uploads/2026/07/", A = "/wp-content/uploads/2026/08/";
const need = ($el, what) => { if (!$el.length) throw new Error("Not found: " + what); return $el; };
const set = ($img, src, alt, w, h) => need($img, alt).attr({ src, alt, width: w, height: h });
const T = { melasma: "peel-concern-melasma", marks: "peel-concern-acne", freckles: "peel-concern-spots", tan: "peel-concern-tan", dull: "peel-concern-dull", lip: "pico-concern-dark-lips", tattoo: "pico-concern-arm-tattoo", face: "pico-concern-face", machine: "pico-concern-machine", hair: "pico-concern-facial-hair" };
const thumb = (k, cls = "") => `<img${cls ? ` class="${cls}"` : ""} src="${N}${T[k]}.webp" alt="" width="220" height="220" loading="lazy" decoding="async">`;

heroStrip($, { src: N + "pico-450-laser-treatment-indian-woman.webp", alt: "Pico laser treatment on an Indian woman with the PicoCare 450 machine", w: 1500, h: 997, title: "PicoCare 450 laser", sub: "US FDA-cleared. In Trivandrum, only at Facelit", points: ["True picosecond pulses", "Low heat for Indian skin", "Eye protection every time"] });

const HAND = [N + "pico-laser-handpiece-cheek.webp", "Doctor holding the pico laser handpiece over an Indian woman's cheek, with eye shields in place", 1000, 750];
const ov = $("#overview img");
set(ov.eq(0), ...HAND);
set(ov.eq(1), N + "picocare-450-laser-in-clinic.webp", "PicoCare 450 pico laser machine with its red jointed arm", 1000, 749);

/* machine: open on phones (compact.mjs skips data-open), sharp picture with labels */
const $m = need($("#machine"), "machine section").attr("data-open", "").removeClass("cp-folded cp-open");
$m.find(".cp-fold-btn").remove(); $m.find(".cp-fk,.cp-fh,.cp-fold-box").removeClass("cp-fk cp-fh cp-fold-box");
const $fig = need($m.find(".cp-mimg"), "machine picture").addClass("mk");
const $badge = $fig.find(".cp-mbadge").clone();
$fig.empty().append($badge).append(`<div class="mk-pic"><img src="${N}picocare-450-pico-laser-machine.webp" alt="PicoCare 450 picosecond Nd:YAG laser machine used at Facelit, Trivandrum" width="896" height="1564" loading="lazy" decoding="async"><i style="left:43%;top:29%">1</i><i style="left:19%;top:44%">2</i><i style="left:29%;top:60%">3</i><i style="left:66%;top:74%">4</i></div>
<ol class="mk-l"><li><b>Red jointed arm</b><span>Carries the laser beam to any part of the face or body</span></li><li><b>Handpiece</b><span>Held by your doctor just above the skin</span></li><li><b>Touch screen</b><span>Energy and mode are set for your skin</span></li><li><b>Laser unit</b><span>Fires 450-picosecond pulses at 1064 and 532 nm</span></li></ol>`);
if (!$m.find(".mk-modes").length) {
  const $h = need($m.find("h3.cp-h3").first(), "modes heading"), $tb = need($h.next(".cp-tabs"), "modes tabs");
  $h.before('<button type="button" class="mk-more" aria-expanded="false" aria-controls="mk-modes">See what this laser can do</button><div class="mk-modes" id="mk-modes"></div>');
  $m.find(".mk-modes").append($h).append($tb);
}

/* photos by concern: [src, alt, w, h] */
const P = {
  melasma: [N + "melasma-pigmentation-indian-skin.webp", "Melasma on the cheek of an Indian woman before pico laser", 1200, 900],
  marks: [N + "acne-pimples-marks-indian-skin.webp", "Dark acne marks on an Indian woman's cheek", 1200, 904],
  freckles: [N + "dark-spots-freckles-indian-woman.webp", "Freckles and sun spots on an Indian woman's cheek", 1000, 749],
  tan: [N + "sun-tan-indian-man-arm-face.webp", "Indian man with sun tan and uneven skin tone on his arm and face", 1000, 749],
  lip: [N + "dark-lips-pigmentation-indian-woman.webp", "Dark lips and pigmentation around the mouth of an Indian woman", 1000, 749],
  nevus: [N + "nevus-of-ota-indian-woman.webp", "Faint grey nevus of Ota pigmentation on the temple and cheek of an Indian woman", 1000, 749],
  tattoo: [N + "pico-laser-tattoo-removal-indian-skin.webp", "Pico laser tattoo removal on an Indian man's arm", 1000, 749],
  pores: [N + "open-pores-blackheads-indian-skin.webp", "Open pores and uneven texture on brown Indian skin", 1000, 749],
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
const raw = (t) => t.trim().replace(/&(?!amp;)/g, "&amp;");
const cardPhoto = { "Pico 450 Laser: Face": "face", "Pico 450 Laser: Body": "tan", "Pico Toning Course": "dull", "Melasma Programme": "melasma", "Tattoo Removal": "tattoo", "Lip &amp; Under-eye Pigmentation": "lip", "Laser Hair Toning": "hair", "Nail Fungus Laser": "machine" };
const ids = new Set();
$("#plans .cp-peel").each((_, el) => {
  const name = raw($(el).find("h3").text()), k = cardPhoto[name], id = slug("pico", name);
  if (!k) throw new Error("No photo for " + name);
  $(el).attr("id", id); ids.add(id);
  $(el).find(".pk-thumb").remove();
  $(el).find(".cp-peel-top").prepend(thumb(k, "pk-thumb"));
});

/* concern tabs: [photo, words on the button, matching package, finder chip the booking form pre-selects] */
const concerns = [
  ["melasma", "melasma", "Melasma Programme", "melasma"], ["marks", "acne marks", "Pico 450 Laser: Face", "marks"], ["freckles", "freckles", "Pico 450 Laser: Face", "freckles"],
  ["tan", "tan", "Pico Toning Course", "tan"], ["lip", "dark lips", "Lip &amp; Under-eye Pigmentation", "lip"], ["nevus", "deep pigment", "Pico 450 Laser: Face", ""],
  ["tattoo", "tattoo removal", "Tattoo Removal", "tattoo"], ["pores", "open pores", "Pico 450 Laser: Face", ""],
];
const $panels = $("#concerns [data-panel]");
if ($panels.length !== concerns.length) throw new Error("Concern tabs changed");
concerns.forEach(([k, words, card, chip], i) => {
  const $p = $panels.eq(i), id = slug("pico", card);
  if (!ids.has(id)) throw new Error("No package card: " + card);
  set($p.find("img").first(), ...P[k]);
  $p.find(".pk-cta,.pk-see").remove();
  const label = chip ? raw($chips.filter(`[data-c="${chip}"]`).text()) : "Not sure yet";
  need($p.find(".cp-rec"), "recommendation box").prepend(`<div class="pk-see"><small>Your pico laser treatment</small><a class="cp-tag pk-to" href="#${id}">${card}</a></div>`)
    .after(`<a class="pk-cta" href="/appointment/" data-concern="${label}">Book a consultation for ${words}</a>`);
});

set($("#p-process-0 img"), N + "dermatologist-consultation-kerala-clinic.webp", "Doctor examining an Indian woman's skin before pico laser", 1200, 800);
set($("#p-process-1 img"), ...HAND);
set($("#p-process-2 img"), J + "707-skin-care.webp", "Indian woman applying moisturiser during pico laser aftercare", 1080, 1080);
set($("#results figure img"), A + "anti-aging-after-scaled-1.webp", "Indian woman with clear, even-toned skin", 1920, 2560);
set($('img[src*="825-Trivandrum-clinic"],img[src*="facelit-trivandrum-clinic-scaled"]'), A + "facelit-trivandrum-clinic-scaled-1.webp", "Reception at the Facelit clinic in Trivandrum", 1600, 1200);

$("#pk-css,#pk-js").remove();
$("#finder").prepend(`<style id="pk-css">${pickerCss(3, 6) + finderCss + heroCss + machineCss}
.cp-mimg.mk{display:block;padding:3.4rem 1rem 1.25rem}.mk .mk-pic{width:min(74%,290px);max-width:none;margin:0 auto}
.mk .mk-l{display:grid;grid-template-columns:1fr 1fr;gap:1rem .9rem;margin-top:1.25rem}
.cp-mimg .mk-pic img{mix-blend-mode:multiply}</style>`);
$("#concerns").append(`<script id="pk-js">${pickerJs}\ndocument.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest(".mk-more");if(b)b.setAttribute("aria-expanded","true")});</script>`);

const body = page.bodyHtml.slice(0, s) + $.html() + page.bodyHtml.slice(e);
if (body === page.bodyHtml) console.log("no change");
else { page.bodyHtml = body; fs.writeFileSync(file, JSON.stringify(page)); console.log("updated", page.path); }
