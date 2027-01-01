// /qr678-hair-growth/: brand-style hero with the real QR678 Neo vial, Indian hair loss photos, photo tiles in the plan finder,
// a photo self-check for the stage of hair loss, booking button per concern. Works on the finished page JSON, idempotent.
// Run after build.mjs. Usage: node scripts/qr678-hair/photos.mjs [page.json]
import fs from "fs";
import { fileURLToPath } from "url";
import { cheerio } from "../treatment-kit/lead-form.mjs";
import { finderCss, hairCss, heroCss, heroStrip, pickerCss, pickerJs, slug } from "../treatment-kit/photo-picker.mjs";

const file = process.argv[2] || fileURLToPath(new URL("../../content/pages/qr678-hair-growth.json", import.meta.url));
const page = JSON.parse(fs.readFileSync(file, "utf8"));
const s = page.bodyHtml.indexOf("<main"), e = page.bodyHtml.indexOf("</main>") + 7;
const $ = cheerio.load(page.bodyHtml.slice(s, e), { xml: { xmlMode: false, decodeEntities: false } }, false);
const N = "/wp-content/uploads/2026/12/", A = "/wp-content/uploads/2026/08/";
const need = ($el, what) => { if (!$el.length) throw new Error("Not found: " + what); return $el; };
const set = ($img, src, alt, w = 1000, h = 749) => need($img, alt).attr({ src, alt, width: w, height: h });
const T = { fall: "hair-concern-fall", male: "hair-concern-hairline", female: "hair-concern-part", crown: "hair-concern-crown", postpartum: "hair-concern-postpartum", dandruff: "hair-concern-scalp", vial: "qr678-concern-vial", tube: "gfc-concern-tube", maintain: "hair-step-maintain" };
const thumb = (k, cls = "") => `<img${cls ? ` class="${cls}"` : ""} src="${N}${T[k]}.webp" alt="" width="220" height="220" loading="lazy" decoding="async">`;

heroStrip($, { src: N + "indian-couple-thick-healthy-hair.webp", alt: "Smiling Indian couple with thick, healthy hair, QR678 hair growth treatment at Facelit", w: 1920, h: 1280, title: "Patented hair growth formula", sub: "Ready-made, so there's no blood draw", points: ["About 30 minutes", "No downtime", "For men and women"] });
$(".cp-hero .hf-cap").prepend(`<img class="hf-vial" src="${N}qr678-neo-vial-cutout.webp" alt="QR678 Neo vial" width="410" height="872">`);

const INJECT = [N + "qr678-microinjection-thinning-scalp.webp", "QR678 microinjection placed in an Indian woman's thinning scalp"];
const HANDS = [N + "hair-fall-strands-in-hands-indian-man.webp", "Fallen hair strands in an Indian man's hands"];
const EXAM = [N + "scalp-examination-hair-loss-indian-man.webp", "Doctor checking an Indian man's scalp before QR678 hair treatment"];
const COMB = [N + "healthy-hair-indian-man-combing.webp", "Indian man gently combing thick, healthy hair"];
const ov = $("#overview img");
set(ov.eq(0), ...HANDS); set(ov.eq(1), ...COMB);

/* photos by concern: [src, alt, w, h] */
const P = {
  fall: [N + "hair-fall-brush-indian-woman.webp", "Indian woman worried about hair fall, looking at her hairbrush"],
  male: [N + "receding-hairline-indian-man.webp", "Receding hairline and thinning temples on an Indian man"],
  female: [N + "widening-hair-part-indian-woman.webp", "Widening hair part on an Indian woman with female pattern thinning"],
  crown: [N + "hair-thinning-crown-indian-man.webp", "Thinning crown on an Indian man with black hair", 1200, 904],
  postpartum: [N + "postpartum-hair-fall-indian-mother.webp", "Indian mother noticing hair fall after pregnancy"],
  dandruff: [N + "dandruff-flaky-scalp-indian.webp", "Dandruff and a flaky scalp in black Indian hair"],
  calm: [N + "numbing-cream-scalp-before-prp.webp", "Relaxed Indian man having numbing cream applied to his hairline"],
  chemo: [N + "scalp-check-before-prp-indian-woman.webp", "Doctor checking an Indian woman's thin hair and scalp"],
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

/* the formula: open on phones */
const openOnPhones = ($s) => { $s.attr("data-open", "").removeClass("cp-folded cp-open"); $s.find(".cp-fold-btn").remove(); $s.find(".cp-fk,.cp-fh,.cp-fold-box").removeClass("cp-fk cp-fh cp-fold-box"); return $s; };
openOnPhones(need($("#formula"), "formula section"));

/* packages: round photo on each card */
const cardPhoto = { "Single QR678 Session": "vial", "5-Session QR678 Package": "crown", "8-Session Full Course": "male", "QR678 + GFC Plan": "tube", "Women's Hair Thinning Programme": "female", "Maintenance Session": "maintain" };
const ids = new Set();
$("#plans .cp-peel").each((_, el) => {
  const name = $(el).find("h3").text().trim(), k = cardPhoto[name], id = slug("qr", name);
  if (!k) throw new Error("No photo for " + name);
  $(el).attr("id", id); ids.add(id);
  $(el).find(".pk-thumb").remove();
  $(el).find(".cp-peel-top").prepend(thumb(k, "pk-thumb"));
});
const to = (card) => { const id = slug("qr", card); if (!ids.has(id)) throw new Error("No package card: " + card); return `<a class="cp-tag pk-to" href="#${id}">${card}</a>`; };
const chipText = (k) => (k ? $chips.filter(`[data-c="${k}"]`).text().trim() : "Not sure yet");

/* concern tabs: [photo, words on the button, matching package, finder chip the booking form pre-selects] */
const concerns = [
  ["fall", " for hair fall", "5-Session QR678 Package", "fall"], ["male", " for a receding hairline", "8-Session Full Course", "male"], ["female", " for hair thinning", "Women's Hair Thinning Programme", "female"],
  ["crown", " for a thinning crown", "QR678 + GFC Plan", "crown"], ["calm", "", "Single QR678 Session", ""], ["patch", " for patchy hair loss", "", ""], ["chemo", "", "", ""],
];
const $panels = $("#concerns [data-panel]");
if ($panels.length !== concerns.length) throw new Error("Concern tabs changed");
concerns.forEach(([k, words, card, chip], i) => {
  const $p = $panels.eq(i);
  set($p.find("img").first(), ...P[k]);
  $p.find(".pk-cta,.pk-see").remove();
  const $rec = need($p.find(".cp-rec"), "recommendation box");
  if (card) $rec.prepend(`<div class="pk-see"><small>Your QR678 plan</small>${to(card)}</div>`);
  $rec.after(`<a class="pk-cta" href="/appointment/" data-concern="${chipText(chip)}">Book a scalp check${words}</a>`);
});

/* stage of hair loss: open on phones (compact.mjs skips data-open), photo and next step on each card */
const $stage = openOnPhones(need($("h2").filter((_, h) => $(h).text().trim() === "What Stage Is Your Hair Loss?").closest("section"), "stage section")).attr("id", "stage");
$stage.find(".cp-eyebrow").text("Check your stage");
const stages = [["female", to("5-Session QR678 Package")], ["crown", to("8-Session Full Course")], ["bald", '<a class="cp-tag st-ask" href="/appointment/">Ask a doctor about your options</a>']];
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
set($("#p-process-2 img"), A + "hair-treatments-hero.webp", "Indian woman with long, thick, healthy hair", 2159, 1440);

/* results: no before/after pair */
const $fig = $("#results .cp-gallery figure");
if ($fig.length !== 2) throw new Error("Results figures changed");
set($fig.eq(0).find("img"), ...EXAM); $fig.eq(0).find("figcaption").text("A scalp check comes first");
set($fig.eq(1).find("img"), N + "confident-indian-man-thick-hair.webp", "Confident Indian man with thick, healthy hair", 1920, 1280); $fig.eq(1).find("figcaption").text("Healthy, full hair");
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

/* complete hair plan: a consultation photo */
$("#plan .ah-pic").remove();
need($("#plan .cp-tabs"), "hair plan tabs").before(wide("ah-pic pl-pic", [N + "hair-loss-consultation-indian-man.webp", "Indian man with thinning hair planning his QR678 treatment with a doctor"]));

/* booking banner above the FAQs */
$("#hair-help").remove();
need($("#faq"), "FAQ section").before(`<section id="hair-help" data-open class="cp-anchor mx-auto max-w-7xl px-5 py-4 sm:px-8 sm:py-5"><div class="hh"><img src="${N}hair-loss-indian-woman-widening-parting.webp" alt="Indian woman with hair loss checking her widening parting" width="1500" height="997" loading="lazy" decoding="async"><div><p class="cp-eyebrow">Seeing more scalp lately?</p><h2 class="cp-h2 font-serif">Find Out If QR678 Suits You</h2><p>QR678 works on roots that are still alive, so early thinning responds best. Our doctors check your scalp, find the cause, and tell you honestly if it's right for you.</p><a class="pk-cta" href="/appointment/" data-concern="Not sure yet">Book a scalp check</a></div></div></section>`);

$("#pk-css,#pk-js").remove();
$("#finder").prepend(`<style id="pk-css">${pickerCss(3, 6) + finderCss + heroCss}
.cp-hero-d .hf-pic{object-position:45% center}
.hf-cap{position:relative}
.hf .hf-cap .hf-vial{position:absolute;bottom:calc(100% - .3rem);left:.7rem;width:auto;height:7.2rem;filter:drop-shadow(0 .5rem .6rem rgba(20,30,20,.35))}
@media(min-width:640px){.hf .hf-cap .hf-vial{height:13rem;left:1.5rem}}
@media(min-width:1200px){.hf .hf-cap .hf-vial{height:17rem!important;min-height:0!important;width:auto!important;left:1.6rem;bottom:calc(100% - .7rem)}}
@media(min-width:900px){.ah-pic.pl-pic{aspect-ratio:3/1;object-position:center 30%}}
${hairCss}</style>`);
$("#concerns").append(`<script id="pk-js">${pickerJs}</script>`);

const body = page.bodyHtml.slice(0, s) + $.html() + page.bodyHtml.slice(e);
if (body === page.bodyHtml) console.log("no change");
else { page.bodyHtml = body; fs.writeFileSync(file, JSON.stringify(page)); console.log("updated", page.path); }
