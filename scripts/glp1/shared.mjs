// Shared pieces for the GLP-1 / semaglutide pages (/glp-1-weight-loss/, /semaglutide/, /semaglutide-weight-loss/).
import fs from "fs";
import { execFileSync } from "child_process";
import * as k from "../treatment-kit/kit.mjs";

export const A = "/wp-content/uploads/2026/08/";
export const IMG = {
  fit: [A + "obesity-weight-management-hero.webp", "Healthy, active Indian woman after medical weight loss", 1769, 1180],
  fruit: [A + "obesity-weight-management-hero-1.webp", "Indian woman with fruit and a water bottle, eating well on a weight loss programme", 1769, 1180],
  before: [A + "obesity-before-scaled-1.webp", "Indian woman at the start of a doctor-led weight loss programme", 1920, 2560],
  after: [A + "obesity-after-scaled-1.webp", "The same Indian woman after a doctor-led weight loss programme", 1920, 2560],
  waist: [A + "waight-loss-jpg-1.webp", "Loose jeans around a slimmer waist after weight loss", 1080, 1080],
  consult: [A + "about-hero.webp", "Facelit doctor explaining weight loss medicine options to a patient", 1151, 768],
  desk: [A + "contact-hero.webp", "Patient arriving for a review at the Facelit clinic", 1746, 1164],
};

/** Create the page file from the committed /weight-loss-injections/ page (same header and footer) if it doesn't exist yet. */
export function ensurePage(slug) {
  const file = `content/pages/${slug}.json`;
  if (!fs.existsSync(file)) {
    const base = JSON.parse(execFileSync("git", ["show", "HEAD:content/pages/weight-loss-injections.json"], { encoding: "utf8", maxBuffer: 1e8 }));
    const url = `https://facelit.in/${slug}/`;
    base.path = `/${slug}/`;
    base.bodyClass = base.bodyClass.replace(/\s*postid-\d+/, "");
    base.head.canonical = base.head.og.url = url;
    base.head.jsonld = [];
    fs.writeFileSync(file, JSON.stringify(base));
    // list it in content/index.json (kept sorted, "/" first)
    const idx = JSON.parse(fs.readFileSync("content/index.json", "utf8"));
    if (!idx.includes(base.path)) {
      const rest = [...idx.slice(1), base.path].sort();
      fs.writeFileSync("content/index.json", JSON.stringify(["/", ...rest], null, 1));
    }
  }
  return file;
}

/** Add extra JSON-LD objects to a built page (replacing any of the same @type). */
export function addJsonLd(file, objs) {
  const page = JSON.parse(fs.readFileSync(file, "utf8"));
  const types = objs.map((o) => o["@type"]);
  page.head.jsonld = page.head.jsonld.filter((j) => !types.includes(JSON.parse(j)["@type"]));
  objs.forEach((o) => page.head.jsonld.push(JSON.stringify({ "@context": "https://schema.org", ...o })));
  fs.writeFileSync(file, JSON.stringify(page));
}

const D = k.DOCTOR;
export const doctorCard = (lead) => `<div class="gl-doc"><img src="${D.img}" alt="${D.name}, ${D.qual}, Facelit" width="1143" height="1376" loading="lazy" decoding="async"><div><small>Prescribing doctor</small><b><a href="${D.url}">${D.name}</a>, ${D.qual}</b><p>${D.role}. Founder, ${D.org}.</p>${lead ? `<p class="gl-doc-l">${lead}</p>` : ""}</div></div>`;

export const PAGES = {
  glp: ["/glp-1-weight-loss/", "Guide", "GLP-1 weight loss treatment"],
  sema: ["/semaglutide/", "Medicine guide", "Semaglutide: Wegovy, Ozempic &amp; Rybelsus"],
  semawl: ["/semaglutide-weight-loss/", "Programme", "Semaglutide weight loss programme"],
  inj: ["/weight-loss-injections/", "Compare", "Weight loss injections: Mounjaro vs Wegovy"],
  mwm: ["/medical-weight-management/", "Programme", "Medical weight management"],
  nut: ["/nutrition-counselling/", "Support", "Nutrition counselling"],
  bca: ["/body-composition-analysis/", "Test", "Body composition analysis"],
  coach: ["/lifestyle-coaching/", "Support", "Lifestyle coaching"],
};
export const related = (keys) => k.links(keys.map((x) => PAGES[x]));

export const rxNote = `<p class="gl-rx"><b>Prescription only.</b> These are prescription medicines. Facelit prescribes them only after a doctor's assessment, and this page is information, not medical advice.</p>`;

// Eligibility checker (same rules as /weight-loss-injections/: Asian Indian BMI cut-offs).
export const elig = (label = "Could GLP-1 treatment be an option?") => `
<div class="wi-el" data-wiel>
 <div class="wi-in">
 <div class="wi-row2">
 <label>Height (cm)<input type="number" inputmode="numeric" min="120" max="220" placeholder="e.g. 160" data-h></label>
 <label>Weight (kg)<input type="number" inputmode="decimal" min="30" max="250" placeholder="e.g. 82" data-w></label>
 </div>
 <fieldset><legend>Do you have any of these?</legend>
 ${["Type 2 diabetes or prediabetes", "High blood pressure", "Fatty liver", "High cholesterol", "PCOS", "Sleep apnoea or joint pain"].map((c) => `<label><input type="checkbox" data-cond><span>${c}</span></label>`).join("")}
 </fieldset>
 <fieldset><legend>Do any of these apply?</legend>
 ${["Pregnant, breastfeeding or planning pregnancy", "Personal or family history of thyroid cancer (MTC/MEN2)", "Past pancreatitis"].map((c) => `<label><input type="checkbox" data-stop><span>${c}</span></label>`).join("")}
 </fieldset>
 </div>
 <div class="wi-out" aria-live="polite">
 <small>${label}</small>
 <b data-res>Enter your details</b>
 <div class="wi-bmi"><span>BMI</span><strong data-bmi>&#8212;</strong></div>
 <p data-msg>Fill in your height and weight, and tick anything that applies.</p>
 <p class="wi-fine">A general guide using Indian BMI cut-offs, not a prescription. Only a doctor can decide if these medicines are right and safe for you.</p>
 <a href="/appointment/" class="btn-3d-forest btn-press inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium">Book a doctor consultation</a>
 </div>
</div>`;
export const eligJs = `var e=document.querySelector('[data-wiel]');if(e){var R=e.querySelector('[data-res]'),B=e.querySelector('[data-bmi]'),M=e.querySelector('[data-msg]');
function upd(){var h=parseFloat(e.querySelector('[data-h]').value)/100,w=parseFloat(e.querySelector('[data-w]').value),c=e.querySelectorAll('[data-cond]:checked').length,s=e.querySelectorAll('[data-stop]:checked').length;
var bmi=(h>1&&w>20)?w/(h*h):NaN;B.textContent=isNaN(bmi)?'\\u2014':bmi.toFixed(1);
if(s){R.textContent='Not suitable right now';M.textContent='Something you ticked means these medicines are usually not safe for you. Our doctors can suggest other ways to manage your weight.';return}
if(isNaN(bmi)){R.textContent='Enter your details';M.textContent='Fill in your height and weight, and tick anything that applies.';return}
if(bmi>=27.5||(bmi>=25&&c)){R.textContent='Possibly suitable';M.textContent='Your numbers suggest a GLP-1 medicine could be worth discussing as part of a medical weight plan. A doctor will check your health and blood tests first.'}
else if(bmi>=23&&c){R.textContent='Worth a doctor\\'s opinion';M.textContent='You\\'re in the overweight range for Indian adults and have a weight-related condition. A doctor can tell you whether medicine or lifestyle changes are the better first step.'}
else if(bmi>=23){R.textContent='Lifestyle first';M.textContent='Medicine usually isn\\'t the first step at your weight. Nutrition, activity and coaching often work well, and our team can guide you.'}
else{R.textContent='Not usually needed';M.textContent='Your BMI is in the healthy range for Indian adults, so GLP-1 medicines usually aren\\'t recommended.'}}
e.addEventListener('input',upd);e.addEventListener('change',upd);}`;

export const css = `<style>
.wi-el{display:grid;gap:1.25rem;margin-top:1.5rem}.wi-el>*{min-width:0}@media(min-width:900px){.wi-el{grid-template-columns:minmax(0,1.2fr) minmax(0,.8fr);align-items:start}}
.wi-in{display:grid;gap:1rem}
.wi-row2{display:grid;grid-template-columns:1fr 1fr;gap:.75rem}
.wi-row2 label{display:grid;gap:.4rem;font:500 .9rem Onest,sans-serif;color:#2d3c2d}
.wi-row2 input,.gl-calc input{width:100%;padding:.8rem 1rem;border:1px solid rgba(58,77,57,.2);border-radius:.9rem;background:#fff;font-size:1rem;color:#2d3c2d}
.wi-in fieldset{border:0;padding:0;margin:0;display:flex;flex-wrap:wrap;gap:.45rem}
.wi-in legend{font:500 .9rem Onest,sans-serif;color:#2d3c2d;margin-bottom:.5rem;width:100%}
.wi-in fieldset label{cursor:pointer}.wi-in fieldset input{position:absolute;opacity:0;pointer-events:none}
.wi-in fieldset span{display:inline-block;padding:.5rem .9rem;border-radius:999px;border:1px solid rgba(58,77,57,.18);font-size:.86rem;background:#fff;color:#2d3c2d}
.wi-in fieldset input:checked+span{background:#3a4d39;color:#fdf7ef;border-color:#3a4d39}
.wi-in fieldset input[data-stop]:checked+span{background:#986a3e;border-color:#986a3e}
.wi-in fieldset input:focus-visible+span{outline:2px solid #3a4d39;outline-offset:2px}
.wi-out{background:linear-gradient(160deg,#3a4d39,#2d3c2d);color:#fdf7ef;border-radius:1.25rem;padding:1.4rem}
@media(min-width:900px){.wi-out{position:sticky;top:7rem}}
.wi-out small{display:block;font-size:.7rem;letter-spacing:.14em;text-transform:uppercase;opacity:.7}
.wi-out b{display:block;font-size:1.5rem;margin:.35rem 0 .75rem;font-weight:500;line-height:1.25}
.wi-bmi{background:rgba(253,247,239,.1);border-radius:.8rem;padding:.6rem .8rem;margin-bottom:.9rem;display:flex;justify-content:space-between;align-items:center}
.wi-bmi span{font-size:.72rem;opacity:.7;letter-spacing:.08em;text-transform:uppercase}.wi-bmi strong{font-size:1.3rem;font-weight:500}
.wi-out p{font-size:.92rem;opacity:.92;margin:0 0 .75rem;line-height:1.5}.wi-out .wi-fine{font-size:.78rem;opacity:.7}
.wi-out .btn-3d-forest{background:#fdf7ef;color:#2d3c2d}
.gl-rx{margin:1.25rem 0 0;padding:.8rem 1rem;border-radius:.9rem;background:#f3efe4;font-size:.86rem;line-height:1.5;color:#5c574f}.gl-rx b{color:#2d3c2d}
.gl-doc{display:grid;grid-template-columns:5.5rem minmax(0,1fr);gap:1rem;align-items:start;margin-top:1.5rem;padding:.9rem;border-radius:1.25rem;background:#fff;border:1px solid rgba(58,77,57,.12)}
@media(min-width:640px){.gl-doc{grid-template-columns:8rem minmax(0,1fr);gap:1.25rem;padding:1rem}}
.gl-doc img{width:100%;aspect-ratio:5/6;object-fit:cover;object-position:top;border-radius:.9rem;margin:0}
.gl-doc small{font:600 .62rem Onest,sans-serif;letter-spacing:.13em;text-transform:uppercase;color:#986a3e}.gl-doc b{display:block;margin:.25rem 0;font:600 1.05rem Onest,sans-serif;color:#2d3c2d}.gl-doc p{margin:0;font-size:.88rem;line-height:1.55;color:#5c574f}.gl-doc .gl-doc-l{margin-top:.5rem;color:#2d3c2d}
.gl-cards{display:grid;gap:.9rem;margin-top:1.5rem}@media(min-width:760px){.gl-cards{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(min-width:1100px){.gl-cards--4{grid-template-columns:repeat(4,minmax(0,1fr))}.gl-cards--3{grid-template-columns:repeat(3,minmax(0,1fr))}}
.gl-card{display:flex;flex-direction:column;gap:.45rem;padding:1.2rem;border-radius:1.2rem;background:#fff;border:1px solid rgba(58,77,57,.12)}
.gl-card small{font:600 .62rem Onest,sans-serif;letter-spacing:.13em;text-transform:uppercase;color:#986a3e}
.gl-card h3{margin:0;font-size:1.3rem;line-height:1.2;color:#2d3c2d}.gl-card p{margin:0;font-size:.9rem;line-height:1.55;color:#5c574f}
.gl-card dl{margin:.3rem 0 0;display:grid;gap:.35rem;padding-top:.6rem;border-top:1px dashed rgba(58,77,57,.15)}.gl-card dl div{display:grid;grid-template-columns:6.5rem minmax(0,1fr);gap:.5rem;font-size:.84rem}.gl-card dt{color:#986a3e;font-weight:600}.gl-card dd{margin:0;color:#2d3c2d}
.gl-card .gl-badge{align-self:flex-start;padding:.2rem .6rem;border-radius:999px;background:#3a4d39;color:#fdf7ef;font:500 .72rem Onest,sans-serif}
.gl-card .gl-badge--alt{background:#efe7da;color:#7a5530}
.gl-how{display:grid;gap:.75rem;margin-top:1.5rem}@media(min-width:760px){.gl-how{grid-template-columns:repeat(3,minmax(0,1fr))}}
.gl-how div{background:#fff;border:1px solid rgba(58,77,57,.12);border-radius:1.1rem;padding:1.1rem}
.gl-how b{display:inline-grid;place-items:center;width:42px;height:42px;border-radius:50%;background:#3a4d39;color:#fdf7ef;font:600 .95rem Onest,sans-serif;margin-bottom:.6rem}
.gl-how h3{margin:0 0 .3rem;font-size:1.2rem;color:#2d3c2d}.gl-how p{margin:0;font-size:.92rem;line-height:1.5;color:#5c574f}
.gl-pick{display:flex;flex-wrap:wrap;gap:.45rem;margin:1.5rem 0 1rem}
.gl-pick button{padding:.55rem .9rem;border-radius:999px;border:1px solid rgba(58,77,57,.18);background:#fff;color:#2d3c2d;font:500 .86rem Onest,sans-serif;cursor:pointer}
.gl-pick button[aria-pressed=true]{background:#3a4d39;border-color:#3a4d39;color:#fdf7ef}
.gl-ans{padding:1.3rem 1.2rem;border-radius:1.25rem;background:#fff;border:1px solid rgba(58,77,57,.14)}
.gl-ans h3{margin:0 0 .5rem;font-size:1.45rem;color:#2d3c2d}.gl-ans p{margin:0 0 .6rem;font-size:.94rem;line-height:1.6;color:#5c574f}
.gl-ans .gl-help{margin-top:.8rem;padding:.8rem 1rem;border-radius:.9rem;background:#f3efe4;color:#2d3c2d}
.gl-ans a{color:#3a4d39;font-weight:500}
@media(max-width:640px){.gl-pick{display:grid;grid-template-columns:1fr 1fr}.gl-pick button{border-radius:.8rem;text-align:left;font-size:.82rem;line-height:1.25}}
@media(min-width:1100px){.gl-cards--4 .gl-card dl div{grid-template-columns:1fr;gap:.1rem}}
</style>`;
