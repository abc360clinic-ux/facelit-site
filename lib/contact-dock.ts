// Floating Call + WhatsApp buttons on every page. Either one opens a popup where the visitor picks a clinic and
// leaves a name and number; the lead goes to /api/call-go or /api/whatsapp-go (sheet + email), then the phone dialer
// or WhatsApp opens for that clinic. Numbers come from CLINICS, so they always match the rest of the site.
// addClinicWhatsApp() also puts a WhatsApp link beside every clinic phone number in the page content.
import { AD_PAGE, CLINICS } from "./clinics";

// `value` is what the booking forms send as `location`, so leads read the same in the sheet and emails.
const META = {
  trivandrum: { value: "Trivandrum", label: "Trivandrum", area: "Jawahar Nagar, Kowdiar", match: /trivandrum|thiruvananthapuram|kowdiar/ },
  karunagappalli: { value: "Karunagappalli", label: "Karunagappally", area: "GG Plaza, Lalaji Junction", match: /karunagappal/ },
  guruvayur: { value: "Guruvayur", label: "Guruvayur", area: "MVK Jahas Arcade, Pancharamukku", match: /guruvayur/ },
} as const;
const clinics = CLINICS.map((c) => ({ ...META[c.slug], num: c.phone.replace(/\D+/g, "") }));

/** Location value -> number (digits only); site.js uses it so form Call/WhatsApp buttons follow the chosen clinic. */
export const clinicNumbers: Record<string, string> = Object.fromEntries(clinics.map((c) => [c.value, c.num]));

// One WhatsApp message per clinic. {who} and {for} are filled with the visitor's name and treatment when known.
const TREAT: Record<string, string> = { Skin: "skin treatment", Hair: "hair treatment", Laser: "laser treatment", Wellness: "body and weight care" };
const template = (c: (typeof clinics)[number]) =>
  `Hi Facelit ${c.label}! {who}I'd like to book a consultation{for} at your ${c.label} clinic (${c.area}). Could you please share the available slots?`;
const fill = (t: string, name = "", treatment = "") =>
  t.replace("{who}", () => (name ? `I'm ${name} and I found you on facelit.in. ` : "I found you on facelit.in. "))
    .replace("{for}", () => (treatment && treatment !== "General enquiry" ? ` for ${TREAT[treatment] ?? treatment}` : ""));

/** Pre-filled WhatsApp text for a clinic (by location value, e.g. "Karunagappalli"), or null for an unknown location. */
export function whatsappText(location: string, name = "", treatment = ""): string | null {
  const c = clinics.find((x) => x.value === location);
  return c ? fill(template(c), name, treatment) : null;
}
const waUrl = (c: (typeof clinics)[number]) => `https://wa.me/${c.num}?text=${encodeURIComponent(fill(template(c)))}`;
const attr = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const PHONE = '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z"/>';
const icon = (d: string) => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICON_CALL = icon(PHONE);
const ICON_WA = icon('<path d="M3.5 20.5l1.3-4.2A8.6 8.6 0 1 1 8 19.3Z"/><path d="M9.2 8.6c.2-.4.5-.5.8-.5h.4c.2 0 .3.1.4.3l.7 1.6c.1.2 0 .4-.1.6l-.5.6c-.1.1-.1.3 0 .5.6 1.1 1.4 1.9 2.5 2.5.2.1.4.1.5 0l.6-.6c.2-.2.4-.2.6-.1l1.6.7c.2.1.3.2.3.4v.4c0 .3-.2.7-.5.9-.6.4-1.3.5-2 .3-2.2-.7-4-2.4-4.8-4.6-.3-.9-.2-1.6.4-2.4Z" fill="currentColor" stroke="none"/>');
const ICON_PIN = icon('<path d="M12 21.7 5.5 11.8A6.5 6.5 0 1 1 18.5 11.8Z"/><circle cx="12" cy="10.5" r="2"/>');

const CSS = `
.fx-dock{position:fixed;z-index:45;left:.75rem;right:.75rem;bottom:calc(.75rem + env(safe-area-inset-bottom));display:grid;grid-template-columns:1fr 1fr;gap:.5rem;transition:transform .25s ease,opacity .25s ease}
.fx-dock.is-hidden{transform:translateY(140%);opacity:0;pointer-events:none}
.fx-btn{display:inline-flex;align-items:center;justify-content:center;gap:.5rem;height:3rem;border:0;border-radius:999px;font:500 .95rem/1 var(--font-sans),system-ui,sans-serif;color:#fff;cursor:pointer;box-shadow:0 10px 28px -10px rgba(20,28,20,.55);-webkit-tap-highlight-color:transparent}
.fx-btn--call{background:#3a4d39}.fx-btn--wa{background:#167a43}
.fx-btn:focus-visible{outline:2px solid #986a3e;outline-offset:3px}
@media (max-width:767px){body{padding-bottom:calc(4.5rem + env(safe-area-inset-bottom))}}
@media (min-width:768px){
.fx-dock{left:auto;right:1.5rem;bottom:1.5rem;display:flex;flex-direction:column;gap:.75rem}
.fx-btn{position:relative;width:3.5rem;height:3.5rem;padding:0;transition:transform .2s ease}
.fx-btn:hover{transform:translateY(-2px)}.fx-btn svg{width:24px;height:24px}
.fx-btn span{position:absolute;right:calc(100% + .7rem);top:50%;transform:translate(.4rem,-50%);white-space:nowrap;background:#1c1a17;color:#fdf7ef;font-size:.8rem;padding:.45rem .7rem;border-radius:.6rem;opacity:0;pointer-events:none;transition:opacity .2s,transform .2s}
.fx-btn:hover span,.fx-btn:focus-visible span{opacity:1;transform:translate(0,-50%)}}
.fx-dlg{margin:auto;border:0;padding:0;width:min(94vw,30rem);max-height:92dvh;border-radius:1.5rem;background:#fffdf9;color:#1c1a17;box-shadow:0 30px 80px -20px rgba(0,0,0,.45);font-family:var(--font-sans),system-ui,sans-serif}
.fx-dlg::backdrop{background:rgba(30,38,30,.5);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px)}
.fx-dlg[open]{animation:fx-in .25s ease}
@keyframes fx-in{from{opacity:0;transform:translateY(1.5rem)}}
@media (max-width:639px){.fx-dlg{width:100%;max-width:100%;margin:auto 0 0;border-radius:1.5rem 1.5rem 0 0}}
@media (prefers-reduced-motion:reduce){.fx-dlg[open]{animation:none}.fx-dock,.fx-btn{transition:none}}
.fx-in{padding:1.1rem 1.25rem calc(1.25rem + env(safe-area-inset-bottom));overflow:auto;max-height:92dvh;box-sizing:border-box}
@media (min-width:640px){.fx-in{padding:1.5rem 1.75rem 1.75rem}}
.fx-top{display:flex;align-items:center;justify-content:space-between;gap:1rem}
.fx-seg{display:inline-flex;padding:.25rem;border-radius:999px;background:#f2e7d9}
.fx-seg button{display:inline-flex;align-items:center;gap:.4rem;border:0;background:none;padding:.5rem .9rem;border-radius:999px;font-family:inherit;font-size:.85rem;font-weight:500;line-height:1;color:#5c574f;cursor:pointer}
.fx-seg button svg{width:16px;height:16px}
.fx-seg button[aria-pressed=true]{background:#fff;color:#2d3c2d;box-shadow:0 2px 8px -3px rgba(0,0,0,.25)}
.fx-dlg[data-mode=whatsapp] .fx-seg button[aria-pressed=true]{color:#167a43}
.fx-x{width:2.5rem;height:2.5rem;border:0;border-radius:999px;background:#f2e7d9;color:#2d3c2d;cursor:pointer;display:grid;place-items:center;flex:none}
.fx-title{margin:1.1rem 0 .35rem;font:400 1.6rem/1.15 var(--font-serif),Georgia,serif;color:#2d3c2d}
.fx-sub{margin:0 0 1rem;font-size:.92rem;line-height:1.55;color:#5c574f}
.fx-set{border:0;margin:0 0 1rem;padding:0;min-width:0}
.fx-set legend{padding:0;margin-bottom:.5rem;font-size:.8rem;font-weight:600;letter-spacing:.04em;text-transform:uppercase;color:#3a4d39}
.fx-set legend span{font-weight:400;text-transform:none;letter-spacing:0;color:#8a8379}
.fx-locs{display:grid;gap:.5rem}
.fx-loc{position:relative;display:flex;align-items:center;gap:.75rem;padding:.7rem .9rem;border:1.5px solid #e6dccf;border-radius:1rem;background:#fff;cursor:pointer;transition:border-color .15s,background .15s}
.fx-loc input,.fx-chip input{position:absolute;opacity:0;width:1px;height:1px}
.fx-loc .fx-pin{display:grid;place-items:center;width:2.25rem;height:2.25rem;border-radius:999px;background:#f2e7d9;color:#3a4d39;flex:none}
.fx-loc b{display:block;font-size:.98rem;font-weight:600;color:#1c1a17}
.fx-loc small{display:block;margin-top:.1rem;font-size:.8rem;color:#6f6a62}
.fx-loc .fx-tick{margin-left:auto;width:1.25rem;height:1.25rem;border-radius:999px;border:1.5px solid #cfc3b3;flex:none}
.fx-loc:has(input:checked){border-color:#3a4d39;background:#f6f8f3}
.fx-loc:has(input:checked) .fx-tick{border:6px solid #3a4d39}
.fx-loc:has(input:focus-visible),.fx-chip:has(input:focus-visible){outline:2px solid #986a3e;outline-offset:2px}
.fx-row{display:grid;gap:.6rem;margin-bottom:1rem}
@media (min-width:420px){.fx-row{grid-template-columns:1fr 1fr}}
.fx-row label{display:block;font-size:.8rem;font-weight:600;color:#3a4d39;margin-bottom:.3rem}
.fx-row input{width:100%;box-sizing:border-box;height:3rem;padding:0 1rem;border:1.5px solid #e6dccf;border-radius:.9rem;background:#fff;font-family:inherit;font-size:16px;color:#1c1a17;outline:none}
.fx-row input:focus{border-color:#3a4d39}
.fx-row input[aria-invalid=true]{border-color:#b4442c}
.fx-chips{display:flex;flex-wrap:wrap;gap:.45rem}
.fx-chip{position:relative;cursor:pointer}
.fx-chip span{display:inline-block;padding:.5rem .95rem;border:1.5px solid #e6dccf;border-radius:999px;background:#fff;font-size:.88rem;color:#3d433b}
.fx-chip input:checked+span{border-color:#3a4d39;background:#3a4d39;color:#fff}
.fx-go{display:flex;align-items:center;justify-content:center;gap:.55rem;width:100%;height:3.25rem;border:0;border-radius:999px;background:#3a4d39;color:#fff;font-family:inherit;font-size:1rem;font-weight:500;cursor:pointer}
.fx-dlg[data-mode=whatsapp] .fx-go{background:#167a43}
.fx-go:focus-visible{outline:2px solid #986a3e;outline-offset:3px}
.fx-note{margin:.7rem 0 0;font-size:.76rem;line-height:1.5;color:#8a8379;text-align:center}
.fx-status{margin:.75rem 0 0;font-size:.88rem;line-height:1.5;color:#2d3c2d;text-align:center}
.fx-status:empty{display:none}
.fx-status.is-error{color:#b4442c}
.fx-status a{color:inherit;font-weight:600}
.fx-acts{display:flex;flex-wrap:wrap;align-items:center;gap:.5rem;margin-top:1rem}
.fx-acts>.footer-clinics__phone{margin-top:0}
.footer-clinics__phone.fx-wa{color:#167a43;border-color:rgba(22,122,67,.3)}
.footer-clinics__phone.fx-wa:hover{background:#eef7f1;border-color:rgba(22,122,67,.55);color:#11603a}
.fx-acts--card{margin:0;gap:0 1.1rem}
.lc-btn--wa{background:#167a43;border-color:#167a43}
.lc-acts:has(.lc-btn--wa) .lc-btn--o{grid-column:1/-1}
.fx-acts--inline{margin:0;gap:.5rem 1.25rem}
.fx-wa-link{display:inline-flex;align-items:center;gap:.35rem;font-weight:500;color:#167a43}
.fx-wa-link svg{width:1.1rem;height:1.1rem}
`;

const JS = `(function(){
var d=document,TR=${JSON.stringify(TREAT)};
d.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("[data-fx-track]");if(!a)return;var m=a.getAttribute("data-fx-track"),l=a.getAttribute("data-fx-loc");
try{window.gtag&&gtag("event",m==="call"?"click_to_call":"whatsapp_click",{clinic_location:l})}catch(x){}try{window.fbq&&fbq("track","Contact",{content_name:l})}catch(x){}});
var dlg=d.getElementById("fx-dlg");if(!dlg||!dlg.showModal)return;
var f=dlg.querySelector("form"),M=window.facelitMailer||{},mode="call",st=dlg.querySelector("[data-fx-status]"),go=dlg.querySelector("[data-fx-go]");
var T={call:["Call a Facelit clinic","Choose your nearest clinic and leave your number. If the line is busy, the clinic will call you back."],
whatsapp:["Chat with us on WhatsApp","Choose your nearest clinic and we will open a WhatsApp chat with their team."]};
function el(n){return f.elements[n]}
function loc(){return f.querySelector('input[name="location"]:checked')}
function fmt(n){return "+"+n.slice(0,2)+" "+n.slice(2,7)+" "+n.slice(7)}
function say(h,err){st.innerHTML=h;st.classList.toggle("is-error",!!err)}
function label(){var r=loc(),p=r&&r.getAttribute("data-label");go.lastChild.nodeValue=" "+(mode==="call"?(p?"Call our "+p+" clinic":"Call now"):(p?"WhatsApp our "+p+" clinic":"Open WhatsApp"))}
function setMode(m){mode=m==="whatsapp"?"whatsapp":"call";dlg.setAttribute("data-mode",mode);
dlg.querySelector("#fx-title").textContent=T[mode][0];dlg.querySelector("#fx-sub").textContent=T[mode][1];
dlg.querySelectorAll("[data-fx-mode]").forEach(function(b){b.setAttribute("aria-pressed",String(b.getAttribute("data-fx-mode")===mode))});
go.querySelectorAll("svg").forEach(function(s){s.style.display=s.getAttribute("data-i")===mode?"":"none"});label()}
function open(m){say("");
try{var s=JSON.parse(sessionStorage.getItem("facelit_contact")||"{}");if(s.name&&!el("name").value)el("name").value=s.name;if(s.phone&&!el("phone").value)el("phone").value=s.phone}catch(e){}
if(!loc()){try{var l=localStorage.getItem("facelit_clinic"),r=l&&f.querySelector('input[name="location"][value="'+l+'"]');if(r)r.checked=true}catch(e){}}
setMode(m);dlg.showModal();if(!matchMedia("(pointer:fine)").matches)return;var first=!loc()?f.querySelector('input[name="location"]'):!el("name").value?el("name"):!el("phone").value?el("phone"):go;first.focus()}
d.addEventListener("click",function(e){var t=e.target.closest&&e.target.closest("[data-fx-open]");if(t){e.preventDefault();open(t.getAttribute("data-fx-open"))}});
dlg.querySelectorAll("[data-fx-mode]").forEach(function(b){b.addEventListener("click",function(){setMode(b.getAttribute("data-fx-mode"));say("")})});
dlg.querySelector("[data-fx-close]").addEventListener("click",function(){dlg.close()});
dlg.addEventListener("click",function(e){if(e.target===dlg)dlg.close()});
f.addEventListener("change",function(e){if(e.target.name==="location")label();say("")});
f.addEventListener("input",function(e){e.target.removeAttribute("aria-invalid")});
f.addEventListener("submit",function(e){e.preventDefault();
var r=loc(),name=el("name").value.trim(),phone=el("phone").value.trim(),dg=phone.replace(/\\D+/g,"");
el("name").removeAttribute("aria-invalid");el("phone").removeAttribute("aria-invalid");
if(!r){say("Please choose a clinic.",1);f.querySelector('input[name="location"]').focus();return}
if(!name){say("Please enter your name.",1);el("name").setAttribute("aria-invalid","true");el("name").focus();return}
if(dg.length<10||dg.length>13){say("Please enter a valid mobile number.",1);el("phone").setAttribute("aria-invalid","true");el("phone").focus();return}
var n=r.getAttribute("data-n"),where=r.value,p=r.getAttribute("data-label"),tr=f.querySelector('input[name="treatment"]:checked'),treat=tr?tr.value:"General enquiry";
try{sessionStorage.setItem("facelit_contact",JSON.stringify({name:name,phone:phone}));localStorage.setItem("facelit_clinic",where)}catch(x){}
var q=new URLSearchParams({n:n,formType:mode+"-popup",name:name,phone:phone,location:where,treatment:treat,source:"floating-"+mode+"-button",pageUrl:location.href,website:el("website").value});
try{fetch((mode==="call"?M.callGoUrl||"/api/call-go/":M.whatsappGoUrl||"/api/whatsapp-go/")+"?"+q,{keepalive:true,redirect:"manual"}).catch(function(){})}catch(x){}
var ev=mode==="call"?"click_to_call":"whatsapp_click";
try{window.gtag&&gtag("event",ev,{clinic_location:where})}catch(x){}
try{window.fbq&&fbq("track","Contact",{content_name:where})}catch(x){}
if(mode==="call"){var tel="tel:+"+n;say("Connecting you to our "+p+" clinic. Not ringing? Call <a href=\\""+tel+"\\">"+fmt(n)+"</a>");location.href=tel}
else{var msg=r.getAttribute("data-msg").replace("{who}",function(){return "I'm "+name+" and I found you on facelit.in. "}).replace("{for}",function(){return tr?" for "+(TR[treat]||treat):""}),wa="https://wa.me/"+n+"?text="+encodeURIComponent(msg);
say("Opening WhatsApp. Didn't open? <a href=\\""+wa+"\\" target=\\"_blank\\" rel=\\"noopener\\">Tap here</a>");var w=window.open(wa,"_blank");if(w)w.opener=null;else location.href=wa}});
var dock=d.querySelector("[data-fx-dock]"),mq=window.matchMedia("(max-width:767px)");
d.addEventListener("focusin",function(e){if(mq.matches&&!dlg.contains(e.target)&&/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName))dock.classList.add("is-hidden")});
d.addEventListener("focusout",function(){dock.classList.remove("is-hidden")});
})();`;

const minify = (s: string) => s.replace(/\n/g, "");

/** Markup, styles and script for the dock and its popup; `path` preselects the clinic on location pages. */
export function contactDock(path: string): string {
  const here = clinics.find((c) => c.match.test(path));
  // Ad landing pages (AD_PAGE) are about one clinic, so the popup offers only that one, already chosen.
  const only = AD_PAGE.test(path) ? here : undefined;
  const single = (s: string) => (only ? s
    .replace(/Choose your nearest clinic and leave your number\./g, "Leave your name and number.")
    .replace("Choose your nearest clinic and we will open a WhatsApp chat with their team.", `Leave your name and number and we will open a WhatsApp chat with our ${only.label} team.`)
    .replace(/Call a Facelit clinic/g, `Call Facelit ${only.label}`).replace("Call a clinic", "Call clinic")
    .replace('<fieldset class="fx-set"><legend>Choose a clinic', '<fieldset class="fx-set"><legend>Your clinic') : s);
  const locs = (only ? [only] : clinics).map((c) => `<label class="fx-loc"><input type="radio" name="location" value="${c.value}" data-n="${c.num}" data-label="${c.label}" data-msg="${attr(template(c))}"${c === here ? " checked" : ""}><span class="fx-pin">${ICON_PIN}</span><span><b>${c.label}</b><small>${c.area}</small></span><span class="fx-tick" aria-hidden="true"></span></label>`).join("");
  const topic = path.startsWith("/glp1/") ? "Wellness" : path.startsWith("/medifacials/") ? "Skin" : "";
  const chips = ["Skin", "Hair", "Laser", "Wellness"].map((t) => `<label class="fx-chip"><input type="radio" name="treatment" value="${t}"${t === topic ? " checked" : ""}><span>${t === "Wellness" ? "Body &amp; weight" : t}</span></label>`).join("");
  return single(`<style>${minify(CSS)}</style>
<div class="fx-dock" data-fx-dock><button type="button" class="fx-btn fx-btn--call" data-fx-open="call" aria-haspopup="dialog">${ICON_CALL}<span>Call a clinic</span></button><button type="button" class="fx-btn fx-btn--wa" data-fx-open="whatsapp" aria-haspopup="dialog">${ICON_WA}<span>WhatsApp us</span></button></div>
<dialog id="fx-dlg" class="fx-dlg" aria-labelledby="fx-title" aria-describedby="fx-sub" data-mode="call"><form class="fx-in" novalidate>
<div class="fx-top"><div class="fx-seg" role="group" aria-label="How would you like to reach us?"><button type="button" data-fx-mode="call" aria-pressed="true">${ICON_CALL}Call</button><button type="button" data-fx-mode="whatsapp" aria-pressed="false">${ICON_WA}WhatsApp</button></div><button type="button" class="fx-x" data-fx-close aria-label="Close"><svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8"/></svg></button></div>
<h2 id="fx-title" class="fx-title">Call a Facelit clinic</h2><p id="fx-sub" class="fx-sub">Choose your nearest clinic and leave your number. If the line is busy, the clinic will call you back.</p>
<fieldset class="fx-set"><legend>Choose a clinic</legend><div class="fx-locs">${locs}</div></fieldset>
<div class="fx-row"><div><label for="fx-name">Your name</label><input id="fx-name" name="name" type="text" autocomplete="name" required></div><div><label for="fx-phone">Mobile number</label><input id="fx-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="10-digit number" required></div></div>
<fieldset class="fx-set"><legend>Interested in <span>(optional)</span></legend><div class="fx-chips">${chips}</div></fieldset>
<input type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;opacity:0;height:0;width:0">
<button type="submit" class="fx-go" data-fx-go>${ICON_CALL.replace("<svg", '<svg data-i="call"')}${ICON_WA.replace("<svg", '<svg data-i="whatsapp" style="display:none"')} Call now</button>
<p class="fx-status" role="status" aria-live="polite" data-fx-status></p>
<p class="fx-note">We only use your details to help with your enquiry.</p>
</form></dialog>
<script>${JS}</script>`);
}

const PHONE_LINK = /<a href="tel:\+(\d{12})" class="(footer-clinics__phone btn-press|loc-card__phone|lc-btn|shrink-0 font-medium text-forest)">[\s\S]*?<\/a>/g;

/**
 * Puts a WhatsApp link (with that clinic's pre-filled message) beside each clinic phone link in the page content:
 * footer clinic cards, About page cards, the /locations/ carousel and each location page. Other tel: links are left alone.
 */
export function addClinicWhatsApp(html: string): string {
  return html.replace(PHONE_LINK, (call, num: string, cls: string) => {
    const c = clinics.find((x) => x.num === num);
    if (!c) return call;
    const track = `data-fx-loc="${c.value}"`;
    const tel = call.replace("<a ", `<a data-fx-track="call" ${track} `);
    const wa = (klass: string, inner: string) =>
      `<a href="${attr(waUrl(c))}" target="_blank" rel="noopener" class="${klass}" data-fx-track="whatsapp" ${track} aria-label="WhatsApp our ${c.label} clinic">${inner}</a>`;
    const ico = (klass: string) => ICON_WA.replace("<svg", `<svg class="${klass}"`);
    if (cls === "lc-btn") return tel + wa("lc-btn lc-btn--wa", `${ICON_WA}WhatsApp`);
    if (cls === "loc-card__phone") return `<div class="fx-acts fx-acts--card">${tel}${wa("loc-card__phone fx-wa", `${ico("loc-card__phone-icon")}<span>WhatsApp</span>`)}</div>`;
    if (cls.startsWith("footer")) return `<div class="fx-acts">${tel}${wa("footer-clinics__phone btn-press fx-wa", `${ico("footer-clinics__icon")}<span>WhatsApp</span>`)}</div>`;
    return `<div class="fx-acts fx-acts--inline shrink-0">${tel}${wa("fx-wa-link", `${ICON_WA}WhatsApp`)}</div>`;
  });
}
