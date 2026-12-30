// /chemical-peel-treatment/: treatment and skin-concern photos, photo concern picker, tappable peel suggestions.
// Works on the finished page JSON and is idempotent. Run after build.mjs and scripts/compact/apply.mjs.
// Usage: node scripts/chemical-peel/photos.mjs [page.json]
import fs from "fs";
import { fileURLToPath } from "url";
import { cheerio } from "../treatment-kit/lead-form.mjs";

const file = process.argv[2] || fileURLToPath(new URL("../../content/pages/chemical-peel-treatment.json", import.meta.url));
const page = JSON.parse(fs.readFileSync(file, "utf8"));
const s = page.bodyHtml.indexOf("<main"), e = page.bodyHtml.indexOf("</main>") + 7;
const $ = cheerio.load(page.bodyHtml.slice(s, e), { xml: { xmlMode: false, decodeEntities: false } }, false);
const N = "/wp-content/uploads/2026/12/", J = "/wp-content/uploads/2026/07/", A = "/wp-content/uploads/2026/08/";
const need = ($el, what) => { if (!$el.length) throw new Error("Not found: " + what); return $el; };
const set = ($img, src, alt, w, h, pos) => {
  need($img, alt).attr({ src, alt });
  if (w) $img.attr({ width: w, height: h });
  if (pos) $img.attr("style", `object-position:${pos}`);
};
const slug = (t) => "peel-" + t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/* photos */
const heroAlt = "Chemical peel treatment in progress: doctor brushing a peel solution onto an Indian woman's cheek";
set($("img.cp-hero-m"), N + "chemical-peel-treatment-indian-woman.webp", heroAlt, 1500, 997, "85% center");
set($(".cp-hero-d img"), N + "chemical-peel-treatment-indian-woman.webp", heroAlt, 1500, 997, "85% center");

const ov = $("#overview img");
set(ov.eq(0), N + "chemical-peel-application-brush-cheek.webp", "Close-up of a chemical peel being applied with a brush on brown Indian skin", 1000, 749);
set(ov.eq(1), N + "dark-spots-freckles-indian-woman.webp", "Indian woman with dark spots and uneven tone on her cheeks, a common reason for a chemical peel", 1000, 749);

const concerns = [ // short label on the photo, thumbnail, panel photo, alt, size
  ["Acne", "acne", N + "acne-pimples-marks-indian-skin.webp", "Indian woman with active acne and pimple marks on her cheek before chemical peel treatment"],
  ["Acne scars", "scars", N + "acne-scars-pitted-indian-man.webp", "Pitted acne scars on the cheek of an Indian man, treated with targeted chemical peels"],
  ["Melasma", "melasma", N + "melasma-pigmentation-indian-skin.webp", "Melasma and brown pigmentation patches on the cheek of an Indian woman"],
  ["Sun tan", "tan", N + "sun-tan-indian-man-arm-face.webp", "Indian man with a sun tan line on his arm and tanned patches on his face"],
  ["Dull skin", "dull", N + "dull-tanned-skin-indian-woman.webp", "Indian woman checking her dull, tired-looking skin in a mirror"],
  ["Open pores", "pores", N + "open-pores-blackheads-indian-skin.webp", "Close-up of open pores, blackheads and oily skin on an Indian cheek"],
  ["Fine lines", "lines", N + "fine-lines-crows-feet-indian-skin.webp", "Fine lines and crow's feet around the eye on Indian skin"],
];
const $tabs = need($("#concerns [role=tab]"), "concern tabs"), $panels = $("#concerns [data-panel]");
if ($tabs.length !== concerns.length) throw new Error("Concern tabs changed");
const $nav = $("#concerns .cp-tabnav");
if (!$nav.parent().is(".pk-pick")) $nav.wrap('<div class="pk-pick"></div>');
$("#concerns .pk-ask").remove();
$nav.after('<a class="pk-ask" href="/appointment/" aria-label="Not sure? Book a consultation"><i aria-hidden="true">?</i><span>Not sure?</span></a>');
concerns.forEach(([short, key, src, alt], i) => {
  const $t = $tabs.eq(i), full = $t.attr("data-full") || $t.text().trim(); // full name is what the lead form sends
  $t.attr({ "data-full": full, "aria-label": full }).html(`<img src="${N}peel-concern-${key}.webp" alt="" width="220" height="220" loading="lazy" decoding="async"><span>${short}</span>`);
  const $p = $panels.eq(i);
  set($p.find("img").first(), src, alt, 1000, 750);
  // recommended peels open the matching peel card
  $p.find(".cp-rec .cp-tag").each((_, x) => { const name = $(x).text().trim(); $(x).replaceWith(`<a class="cp-tag pk-to" href="#${slug(name)}">${name}</a>`); });
  $p.find(".pk-cta").remove();
  need($p.find(".cp-rec"), "recommendation box").after(`<a class="pk-cta" href="/appointment/" data-concern="${full.replace(/&(?!amp;)/g, "&amp;")}">Book a consultation for ${short.toLowerCase()}</a>`);
});

const peelPhoto = { "360 Combination Peel": "acne", "Party Peel": "dull", "Ferulac Peel": "scars", "Vitamin C Peel": "dull", "Cosmelan Peel": "melasma", "Dermamelan Peel": "spots", "Pumpkin Peel": "tan", "Glycolic Acid Peel": "lines", "Salicylic Acid Peel": "pores", "Mandelic Acid Peel": "acne", "Yellow Peel": "spots", "TCA Peel": "scars" };
const ids = new Set();
$("#peels .cp-peel").each((_, el) => {
  const name = $(el).find("h3").text().trim(), key = peelPhoto[name];
  if (!key) throw new Error("No photo for " + name);
  $(el).attr("id", slug(name)); ids.add("#" + slug(name));
  $(el).find(".pk-thumb").remove();
  $(el).find(".cp-peel-top").prepend(`<img class="pk-thumb" src="${N}peel-concern-${key}.webp" alt="" width="220" height="220" loading="lazy" decoding="async">`);
});
$(".pk-to").each((_, a) => { if (!ids.has($(a).attr("href"))) throw new Error("No peel card for " + $(a).text()); });

set($("#p-process-0 img"), N + "dermatologist-consultation-kerala-clinic.webp", "Doctor examining an Indian woman's skin at a consultation before a chemical peel", 1200, 800);
set($("#p-process-1 img"), N + "chemical-peel-application-brush-cheek.webp", "Doctor applying a chemical peel solution to the cheek with a soft brush", 1000, 749);
$("#p-process-1 img").attr("class", "cp-img cp-img--43"); // was a second copy of the steps diagram, cropped
set($("#p-process-2 img"), J + "707-skin-care.webp", "Indian woman applying moisturiser as part of her chemical peel aftercare", 1080, 1080);

/* results: what healing looks like, instead of a model before/after pair */
const $g = need($("#results .cp-gallery"), "results gallery");
$g.html(`
 <figure><img src="${A}How-to-Treat-Dry-and-Flaky-Skin-in-Winter1.webp" alt="Light flaking around the mouth and chin, normal a few days after a chemical peel" width="1080" height="1080" class="cp-img" loading="lazy" decoding="async"><figcaption>Day 3–7: light flaking is normal</figcaption></figure>
 <figure><img src="${A}skin-after-1-scaled.webp" alt="Indian woman with calm, even-toned skin" width="1920" height="2560" class="cp-img" loading="lazy" decoding="async"><figcaption>The goal: calm, even-toned skin</figcaption></figure>
 `);

const css = `
.pk-pick{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:.85rem .5rem}
.pk-pick .cp-tabnav{display:contents}
.pk-pick .cp-tabnav button,.pk-ask{display:flex;flex-direction:column;align-items:center;gap:.4rem;padding:0;border:0;border-radius:1rem;background:none;color:var(--cp-forest);font-size:.76rem;line-height:1.25;text-align:center;white-space:normal;text-decoration:none;cursor:pointer}
.pk-pick .cp-tabnav button[aria-selected="true"]{background:none;color:var(--cp-forest);font-weight:600}
.pk-pick img,.pk-ask i{display:block;width:100%;max-width:7rem;height:auto;aspect-ratio:1;object-fit:cover;border-radius:1rem;outline:2px solid transparent;outline-offset:2px;transition:outline-color .2s}
.pk-pick button[aria-selected="true"] img{outline-color:var(--cp-forest)}
.pk-pick button:focus-visible img,.pk-ask:focus-visible i{outline-color:var(--cp-accent)}
.pk-ask i{display:grid;place-items:center;background:var(--cp-forest);color:var(--cp-cream);font-style:normal;font-size:1.7rem}
.pk-to{white-space:nowrap;text-decoration:none;padding:.5rem .8rem;font-size:12px}
.pk-to:after{content:" \\2192"}
.pk-cta{display:flex;align-items:center;justify-content:center;min-height:3rem;margin:1rem 0 .25rem;padding:.7rem 1.4rem;border-radius:999px;background:var(--cp-forest);color:var(--cp-cream);font-size:.92rem;font-weight:500;text-align:center;text-decoration:none}
.cp-peel-top{align-items:center!important;gap:.75rem!important}
.cp-peel-top h3{flex:1;min-width:0}
.pk-thumb{flex:none;width:3.25rem;height:3.25rem;border-radius:999px;object-fit:cover}
.cp-peel{scroll-margin-top:7rem;transition:box-shadow .3s}
.cp-peel.pk-on{box-shadow:inset 0 0 0 2px var(--cp-forest)}
@media(max-width:767px){.pk-thumb{width:2.75rem;height:2.75rem}.cp-peel-top h3{font-size:1.12rem}.cp-peel-top .cp-lvl{font-size:9px;padding:.25rem .5rem}}
@media(min-width:768px){.pk-pick{grid-template-columns:repeat(8,minmax(0,1fr));gap:1rem}.pk-pick .cp-tabnav button,.pk-ask{font-size:.85rem}.pk-cta{display:inline-flex;margin-right:1.25rem}}
`.trim();
const js = `(function(){var d=document;
d.addEventListener('click',function(e){
 var a=e.target.closest&&e.target.closest('.pk-to');
 if(a){var c=d.getElementById(a.getAttribute('href').slice(1));if(!c)return;e.preventDefault();
  var all=d.querySelector('#peels [data-f="all"]'),more=d.querySelector('#peels [data-showmore]');
  if(all)all.click();if(c.hidden&&more)more.click();
  d.querySelectorAll('.pk-on').forEach(function(x){x.classList.remove('pk-on')});c.classList.add('pk-on');
  var g=c.parentNode;g.scrollLeft+=c.getBoundingClientRect().left-g.getBoundingClientRect().left-16;
  c.scrollIntoView({block:'center',inline:'nearest'});return}
 var b=e.target.closest&&e.target.closest('.pk-cta');
 if(b)setTimeout(function(){d.querySelectorAll('#bk-dlg [name=regarding]').forEach(function(r){if(r.value===b.getAttribute('data-concern'))r.checked=true})},0);
});})();`;
$("#pk-css,#pk-js").remove();
$("#concerns").prepend(`<style id="pk-css">${css}</style>`).append(`<script id="pk-js">${js}</script>`);

const body = page.bodyHtml.slice(0, s) + $.html() + page.bodyHtml.slice(e);
if (body === page.bodyHtml) console.log("no change");
else { page.bodyHtml = body; fs.writeFileSync(file, JSON.stringify(page)); console.log("updated", page.path); }
