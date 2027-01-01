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
const T = { fall: "hair-concern-fall", male: "hair-concern-hairline", female: "hair-concern-part", crown: "hair-concern-crown", postpartum: "hair-concern-postpartum", scalp: "hair-concern-scalp", serum: "hair-concern-exosome", pen: "hair-concern-pen", prp: "microneedling-concern-prp" };
const thumb = (k, cls = "") => `<img${cls ? ` class="${cls}"` : ""} src="${N}${T[k]}.webp" alt="" width="220" height="220" loading="lazy" decoding="async">`;

heroStrip($, { src: N + "exosome-hair-treatment-dermapen-indian-man.webp", alt: "Exosome hair treatment on an Indian man's scalp with the Dermapen 4", w: 1500, h: 997, title: "Exosomes with Dermapen 4", sub: "Doctor-led, with no blood draw", points: ["Made for thinning areas", "Numbing cream if needed", "Back to work the same day"] });

const PEN = [N + "dermapen-4-scalp-microneedling-close-up.webp", "Dermapen 4 scalp microneedling on an Indian man during exosome hair treatment", 1000, 750];
const DROP = [N + "exosome-solution-scalp-parting.webp", "Exosome solution applied to the parting of an Indian woman's scalp"];
const EXAM = [N + "scalp-examination-hair-loss-indian-man.webp", "Doctor checking an Indian man's scalp with a scalp camera before hair loss treatment"];
const COMB = [N + "healthy-hair-indian-man-combing.webp", "Indian man gently combing thick, healthy hair"];
const ov = $("#overview img");
set(ov.eq(0), ...PEN); set(ov.eq(1), ...DROP);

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
const cardPhoto = { "Single Session": "pen", "4-Session Package": "fall", "6-Session Course": "crown", "Exosomes + PRP Plan": "prp", "Exosomes + GFC Plan": "serum", "Women's Hair Thinning Programme": "female", "Postpartum Hair Fall Plan": "postpartum" };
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

$("#pk-css,#pk-js").remove();
$("#finder").prepend(`<style id="pk-css">${pickerCss(3, 6) + finderCss + heroCss}
.hf-pic{object-position:40% center}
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
