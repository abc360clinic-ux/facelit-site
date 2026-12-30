// /co2-fractional-laser/: treatment and concern photos, photo concern picker, redrawn machine picture with labels.
// Works on the finished page JSON, idempotent. Run after build.mjs, before scripts/compact/apply.mjs is fine too.
// Machine picture: machine.svg is traced from the clinic's own 331x343 photo (WhatsApp-Image-2025-01-24...e9c9182a).
// Usage: node scripts/co2-laser/photos.mjs [page.json]
import fs from "fs";
import { fileURLToPath } from "url";
import { cheerio } from "../treatment-kit/lead-form.mjs";
import { pickerCss, pickerJs, slug } from "../treatment-kit/photo-picker.mjs";

const file = process.argv[2] || fileURLToPath(new URL("../../content/pages/co2-fractional-laser.json", import.meta.url));
const page = JSON.parse(fs.readFileSync(file, "utf8"));
const s = page.bodyHtml.indexOf("<main"), e = page.bodyHtml.indexOf("</main>") + 7;
const $ = cheerio.load(page.bodyHtml.slice(s, e), { xml: { xmlMode: false, decodeEntities: false } }, false);
const N = "/wp-content/uploads/2026/12/", J = "/wp-content/uploads/2026/07/", A = "/wp-content/uploads/2026/08/";
const need = ($el, what) => { if (!$el.length) throw new Error("Not found: " + what); return $el; };
const set = ($img, src, alt, w, h, pos) => { need($img, alt).attr({ src, alt, width: w, height: h }); if (pos) $img.attr("style", `object-position:${pos}`); };
const thumb = (k) => `${N}peel-concern-${k}.webp`, thumb2 = (k) => `${N}co2-concern-${k}.webp`;
const T = { scars: thumb("scars"), pores: thumb("pores"), lines: thumb("lines"), melasma: thumb("melasma"), dull: thumb("dull"), stretch: thumb2("stretch-marks"), injury: thumb2("injury-scar"), rough: thumb2("rough-skin"), tags: thumb2("skin-tags"), loose: thumb2("loose-skin") };

const heroAlt = "CO2 fractional laser treatment in progress on the acne-scarred cheek of an Indian man wearing laser eye shields";
$("img.cp-hero-m, .cp-hero-d img").each((_, x) => set($(x), N + "co2-fractional-laser-treatment-indian-man.webp", heroAlt, 1500, 998, "78% center"));

const ov = $("#overview img");
ov.eq(0).attr("alt", "Doctor discussing CO2 fractional laser treatment with an Indian patient");
set(ov.eq(1), N + "acne-scars-pitted-indian-man.webp", "Pitted acne scars on brown Indian skin, the most common reason for CO2 fractional laser", 1000, 753);

/* concern picker: [tile label, thumbnail, photo, alt, w, h, matching treatment card] */
const concerns = [
  ["Acne scars", "scars", N + "acne-scars-pitted-indian-man.webp", "Pitted acne scars on an Indian man's cheek before CO2 fractional laser", 1000, 753, "Acne Scar Treatment"],
  ["Open pores", "pores", N + "open-pores-blackheads-indian-skin.webp", "Enlarged open pores on the cheek and nose, brown Indian skin", 1000, 749, "Open Pores Treatment"],
  ["Wrinkles", "lines", N + "fine-lines-crows-feet-indian-skin.webp", "Wrinkles and fine lines around the eye on Indian skin", 1000, 749, "Wrinkle & Skin Tightening"],
  ["Stretch marks", "stretch", J + "147-9.webp", "Stretch marks on the tummy, brown skin", 1080, 1080, "Stretch Mark Treatment"],
  ["Injury scars", "injury", J + "148-5-6.webp", "Old raised injury scar near the wrist", 1080, 1080, "Surgical Scar Treatment"],
  ["Rough skin", "rough", J + "233-5.webp", "Rough, uneven skin texture on the cheek", 1080, 1080, "Skin Rejuvenation"],
  ["Melasma", "melasma", N + "melasma-pigmentation-indian-skin.webp", "Melasma and brown patches on the cheek of an Indian woman", 1200, 900, "Erbium Glass 1550 Rejuvenation"],
  ["Skin tags", "tags", N + "skin-tags-warts-neck-indian-skin.webp", "Skin tags and small growths on the neck, brown Indian skin", 1200, 900, "Mole, Skin Tag & Xanthelasma Removal"],
  ["Loose skin", "loose", N + "wrinkles-ageing-skin-indian-woman.webp", "Indian woman with loose skin and lines on her cheeks and jaw", 1200, 900, "Wrinkle & Skin Tightening"],
];
const cta = ["acne scars", "open pores", "wrinkles", "stretch marks", "scars", "rough skin", "melasma", "skin tags", "loose skin"];
const $tabs = need($("#concerns [role=tab]"), "concern tabs"), $panels = $("#concerns [data-panel]");
if ($tabs.length !== concerns.length) throw new Error("Concern tabs changed");
const $nav = $("#concerns .cp-tabnav");
if (!$nav.parent().is(".pk-pick")) $nav.wrap('<div class="pk-pick"></div>');
$("#concerns .pk-ask").remove();
$nav.after('<a class="pk-ask" href="/appointment/" aria-label="Not sure? Book a consultation"><i aria-hidden="true">?</i><span>Not sure?</span></a>');
const ids = new Set();
const cardPhoto = { "Acne Scar Treatment": "scars", "Burn Scar Treatment": "injury", "Surgical Scar Treatment": "injury", "Hypertrophic Scar Treatment": "injury", "Stretch Mark Treatment": "stretch", "Skin Rejuvenation": "dull", "Open Pores Treatment": "pores", "Chickenpox Scar Treatment": "scars", "Mole, Skin Tag & Xanthelasma Removal": "tags", "Erbium Glass 1550 Rejuvenation": "rough", "Wrinkle & Skin Tightening": "lines" };
$("#treatments .cp-peel").each((_, el) => {
  const name = $(el).find("h3").text().trim().replace(/&amp;/g, "&"), key = cardPhoto[name];
  if (!key) throw new Error("No photo for " + name);
  $(el).attr("id", slug("co2", name)); ids.add(slug("co2", name));
  $(el).find(".pk-thumb").remove();
  $(el).find(".cp-peel-top").prepend(`<img class="pk-thumb" src="${T[key]}" alt="" width="220" height="220" loading="lazy" decoding="async">`);
});
concerns.forEach(([short, key, src, alt, w, h, card], i) => {
  const $t = $tabs.eq(i), full = $t.attr("data-full") || $t.text().trim();
  $t.attr({ "data-full": full, "aria-label": full.replace(/&amp;/g, "&") }).html(`<img src="${T[key]}" alt="" width="220" height="220" loading="lazy" decoding="async"><span>${short}</span>`);
  const $p = $panels.eq(i), id = slug("co2", card);
  if (!ids.has(id)) throw new Error("No treatment card: " + card);
  set($p.find("img").first(), src, alt, w, h);
  $p.find(".pk-cta,.pk-see").remove();
  need($p.find(".cp-rec"), "recommendation box").prepend(`<div class="pk-see"><small>Your CO2 laser treatment</small><a class="cp-tag pk-to" href="#${id}">${card.replace(/&/g, "&amp;")}</a></div>`)
    .after(`<a class="pk-cta" href="/appointment/" data-concern="${full.replace(/&(?!amp;)/g, "&amp;")}">Book a consultation for ${cta[i]}</a>`);
});

/* machine: open on phones (unfolded; compact.mjs skips data-open), sharp picture with labels */
const $m = need($("#machine"), "machine section").attr("data-open", "").removeClass("cp-folded cp-open");
$m.find(".cp-fold-btn").remove(); $m.find(".cp-fk,.cp-fh,.cp-fold-box").removeClass("cp-fk cp-fh cp-fold-box");
const $fig = need($m.find(".cp-mimg"), "machine picture").addClass("mk");
const $badge = $fig.find(".cp-mbadge").clone();
$fig.empty().append($badge).append(`<div class="mk-pic"><img src="${N}co2-erbium-glass-laser-machine.webp" alt="CO2 + Erbium Glass 1550nm Dual Laser machine used at Facelit for CO2 fractional laser treatment" width="700" height="2150" loading="lazy" decoding="async"><i style="left:27%;top:11%">1</i><i style="left:67%;top:23.5%">2</i><i style="left:12%;top:47%">3</i></div>
<ol class="mk-l"><li><b>Jointed arm</b><span>Carries the laser beam to any part of the face or body</span></li><li><b>Handpiece</b><span>Held by your doctor, treats the skin in tiny dots</span></li><li><b>Control screen</b><span>Depth, density and energy are set for your skin</span></li></ol>`);

/* "Three modes": behind a button on phones so the section stays short */
if (!$m.find(".mk-modes").length) {
  const $h = need($m.find("h3.cp-h3").first(), "modes heading"), $tb = need($h.next(".cp-tabs"), "modes tabs");
  $h.before('<button type="button" class="mk-more" aria-expanded="false" aria-controls="mk-modes">Compare the three laser modes</button><div class="mk-modes" id="mk-modes"></div>');
  $m.find(".mk-modes").append($h).append($tb);
}

set($("#p-process-0 img"), N + "dermatologist-consultation-kerala-clinic.webp", "Doctor examining an Indian woman's skin before CO2 laser treatment", 1200, 800);
set($("#p-process-1 img"), N + "co2-laser-handpiece-acne-scars-cheek.webp", "Doctor using a CO2 laser handpiece on acne scars, with eye shields in place", 1000, 749);
set($("#p-process-2 img"), J + "707-skin-care.webp", "Indian woman applying cream to her face during CO2 laser aftercare", 1080, 1080);

const $ba = $("#results .cp-ba");
if ($ba.length) $ba.replaceWith(`<div class="cp-gallery">
 <figure><img src="${A}How-to-Treat-Dry-and-Flaky-Skin-in-Winter1.webp" alt="Fine flaking around the mouth and chin, normal in the first week after CO2 laser" width="1080" height="1080" class="cp-img" loading="lazy" decoding="async"><figcaption>Day 3–7: fine flaking is normal</figcaption></figure>
 <figure><img src="${A}skin-after-1-scaled.webp" alt="Indian woman with smooth, even-looking skin" width="1920" height="2560" class="cp-img" loading="lazy" decoding="async"><figcaption>The goal: smoother, more even skin</figcaption></figure>
 </div><p class="cp-note">Illustrative model images. Results vary by skin type, scar depth and number of sessions.</p>`);

const css = pickerCss(5, 10) + `
.mk{flex-wrap:nowrap;gap:1.25rem;padding:3.5rem 1.1rem 1.25rem!important}
.mk-pic{position:relative;flex:0 0 40%;max-width:190px}
.cp-mimg .mk-pic img{width:100%;height:auto;max-height:none}
.mk-pic i,.mk-l li:before{display:grid;place-items:center;width:1.45rem;height:1.45rem;border-radius:999px;background:var(--cp-accent);color:#fff;font:600 .74rem/1 inherit;font-style:normal}
.mk-pic i{position:absolute;transform:translate(-50%,-50%);box-shadow:0 0 0 4px rgba(255,255,255,.75);font-size:.74rem;font-weight:600}
.mk-l{flex:1;min-width:0;margin:0;padding:0;list-style:none;counter-reset:mk;display:grid;gap:1.1rem}
.mk-l li{counter-increment:mk}
.mk-l li:before{content:counter(mk);margin-bottom:.4rem;font-size:.74rem;font-weight:600}
.mk-l b{display:block;font-weight:500;font-size:.98rem;color:var(--cp-forest)}
.mk-l span{display:block;margin-top:.15rem;font-size:.82rem;line-height:1.45;color:var(--cp-ink-soft)}
.mk-more{display:none}
@media(max-width:767px){#machine .cp-badges{display:none}.mk-more{display:block;width:100%;min-height:3rem;margin-top:1.1rem;border:1px solid rgba(58,77,57,.3);border-radius:999px;background:none;color:var(--cp-forest);font-size:.9rem;font-weight:500;cursor:pointer}.mk-more[aria-expanded="true"]{display:none}.mk-more[aria-expanded="false"]+.mk-modes{display:none}.mk-modes .cp-h3{margin-top:1.5rem!important}}
@media(min-width:1024px){.mk{gap:1.75rem;padding:4rem 1.75rem 1.75rem!important}}`;
$("#pk-css,#pk-js").remove();
$("#concerns").prepend(`<style id="pk-css">${css}</style>`).append(`<script id="pk-js">${pickerJs}\ndocument.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest(".mk-more");if(b)b.setAttribute("aria-expanded","true")});</script>`);

const body = page.bodyHtml.slice(0, s) + $.html() + page.bodyHtml.slice(e);
if (body === page.bodyHtml) console.log("no change");
else { page.bodyHtml = body; fs.writeFileSync(file, JSON.stringify(page)); console.log("updated", page.path); }
