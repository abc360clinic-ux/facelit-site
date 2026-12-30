// Bottom-of-page lead form (Dec 2026). Self-contained (own <style>/<script>), so it works on kit pages and on
// article/marketing pages alike. Submits through site.js [data-booking-form] -> /api/booking/ -> /thank-you/.
// Every page gets its own form ID (lead-<slug>), sent as the lead's "source" so each lead can be traced to its page.
import * as cheerio from "cheerio";

const CLINICS = [["Trivandrum", "Trivandrum"], ["Karunagappalli", "Karunagappally"], ["Guruvayur", "Guruvayur"]];
/** On a clinic's own location page that clinic is preselected in the form and the booking pop-up. */
const HERE = { "/locations/trivandrum/": "Trivandrum", "/locations/karunagappalli/": "Karunagappalli", "/locations/guruvayur/": "Guruvayur" };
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

/** "/chemical-peel-treatment/" -> "book-chemical-peel-treatment": the booking pop-up's own form ID. */
export const bookId = (path) => formId(path).replace(/^lead-/, "book-");

const BK_CSS = `html:has(.bk[open]){overflow:hidden}
.bk{border:0;padding:0;margin:auto;width:min(31rem,calc(100% - 2rem));max-height:calc(100dvh - 2rem);border-radius:1.6rem;background:#fdf7ef;color:#1c1a17;box-shadow:0 30px 80px -30px rgba(28,26,23,.55);overflow:auto;overscroll-behavior:contain}
.bk::backdrop{background:rgba(28,26,23,.5);backdrop-filter:blur(3px)}
.bk[open]{animation:bkIn .25s ease}
@keyframes bkIn{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@media(max-width:767px){.bk{width:100%;max-width:100%;margin:auto 0 0;border-radius:1.4rem 1.4rem 0 0;max-height:92dvh}}
@media(prefers-reduced-motion:reduce){.bk[open]{animation:none}}
.bk-in{padding:1.4rem 1.4rem 1.25rem}
@media(min-width:640px){.bk-in{padding:1.75rem 1.9rem 1.6rem}}
.bk-top{display:flex;justify-content:space-between;align-items:flex-start;gap:1rem}
.bk-eb{font-size:10.5px;font-weight:500;letter-spacing:.15em;text-transform:uppercase;color:#986a3e}
.bk-t{margin-top:.3rem;font-size:1.5rem;line-height:1.2;color:#3a4d39}
.bk-x{flex:none;display:inline-flex;align-items:center;justify-content:center;width:2.25rem;height:2.25rem;border-radius:999px;border:1px solid rgba(58,77,57,.2);background:#fff;color:#3a4d39;cursor:pointer}
.bk-x svg{width:1rem;height:1rem}
.bk-pick{display:inline-block;margin-top:.6rem;padding:.3rem .7rem;border-radius:999px;background:rgba(152,106,62,.12);color:#986a3e;font-size:.78rem;font-weight:500}
.bk-pick[hidden]{display:none}
.bk-bar{display:flex;gap:.4rem;margin:1.15rem 0 1.1rem;padding:0;list-style:none}
.bk-bar li{flex:1;font-size:10.5px;letter-spacing:.05em;color:#8a847b}
.bk-bar li:before{content:"";display:block;height:4px;border-radius:4px;margin-bottom:.4rem;background:rgba(58,77,57,.13);transition:background .2s}
.bk-bar li.on{color:#3a4d39;font-weight:500}.bk-bar li.on:before,.bk-bar li.done:before{background:#3a4d39}
.bk-step[hidden]{display:none}
.bk-q{border:0;margin:0 0 1rem;padding:0;min-width:0}
.bk-q legend{padding:0;margin-bottom:.55rem;font-size:.92rem;font-weight:500;color:#2d3c2d}
.bk-chips{display:flex;flex-wrap:wrap;gap:.45rem}
.bk-chips label{position:relative;display:block}
.bk-chips input{position:absolute;opacity:0;inset:0;margin:0;cursor:pointer}
.bk-chips span{display:block;padding:.55rem .9rem;border-radius:999px;border:1px solid rgba(58,77,57,.22);background:#fff;font-size:.84rem;color:#3a4d39;white-space:nowrap}
.bk-chips input:checked+span{background:#3a4d39;border-color:#3a4d39;color:#fdf7ef}
.bk-chips input:focus-visible+span{outline:2px solid #986a3e;outline-offset:2px}
.bk-loc{display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}
.bk-loc span{text-align:center;padding:.6rem .2rem;overflow:hidden;text-overflow:ellipsis}
.bk-f label.bk-l{display:block;margin-bottom:.8rem;font-size:.85rem;font-weight:500;color:#2d3c2d}
.bk-f label.bk-l input{display:block;width:100%;margin-top:.35rem;padding:.85rem 1rem;border-radius:.85rem;border:1px solid rgba(58,77,57,.25);background:#fff;color:#1c1a17;font-size:16px;font-weight:400}
.bk-f label.bk-l input:focus{outline:2px solid #3a4d39;outline-offset:1px}
.bk-err{min-height:1.1rem;margin:.1rem 0 .5rem;font-size:.8rem;color:#a4442c}
.bk-nav{display:flex;gap:.6rem;align-items:center}
.bk-back{padding:.9rem 1.1rem;border-radius:999px;border:1px solid rgba(58,77,57,.22);background:transparent;color:#3a4d39;font-size:.9rem;cursor:pointer}
.bk-back[hidden]{display:none}
.bk-go{flex:1;padding:.95rem 1rem;border-radius:999px;border:0;background:#3a4d39;color:#fdf7ef;font-size:.95rem;font-weight:500;cursor:pointer}
.bk-go:disabled{opacity:.7}
.bk-n{margin-top:.8rem;font-size:.75rem;line-height:1.45;color:#6b655c}
.bk [data-booking-status]{color:#a4442c}`;

const BK_JS = `(function(){
var d=document,dlg=d.getElementById('bk-dlg');if(!dlg||typeof dlg.showModal!=='function')return;
var f=dlg.querySelector('form'),steps=[].slice.call(f.querySelectorAll('.bk-step')),bar=[].slice.call(dlg.querySelectorAll('.bk-bar li')),i=0,err=f.querySelector('.bk-err'),pick=dlg.querySelector('.bk-pick'),back=f.querySelector('.bk-back'),go=f.querySelector('.bk-go'),goLabel=go.textContent;
function val(n){var x=f.querySelector('[name="'+n+'"]:checked');return x?x.value:''}
function show(n){i=n;steps.forEach(function(s,k){s.hidden=k!==n});bar.forEach(function(b,k){b.className=k<n?'done':k===n?'on':''});back.hidden=n===0;go.textContent=n===steps.length-1?goLabel:'Next';err.textContent='';var x=steps[n].querySelector('input:checked,input:not([type=radio]),input');if(x&&n)x.focus({preventScroll:true})}
function days(){var w=dlg.querySelector('.bk-days');if(w.childElementCount)return;var t=new Date();for(var k=1;k<=6;k++){var x=new Date(t.getFullYear(),t.getMonth(),t.getDate()+k),v=k===1?'Tomorrow':x.toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short'});w.insertAdjacentHTML('beforeend','<label><input type="radio" name="bk-day" value="'+v+'"><span>'+v+'</span></label>')}w.insertAdjacentHTML('beforeend','<label><input type="radio" name="bk-day" value="Any day"><span>Any day</span></label>')}
function clean(s){return String(s||'').replace(/\\s+/g,' ').trim()}
function open(a){
 f.reset();days();
 var item='',card=a.closest('.cp-peel,.cp-fcard,article:not(.blog-prose):not(.ba-prose)'),h=card&&card.querySelector('h3,h2');
 if(h&&!a.closest('.cp-fcard'))item=clean(h.textContent);
 var fc=a.closest('[data-finder]'),chip=fc&&fc.querySelector('[data-c][aria-pressed="true"]');
 if(chip){var c=clean(chip.textContent);[].forEach.call(f.querySelectorAll('[name=regarding]'),function(r){if(r.value===c)r.checked=true});item=clean(h&&h.textContent)}
 pick.hidden=!item;pick.textContent=item;
 var sec=a.closest('section'),st=sec&&(sec.id||clean((sec.querySelector('h2')||{}).textContent).slice(0,60));
 f.querySelector('[name=message]').value='Booked via pop-up: "'+clean(a.textContent)+'"'+(st?' (section: '+st+')':'')+(item?' | Interested in: '+item:'');
 show(0);dlg.showModal();
 try{(window.dataLayer=window.dataLayer||[]).push({event:'booking_popup_open',form_id:f.id,button_text:clean(a.textContent)})}catch(_){}
}
d.addEventListener('click',function(e){
 var a=e.target.closest&&e.target.closest('a[href]');
 if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||dlg.contains(a))return;
 var u;try{u=new URL(a.getAttribute('href'),location.href)}catch(_){return}
 if(u.origin!==location.origin||u.pathname.replace(/\\/?$/,'/')!=='/appointment/')return;
 e.preventDefault();open(a);
});
dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close()});
dlg.querySelector('.bk-x').addEventListener('click',function(){dlg.close()});
back.addEventListener('click',function(){if(i)show(i-1)});
f.addEventListener('change',function(){err.textContent=''});f.addEventListener('input',function(){err.textContent=''});
function digits(){return f.querySelector('[name=phone]').value.replace(/\\D/g,'')}
f.addEventListener('submit',function(e){
 if(i<steps.length-1){
  e.preventDefault();e.stopImmediatePropagation();
  if(i===1&&!val('location')){err.textContent='Please choose a clinic.';return}
  if(i===1){var dy=val('bk-day'),tm=val('bk-time');f.querySelector('[name=timing]').value=[dy,tm].filter(Boolean).join(', ')}
  show(i+1);return;
 }
 var nm=clean(f.querySelector('[name=name]').value);
 if(nm.length<2||!/[a-z]/i.test(nm)){e.preventDefault();e.stopImmediatePropagation();err.textContent='Please enter your name.';f.querySelector('[name=name]').focus();return}
 if(digits().length<10||digits().length>13){e.preventDefault();e.stopImmediatePropagation();err.textContent='Please enter a valid phone number.';f.querySelector('[name=phone]').focus();return}
 err.textContent='';
},true);
})();`;

const xIcon = `<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.5 3.5 12.5 12.5M12.5 3.5 3.5 12.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`;

/** Booking pop-up: every "Book" link to /appointment/ on the page opens this instead (falls back to the link without JS). */
export function bookingDialog({ path, treatment, concerns = [] }) {
  const id = bookId(path);
  const chips = [...new Set(concerns.map((c) => c.replace(/\s+/g, " ").trim()).filter(Boolean))].slice(0, 7);
  const t = treatment && treatment !== "General enquiry" ? treatment : "";
  return `
 <dialog id="bk-dlg" class="bk" aria-labelledby="bk-title">
 <style>${BK_CSS}</style>
 <div class="bk-in">
 <div class="bk-top"><div><p class="bk-eb">Book a consultation</p><p id="bk-title" class="bk-t font-serif">${t ? `Book your ${esc(t)} visit` : "Book your visit"}</p><span class="bk-pick" hidden></span></div><button type="button" class="bk-x" aria-label="Close">${xIcon}</button></div>
 <ol class="bk-bar" aria-hidden="true"><li class="on">Your concern</li><li>Clinic &amp; time</li><li>Your details</li></ol>
 <form id="${id}" name="${id}" class="bk-f" action="#" method="post" novalidate data-booking-form data-booking-variant="appointment" data-booking-source="${id}">
 <input type="hidden" name="treatment" value="${esc(treatment || "General enquiry")}">
 <input type="hidden" name="message" value="">
 <input type="hidden" name="timing" value="">
 <div class="bk-step">
 <fieldset class="bk-q"><legend>What would you like help with?</legend><div class="bk-chips">${[...(chips.length ? chips : ["Skin", "Hair", "Anti-ageing", "Body & weight"]), "Not sure yet"].map((c) => `<label><input type="radio" name="regarding" value="${esc(c)}"><span>${esc(c)}</span></label>`).join("")}</div></fieldset>
 </div>
 <div class="bk-step" hidden>
 <fieldset class="bk-q"><legend>Which clinic suits you?</legend><div class="bk-chips bk-loc">${CLINICS.map(([v, l]) => `<label><input type="radio" name="location" value="${v}"${HERE[path] === v ? " checked" : ""}><span>${l}</span></label>`).join("")}</div></fieldset>
 <fieldset class="bk-q"><legend>Preferred day</legend><div class="bk-chips bk-days"></div></fieldset>
 <fieldset class="bk-q"><legend>Preferred time</legend><div class="bk-chips">${["Morning", "Afternoon", "Evening"].map((v) => `<label><input type="radio" name="bk-time" value="${v}"><span>${v}</span></label>`).join("")}</div></fieldset>
 </div>
 <div class="bk-step" hidden>
 <label class="bk-l">Your name<input name="name" type="text" autocomplete="name" placeholder="Full name"></label>
 <label class="bk-l">Phone number<input name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="10-digit mobile number"></label>
 </div>
 <p class="bk-err" role="alert"></p>
 <div class="bk-nav"><button type="button" class="bk-back" hidden>Back</button><button type="submit" class="bk-go">Request my appointment</button></div>
 <p class="bk-n">Our team will call you to confirm the time. This request doesn't confirm an appointment on its own.</p>
 </form>
 </div>
 <script>${BK_JS}</script>
 </dialog>`;
}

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
 <fieldset class="lf-q"><legend>Preferred clinic</legend><div class="lf-chips lf-loc">${CLINICS.map(([v, l], i) => `<label><input type="radio" name="location" value="${v}"${i ? "" : " required"}${HERE[path] === v ? " checked" : ""}><span>${l}</span></label>`).join("")}</div></fieldset>
 <button type="submit" class="lf-btn">Request a call back</button>
 <p class="lf-n">This doesn't confirm an appointment. We'll call you on this number.</p>
 </form>
 </div>
 <script>${JS}</script>
 ${bookingDialog({ path, treatment, concerns })}
 </section>`;
}

/** Concern chips for a kit page: the plan finder's first question, else the first concern-style tab bar. */
export function kitConcerns($) {
  let c = $("[data-finder] .cp-fq").first().find("[data-c]").map((_, b) => $(b).text()).get();
  if (!c.length) for (const id of ["concerns", "match", "face-map", "body-map", "concern", "problem", "stages"]) {
    c = $(`#${id} [role=tab]`).map((_, b) => $(b).attr("data-full") || $(b).text()).get();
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
