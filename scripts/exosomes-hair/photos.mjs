// /exosomes-hair-treatments/: Indian treatment and concern photos (the clinic's Dermapen 4), photo tiles in the plan finder,
// a photo self-check for the stage of hair loss, booking button per concern. Works on the finished page JSON, idempotent.
// Run after build.mjs. Usage: node scripts/exosomes-hair/photos.mjs [page.json]
import fs from "fs";
import { fileURLToPath } from "url";
import { cheerio } from "../treatment-kit/lead-form.mjs";
import { finderCss, heroCss, heroStrip, pickerCss, pickerJs, slug } from "../treatment-kit/photo-picker.mjs";

const file = process.argv[2] || fileURLToPath(new URL("../../content/pages/exosomes-hair-treatments.json", import.meta.url));
const page = JSON.parse(fs.readFileSync(file, "utf8"));
const s = page.bodyHtml.indexOf("<main"), e = page.bodyHtml.indexOf("</main>") + 7;
const $ = cheerio.load(page.bodyHtml.slice(s, e), { xml: { xmlMode: false, decodeEntities: false } }, false);
const N = "/wp-content/uploads/2026/12/", A = "/wp-content/uploads/2026/08/";
const need = ($el, what) => { if (!$el.length) throw new Error("Not found: " + what); return $el; };
const set = ($img, src, alt, w = 1000, h = 749) => need($img, alt).attr({ src, alt, width: w, height: h });
const T = { fall: "hair-concern-fall", male: "hair-concern-hairline", female: "hair-concern-part", crown: "hair-concern-crown", postpartum: "hair-concern-postpartum", scalp: "hair-concern-scalp", serum: "hair-concern-exosome", prp: "microneedling-concern-prp" };
const thumb = (k, cls = "") => `<img${cls ? ` class="${cls}"` : ""} src="${N}${T[k]}.webp" alt="" width="220" height="220" loading="lazy" decoding="async">`;

heroStrip($, { src: N + "hair-loss-indian-man-thinning-hairline.webp", alt: "Indian man with hair loss checking his thinning hairline before exosome hair treatment", w: 1500, h: 997, title: "Hair thinning? Start early", sub: "Exosomes work best while roots are still alive", points: ["Doctor finds the cause first", "No blood draw", "Back to work the same day"] });

const HANDS = [N + "hair-fall-strands-in-hands-indian-man.webp", "Fallen hair strands in an Indian man's hands after washing"];
const DROP = [N + "exosome-solution-scalp-parting.webp", "Exosome solution applied to the parting of an Indian woman's scalp"];
const EXAM = [N + "scalp-examination-hair-loss-indian-man.webp", "Doctor checking an Indian man's scalp with a scalp camera before hair loss treatment"];
const COMB = [N + "healthy-hair-indian-man-combing.webp", "Indian man gently combing thick, healthy hair"];
const ov = $("#overview img");
set(ov.eq(0), ...HANDS); set(ov.eq(1), ...DROP);

/* photos by concern: [src, alt, w, h] */
const P = {
  fall: [N + "hair-fall-brush-indian-woman.webp", "Indian woman worried about hair fall, looking at her hairbrush"],
  male: [N + "receding-hairline-indian-man.webp", "Receding hairline and thinning temples on an Indian man"],
  female: [N + "widening-hair-part-indian-woman.webp", "Widening hair part on an Indian woman with female pattern thinning"],
  crown: [N + "hair-thinning-crown-indian-man.webp", "Thinning crown on an Indian man with black hair", 1200, 904],
  postpartum: [N + "postpartum-hair-fall-indian-mother.webp", "Indian mother noticing hair fall after pregnancy"],
  scalp: [N + "dandruff-flaky-scalp-indian.webp", "Dandruff and a flaky scalp in black Indian hair"],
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

/* packages: round photo on each card */
const cardPhoto = { "Single Session": "serum", "4-Session Package": "fall", "6-Session Course": "crown", "Exosomes + PRP Plan": "prp", "Exosomes + GFC Plan": "male", "Women's Hair Thinning Programme": "female", "Postpartum Hair Fall Plan": "postpartum" };
const ids = new Set();
$("#plans .cp-peel").each((_, el) => {
  const name = $(el).find("h3").text().trim(), k = cardPhoto[name], id = slug("eh", name);
  if (!k) throw new Error("No photo for " + name);
  $(el).attr("id", id); ids.add(id);
  $(el).find(".pk-thumb").remove();
  $(el).find(".cp-peel-top").prepend(thumb(k, "pk-thumb"));
});
const to = (card) => { const id = slug("eh", card); if (!ids.has(id)) throw new Error("No package card: " + card); return `<a class="cp-tag pk-to" href="#${id}">${card}</a>`; };
const chipText = (k) => (k ? $chips.filter(`[data-c="${k}"]`).text().trim() : "Not sure yet");

/* concern tabs: [photo, words on the button, matching package, finder chip the booking form pre-selects] */
const concerns = [
  ["fall", "hair fall", "4-Session Package", "fall"], ["male", "a receding hairline", "Exosomes + GFC Plan", "male"], ["female", "hair thinning", "Women's Hair Thinning Programme", "female"],
  ["crown", "a thinning crown", "Exosomes + GFC Plan", "crown"], ["male", "early thinning", "4-Session Package", "fall"], ["patch", "patchy hair loss", "", ""], ["scalp", "scalp problems", "Single Session", "scalp"],
];
const $panels = $("#concerns [data-panel]");
if ($panels.length !== concerns.length) throw new Error("Concern tabs changed");
concerns.forEach(([k, words, card, chip], i) => {
  const $p = $panels.eq(i);
  set($p.find("img").first(), ...(i === 4 ? EXAM : P[k]));
  $p.find(".pk-cta,.pk-see").remove();
  const $rec = need($p.find(".cp-rec"), "recommendation box");
  if (card) $rec.prepend(`<div class="pk-see"><small>Your exosome plan</small>${to(card)}</div>`);
  $rec.after(`<a class="pk-cta" href="/appointment/" data-concern="${chipText(chip)}">Book a scalp check for ${words}</a>`);
});

/* stage of hair loss: open on phones (compact.mjs skips data-open), photo and next step on each card */
const $stage = need($("h2").filter((_, h) => $(h).text().trim() === "What Stage Is Your Hair Loss?").closest("section"), "stage section").attr("data-open", "").attr("id", "stage").removeClass("cp-folded cp-open");
$stage.find(".cp-fold-btn").remove(); $stage.find(".cp-fk,.cp-fh,.cp-fold-box").addBack(".cp-fk").removeClass("cp-fk cp-fh cp-fold-box");
$stage.find(".cp-eyebrow").text("Check your stage");
const stages = [["female", to("4-Session Package")], ["crown", to("6-Session Course")], ["bald", '<a class="cp-tag st-ask" href="/appointment/">Ask a doctor about your options</a>']];
const $cards = $stage.find(".cp-depth");
if ($cards.length !== stages.length) throw new Error("Stage cards changed");
stages.forEach(([k, link], i) => {
  const $c = $cards.eq(i), [src, alt, w = 1000, h = 749] = P[k];
  $c.find(".st-pic,.st-go").remove();
  $c.prepend(`<img class="st-pic" src="${src}" alt="${alt}" width="${w}" height="${h}" loading="lazy" decoding="async">`).append(`<p class="st-go">${link}</p>`);
});
if (!$('.cp-jump a[href="#stage"]').length) need($('.cp-jump a[href="#concerns"]'), "jump link").after('<a href="#stage">Your stage</a>');

set($("#p-process-0 img"), ...EXAM);
set($("#p-process-1 img"), ...DROP);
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
need($("#faq"), "FAQ section").before(`<section id="hair-help" data-open class="cp-anchor mx-auto max-w-7xl px-5 py-4 sm:px-8 sm:py-5"><div class="hh"><img src="${N}hair-loss-indian-couple.webp" alt="Indian woman looking at fallen hair in her hand beside a man with a thinning hairline" width="1500" height="997" loading="lazy" decoding="async"><div><p class="cp-eyebrow">Not sure why it's happening?</p><h2 class="cp-h2 font-serif">Find the Cause of Your Hair Fall</h2><p>Iron, thyroid, hormones, stress or family history can all thin your hair. Our doctors check your scalp first, then suggest what fits you.</p><a class="pk-cta" href="/appointment/" data-concern="Not sure yet">Book a scalp check</a></div></div></section>`);

$("#pk-css,#pk-js").remove();
$("#finder").prepend(`<style id="pk-css">${pickerCss(3, 6) + finderCss + heroCss}
.cp-hero-d .hf-pic{object-position:78% center}
.tl-ph{padding-right:6.25rem;min-height:6.5rem}
.tl-pic{position:absolute;right:0;top:.2rem;width:5.25rem;height:5.25rem;border-radius:1rem;object-fit:cover}
.ah-pic{aspect-ratio:16/9;object-fit:cover;width:100%;height:auto;margin-top:1.25rem}
.hh{display:grid;overflow:hidden;border-radius:1.75rem;background:var(--cp-forest);color:var(--cp-cream)}
.hh>img{display:block;width:100%;height:100%;aspect-ratio:3/2;object-fit:cover}
.hh>div{padding:1.5rem 1.25rem 1.75rem}
.hh .cp-eyebrow{color:#d9b48c}.hh .cp-h2{color:var(--cp-cream)}.hh p:not(.cp-eyebrow){margin:.8rem 0 0;line-height:1.65;opacity:.9}
.hh .pk-cta{background:var(--cp-cream);color:var(--cp-forest);margin:1.25rem 0 0}
@media(min-width:900px){.hh{grid-template-columns:1.1fr .9fr;align-items:center;border-radius:2.35rem}.hh>div{padding:2.5rem 3rem}}
.cp-depth{display:flex;flex-direction:column;overflow:hidden;padding:0 0 1.25rem!important}
.cp-depth>*{margin-left:1.2rem;margin-right:1.2rem}
.cp-depth>.st-pic{display:block;width:100%;height:auto;aspect-ratio:3/2;object-fit:cover;margin:0 0 1.1rem}
.st-go{margin-top:auto!important;padding-top:1rem}
.st-ask{display:inline-block;padding:.5rem .8rem;font-size:12px;text-decoration:none}
#results .cp-gallery img{aspect-ratio:1;object-fit:cover;width:100%;height:auto}</style>`);
$("#concerns").append(`<script id="pk-js">${pickerJs}</script>`);

const body = page.bodyHtml.slice(0, s) + $.html() + page.bodyHtml.slice(e);
if (body === page.bodyHtml) console.log("no change");
else { page.bodyHtml = body; fs.writeFileSync(file, JSON.stringify(page)); console.log("updated", page.path); }
