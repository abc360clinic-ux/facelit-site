// /gfc-hair-treatment/: Indian hair loss and GFC step photos, photo tiles in the plan finder, a photo self-check for the
// stage of hair loss, booking button per concern. Works on the finished page JSON, idempotent.
// Run after build.mjs. Usage: node scripts/gfc-hair/photos.mjs [page.json]
import fs from "fs";
import { fileURLToPath } from "url";
import { cheerio } from "../treatment-kit/lead-form.mjs";
import { finderCss, hairCss, heroCss, heroStrip, pickerCss, pickerJs, slug } from "../treatment-kit/photo-picker.mjs";

const file = process.argv[2] || fileURLToPath(new URL("../../content/pages/gfc-hair-treatment.json", import.meta.url));
const page = JSON.parse(fs.readFileSync(file, "utf8"));
const s = page.bodyHtml.indexOf("<main"), e = page.bodyHtml.indexOf("</main>") + 7;
const $ = cheerio.load(page.bodyHtml.slice(s, e), { xml: { xmlMode: false, decodeEntities: false } }, false);
const N = "/wp-content/uploads/2026/12/", A = "/wp-content/uploads/2026/08/";
const need = ($el, what) => { if (!$el.length) throw new Error("Not found: " + what); return $el; };
const set = ($img, src, alt, w = 1000, h = 749) => need($img, alt).attr({ src, alt, width: w, height: h });
const T = { fall: "hair-concern-fall", male: "hair-concern-hairline", female: "hair-concern-part", crown: "hair-concern-crown", postpartum: "hair-concern-postpartum", transplant: "gfc-concern-transplant", tube: "gfc-concern-tube", maintain: "hair-step-maintain" };
const thumb = (k, cls = "") => `<img${cls ? ` class="${cls}"` : ""} src="${N}${T[k]}.webp" alt="" width="220" height="220" loading="lazy" decoding="async">`;

heroStrip($, { src: N + "gfc-hair-treatment-indian-woman.webp", alt: "GFC hair treatment: golden growth factor liquid injected into an Indian woman's thinning parting", w: 1920, h: 1280, title: "Growth factors, right at the roots", sub: "GFC works best while roots are still alive", points: ["Made from your own blood", "Doctor finds the cause first", "Back to work the same day"] });

const PART = [N + "hair-loss-indian-woman-widening-parting.webp", "Indian woman with hair loss checking her widening parting", 1500, 997];
const SPIN = ["/wp-content/uploads/2026/07/567-PRP-Blood-Centrifuge-Process.webp", "Blood sample in a centrifuge being processed for GFC hair treatment"];
const INJECT = [N + "gfc-scalp-injection-thinning-crown.webp", "GFC hair treatment injected into an Indian man's thinning crown with a fine needle"];
const EXAM = [N + "scalp-examination-hair-loss-indian-man.webp", "Doctor checking an Indian man's scalp with a scalp camera before hair loss treatment"];
const COMB = [N + "healthy-hair-indian-man-combing.webp", "Indian man gently combing thick, healthy hair"];
const ov = $("#overview img");
set(ov.eq(0), ...PART); set(ov.eq(1), ...SPIN, 1080, 1080);

/* photos by concern: [src, alt, w, h] */
const P = {
  fall: [N + "hair-fall-brush-indian-woman.webp", "Indian woman worried about hair fall, looking at her hairbrush"],
  male: [N + "receding-hairline-indian-man.webp", "Receding hairline and thinning temples on an Indian man"],
  female: [N + "widening-hair-part-indian-woman.webp", "Widening hair part on an Indian woman with female pattern thinning"],
  crown: [N + "hair-thinning-crown-indian-man.webp", "Thinning crown on an Indian man with black hair", 1200, 904],
  postpartum: [N + "postpartum-hair-fall-indian-mother.webp", "Indian mother noticing hair fall after pregnancy"],
  transplant: [N + "hair-transplant-hairline-planning-indian-man.webp", "Doctor marking a hairline on an Indian man planning a hair transplant with GFC support"],
  weak: [N + "weak-thin-hair-indian-woman.webp", "Indian woman holding the ends of her weak, thin hair"],
  prp: [N + "hair-loss-consultation-indian-man.webp", "Indian man with thinning hair talking to a doctor after PRP didn't work"],
  patch: [N + "alopecia-areata-patch-indian-man.webp", "Round bald patch of alopecia areata on an Indian man's head"],
  bald: [N + "advanced-hair-loss-indian-man.webp", "Advanced male pattern hair loss with a smooth bald top on an Indian man"],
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

/* how GFC is made: a photo per step, open on phones */
const openOnPhones = ($s) => { $s.attr("data-open", "").removeClass("cp-folded cp-open"); $s.find(".cp-fold-btn").remove(); $s.find(".cp-fk,.cp-fh,.cp-fold-box").removeClass("cp-fk cp-fh cp-fold-box"); return $s; };
const made = [
  [N + "gfc-blood-sample-indian-man.webp", "Blood sample taken from an Indian man's arm for GFC hair treatment"],
  [N + "gfc-centrifuge-blood-tube.webp", "Gloved hand placing a blood tube in a centrifuge to prepare GFC"],
  [N + "gfc-growth-factor-tube.webp", "GFC tube after spinning, with golden growth factor liquid above the red cells"],
  [N + "gfc-scalp-injection-close-up.webp", "Close-up of GFC injected into a thinning scalp with a fine needle", 1000, 751],
];
const $how = openOnPhones(need($("#how"), "how it's made section")).find(".cp-card");
if ($how.length !== made.length) throw new Error("Steps changed");
made.forEach(([src, alt, w = 1000, h = 749], i) => {
  const $c = $how.eq(i).addClass("st-card");
  $c.find(".cp-icon,.st-pic").remove();
  $c.prepend(`<img class="st-pic" src="${src}" alt="${alt}" width="${w}" height="${h}" loading="lazy" decoding="async">`);
});

/* packages: round photo on each card */
const cardPhoto = { "Single GFC Session": "tube", "5-Session GFC Package": "crown", "GFC + Exosomes Plan": "male", "Women's Hair Thinning Programme": "female", "Hair Transplant Support": "transplant", "Maintenance Session": "maintain" };
const ids = new Set();
$("#plans .cp-peel").each((_, el) => {
  const name = $(el).find("h3").text().trim(), k = cardPhoto[name], id = slug("gf", name);
  if (!k) throw new Error("No photo for " + name);
  $(el).attr("id", id); ids.add(id);
  $(el).find(".pk-thumb").remove();
  $(el).find(".cp-peel-top").prepend(thumb(k, "pk-thumb"));
});
const to = (card) => { const id = slug("gf", card); if (!ids.has(id)) throw new Error("No package card: " + card); return `<a class="cp-tag pk-to" href="#${id}">${card}</a>`; };
const chipText = (k) => (k ? $chips.filter(`[data-c="${k}"]`).text().trim() : "Not sure yet");

/* concern tabs: [photo, words on the button, matching package, finder chip the booking form pre-selects] */
const concerns = [
  ["fall", "hair fall", "5-Session GFC Package", "fall"], ["male", "a receding hairline", "GFC + Exosomes Plan", "male"], ["female", "hair thinning", "Women's Hair Thinning Programme", "female"],
  ["crown", "a thinning crown", "GFC + Exosomes Plan", "crown"], ["weak", "weak, thin hair", "5-Session GFC Package", "fall"], ["patch", "patchy hair loss", "", ""], ["prp", "a second opinion", "5-Session GFC Package", ""],
];
const $panels = $("#concerns [data-panel]");
if ($panels.length !== concerns.length) throw new Error("Concern tabs changed");
concerns.forEach(([k, words, card, chip], i) => {
  const $p = $panels.eq(i);
  set($p.find("img").first(), ...P[k]);
  $p.find(".pk-cta,.pk-see").remove();
  const $rec = need($p.find(".cp-rec"), "recommendation box");
  if (card) $rec.prepend(`<div class="pk-see"><small>Your GFC plan</small>${to(card)}</div>`);
  $rec.after(`<a class="pk-cta" href="/appointment/" data-concern="${chipText(chip)}">${k === "prp" ? "Book a scalp check" : `Book a scalp check for ${words}`}</a>`);
});

/* stage of hair loss: open on phones (compact.mjs skips data-open), photo and next step on each card */
const $stage = openOnPhones(need($("h2").filter((_, h) => $(h).text().trim() === "What Stage Is Your Hair Loss?").closest("section"), "stage section")).attr("id", "stage");
$stage.find(".cp-eyebrow").text("Check your stage");
const stages = [["female", to("Single GFC Session")], ["crown", to("5-Session GFC Package")], ["bald", '<a class="cp-tag st-ask" href="/appointment/">Ask a doctor about your options</a>']];
const $cards = $stage.find(".cp-depth");
if ($cards.length !== stages.length) throw new Error("Stage cards changed");
stages.forEach(([k, link], i) => {
  const $c = $cards.eq(i), [src, alt, w = 1000, h = 749] = P[k];
  $c.find(".st-pic,.st-go").remove();
  $c.prepend(`<img class="st-pic" src="${src}" alt="${alt}" width="${w}" height="${h}" loading="lazy" decoding="async">`).append(`<p class="st-go">${link}</p>`);
});
if (!$('.cp-jump a[href="#stage"]').length) need($('.cp-jump a[href="#concerns"]'), "jump link").after('<a href="#stage">Your stage</a>');

set($("#p-process-0 img"), ...EXAM);
set($("#p-process-1 img"), ...INJECT);
set($("#p-process-2 img"), ...COMB);

/* results: no before/after pair */
const $fig = $("#results .cp-gallery figure");
if ($fig.length !== 2) throw new Error("Results figures changed");
set($fig.eq(0).find("img"), ...EXAM); $fig.eq(0).find("figcaption").text("A scalp check comes first");
set($fig.eq(1).find("img"), A + "hair-treatments-hero.webp", "Indian woman with long, thick, healthy hair", 2159, 1440); $fig.eq(1).find("figcaption").text("Healthy, full hair");
set($("section").filter((_, x) => $(x).find(".cp-why").length > 0).find("img"), A + "facelit-trivandrum-clinic-scaled-1.webp", "Reception at the Facelit clinic in Trivandrum", 1600, 1200);

/* photo beside each step of the results timeline */
const steps = ["pillow", "babyhairs", "thicker", "maintain"], $tl = $("#results .cp-tl");
if ($tl.length !== steps.length) throw new Error("Timeline changed");
$tl.each((i, el) => { $(el).find(".tl-pic").remove(); $(el).addClass("tl-ph").append(`<img class="tl-pic" src="${N}hair-step-${steps[i]}.webp" alt="" width="220" height="220" loading="lazy" decoding="async">`); });

/* aftercare and myths: one photo each */
const wide = (cls, [src, alt, w = 1000, h = 749]) => `<img class="cp-img ${cls}" src="${src}" alt="${alt}" width="${w}" height="${h}" loading="lazy" decoding="async">`;
$("#aftercare .ah-pic").remove();
need($("#aftercare .cp-tabs"), "aftercare tabs").before(wide("ah-pic", [N + "gentle-hair-drying-indian-woman.webp", "Indian woman gently drying her long hair with a towel during hair treatment aftercare"]));
need($("#aftercare .cp-faq--compact"), "myths list").before(wide("ah-pic", [N + "family-hair-loss-indian-father-son.webp", "Indian father with pattern hair loss talking with his son"]));

/* booking banner above the FAQs */
$("#hair-help").remove();
need($("#faq"), "FAQ section").before(`<section id="hair-help" data-open class="cp-anchor mx-auto max-w-7xl px-5 py-4 sm:px-8 sm:py-5"><div class="hh"><img src="${N}thin-crown-phone-photo-indian-man.webp" alt="Indian man looking at a phone photo of his thinning crown" width="1500" height="997" loading="lazy" decoding="async"><div><p class="cp-eyebrow">Seen it in a photo?</p><h2 class="cp-h2 font-serif">Get Your Thinning Checked Early</h2><p>Most people first notice a thin crown in a photo. Our doctors check your scalp, find the cause, and tell you honestly if GFC can help.</p><a class="pk-cta" href="/appointment/" data-concern="Not sure yet">Book a scalp check</a></div></div></section>`);

$("#pk-css,#pk-js").remove();
$("#finder").prepend(`<style id="pk-css">${pickerCss(3, 6) + finderCss + heroCss}
.cp-hero-d .hf-pic{object-position:70% center}
.st-card{display:flex;flex-direction:column;overflow:hidden;padding:0 0 1.25rem!important}
.st-card>*{margin-left:1.2rem;margin-right:1.2rem}
.st-card>.st-pic{display:block;width:100%;height:auto;aspect-ratio:4/3;object-fit:cover;margin:0 0 1.1rem}${hairCss}</style>`);
$("#concerns").append(`<script id="pk-js">${pickerJs}</script>`);

const body = page.bodyHtml.slice(0, s) + $.html() + page.bodyHtml.slice(e);
if (body === page.bodyHtml) console.log("no change");
else { page.bodyHtml = body; fs.writeFileSync(file, JSON.stringify(page)); console.log("updated", page.path); }
