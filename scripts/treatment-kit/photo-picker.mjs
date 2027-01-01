// Photo concern picker for kit pages: photo tiles instead of text tabs, a booking button per concern that pre-selects
// the concern in the pop-up, and links from a concern to the matching treatment card. Used by scripts/<page>/photos.mjs.
export const slug = (p, t) => p + "-" + t.toLowerCase().replace(/&amp;|&/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const pickerCss = (phoneCols, wideCols) => `
.pk-pick{display:grid;grid-template-columns:repeat(${phoneCols},minmax(0,1fr));gap:.8rem .5rem}
.pk-pick .cp-tabnav{display:contents}
.pk-pick .cp-tabnav button,.pk-ask{display:flex;flex-direction:column;align-items:center;gap:.4rem;padding:0;border:0;border-radius:1rem;background:none;color:var(--cp-forest);font-size:.74rem;line-height:1.2;text-align:center;white-space:normal;text-decoration:none;cursor:pointer}
.pk-pick .cp-tabnav button[aria-selected="true"]{background:none;color:var(--cp-forest);font-weight:600}
.pk-pick img,.pk-ask i{display:block;width:100%;max-width:7rem;height:auto;aspect-ratio:1;object-fit:cover;border-radius:.9rem;outline:2px solid transparent;outline-offset:2px;transition:outline-color .2s}
.pk-pick button[aria-selected="true"] img{outline-color:var(--cp-forest)}
.pk-pick button:focus-visible img,.pk-ask:focus-visible i{outline-color:var(--cp-accent)}
.pk-ask i{display:grid;place-items:center;background:var(--cp-forest);color:var(--cp-cream);font-style:normal;font-size:1.6rem}
.pk-to{white-space:nowrap;text-decoration:none;padding:.5rem .8rem;font-size:12px}
.pk-to:after{content:" \\2192"}
.pk-cta{display:flex;align-items:center;justify-content:center;min-height:3rem;margin:1rem 0 .25rem;padding:.7rem 1.4rem;border-radius:999px;background:var(--cp-forest);color:var(--cp-cream);font-size:.92rem;font-weight:500;text-align:center;text-decoration:none}
.cp-peel-top{align-items:center!important;gap:.75rem!important}
.cp-peel-top h3{flex:1;min-width:0}
.pk-thumb{flex:none;width:3.25rem;height:3.25rem;border-radius:999px;object-fit:cover}
.cp-peel{scroll-margin-top:7rem}
.cp-peel.pk-on{box-shadow:inset 0 0 0 2px var(--cp-forest)}
@media(max-width:767px){.pk-thumb{width:2.75rem;height:2.75rem}.cp-peel-top h3{font-size:1.12rem}.cp-peel-top .cp-lvl{font-size:9px;padding:.25rem .5rem}}
@media(min-width:768px){.pk-pick{grid-template-columns:repeat(${wideCols},minmax(0,1fr));gap:.9rem}.pk-pick .cp-tabnav button,.pk-ask{font-size:.82rem}.pk-cta{display:inline-flex;margin-right:1.25rem}}`.trim();
// Photo tiles for the plan finder: add class xf-tiles to the row of [data-c] chips. Keep the chip text unchanged, the lead form matches on it.
export const finderCss = `
.xf-tiles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.6rem}
.xf-tiles button{display:flex;flex-direction:column;align-items:stretch;gap:.45rem;padding:.35rem .35rem .6rem;border-radius:1rem;font-size:.76rem;line-height:1.25;text-align:center}
.xf-tiles img{display:block;width:100%;height:auto;aspect-ratio:1;object-fit:cover;border-radius:.75rem}
.xf-tiles button[aria-pressed="true"]{font-weight:600;box-shadow:0 0 0 2px #d9b48c}
@media(max-width:767px){.xf-tiles img{aspect-ratio:6/5}}
@media(max-width:359px){.xf-tiles{gap:.4rem}.xf-tiles button{font-size:.68rem;padding:.25rem .25rem .5rem}}
@media(min-width:768px){.xf-tiles{grid-template-columns:repeat(6,minmax(0,1fr));gap:.8rem}.xf-tiles button{font-size:.82rem}}
@media(min-width:768px) and (max-width:1023px){.xf-tiles{gap:.6rem}.xf-tiles button{font-size:.7rem}}`;
export const pickerJs = `(function(){var d=document;
d.addEventListener('click',function(e){
 var a=e.target.closest&&e.target.closest('.pk-to');
 if(a){var c=d.getElementById(a.getAttribute('href').slice(1));if(!c)return;e.preventDefault();
  var s=c.closest('section'),all=s.querySelector('[data-f="all"]'),more=s.querySelector('[data-showmore]');
  if(all)all.click();if(c.hidden&&more)more.click();
  d.querySelectorAll('.pk-on').forEach(function(x){x.classList.remove('pk-on')});c.classList.add('pk-on');
  var g=c.parentNode;g.scrollLeft+=c.getBoundingClientRect().left-g.getBoundingClientRect().left-16;
  c.scrollIntoView({block:'center',inline:'nearest'});return}
 var b=e.target.closest&&e.target.closest('.pk-cta');
 if(b)setTimeout(function(){d.querySelectorAll('#bk-dlg [name=regarding]').forEach(function(r){if(r.value===b.getAttribute('data-concern'))r.checked=true})},0);
});})();`;

// Hero: treatment photo with a strip under it naming the clinic's device. Needs heroCss on the page.
const tick = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 10.5l3.2 3.2L15 6.5"/></svg>';
export const heroStrip = ($, o) => {
  const html = `<img class="hf-pic" src="${o.src}" alt="${o.alt}" width="${o.w}" height="${o.h}" fetchpriority="high"><div class="hf-cap"><p><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M10 2.5l6 2.5v4.5c0 3.8-2.6 6.9-6 8-3.4-1.1-6-4.2-6-8V5z"/><path d="M7.3 10l1.9 1.9 3.6-3.8"/></svg><span><b>${o.title}</b><small>${o.sub}</small></span></p><ul>${o.points.map((x) => `<li>${tick}${x}</li>`).join("")}</ul></div>`;
  const $m = $(".cp-hero .cp-hero-m"), $d = $(".cp-hero .cp-hero-d");
  if (!$m.length || !$d.length) throw new Error("Hero not found");
  $m.replaceWith(`<div class="cp-hero-m hf">${html}</div>`);
  $d.addClass("hf").html(html);
};
export const heroCss = `
.hf{overflow:hidden}
div.cp-hero-m.hf{aspect-ratio:auto}
.hf-pic{display:block;width:100%;height:auto;aspect-ratio:3/2;object-fit:cover}
.hf-cap{padding:.7rem .95rem;background:var(--cp-forest);color:var(--cp-cream)}
.hf-cap p{display:flex;align-items:center;gap:.7rem;margin:0}
.hf-cap p svg{flex:none;width:1.7rem;height:1.7rem;color:#d9b48c}
.hf-cap b{display:block;font-size:.95rem;font-weight:500;line-height:1.25}
.hf-cap small{display:block;margin-top:.1rem;font-size:.78rem;opacity:.85}
.hf-cap ul{display:none}
@media(min-width:1024px) and (max-width:1199px){div.cp-hero-m.hf{display:block}.cp-hero-d.hf{display:none}.cp-hero>div:has(.hf){grid-template-columns:minmax(0,1fr)}}
@media(min-width:1200px){div.cp-hero-m.hf{display:none}.cp-hero>div:has(.hf){grid-template-columns:minmax(0,.76fr) minmax(0,1.24fr)}.cp-hero .cp-hero-in{padding:2.75rem 2.5rem}.cp-hero-d.hf{display:flex;flex-direction:column}.cp-hero-d .hf-pic{flex:1 1 0;min-height:0;aspect-ratio:auto;object-position:60% center}.hf-cap{padding:1.6rem 1.75rem 1.75rem}.hf-cap p svg{width:2.3rem;height:2.3rem}.hf-cap b{font-size:1.2rem}.hf-cap small{font-size:.9rem}.hf-cap ul{display:flex;flex-wrap:wrap;gap:.5rem 1.25rem;margin:1.1rem 0 0;padding:1.1rem 0 0;border-top:1px solid rgba(255,255,255,.16);list-style:none;font-size:.86rem}.hf-cap li{display:flex;align-items:center;gap:.4rem}.hf-cap li svg{width:1rem;height:1rem;color:#d9b48c}}`;

// Machine section: picture with numbered dots and labels (.mk), and .mk-more / .mk-modes to fold the long tab block on phones.
export const machineCss = `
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

/* hair pages: timeline thumbs, aftercare photo, booking banner (.hh), stage cards (.cp-depth) */
export const hairCss = `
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
#results .cp-gallery img{aspect-ratio:1;object-fit:cover;width:100%;height:auto}`;
