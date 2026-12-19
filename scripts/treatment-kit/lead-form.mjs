// Bottom-of-page lead form (Dec 2026). Self-contained (own <style>/<script>), so it works on kit pages and on
// article/marketing pages alike. Submits through site.js [data-booking-form] -> /api/booking/ -> /thank-you/.
// Every page gets its own form ID (lead-<slug>), sent as the lead's "source" so each lead can be traced to its page.
import * as cheerio from "cheerio";

const CLINICS = [["Trivandrum", "Trivandrum"], ["Karunagappalli", "Karunagappally"], ["Guruvayur", "Guruvayur"]];
const esc = (s) => String(s).replace(/&(?![a-z#0-9]+;)/gi, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/** "/chemical-peel-treatment/" -> "lead-chemical-peel-treatment" (stable, unique per page). */
export const formId = (path) => "lead-" + (decodeURIComponent(path).replace(/^\/|\/$/g, "").replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").toLowerCase() || "home");

const CSS = `.lf-wrap{margin:0 auto;max-width:80rem;padding:1rem 2rem}
.lf{display:grid;gap:2rem;padding:2.75rem 3rem;border-radius:2.35rem;background:linear-gradient(150deg,#3a4d39,#2d3c2d);color:#fdf7ef;box-shadow:0 24px 50px -32px rgba(45,60,45,.7)}
@media(min-width:960px){.lf{grid-template-columns:minmax(0,5fr) minmax(0,7fr);align-items:center;gap:3rem}}
.lf-eb{font-size:11px;font-weight:500;letter-spacing:.15em;text-transform:uppercase;color:#d9b48c}
.lf-t{margin-top:.5rem;font-size:2.1rem;line-height:1.15;color:#fdf7ef}
.lf-s{margin-top:.75rem;font-size:.95rem;line-height:1.65;color:rgba(253,247,239,.78)}
.lf-pts{margin-top:1.1rem;display:grid;gap:.45rem;list-style:none;padding:0;font-size:.85rem;color:rgba(253,247,239,.85)}
.lf-pts li{display:flex;gap:.5rem;align-items:center}.lf-pts li:before{content:"";flex:none;width:.45rem;height:.45rem;border-radius:999px;background:#d9b48c}
.lf-f{display:grid;gap:.85rem;position:relative}
.lf-row{display:grid;grid-template-columns:1fr 1fr;gap:.6rem}
.lf-row input{width:100%;min-width:0;padding:.85rem 1rem;border-radius:.85rem;border:1px solid rgba(253,247,239,.25);background:#fdf7ef;color:#2d3c2d;font-size:16px}
.lf-row input::placeholder{color:#7b756c}
.lf-q{border:0;margin:0;padding:0;min-width:0}
.lf-q legend{padding:0;margin-bottom:.45rem;font-size:.8rem;font-weight:500;color:rgba(253,247,239,.9)}
.lf-q legend small{font-weight:400;color:rgba(253,247,239,.6)}
.lf-chips{display:flex;flex-wrap:wrap;gap:.4rem}
.lf-chips label{position:relative;display:block}
.lf-chips input{position:absolute;opacity:0;inset:0;margin:0;cursor:pointer}
.lf-chips span{display:block;padding:.5rem .85rem;border-radius:999px;border:1px solid rgba(253,247,239,.3);font-size:.8rem;color:rgba(253,247,239,.92);white-space:nowrap}
.lf-loc{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.4rem}
.lf-loc span{text-align:center;padding:.55rem .2rem;overflow:hidden;text-overflow:ellipsis}
.lf-chips input:checked+span{background:#d9b48c;border-color:#d9b48c;color:#2d3c2d;font-weight:500}
.lf-chips input:focus-visible+span{outline:2px solid #d9b48c;outline-offset:2px}
.lf-btn{padding:.95rem 1rem;border-radius:999px;background:#fdf7ef;color:#3a4d39;font-size:.95rem;font-weight:500;cursor:pointer;transition:transform .15s}
.lf-btn:active{transform:scale(.98)}.lf-btn:disabled{opacity:.7}
.lf-n{font-size:.75rem;line-height:1.45;color:rgba(253,247,239,.62)}
.lf [data-booking-status]{color:#f3d9bd}
@media(max-width:767px){.lf-wrap{padding:0}.lf{border-radius:0;padding:1.6rem 1rem 1.5rem;gap:1.1rem}.lf-t{font-size:1.5rem}.lf-s{font-size:.85rem}.lf-pts{display:none}.lf-chips span{font-size:.78rem;padding:.48rem .75rem}.lf-loc span{font-size:.76rem}}`;

const JS = `(function(){document.querySelectorAll('[data-lf]').forEach(function(f){var b=f.querySelector('.lf-btn'),base=b.textContent;f.addEventListener('change',function(e){if(e.target.name!=='regarding')return;var v=e.target.value;b.textContent=v&&v!=='Not sure yet'?'Get a call back about '+v.toLowerCase():base;b.setAttribute('data-label',b.textContent)})})})();`;

/** The full lead section. concerns: treatment-specific chips (optional). */
export function leadForm({ path, treatment, concerns = [] }) {
  const id = formId(path);
  const chips = [...new Set(concerns.map((c) => c.replace(/\s+/g, " ").trim()).filter(Boolean))].slice(0, 7);
  const t = treatment && treatment !== "General enquiry" ? treatment : "";
  return `
 <section id="enquire" class="lf-wrap" data-lead-form="${id}">
 <style>${CSS}</style>
 <div class="lf">
 <div>
 <p class="lf-eb">Free call back</p>
 <p class="lf-t font-serif">${t ? `Talk to us about ${esc(t)}` : "Talk to a Facelit doctor"}</p>
 <p class="lf-s">Leave your name and number, tell us what you'd like help with, and our team will call you to answer your questions and book a time that suits you.</p>
 <ul class="lf-pts"><li>Doctor-led care at 3 clinics in Kerala</li><li>Honest advice on whether it suits you</li><li>We call you back, no spam</li></ul>
 </div>
 <form id="${id}" name="${id}" class="lf-f" action="#" method="post" data-booking-form data-lf data-booking-variant="appointment" data-booking-source="${id}">
 <input type="hidden" name="treatment" value="${esc(treatment || "General enquiry")}">
 <div class="lf-row">
 <label><span class="sr-only">Your name</span><input name="name" type="text" autocomplete="name" required aria-required="true" placeholder="Your name"></label>
 <label><span class="sr-only">Phone number</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" required aria-required="true" minlength="7" placeholder="Phone number"></label>
 </div>
 ${chips.length ? `<fieldset class="lf-q"><legend>What would you like help with? <small>(optional)</small></legend><div class="lf-chips">${[...chips, "Not sure yet"].map((c) => `<label><input type="radio" name="regarding" value="${esc(c)}"><span>${esc(c)}</span></label>`).join("")}</div></fieldset>` : ""}
 <fieldset class="lf-q"><legend>Preferred clinic</legend><div class="lf-chips lf-loc">${CLINICS.map(([v, l], i) => `<label><input type="radio" name="location" value="${v}"${i ? "" : " required"}><span>${l}</span></label>`).join("")}</div></fieldset>
 <button type="submit" class="lf-btn">Request a call back</button>
 <p class="lf-n">This doesn't confirm an appointment. We'll call you on this number.</p>
 </form>
 </div>
 <script>${JS}</script>
 </section>`;
}

/** Concern chips for a kit page: the plan finder's first question, else the first concern-style tab bar. */
export function kitConcerns($) {
  let c = $("[data-finder] .cp-fq").first().find("[data-c]").map((_, b) => $(b).text()).get();
  if (!c.length) for (const id of ["concerns", "match", "face-map", "body-map", "concern", "problem", "stages"]) {
    c = $(`#${id} [role=tab]`).map((_, b) => $(b).text()).get();
    if (c.length) break;
  }
  return c.map((x) => x.replace(/^\d+\s*[·.]\s*/, "").trim());
}

/** Remove any existing lead section and insert a fresh one after `$after` (a cheerio selection). */
export function placeLeadForm($, $root, $after, opts) {
  $root.find("section#enquire").each((_, el) => {
    const prev = el.prev; // drop the whitespace this function inserted before it, so reruns are byte-stable
    if (prev && prev.type === "text" && !prev.data.trim()) $(prev).remove();
    $(el).remove();
  });
  $after.after(leadForm(opts));
}

export { cheerio };
