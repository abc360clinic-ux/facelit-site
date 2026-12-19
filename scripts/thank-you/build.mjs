// Builds the /thank-you/ page every booking form lands on (site.js -> /thank-you/?src=<form id>).
// Replaces only <main> in content/pages/thank-you.json; header and footer stay as they are.
// The page reads the lead that site.js left in sessionStorage ("facelit_lead") to greet the visitor by name,
// show their treatment, clinic and reference, and point WhatsApp/Call at the clinic they chose.
// The Google Ads / Meta / GA4 conversion itself is fired from lib/render.ts (once per lead, real submissions only).
// Usage: node scripts/thank-you/build.mjs [content/pages/thank-you.json]
import fs from "node:fs";

const file = process.argv[2] || "content/pages/thank-you.json";
const UP = "/wp-content/uploads/2026/07";

const CLINICS = [
  { v: "Trivandrum", label: "Trivandrum", num: "917356657222", addr: "C10, Jawahar Nagar, Kowdiar, Thiruvananthapuram 695003",
    map: "https://www.google.com/maps/place/Facelit+Skin+Hair+Wellness/@8.5151281,76.9629697,17z/data=!3m1!4b1!4m6!3m5!1s0x3b05bb1e6ffd4c5b:0x3368023bc3828dd0!8m2!3d8.5151281!4d76.9655446" },
  { v: "Karunagappalli", label: "Karunagappally", num: "917994773222", addr: "First Floor, GG Plaza, Pada South, Lalaji Junction, Karunagappally 690518",
    map: "https://www.google.com/maps/place/Facelit+Skin+Hair+%26+Wellness+Karunagappally/@9.0498558,76.5337749,17z/data=!3m1!4b1!4m6!3m5!1s0x3b06031c803b58ed:0x97588ea84d87fe57!8m2!3d9.0498558!4d76.5363498" },
  { v: "Guruvayur", label: "Guruvayur", num: "919895111059", addr: "1st Floor, MVK Jahas Arcade, Pancharamukku, Guruvayur 680101",
    map: "https://www.google.com/maps/place/Facelit+Skin+Hair+%26+Wellness+Clinic+Guruvayur/data=!4m2!3m1!1s0x0:0xc4555ef53eb8077c" },
];
const REELS = [
  { id: "DZHOLPwDaeE", img: `${UP}/instagram-DZHOLPwDaeE.webp`, w: 427, title: "Clear, glowing skin with medi peels", alt: "Dr. Devi KR introducing advanced medi peels for clear, glowing skin" },
  { id: "DaxhZdAyfC8", img: `${UP}/instagram-DaxhZdAyfC8.webp`, w: 360, title: "Do clinical weight-loss treatments have side effects?", alt: "Dr. Devi KR answering whether clinical weight-loss treatments have side effects, in Malayalam" },
  { id: "DafZHR4SrNo", img: `${UP}/instagram-DafZHR4SrNo.webp`, w: 360, title: "How do celebrities lose weight so fast?", alt: "Facelit doctor explaining how celebrities lose weight quickly, in Malayalam" },
];

const fmt = (n) => `+${n.slice(0, 2)} ${n.slice(2, 7)} ${n.slice(7)}`;
const waText = (c) => `Hi Facelit ${c.label}! I just requested a consultation on facelit.in. Could you please share the available slots?`;
const wa = (c) => `https://wa.me/${c.num}?text=${encodeURIComponent(waText(c))}`;
const attr = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;");

const svg = (d, extra = "") => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${extra}>${d}</svg>`;
const I = {
  wa: svg('<path d="M3.5 20.5l1.3-4.2A8.6 8.6 0 1 1 8 19.3Z"/><path d="M9.2 8.6c.2-.4.5-.5.8-.5h.4c.2 0 .3.1.4.3l.7 1.6c.1.2 0 .4-.1.6l-.5.6c-.1.1-.1.3 0 .5.6 1.1 1.4 1.9 2.5 2.5.2.1.4.1.5 0l.6-.6c.2-.2.4-.2.6-.1l1.6.7c.2.1.3.2.3.4v.4c0 .3-.2.7-.5.9-.6.4-1.3.5-2 .3-2.2-.7-4-2.4-4.8-4.6-.3-.9-.2-1.6.4-2.4Z" fill="currentColor" stroke="none"/>'),
  call: svg('<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z"/>'),
  pin: svg('<path d="M12 21.7 5.5 11.8A6.5 6.5 0 1 1 18.5 11.8Z"/><circle cx="12" cy="10.5" r="2"/>'),
  copy: svg('<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>'),
  tick: svg('<path d="m5 12.5 4.5 4.5L19 7.5"/>', ' stroke-width="2.4"'),
  arrow: svg('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>',
  ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none"/></svg>',
};

const STEPS = [
  ["Request sent", "Your details have reached our care team.", "done"],
  ["We call you", "Keep your phone close. We'll call from the clinic's number to fix a day and time that suits you.", "now"],
  ["Meet the doctor", "A doctor looks at your concern in person, asks about your health and past treatments, and explains what is likely to work for you.", ""],
  ["Your plan", "You get a clear plan with sessions, timelines and costs, and you decide in your own time.", ""],
];
const PREP = [
  ["List the skincare products, supplements and medicines you use now.", ""],
  ["Bring old prescriptions, test reports or photos from past treatments.", ""],
  ["Come with a clean face and no heavy makeup, so the doctor can see your skin clearly.", "skin"],
  ["Wash your hair the day before, and skip oils, gels and sprays on the day.", "hair"],
  ["Bring recent blood test reports if you have them, and wear comfortable clothes.", "body"],
  ["Note down the two or three questions you most want answered.", ""],
  ["Plan to arrive 10 minutes early.", ""],
];

const CSS = `
.fx-dock{display:none!important}@media(max-width:767px){body{padding-bottom:0!important}}
.ty{--f:#3a4d39;--fd:#2d3c2d;--ac:#986a3e;--cr:#fdf7ef;--ink:#1c1a17;--soft:#5c574f;--line:rgba(28,26,23,.09);--wa:#167a43}
.ty *{box-sizing:border-box}
.ty-wrap{max-width:72rem;margin:0 auto;padding:0 1.25rem}
@media(min-width:640px){.ty-wrap{padding:0 2rem}}
.ty-serif{font-family:var(--font-serif),Georgia,serif;font-weight:400}
.ty-eyebrow{font-size:11px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:var(--ac)}
.ty-h2{margin:.6rem 0 0;font-size:1.75rem;line-height:1.15;letter-spacing:-.01em;color:var(--f)}
@media(min-width:640px){.ty-h2{font-size:2.3rem}}
.ty-sub{margin:.7rem 0 0;max-width:38rem;font-size:.95rem;line-height:1.65;color:var(--soft)}
.ty-sec{margin-top:1rem;border:1px solid var(--line);border-radius:1.6rem;background:rgba(255,255,255,.55);padding:2rem 1.25rem}
@media(min-width:640px){.ty-sec{padding:2.75rem 2.5rem;border-radius:2rem;margin-top:1.25rem}}

/* hero */
.ty-hero{padding:7.5rem 0 0}
@media(min-width:640px){.ty-hero{padding-top:9rem}}
.ty-card{position:relative;overflow:hidden;text-align:center;border-radius:1.75rem;padding:2.5rem 1.25rem 2rem;color:var(--cr);background:radial-gradient(120% 90% at 50% 0%,#4d644b 0%,var(--f) 45%,var(--fd) 100%);box-shadow:0 30px 70px -35px rgba(45,60,45,.7)}
@media(min-width:640px){.ty-card{padding:3.5rem 3rem 2.75rem;border-radius:2.35rem}}
.ty-card:before{content:"";position:absolute;inset:auto -20% -60% -20%;height:80%;background:radial-gradient(closest-side,rgba(152,106,62,.35),transparent);pointer-events:none}
.ty-card>*{position:relative}
.ty-badge{position:relative;width:5.5rem;height:5.5rem;margin:0 auto}
.ty-badge svg{width:100%;height:100%}
.ty-badge circle{stroke-dasharray:226;stroke-dashoffset:226;animation:ty-draw .8s .15s cubic-bezier(.65,0,.35,1) forwards}
.ty-badge path{stroke-dasharray:60;stroke-dashoffset:60;animation:ty-draw .45s .8s cubic-bezier(.65,0,.35,1) forwards}
.ty-badge:after{content:"";position:absolute;inset:-14px;border-radius:999px;border:1.5px solid rgba(253,247,239,.35);opacity:0;animation:ty-ring 1.2s 1.05s ease-out forwards}
.ty-spark{position:absolute;width:6px;height:6px;border-radius:999px;background:#e9c89f;left:50%;top:50%;opacity:0;animation:ty-spark .9s 1s ease-out forwards}
@keyframes ty-draw{to{stroke-dashoffset:0}}
@keyframes ty-ring{0%{opacity:.9;transform:scale(.8)}100%{opacity:0;transform:scale(1.35)}}
@keyframes ty-spark{0%{opacity:1;transform:translate(-50%,-50%) rotate(var(--a)) translateY(0)}100%{opacity:0;transform:translate(-50%,-50%) rotate(var(--a)) translateY(-64px)}}
.ty-card .ty-eyebrow{display:block;margin-top:1.35rem;color:#e9c89f}
.ty-h1{margin:.6rem 0 0;font-size:2.4rem;line-height:1.08;letter-spacing:-.02em;color:var(--cr)}
@media(min-width:640px){.ty-h1{font-size:3.6rem}}
.ty-lead{margin:1rem auto 0;max-width:34rem;font-size:1rem;line-height:1.65;color:rgba(253,247,239,.85)}
.ty-lead b{color:#fff;font-weight:600}
.ty-ref{display:inline-flex;align-items:center;gap:.6rem;margin-top:1.35rem;padding:.45rem .55rem .45rem 1rem;border-radius:999px;background:rgba(253,247,239,.1);border:1px solid rgba(253,247,239,.2);font-size:.85rem;color:rgba(253,247,239,.8)}
.ty-ref{white-space:nowrap;max-width:100%}
.ty-ref b{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-weight:600;letter-spacing:.04em;color:#fff}
.ty-ref button{display:inline-flex;align-items:center;gap:.3rem;border:0;border-radius:999px;padding:.35rem .7rem;background:rgba(253,247,239,.16);color:#fff;font:500 .78rem/1 inherit;cursor:pointer}
.ty-ref svg{width:.9rem;height:.9rem}
.ty-acts{display:grid;gap:.6rem;max-width:30rem;margin:1.75rem auto 0}
@media(min-width:520px){.ty-acts{grid-template-columns:1fr 1fr}}
.ty-btn{display:inline-flex;align-items:center;justify-content:center;gap:.55rem;min-height:3.25rem;padding:.8rem 1.2rem;border-radius:999px;font-size:.95rem;font-weight:500;line-height:1.2;text-decoration:none;transition:transform .15s ease,box-shadow .15s ease,background .15s}
.ty-btn:hover{transform:translateY(-1px)}
.ty-btn svg{width:1.2rem;height:1.2rem;flex:none}
.ty-btn--wa{background:var(--wa);color:#fff;box-shadow:0 12px 26px -12px rgba(22,122,67,.9)}
.ty-btn--call{background:var(--cr);color:var(--fd)}
.ty-btn--ghost{background:transparent;color:var(--f);border:1px solid rgba(58,77,57,.25)}
.ty-btn--solid{background:var(--f);color:var(--cr)}
.ty-note{margin:.9rem auto 0;max-width:30rem;font-size:.82rem;line-height:1.55;color:rgba(253,247,239,.65)}

/* steps */
.ty-steps{list-style:none;margin:1.75rem 0 0;padding:0;display:grid;gap:0}
@media(min-width:900px){.ty-steps{grid-template-columns:repeat(4,minmax(0,1fr));gap:1rem}}
.ty-step{position:relative;display:grid;grid-template-columns:2.5rem 1fr;align-content:start;gap:.9rem;padding-bottom:1.5rem}
.ty-step:last-child{padding-bottom:0}
.ty-step:not(:last-child):before{content:"";position:absolute;left:1.2rem;top:2.6rem;bottom:.2rem;width:2px;background:var(--line)}
.ty-step.is-done:before{background:var(--f)}
@media(min-width:900px){.ty-step{grid-template-columns:1fr;padding:0}.ty-step:not(:last-child):before{left:3rem;right:-1rem;top:1.2rem;bottom:auto;width:auto;height:2px}}
.ty-dot{position:relative;z-index:1;display:grid;place-items:center;width:2.5rem;height:2.5rem;border-radius:999px;background:#fff;border:1.5px solid rgba(58,77,57,.22);color:var(--f);font-weight:600;font-size:.9rem}
.ty-dot svg{width:1.1rem;height:1.1rem}
.is-done .ty-dot{background:var(--f);border-color:var(--f);color:var(--cr)}
.is-now .ty-dot{border-color:var(--ac);color:var(--ac)}
.is-now .ty-dot:after{content:"";position:absolute;inset:-6px;border-radius:999px;border:2px solid rgba(152,106,62,.45);animation:ty-pulse 1.8s ease-out infinite}
@keyframes ty-pulse{0%{transform:scale(.85);opacity:1}100%{transform:scale(1.3);opacity:0}}
.ty-step h3{margin:.35rem 0 0;font-size:1.05rem;font-weight:600;color:var(--ink)}
@media(min-width:900px){.ty-step h3{margin-top:1rem}}
.ty-step p{margin:.3rem 0 0;font-size:.9rem;line-height:1.6;color:var(--soft)}
.ty-tag{display:inline-block;margin-left:.4rem;padding:.15rem .5rem;border-radius:999px;background:rgba(152,106,62,.12);color:var(--ac);font-size:.7rem;font-weight:600;letter-spacing:.04em;text-transform:uppercase;vertical-align:middle}

/* prep + doctor */
.ty-two{display:grid;gap:1rem}
@media(min-width:900px){.ty-two{grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);gap:1.25rem}.ty-two>.ty-sec{margin-top:1.25rem}}
.ty-two>.ty-sec{min-width:0}
.ty-checks{list-style:none;margin:1.5rem 0 0;padding:0;display:grid;gap:.55rem}
.ty-checks button{display:flex;align-items:flex-start;gap:.8rem;width:100%;text-align:left;padding:.85rem 1rem;border:1.5px solid var(--line);border-radius:1rem;background:#fff;font:inherit;font-size:.93rem;line-height:1.5;color:var(--ink);cursor:pointer;transition:border-color .15s,background .15s}
.ty-checks button:hover{border-color:rgba(58,77,57,.35)}
.ty-box{display:grid;place-items:center;flex:none;width:1.4rem;height:1.4rem;margin-top:.05rem;border-radius:.45rem;border:1.5px solid rgba(58,77,57,.35);color:transparent;transition:background .15s,color .15s}
.ty-box svg{width:.95rem;height:.95rem}
.ty-checks button[aria-pressed=true]{background:#f4f7f1;border-color:rgba(58,77,57,.4)}
.ty-checks button[aria-pressed=true] .ty-box{background:var(--f);border-color:var(--f);color:#fff}
.ty-checks button[aria-pressed=true] span:last-child{color:var(--soft);text-decoration:line-through;text-decoration-color:rgba(92,87,79,.5)}
.ty-checks li[hidden]{display:none}
.ty-prog{margin-top:1rem;font-size:.82rem;color:var(--soft)}
.ty-doc{display:flex;flex-direction:column;padding:0;overflow:hidden}
.ty-doc img{display:block;width:100%;height:17rem;object-fit:cover;object-position:50% 18%}
@media(min-width:900px){.ty-doc img{height:20rem}}
.ty-doc-b{padding:1.5rem 1.25rem 1.75rem}
@media(min-width:640px){.ty-doc-b{padding:1.75rem 2rem 2rem}}
.ty-doc h3{margin:.45rem 0 0;font-size:1.7rem;line-height:1.15;color:var(--f)}
.ty-doc .ty-cred{margin:.35rem 0 0;font-size:.85rem;font-weight:600;color:var(--ink)}
.ty-doc p{margin:.6rem 0 0;font-size:.9rem;line-height:1.6;color:var(--soft)}
.ty-link{display:inline-flex;align-items:center;gap:.4rem;margin-top:1rem;font-size:.9rem;font-weight:500;color:var(--f);text-decoration:none}
.ty-link svg{width:1rem;height:1rem}

/* instagram */
.ty-ig-head{display:flex;flex-wrap:wrap;align-items:center;gap:1rem 1.25rem}
.ty-ava{flex:none;width:4.25rem;height:4.25rem;padding:3px;border-radius:999px;background:conic-gradient(from 210deg,#f9ce34,#ee2a7b,#6228d7,#ee2a7b,#f9ce34)}
.ty-ava img{display:block;width:100%;height:100%;border-radius:999px;border:3px solid #fff;background:#fff;object-fit:cover}
.ty-ig-id{min-width:0;flex:1 1 12rem}
.ty-ig-id b{display:block;font-size:1.05rem;color:var(--ink)}
.ty-ig-id span{display:block;margin-top:.15rem;font-size:.85rem;color:var(--soft)}
.ty-follow{display:inline-flex;align-items:center;gap:.5rem;padding:.75rem 1.2rem;border-radius:999px;color:#fff;font-size:.9rem;font-weight:600;text-decoration:none;background:linear-gradient(90deg,#d62976,#962fbf 55%,#4f5bd5);box-shadow:0 10px 24px -12px rgba(150,47,191,.8)}
.ty-follow svg{width:1.1rem;height:1.1rem}
.ty-reels{list-style:none;margin:1.5rem -1.25rem 0;padding:0 1.25rem .25rem;display:grid;grid-auto-flow:column;grid-auto-columns:62%;gap:.75rem;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;overscroll-behavior-x:contain}
.ty-reels::-webkit-scrollbar{display:none}
@media(min-width:640px){.ty-reels{margin:1.75rem 0 0;padding:0;grid-auto-flow:row;grid-template-columns:repeat(3,minmax(0,1fr));overflow:visible;gap:1rem}}
.ty-reels li{scroll-snap-align:start}
.ty-reel{position:relative;display:block;aspect-ratio:9/14;border-radius:1.25rem;overflow:hidden;background:#e9e2d7;text-decoration:none}
.ty-reel img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .5s ease}
.ty-reel:hover img{transform:scale(1.04)}
.ty-reel:after{content:"";position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,.72),rgba(0,0,0,0) 55%)}
.ty-play{position:absolute;z-index:1;top:.75rem;right:.75rem;display:grid;place-items:center;width:2.2rem;height:2.2rem;border-radius:999px;background:rgba(255,255,255,.92);color:var(--ink)}
.ty-play svg{width:1rem;height:1rem;margin-left:2px}
.ty-reel b{position:absolute;z-index:1;left:.9rem;right:.9rem;bottom:.9rem;font-size:.9rem;font-weight:500;line-height:1.35;color:#fff}

/* clinics */
.ty-clinics{display:grid;gap:.75rem;margin-top:1.5rem}
@media(min-width:900px){.ty-clinics{grid-template-columns:repeat(3,minmax(0,1fr));gap:1rem}}
.ty-cl{position:relative;display:flex;flex-direction:column;padding:1.35rem;border:1.5px solid var(--line);border-radius:1.25rem;background:#fff}
.ty-cl.is-mine{border-color:var(--f);box-shadow:0 18px 40px -26px rgba(45,60,45,.8)}
.ty-cl h3{display:flex;align-items:center;gap:.5rem;margin:0;font-size:1.25rem;color:var(--f)}
.ty-cl h3 svg{width:1.2rem;height:1.2rem;color:var(--ac)}
.ty-mine{display:none;position:absolute;top:-.7rem;left:1.1rem;padding:.2rem .65rem;border-radius:999px;background:var(--f);color:var(--cr);font-size:.7rem;font-weight:600;letter-spacing:.05em;text-transform:uppercase}
.is-mine .ty-mine{display:block}
.ty-cl p{margin:.5rem 0 0;font-size:.88rem;line-height:1.55;color:var(--soft)}
.ty-cl-acts{display:grid;grid-template-columns:1fr 1fr;gap:.5rem;margin-top:auto;padding-top:1rem}
.ty-cl-acts a{display:inline-flex;align-items:center;justify-content:center;gap:.4rem;min-height:2.75rem;border-radius:999px;font-size:.85rem;font-weight:500;text-decoration:none}
.ty-cl-acts svg{width:1rem;height:1rem}
.ty-cl-acts .c{background:var(--f);color:var(--cr)}
.ty-cl-acts .w{background:var(--wa);color:#fff}
.ty-cl-acts .m{grid-column:1/-1;border:1px solid rgba(58,77,57,.22);color:var(--f)}

.ty-end{display:flex;flex-wrap:wrap;justify-content:center;gap:.6rem;padding:2rem 0 3.5rem}
.ty a:focus-visible,.ty button:focus-visible{outline:2px solid var(--ac);outline-offset:3px}
@media(prefers-reduced-motion:reduce){.ty *,.ty *:before,.ty *:after{animation:none!important;transition:none!important}.ty-badge circle,.ty-badge path{stroke-dashoffset:0}}
`.replace(/\n+/g, "\n").trim();

const JS = `(function(){
var d=document,root=d.getElementById("ty");if(!root)return;
var C=${JSON.stringify(Object.fromEntries(CLINICS.map((c) => [c.v, { label: c.label, num: c.num }])))};
var L=null;try{L=JSON.parse(sessionStorage.getItem("facelit_lead")||"null")}catch(e){}
if(!L){try{var li=sessionStorage.getItem("facelit_lead_id");if(li)L={id:li}}catch(e){}}
L=L||{};
function q(s){return root.querySelector(s)}
function qa(s){return root.querySelectorAll(s)}
function track(n,p){try{window.gtag&&gtag("event",n,p||{})}catch(e){}try{(window.dataLayer=window.dataLayer||[]).push(Object.assign({event:"ty_"+n},p||{}))}catch(e){}}
var name=String(L.n||"").replace(/[^\\p{L} .'-]/gu,"").trim().split(/\\s+/)[0]||"";
if(name)name=name.charAt(0).toUpperCase()+name.slice(1);
var t=String(L.t||"").trim();if(/^(general enquiry|not sure|other)/i.test(t))t="";
var c=C[L.loc]||null,ref=L.id?"FL-"+String(L.id).replace(/[^a-z0-9]/gi,"").slice(0,8).toUpperCase():"";
if(name)q("[data-ty-name]").textContent=", "+name;
if(t||c){var lead=q("[data-ty-lead]");lead.textContent="";lead.append("Your consultation request");
if(t){lead.append(" for ");var b=d.createElement("b");b.textContent=t;lead.append(b)}
if(c){lead.append(" at our ");var b2=d.createElement("b");b2.textContent=c.label;lead.append(b2," clinic")}
lead.append(" is with our care team. We'll call you on the number you shared to fix a time that suits you.")}
if(ref){var r=q("[data-ty-ref]");r.hidden=false;r.querySelector("b").textContent=ref;
r.querySelector("button").addEventListener("click",function(){var btn=this;try{navigator.clipboard.writeText(ref).then(function(){btn.lastChild.nodeValue=" Copied";setTimeout(function(){btn.lastChild.nodeValue=" Copy"},1800)})}catch(e){}})}
var cl=c||C.Trivandrum;
var msg="Hi Facelit "+cl.label+"! "+(name?"I'm "+name+". ":"")+"I just requested a consultation"+(t?" for "+t:"")+" on facelit.in"+(ref?" (ref "+ref+")":"")+". Could you please share the available slots?";
var wa=q("[data-ty-wa]"),call=q("[data-ty-call]");
wa.href="https://wa.me/"+cl.num+"?text="+encodeURIComponent(msg);call.href="tel:+"+cl.num;
if(c){wa.lastChild.nodeValue=" WhatsApp "+c.label;call.lastChild.nodeValue=" Call "+c.label;wa.setAttribute("data-fx-loc",L.loc);call.setAttribute("data-fx-loc",L.loc)}
qa("[data-ty-clwa]").forEach(function(a){var k=C[a.getAttribute("data-fx-loc")];if(k)a.href="https://wa.me/"+k.num+"?text="+encodeURIComponent(msg.replace(/^Hi Facelit [^!]+!/,"Hi Facelit "+k.label+"!"))});
if(c){var mine=q('[data-ty-cl="'+L.loc+'"]');if(mine){mine.classList.add("is-mine");mine.parentNode.prepend(mine)}
var h=q("[data-ty-clh]");if(h)h.textContent="Your clinic, and our other two"}
var txt=(t+" "+(L.r||"")+" "+(L.src||"")+" "+location.search).toLowerCase(),cat="skin";
if(/laser.?hair|hair.?(removal|reduction)/.test(txt))cat="skin";
else if(/hair|scalp|gfc|qr678|bald|crown|hairline/.test(txt))cat="hair";
else if(/weight|slim|glp|semaglutide|body|fat|obes|nutrition|lifestyle|inch|contour|wellness/.test(txt))cat="body";
qa("[data-ty-cat]").forEach(function(li){li.hidden=li.getAttribute("data-ty-cat")!==cat});
var boxes=[].slice.call(qa(".ty-checks li:not([hidden]) button")),prog=q("[data-ty-prog]");
function upd(){var n=boxes.filter(function(b){return b.getAttribute("aria-pressed")==="true"}).length;prog.textContent=n===boxes.length?"All set. See you at the clinic.":n+" of "+boxes.length+" done"}
boxes.forEach(function(b){b.addEventListener("click",function(){b.setAttribute("aria-pressed",b.getAttribute("aria-pressed")==="true"?"false":"true");upd()})});upd();
root.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("[data-ty-ev]");if(a)track(a.getAttribute("data-ty-ev"),{link_url:a.href,form_id:L.src||""})});
})();`;

const stepsHtml = STEPS.map(([h, p, s], i) =>
  `<li class="ty-step${s ? ` is-${s}` : ""}"><span class="ty-dot">${s === "done" ? I.tick : i + 1}</span><div><h3>${h}${s === "now" ? '<span class="ty-tag">Next</span>' : ""}</h3><p>${p}</p></div></li>`).join("");
const prepHtml = PREP.map(([p, cat]) =>
  `<li${cat ? ` data-ty-cat="${cat}"${cat === "skin" ? "" : " hidden"}` : ""}><button type="button" aria-pressed="false"><span class="ty-box">${I.tick}</span><span>${p}</span></button></li>`).join("");
const reelsHtml = REELS.map((r) =>
  `<li><a class="ty-reel" href="https://www.instagram.com/reel/${r.id}/" target="_blank" rel="noopener" data-ty-ev="instagram_click"><img src="${r.img}" alt="${attr(r.alt)}" width="${r.w}" height="640" loading="lazy" decoding="async"><span class="ty-play">${I.play}</span><b>${r.title}</b></a></li>`).join("");
const clinicsHtml = CLINICS.map((c) =>
  `<article class="ty-cl" data-ty-cl="${c.v}"><span class="ty-mine">Your clinic</span><h3 class="ty-serif">${I.pin}${c.label}</h3><p>${c.addr}</p><p><a href="tel:+${c.num}" style="color:inherit">${fmt(c.num)}</a></p>
<div class="ty-cl-acts"><a class="c" href="tel:+${c.num}" data-fx-track="call" data-fx-loc="${c.v}">${I.call} Call</a><a class="w" href="${attr(wa(c))}" target="_blank" rel="noopener" data-ty-clwa data-fx-track="whatsapp" data-fx-loc="${c.v}">${I.wa} WhatsApp</a><a class="m" href="${attr(c.map)}" target="_blank" rel="noopener" data-ty-ev="directions_click">${I.pin} Get directions</a></div></article>`).join("");
const sparks = [0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<i class="ty-spark" style="--a:${a}deg"></i>`).join("");
const T = CLINICS[0];

const MAIN = `<main id="ty" class="ty relative overflow-x-clip text-ink">
<style>${CSS}</style>
<section class="ty-hero"><div class="ty-wrap"><div class="ty-card">
<div class="ty-badge" aria-hidden="true"><svg viewBox="0 0 80 80" fill="none"><circle cx="40" cy="40" r="36" stroke="#e9c89f" stroke-width="3"/><path d="m25 41 10 10 21-22" stroke="#fdf7ef" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></svg>${sparks}</div>
<span class="ty-eyebrow">Request received</span>
<h1 class="ty-h1 font-serif-medium">Thank you<span data-ty-name></span>.</h1>
<p class="ty-lead" data-ty-lead>Your request is with our care team. We'll call you on the number you shared to fix a time that suits you.</p>
<p class="ty-ref" data-ty-ref hidden>Reference <b></b><button type="button" aria-label="Copy reference">${I.copy} Copy</button></p>
<div class="ty-acts">
<a class="ty-btn ty-btn--wa" data-ty-wa href="${attr(wa(T))}" target="_blank" rel="noopener" data-fx-track="whatsapp" data-fx-loc="${T.v}">${I.wa} WhatsApp us</a>
<a class="ty-btn ty-btn--call" data-ty-call href="tel:+${T.num}" data-fx-track="call" data-fx-loc="${T.v}">${I.call} Call us</a>
</div>
<p class="ty-note">Can't wait for our call? Message the clinic now. Your details and reference are already filled in.</p>
</div></div></section>

<div class="ty-wrap">
<section class="ty-sec" aria-labelledby="ty-next">
<span class="ty-eyebrow">What happens next</span>
<h2 id="ty-next" class="ty-h2 ty-serif">From your request to your first visit</h2>
<ol class="ty-steps">${stepsHtml}</ol>
</section>

<div class="ty-two">
<section class="ty-sec" aria-labelledby="ty-prep">
<span class="ty-eyebrow">Before your visit</span>
<h2 id="ty-prep" class="ty-h2 ty-serif">Make the most of your consultation</h2>
<p class="ty-sub">A few small things help the doctor understand your concern faster. Tick them off as you go.</p>
<ul class="ty-checks">${prepHtml}</ul>
<p class="ty-prog" data-ty-prog aria-live="polite"></p>
</section>
<section class="ty-sec ty-doc" aria-labelledby="ty-doc">
<img src="${UP}/devi.webp" alt="Dr. Devi KR, Founder and Director of Facelit" width="1143" height="1376" loading="lazy" decoding="async">
<div class="ty-doc-b"><span class="ty-eyebrow">Who you'll meet</span>
<h3 id="ty-doc" class="ty-serif">Dr. Devi KR</h3>
<p class="ty-cred">MBBS, MD · Founder &amp; Director, Facelit Aesthetics and Longevity Clinic</p>
<p>Facelit is led by Dr. Devi KR and a team of specialists across Trivandrum, Karunagappally and Guruvayur, with a focus on aesthetic, cosmetic and lifestyle medicine.</p>
<a class="ty-link" href="/about-us/">Read her profile ${I.arrow}</a></div>
</section>
</div>

<section class="ty-sec" aria-labelledby="ty-ig">
<div class="ty-ig-head">
<span class="ty-ava"><img src="${UP}/cropped-facelit-icon-192x192.webp" alt="" width="192" height="192" loading="lazy"></span>
<div class="ty-ig-id"><span class="ty-eyebrow">While you wait</span><h2 id="ty-ig" class="ty-h2 ty-serif" style="margin-top:.3rem">See us on Instagram</h2><span>@facelitclinics · doctor-led tips, treatment explainers and clinic moments</span></div>
<a class="ty-follow" href="https://www.instagram.com/facelitclinics/" target="_blank" rel="noopener" data-ty-ev="instagram_follow_click">${I.ig} Follow @facelitclinics</a>
</div>
<ul class="ty-reels">${reelsHtml}</ul>
</section>

<section class="ty-sec" aria-labelledby="ty-cl">
<span class="ty-eyebrow">Find us</span>
<h2 id="ty-cl" class="ty-h2 ty-serif" data-ty-clh>Our three clinics</h2>
<div class="ty-clinics">${clinicsHtml}</div>
</section>

<div class="ty-end"><a class="ty-btn ty-btn--solid" href="/treatments/">Browse treatments ${I.arrow}</a><a class="ty-btn ty-btn--ghost" href="/">Back to home</a></div>
</div>
<script>${JS}</script>
</main>`;

const page = JSON.parse(fs.readFileSync(file, "utf8"));
const b = page.bodyHtml, s = b.indexOf("<main"), e = b.indexOf("</main>");
if (s < 0 || e < 0) throw new Error("no <main> in " + file);
page.bodyHtml = b.slice(0, s) + MAIN + b.slice(e + 7);
page.head.title = "Thank You | Facelit";
fs.writeFileSync(file, JSON.stringify(page));
console.log("thank-you: main replaced,", MAIN.length, "chars");
