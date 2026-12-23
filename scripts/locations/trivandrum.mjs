// Rebuilds /locations/trivandrum/ as a full landing page for the Kowdiar clinic (Dec 2026).
// Facts come from the clinic's own sheets: "TREATMENT, MACHINES LOCATION WISE.xlsx" (TVM tab: treatments and machines),
// the Dec 2026 Business Profile audit (hours 9:30-18:30 all week, 4.9 from 130 reviews, open since Apr 2023), and the
// Trivandrum Google Ads keyword plan + campaign clicks (which treatments people in Trivandrum look for most).
// Reviews are the real ones already on the home page, quoted as written.
// Usage (from facelit-site/): node scripts/locations/trivandrum.mjs content/pages/locations__trivandrum.json
import fs from "node:fs";
import * as k from "../treatment-kit/kit.mjs";
const { shell, head, list, tabs, accordion, arrow, plus, tick, warn } = k;

const A = "/wp-content/uploads/2026/08/", B = "/wp-content/uploads/2026/07/", M = "/wp-content/uploads/2026/11/";
const TEL = "tel:+917356657222", TEL_T = "73566 57222";
const WA = "https://wa.me/917356657222?text=" + encodeURIComponent("Hi Facelit Trivandrum! I found you on facelit.in. I'd like to book a consultation at your Trivandrum clinic (Jawahar Nagar, Kowdiar). Could you please share the available slots?");
const MAPS = "https://www.google.com/maps/place/Facelit+Skin+Hair+Wellness/@8.5151281,76.9629697,17z/data=!3m1!4b1!4m6!3m5!1s0x3b05bb1e6ffd4c5b:0x3368023bc3828dd0!8m2!3d8.5151281!4d76.9655446";
const ADDR = "C10, Jawahar Nagar, Kowdiar, Thiruvananthapuram, Kerala 695003";
const amp = (u) => u.replace(/&/g, "&amp;");
const svg = (p, sw = 1.6) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const I = {
  pin: svg('<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'),
  phone: svg('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>'),
  nav: svg('<path d="M3 11l18-8-8 18-2-8-8-2z"/>'),
  clock: svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  car: svg('<path d="M5 16V11l2-5h10l2 5v5"/><path d="M3 16h18v3H3z"/><circle cx="7.5" cy="13.5" r=".8" fill="currentColor"/><circle cx="16.5" cy="13.5" r=".8" fill="currentColor"/>'),
  wa: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg>`,
  star: `<svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 1.4 9.8 5.7l4.7.4-3.6 3.1 1.1 4.5L8 11.4l-3.9 2.3 1.1-4.5L1.5 6.1l4.7-.4z"/></svg>`,
};
const callBtn = (cls = "tv-btn") => `<a href="${TEL}" class="${cls}" data-fx-open="call" data-fx-loc="Trivandrum">${I.phone}<span>Call ${TEL_T}</span></a>`;
const waBtn = (cls = "tv-btn tv-btn--wa") => `<a href="${amp(WA)}" class="${cls}" target="_blank" rel="noopener" data-fx-open="whatsapp" data-fx-loc="Trivandrum">${I.wa}<span>WhatsApp</span></a>`;
const mapBtn = (cls = "tv-btn tv-btn--o") => `<a href="${amp(MAPS)}" class="${cls}" target="_blank" rel="noopener">${I.nav}<span>Directions</span></a>`;

/* ---------------- Hero ----------------
 * The original location-page photo (loc-hero.webp) stays as the hero image (user, 2026-12-23).
 * Desktop: full-bleed photo behind the text, as before. Phones: the photo sits directly under the H1. */
const HERO_IMG = A + "loc-hero.webp";
const HERO_ALT = "Facelit skin, hair and laser clinic in Kowdiar, Trivandrum";
const OG_IMG = A + "facelit-trivandrum-clinic-scaled-1.webp";
const heroFacts = [["4.9 ★", "Google rating, 130 reviews"], ["30+", "treatments at Kowdiar"], ["7 days", "9:30 am to 6:30 pm"], ["11", "advanced machines"]];
const heroHtml = `
 <section class="mx-auto max-w-7xl px-5 pb-4 pt-32 sm:px-8 sm:pb-5 sm:pt-36">
 <div class="liquid-glass--section overflow-hidden rounded-[1.75rem] border border-ink/8 lg:rounded-[2.35rem] tv-hero">
 <img class="tv-hero-bg" src="${HERO_IMG}" alt="" width="1828" height="976" fetchpriority="high" decoding="async">
 <div class="tv-hero-in">
 <div class="mb-5 flex flex-wrap gap-2">${["Kowdiar, Thiruvananthapuram", "Doctor-led", "Since 2023"].map((t) => `<span class="rounded-full border border-forest/15 bg-white/35 px-3 py-1.5 text-[10px] font-medium tracking-[0.13em] text-forest uppercase">${t}</span>`).join("")}</div>
 <h1 class="max-w-3xl font-serif-medium text-[2.15rem] leading-[1.12] tracking-tight text-forest sm:text-5xl md:text-[3.15rem]">Skin, Hair and Laser Clinic in Kowdiar, Trivandrum</h1>
 <img src="${HERO_IMG}" alt="${HERO_ALT}" width="1828" height="976" class="cp-hero-m tv-hero-m" fetchpriority="high" decoding="async">
 <div class="prose mt-6 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg"><p>Facelit's flagship clinic is in Jawahar Nagar, Kowdiar, a few minutes from Vellayambalam and Sasthamangalam. People from across Trivandrum come here for pigmentation, acne, dull skin, hair fall, unwanted hair and weight concerns. A doctor sees you first, and every treatment and machine Facelit offers in Kerala is under this one roof.</p></div>
 <div class="cp-facts" role="list">${heroFacts.map(([b, s]) => `<div class="cp-fact" role="listitem"><b>${b}</b><span>${s}</span></div>`).join("")}</div>
 <div class="mt-8 flex flex-wrap items-center gap-3">
 <a href="/appointment/" class="btn-3d-forest btn-press inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium whitespace-nowrap">Book Now</a>
 <a href="${amp(WA)}" target="_blank" rel="noopener" data-fx-open="whatsapp" data-fx-loc="Trivandrum" class="btn-press liquid-glass--chip inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium whitespace-nowrap text-ink">WhatsApp us</a>
 </div>
 </div>
 </div>
 </section>`;

const jumpHtml = k.jump([["treatments", "Treatments"], ["finder", "Find your plan"], ["kowdiar-machines", "Machines"], ["kowdiar-doctor", "Doctors"], ["local-care", "Trivandrum care"], ["results", "Reviews &amp; videos"], ["faq", "FAQs"], ["clinic-info", "Timings &amp; map"]]);

/* ---------------- Clinic info: address, live open/closed, actions, map (placed near the bottom, user 2026-12-23) ---------------- */
const info = shell("clinic-info", `
 <div class="tv-info">
 <div class="tv-info-main">
 ${head("Visit us", "Visit Facelit Kowdiar: Address, Timings and Map", "")}
 <p class="tv-open" data-tv-open><i aria-hidden="true"></i><span>Open all week, 9:30 am to 6:30 pm</span></p>
 <dl class="tv-dl">
 <div><dt>${I.pin}Address</dt><dd>${ADDR}</dd></div>
 <div><dt>${I.clock}Timings</dt><dd>Monday to Sunday, 9:30 am to 6:30 pm. Please call ahead on public holidays.</dd></div>
 <div><dt>${I.phone}Phone</dt><dd><a href="${TEL}" data-fx-track="call" data-fx-loc="Trivandrum">+91 ${TEL_T}</a> (calls and WhatsApp)</dd></div>
 <div><dt>${I.car}Parking</dt><dd>Parking on site. Autos and taxis can drop you at the door.</dd></div>
 </dl>
 <div class="tv-acts">${callBtn()}${waBtn()}${mapBtn()}</div>
 </div>
 <div class="tv-map">
 <iframe title="Map showing Facelit clinic in Jawahar Nagar, Kowdiar, Trivandrum" src="https://www.google.com/maps?q=8.5151281%2C76.9655446&amp;z=16&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
 <a href="${amp(MAPS)}" target="_blank" rel="noopener" class="tv-map-btn">${I.nav}Open in Google Maps</a>
 </div>
 </div>`);

/* ---------------- Treatment menu (popular first) ----------------
 * Popular = what Trivandrum searches and clicks on most (Dec 2026 keyword plan + Google Ads campaign clicks):
 * medi-facials/HydraFacial, pigmentation, hair loss, laser hair reduction, weight loss, skin tags/warts. */
// [name, url|null, cats, label, desc, tags[], how, downtime, sessions]
const T = [
  ["Medi-Facials", null, "popular skin", "Most asked for", "Clinical facials chosen by the doctor for dull, tired or congested skin: Glow Facial, Pumpkin Facial and Hydraderm.", ["Dull skin", "Events", "Clogged pores"], "A quick skin check, then deep cleansing, exfoliation and active serums picked for your skin type.", "Minimal", "Monthly, or 2 to 3 before an event"],
  ["HydraFacial Elite", "/hydrafacial-treatments/", "popular skin", "Most asked for", "The original HydraFacial: cleanse, extract and hydrate in one 45-minute sitting, with branded serums.", ["Glow", "Pores", "Hydration"], "Vortex suction clears pores while serums with peptides and hyaluronic acid go into the skin.", "Minimal", "Monthly"],
  ["Pigmentation &amp; Melasma Laser", "/pico-450-laser/", "popular skin", "Most asked for", "PicoCare 450 picosecond laser for melasma, sun spots, freckles and stubborn tan. Only at Kowdiar.", ["Melasma", "Tan", "Dark spots"], "Ultra-short pulses break pigment into tiny particles that the body clears, with very little heat.", "0 to 2 days of mild redness", "4 to 10"],
  ["Cosmelan &amp; Depigmentation Peels", "/chemical-peel-treatment/", "popular skin", "Most asked for", "Doctor-applied peels, including Cosmelan, for melasma, patchy tan and uneven tone.", ["Melasma", "Uneven tone"], "A peel mask works on the cells that make excess pigment, followed by a home-care cream.", "5 to 7 days of peeling", "1 Cosmelan, or 4 to 6 peels"],
  ["Hair Fall Treatment", "/best-hair-treatments/", "popular hair", "Most asked for", "GFC, PRP, exosomes or QR678, chosen after a scalp check and, if needed, blood tests.", ["Hair fall", "Thinning", "Postpartum"], "Growth factors or peptides are placed into the scalp to wake up weak follicles.", "Minimal", "4 to 8, a month apart"],
  ["Laser Hair Reduction", "/laser-hair-reduction/", "popular body", "Most asked for", "Candela GentleMax Pro and InMode Optimas for the face, underarms, arms, legs and bikini line.", ["Upper lip &amp; chin", "Underarms", "Full body"], "Laser light targets the pigment in the hair root, with settings matched to brown skin.", "Minimal", "6 to 8, 4 to 6 weeks apart"],
  ["Medical Weight Loss", "/medical-weight-management/", "popular weight", "Most asked for", "A doctor-led plan that looks for the cause first: PCOS, thyroid, insulin resistance or habits.", ["Obesity", "PCOS", "Plateaus"], "InBody scan, blood tests if needed, a Kerala meal plan and, where suitable, prescribed medicines.", "None", "Reviews every 2 to 4 weeks"],
  ["Skin Tag, Wart &amp; Mole Removal", "/skin-tag-removal-trivandrum-cautery-treatment/", "popular skin", "Most asked for", "Quick removal of skin tags, warts and small moles on the neck, face and underarms with cautery.", ["Skin tags", "Warts", "Moles"], "The doctor checks each growth, numbs the area and removes it with radiofrequency cautery.", "Small scabs for 5 to 7 days", "Usually 1"],
  ["Anti-Acne &amp; Black Peels", "/chemical-peel-treatment/", "skin", "Skin", "Medical peels that calm active acne, unclog pores and fade the marks breakouts leave.", ["Acne", "Oily skin", "Marks"], "Acids such as salicylic and mandelic loosen oil and dead skin inside pores.", "0 to 5 days", "4 to 6"],
  ["Cold Plasma for Acne", null, "skin", "Skin", "Dr Platon cold plasma to settle inflamed acne and help skin heal, without heat or needles.", ["Active acne", "Healing"], "Cold plasma reduces acne bacteria on the skin surface and supports repair.", "Minimal", "4 to 6"],
  ["CO2 Fractional Laser", "/co2-fractional-laser/", "skin", "Skin", "CO2 plus Erbium Glass 1550nm laser for pitted acne scars, chickenpox marks and rough texture.", ["Acne scars", "Texture", "Pores"], "Tiny columns of laser energy resurface the skin and trigger new collagen.", "3 to 5 days", "3 to 5"],
  ["Vivace MNRF", "/mnrf-treatment/", "skin ageing", "Skin", "Microneedling with radiofrequency for acne scars, open pores and early skin laxity.", ["Scars", "Open pores", "Tightening"], "Fine needles deliver radiofrequency heat under the skin to rebuild collagen.", "1 to 3 days", "3 to 4"],
  ["Microneedling", "/microneedling/", "skin", "Skin", "Dermapen microneedling for shallow scars, pores and fine lines.", ["Scars", "Pores"], "Controlled micro-injuries prompt the skin to repair itself with fresh collagen.", "1 to 3 days", "3 to 6"],
  ["Exosome Skin &amp; Exosome Peel", "/exosomes-skin-treatment/", "skin ageing", "Skin", "Lab-made exosomes to speed repair, calm sensitive skin and bring back glow.", ["Dullness", "Healing"], "Exosomes carry repair signals into the skin, often after microneedling or a peel.", "0 to 2 days", "4 to 6"],
  ["PRP Face", "/prp-face-treatment/", "skin ageing", "Skin", "Your own platelets for glow, fine lines and tired under-eye skin.", ["Dark circles", "Fine lines"], "Platelet-rich plasma from a small blood sample is applied or injected into the skin.", "0 to 2 days", "3 to 6"],
  ["Tattoo Removal", "/pico-450-laser/", "skin", "Skin", "PicoCare 450 laser to fade black and coloured tattoos over a course of sessions. Only at Kowdiar.", ["Tattoos"], "Picosecond pulses shatter ink so the body can clear it.", "Scabbing for about a week", "4 to 10"],
  ["Photo Facial", null, "skin", "Skin", "Light-based treatment for redness, sun damage and uneven tone.", ["Redness", "Sun damage"], "Broad-spectrum light targets pigment and small vessels in the upper skin.", "Minimal", "3 to 5"],
  ["Keloid Treatment", null, "skin", "Skin", "Steroid injections to flatten and soften raised keloid and thick scars.", ["Keloids", "Raised scars"], "The doctor injects medicine directly into the scar to shrink it over time.", "Minimal", "Every 4 to 6 weeks"],
  ["Anti-Wrinkle Injections", "/botox-treatments/", "ageing", "Anti-ageing", "Relaxes the muscles behind forehead lines, frown lines and crow's feet.", ["Forehead lines", "Crow's feet"], "Tiny doses are placed into specific muscles by the doctor.", "Minimal", "Every 3 to 4 months"],
  ["Hydrating Fillers", "/hydrating-fillers-treatment/", "ageing", "Anti-ageing", "Hyaluronic acid for lips, cheeks, under-eye hollows and jawline.", ["Lips", "Under-eyes", "Volume"], "Gel is placed with a fine needle or cannula to restore volume and shape.", "1 to 3 days of mild swelling", "Lasts 6 to 18 months"],
  ["Profhilo", "/profhilo-treatment/", "ageing", "Anti-ageing", "An ultra-pure skin booster that hydrates and firms thin, crepey skin.", ["Crepey skin", "Neck"], "Five small injection points on each side spread the booster under the skin.", "1 day", "2, a month apart"],
  ["PDRN &amp; Skin Boosters", "/pdrn-skin-treatment-in-kerala/", "ageing skin", "Anti-ageing", "PDRN and other boosters for repair, glow and fine texture.", ["Glow", "Repair"], "Micro-injections deliver repair molecules evenly across the face.", "1 day", "3, two to four weeks apart"],
  ["Thread Lift", null, "ageing", "Anti-ageing", "PDO, cog and mono threads to lift and support sagging cheeks and jawline.", ["Sagging", "Jawline"], "Dissolvable threads are placed under the skin to lift and trigger collagen.", "3 to 5 days", "Usually 1"],
  ["HIFU (Ultraformer III)", "/hifu/", "ageing body", "Anti-ageing", "Focused ultrasound that lifts the jawline, jowls, brows and double chin without surgery.", ["Jowls", "Double chin"], "Ultrasound heats deep lifting layers so they tighten over 2 to 3 months.", "Minimal", "1 for most"],
  ["GFC Hair Treatment", "/gfc-hair-treatment/", "hair", "Hair", "Growth factors concentrated from your own blood, stronger than standard PRP.", ["Pattern thinning", "Crown"], "Concentrated growth factors are injected into thinning areas.", "Minimal", "4 to 6"],
  ["PRP Hair Treatment", "/hair-prp/", "hair", "Hair", "Your own platelets injected into the scalp to strengthen weak roots.", ["Early hair fall"], "Platelet-rich plasma is placed into the scalp with fine needles.", "Minimal", "4 to 6"],
  ["QR678 Hair Growth", "/qr678-hair-growth/", "hair", "Hair", "A patented peptide formula given as quick microinjections, no blood draw needed.", ["Hair fall", "Thinning"], "Peptides that support the hair growth cycle are injected into the scalp.", "Minimal", "6 to 8"],
  ["Exosome Hair Treatment", "/exosomes-hair-treatments/", "hair", "Hair", "Concentrated growth signals with scalp microneedling, also suited to postpartum shedding.", ["Thinning", "Weak roots"], "Exosomes go into the scalp after gentle microneedling.", "0 to 1 day", "4 to 6"],
  ["Scalp Peel &amp; Dandruff Care", "/scalp-treatment-in-trivandrum/", "hair", "Hair", "Clears flakes, oil build-up and itch that get worse in the monsoon.", ["Dandruff", "Itchy scalp"], "A medical peel lifts build-up from the scalp, with prescription care if needed.", "None", "3 to 4"],
  ["CM Slim &amp; HIPEX Chair", "/cm-slim-hipex-chair/", "body weight", "Body", "Muscle toning and fat reduction for tummy, arms and thighs, plus the HIPEX chair for pelvic floor strength. Only at Kowdiar.", ["Belly fat", "Pelvic floor"], "Electromagnetic energy makes muscles contract thousands of times in a session.", "None", "4, over 2 weeks"],
  ["Glutathione &amp; Antioxidant IV", "/glutathione-iv-drip/", "body skin", "Body", "Antioxidant drips that support brighter, more even skin and general wellness.", ["Dull skin", "Wellness"], "A doctor-checked drip given over about 30 to 45 minutes.", "None", "4 to 8, weekly"],
  ["InBody Body Composition", "/body-composition-analysis/", "body weight", "Body", "An InBody 380 scan that measures fat, muscle and visceral fat in about a minute.", ["Weight plans", "Fitness"], "You stand on the scanner holding two handles. No needles, no undressing.", "None", "Retest every 4 to 8 weeks"],
  ["Nutrition Counselling", "/nutrition-counselling/", "weight", "Body", "Practical Kerala meal plans for weight, PCOS and diabetes. No crash diets, and you keep your rice.", ["Weight", "PCOS"], "A food and lifestyle review, then a plan you can follow at home and work.", "None", "Regular follow-ups"],
];
const NT = T.length;
// Treatments as tap-to-open groups (user, 2026-12-23: shorter on mobile, more interactive). Each treatment sits in one
// group; "Most asked for" is open by default. A search box filters every group at once.
const GROUPS = [
  ["popular", "Most asked for in Trivandrum", "What people in Trivandrum search for and book most", icon("star")],
  ["skin", "Skin, acne and scars", "Peels, lasers, cold plasma, scar and growth removal", icon("spark")],
  ["ageing", "Anti-ageing and lifting", "Injectables, boosters, threads and HIFU", icon("lift")],
  ["hair", "Hair fall and scalp", "GFC, PRP, QR678, exosomes and scalp care", icon("hair")],
  ["body", "Body, weight and wellness", "CM Slim, IV drips, InBody and nutrition", icon("body")],
];
function icon(n) {
  const p = { star: '<path d="M12 3l2.6 5.6 6 .6-4.5 4 1.3 6L12 16.2 6.6 19.2l1.3-6-4.5-4 6-.6z"/>', spark: k.icons.spark, lift: k.icons.lift,
    hair: '<path d="M6 20c0-7 1-13 6-16"/><path d="M10 20c0-6 1-10 4-13"/><path d="M14 20c0-5 1-8 4-10"/>', body: '<path d="M9 3c-.5 4 .5 6 0 9s-2 5-1 9"/><path d="M15 3c.5 4-.5 6 0 9s2 5 1 9"/>' }[n];
  return svg(p);
}
const groupOf = (c) => (/popular/.test(c) ? "popular" : /^skin/.test(c) ? "skin" : /^ageing/.test(c) ? "ageing" : /^hair/.test(c) ? "hair" : "body");
// Extra words people type, so the search finds the right card.
const KW = { "Medi-Facials": "facial glow bridal wedding dull", "Pigmentation &amp; Melasma Laser": "pigment melasma tan dark spots freckles pico", "Cosmelan &amp; Depigmentation Peels": "pigment melasma tan peel",
  "Hair Fall Treatment": "hair loss baldness thinning alopecia", "Laser Hair Reduction": "hair removal facial hair upper lip chin underarm pcos lhr", "Medical Weight Loss": "obesity belly fat weight loss pcos thyroid diabetes",
  "Skin Tag, Wart &amp; Mole Removal": "skin tag wart mole growth cautery", "Anti-Acne &amp; Black Peels": "acne pimples breakouts oily blackheads", "Cold Plasma for Acne": "acne pimples", "CO2 Fractional Laser": "acne scars chickenpox pits",
  "Anti-Wrinkle Injections": "botox wrinkles lines", "Hydrating Fillers": "lips under eye dark circles hollows", "HIFU (Ultraformer III)": "sagging double chin jawline lift wrinkles", "Thread Lift": "sagging lift wrinkles",
  "Scalp Peel &amp; Dandruff Care": "dandruff itchy scalp", "CM Slim &amp; HIPEX Chair": "belly fat tummy abs pelvic floor", "Glutathione &amp; Antioxidant IV": "skin whitening brightening glow iv drip" };
const plain = (s) => s.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").toLowerCase();
const row = ([n, url, c, , d, tags, how, down, sess]) => `<article class="tv-tr" data-s="${plain([n, d, tags.join(" "), KW[n] || ""].join(" ")).replace(/"/g, "")}"><details>
 <summary><h3 class="font-serif">${n}</h3><small>${tags.join(" · ")}</small><span class="tv-tr-p" aria-hidden="true">${plus}</span></summary>
 <div class="tv-tr-b"><p>${d}</p><dl><div><dt>How it works</dt><dd>${how}</dd></div><div><dt>Downtime</dt><dd>${down}</dd></div><div><dt>Sessions</dt><dd>${sess}</dd></div></dl>
 <div class="tv-tr-a">${url ? `<a href="${url}" class="tv-tr-more">About this treatment ${arrow}</a>` : ""}<a href="/appointment/" class="tv-tr-book">Book now</a></div></div>
 </details></article>`;
const treatHtml = `
 <div class="tv-tx" data-tx>
 <label class="tv-search">${svg('<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>')}<span class="sr-only">Search treatments</span><input type="search" placeholder="Search a concern, e.g. melasma or hair fall" autocomplete="off" data-tx-q></label>
 <div class="tv-qchips" aria-label="Popular searches">${["Melasma", "Acne", "Tan", "Hair fall", "Facial hair", "Belly fat", "Wrinkles"].map((q) => `<button type="button" data-tx-chip>${q}</button>`).join("")}</div>
 <p class="tv-tx-none" hidden data-tx-none>No exact match. Tell us your concern on <a href="${amp(WA)}" target="_blank" rel="noopener" data-fx-open="whatsapp" data-fx-loc="Trivandrum">WhatsApp</a> and the team will guide you.</p>
 ${GROUPS.map(([g, t, sub, ic], gi) => { const rows = T.filter((r) => groupOf(r[2]) === g); return `<details class="tv-grp" data-grp${gi === 0 ? " data-first" : ""}>
 <summary><span class="tv-grp-ic">${ic}</span><span class="tv-grp-t"><b class="font-serif">${t}</b><small>${sub}</small></span><span class="tv-grp-n" data-grp-n>${rows.length}</span><span class="tv-grp-p" aria-hidden="true">${plus}</span></summary>
 <div class="tv-grp-list">${rows.map(row).join("\n ")}</div>
 </details>`; }).join("\n ")}
 </div>`;
const treatments = shell("treatments", `${head("Treatments at Kowdiar", "Skin, Hair, Laser and Body Treatments in Trivandrum", `Our Kowdiar clinic offers ${NT} treatments, more than any other Facelit. Open a group, or search your concern, then tap a treatment to see how it works, the downtime and the usual number of sessions.`)}${treatHtml}`);

/* ---------------- Plan finder (kit finder markup, per-image class) ---------------- */
const F = [
  { v: "pig", label: "Pigmentation &amp; melasma", img: [A + "black-marks.webp", "Dark patches and pigmentation on the cheek of a woman with brown skin", 1080, 1080], title: "Fading pigmentation and melasma",
    text: "Kowdiar is the only Facelit clinic with the PicoCare 450 laser, the machine we rely on most for melasma, sun spots and stubborn tan. Most plans pair it with a peel and a strict sunscreen routine, because Trivandrum's sun undoes results quickly.",
    now: "Consultation and a test spot, then laser toning every 2 to 4 weeks", event: "Start about 3 months ahead: peel first, laser toning after, nothing new in the final 2 weeks",
    sessions: "4 to 10", combine: "Cosmelan peel, glutathione IV, prescription creams", link: ["/pico-450-laser/", "About PicoCare 450 laser"] },
  { v: "glow", label: "Dull skin &amp; glow", img: [A + "FACIAL12-scaled-1.webp", "Woman having a clinical medi-facial mask applied at a skin clinic", 1600, 1600], title: "Getting your glow back",
    text: "The visit Trivandrum books most. A HydraFacial or medi-facial clears congested pores and hydrates skin worn out by sun, sweat and long hours in air-conditioning, and you can go straight back to work.",
    now: "HydraFacial Elite or a Glow medi-facial, done the same day", event: "A brightening peel 3 to 4 weeks before, then a HydraFacial 3 to 5 days before the day",
    sessions: "1 before an event, then monthly", combine: "Glutathione IV, exosomes, skin boosters", link: ["/hydrafacial-treatments/", "About HydraFacial"] },
  { v: "acne", label: "Acne &amp; scars", img: [B + "256-r.webp", "Doctor treating acne scars on an Indian woman's cheek with an MNRF handpiece", 1080, 1080], title: "Clearing acne, then the marks and scars",
    text: "Humid weather keeps oily skin busy all year. We settle active breakouts first with medical peels, cold plasma and prescriptions, then treat the dark marks and pitted scars they leave behind.",
    now: "Anti-acne peels and cold plasma sessions, with prescription care", event: "Begin 2 to 3 months ahead, because scar lasers need time to heal between sessions",
    sessions: "4 to 6 for acne, 3 to 5 for scars", combine: "CO2 laser or MNRF for scars, HydraFacial", link: ["/acne-scar-treatment-in-trivandrum/", "Acne scar treatment in Trivandrum"] },
  { v: "hair", label: "Hair fall &amp; thinning", img: [A + "hair-after-scaled-1.webp", "Thick, even hair at the parting of an Indian man after hair fall treatment", 1920, 2560], title: "Stopping hair fall and thinning",
    text: "Stress, crash diets, thyroid problems, PCOS, new motherhood and the long monsoon all show up as hair fall. The doctor checks your scalp and may ask for blood tests before suggesting a plan.",
    now: "Scalp check and blood tests, then PRP, GFC or QR678 sessions", event: "Start 4 to 6 months ahead, because new growth takes time to show",
    sessions: "4 to 8, about a month apart", combine: "Scalp peel, exosomes, nutrition advice", link: ["/best-hair-treatments/", "All hair treatments"] },
  { v: "lhr", label: "Unwanted hair", img: [M + "gentlemax-pro-machine.webp", "Candela GentleMax Pro laser hair reduction machine at Facelit Kowdiar", 355, 830], cls: "cp-img cp-img--43 tv-contain", title: "Reducing unwanted hair for good",
    text: "Upper lip, chin, underarms or full body. We use the Candela GentleMax Pro and InMode Optimas, with settings chosen for brown skin and your hair type. Facial hair linked to PCOS gets a medical check too.",
    now: "A patch test, then your first session; repeat every 4 to 6 weeks", event: "Start about 6 months ahead to finish most sessions before the day",
    sessions: "6 to 8", combine: "PCOS and hormone check if needed", link: ["/laser-hair-reduction/", "About laser hair reduction"] },
  { v: "tags", label: "Skin tags &amp; warts", img: [A + "about-hero.webp", "Facelit doctor examining a patient's skin during a consultation in Trivandrum", 1151, 768], title: "Removing skin tags, warts and moles",
    text: "Small growths on the neck, underarms and face are common and quick to remove. The doctor checks each one first, then removes it with radiofrequency cautery after numbing the area.",
    now: "Cautery in a single visit for most small tags and warts", event: "Have them removed at least 2 weeks before, so the small scabs can heal",
    sessions: "Usually 1", combine: "A full skin check, scar care afterwards", link: ["/skin-tag-removal-trivandrum-cautery-treatment/", "Skin tag removal in Trivandrum"] },
  { v: "wt", label: "Weight &amp; belly fat", img: [A + "obesity-weight-management-hero-1.webp", "Fit, smiling Indian woman holding a glass of water after a weight management programme", 1769, 1180], title: "Losing weight with a doctor's help",
    text: "We start with an InBody 380 scan that shows fat, muscle and visceral fat. The doctor looks for causes such as PCOS, thyroid or insulin resistance, then builds a plan around the food you actually eat in Kerala.",
    now: "InBody scan and a doctor review, then your plan the same week", event: "Start 3 to 6 months ahead for steady, safe weight loss",
    sessions: "Reviews every 2 to 4 weeks", combine: "CM Slim for stubborn belly fat, nutrition counselling", link: ["/medical-weight-management/", "About medical weight management"] },
];
const finderHtml = `
 <div class="cp-finder" data-finder data-dt="now">
 <div class="cp-fq"><p class="cp-fq-l"><span>1</span>What would you like help with?</p>
 <div class="cp-fchips">${F.map((r, i) => `<button type="button" data-c="${r.v}" aria-pressed="${i === 0}">${r.label}</button>`).join("")}</div></div>
 <div class="cp-fq"><p class="cp-fq-l"><span>2</span>When do you want results?</p>
 <div class="cp-fchips"><button type="button" data-d="now" aria-pressed="true">As soon as possible</button><button type="button" data-d="event" aria-pressed="false">Before a wedding or event</button></div></div>
 <div class="cp-fres" aria-live="polite">
 ${F.map((r, i) => `<article class="cp-fcard" data-r="${r.v}"${i ? " hidden" : ""}>
 ${k.img(r.img[0], r.img[1], r.img[2], r.img[3], r.cls || "cp-img cp-img--43")}
 <div>
 <p class="cp-fcard-eb">Your suggested plan at Kowdiar</p>
 <h3 class="font-serif">${r.title}</h3>
 <p>${r.text}</p>
 <dl>
 <div><dt>How to start</dt><dd><span data-m="now">${r.now}</span><span data-m="event" hidden>${r.event}</span></dd></div>
 <div><dt>Sessions</dt><dd>${r.sessions}</dd></div>
 <div><dt>Works well with</dt><dd>${r.combine}</dd></div>
 </dl>
 <a href="/appointment/" class="cp-fbtn">Book this plan ${arrow}</a>
 <a href="${r.link[0]}" class="cp-textlink tv-flink">${r.link[1]} ${arrow}</a>
 </div>
 </article>`).join("\n ")}
 </div>
 </div>`;
const finder = shell("finder", `${head("Find your plan", "Not Sure Where to Start? Find Your Plan", "Pick your main concern and when you want to see results. You'll see the plan most people start with at our Kowdiar clinic. The doctor will confirm it at your consultation.")}${finderHtml}`);

/* ---------------- Trivandrum through the year ---------------- */
const lnk = (h, t) => `<a href="${h}">${t}</a>`;
const season = (lead, issues, helps) => `<div class="tv-season"><p class="cp-p">${lead}</p><div class="cp-two cp-two--tight tv-season-two"><div class="cp-card"><h3 class="font-serif">What we see</h3>${list(issues, warn)}</div><div class="cp-card"><h3 class="font-serif">What helps</h3>${list(helps)}</div></div></div>`;
const seasons = shell("local-care", `${head("Trivandrum skin and hair", "Skin and Hair Care for Trivandrum's Weather and Lifestyle", "Life in Trivandrum is hard on skin and hair: strong coastal sun, two monsoons, long humid months and busy workdays. This is what we see at Kowdiar through the year, and what helps.")}
 ${tabs("seasons", [
  { tab: "Summer sun", body: season("From March to May the coastal sun is at its strongest, and the humidity makes it feel worse. A scooter ride to work or an afternoon at Shanghumugham beach is enough to darken skin.",
    ["Tan on the face, neck, arms and hands", "Melasma and sun spots getting darker", "Oily skin, sweat breakouts and clogged pores", "Heat rash and redness"],
    [`Sunscreen every morning, topped up at lunch`, `${lnk("/pico-450-laser/", "PicoCare 450 laser toning")} for stubborn tan and melasma`, `${lnk("/chemical-peel-treatment/", "Medical peels")} to lift dead, tanned skin`, `${lnk("/hydrafacial-treatments/", "HydraFacial")} to clear congested pores`]) },
  { tab: "Two monsoons", body: season("Trivandrum gets both the south-west monsoon (June to September) and the north-east monsoon (October to November). That means months of damp air, wet hair and clothes that never fully dry.",
    ["Dandruff, an itchy scalp and more hair fall", "Fungal infections in skin folds", "Dull, congested skin and back acne", "Frizzy, weak hair"],
    [`${lnk("/scalp-treatment-in-trivandrum/", "Scalp peels")} and prescription care for dandruff`, "A doctor's check for any itchy rash, rather than over-the-counter creams", `${lnk("/best-hair-treatments/", "Hair fall treatment")} such as PRP, GFC or QR678`, "Drying hair fully before tying it up"]) },
  { tab: "Wedding season", body: season("Chingam (August to September) and the months around Medam are busy wedding seasons in Kerala. Most brides, grooms and families want to look their best, and the best results come from starting early.",
    ["Last-minute pigmentation and tan", "Stress breakouts before the day", "Unwanted facial and body hair", "Dull skin from late nights and travel"],
    [`Start 3 to 6 months ahead with ${lnk("/bridal-skincare-in-trivandrum/", "a bridal skin plan")}`, "Laser hair reduction early, so most sessions are done", "Peels and laser toning in the middle months", "HydraFacial or a medi-facial 3 to 5 days before, nothing new after that"]) },
  { tab: "Desk jobs", body: season("Long hours at Technopark, in offices or on night shifts mean air-conditioned rooms, screens, skipped meals and too little sleep. Because we are open all seven days, many people book on a Saturday or Sunday.",
    ["Dehydrated, dull skin from air-conditioning", "Dark circles and tired under-eyes", "Stress-related hair fall", "Slow weight gain around the waist"],
    [`${lnk("/hydrafacial-treatments/", "HydraFacial")} or skin boosters for hydration`, `${lnk("/dark-circles-causes-best-treatments-in-trivandrum/", "Dark circle treatment")} after finding the cause`, "Blood tests and a hair fall plan", `${lnk("/body-composition-analysis/", "An InBody scan")} and ${lnk("/medical-weight-management/", "a doctor-led weight plan")}`]) },
  { tab: "Home from the Gulf", body: season("Many Trivandrum families have someone working in the Gulf or abroad. If you are home for only a few weeks, tell us your dates and we will plan around them.",
    ["Sun damage and pigmentation from desert heat", "Hair fall from hard water and stress", "Little time for a full course of treatment"],
    ["Single-visit options: HIFU, HydraFacial, anti-wrinkle injections or fillers", "Starting a laser or peel course at Kowdiar and continuing your home care abroad", "WhatsApp follow-ups with our team after you fly back", "Overseas phone numbers are fine in our booking form"]) },
 ])}`);

/* ---------------- Machines at Kowdiar: spotlight showcase ----------------
 * One large machine at a time (swipe on phones, arrows/rail everywhere). The cut-out photos have white backgrounds,
 * so they are blended onto a warm stage with mix-blend-mode:multiply instead of sitting in white boxes. */
// [name, type, image|null, w, h, onlyHere, bestFor[], text, sessions, link|null]
const MACH = [
  ["PicoCare 450", "Picosecond laser", M + "picocare-450-machine.webp", 470, 790, true, ["Melasma", "Pigmentation", "Tan", "Freckles", "Tattoos"],
    "Pulses lasting trillionths of a second shatter pigment and tattoo ink into tiny particles, with far less heat than older lasers. That makes it our first choice for melasma and pigmentation on brown skin.", "4 to 10 sessions, 2 to 4 weeks apart", "/pico-450-laser/"],
  ["CO2 + Erbium Glass 1550nm", "Fractional laser", A + "WhatsApp-Image-2025-01-24-at-15.28.39_e9c9182a.webp", 331, 343, true, ["Acne scars", "Chickenpox scars", "Open pores", "Rough texture"],
    "Two lasers in one machine. Tiny columns of energy resurface scarred skin and trigger new collagen, while the 1550nm mode works gently on pores and fine texture.", "3 to 5 sessions, 4 to 6 weeks apart", "/co2-fractional-laser/"],
  ["Vivace MNRF", "Microneedling radiofrequency", M + "vivace-mnrf-machine.webp", 320, 740, false, ["Acne scars", "Open pores", "Loose skin", "Stretch marks"],
    "Fine insulated needles deliver radiofrequency heat under the skin, rebuilding collagen beneath scars and enlarged pores while keeping the surface largely intact.", "3 to 4 sessions, a month apart", "/mnrf-treatment/"],
  ["Ultraformer III", "HIFU lifting", M + "ultraformer-iii-machine.webp", 294, 730, false, ["Jowls", "Double chin", "Jawline", "Brow lift"],
    "Focused ultrasound heats the deep lifting layers of the face and neck. Skin tightens gradually over 2 to 3 months, without surgery or needles.", "1 session for most people", "/hifu/"],
  ["HydraFacial Elite", "Original HydraFacial", M + "hydrafacial-elite-machine.webp", 420, 750, false, ["Clogged pores", "Dull skin", "Dehydration", "Events"],
    "The original HydraFacial with patented vortex tips and branded serums. It cleanses, extracts and hydrates in one sitting, so you leave with clean, glowing skin.", "Monthly, or before an event", "/hydrafacial-treatments/"],
  ["Candela GentleMax Pro", "Laser hair reduction", M + "gentlemax-pro-machine.webp", 355, 830, false, ["Upper lip and chin", "Underarms", "Arms and legs", "Bikini line"],
    "A dual-wavelength laser with built-in cooling. The Nd:YAG mode suits brown skin, so unwanted hair can be reduced safely on Indian skin types.", "6 to 8 sessions, 4 to 6 weeks apart", "/laser-hair-reduction/"],
  ["InMode Optimas", "Laser, light and RF platform", M + "inmode-optimas-machine.webp", 350, 744, false, ["Hair reduction", "Pigmentation", "Redness", "Photo facial"],
    "One platform with several handpieces for laser hair reduction, light-based photo facials and treatments for pigmentation and visible redness.", "Depends on the treatment", null],
  ["CM Slim + HIPEX Chair", "Body contouring", M + "cm-slim-machine.webp", 310, 588, true, ["Belly fat", "Muscle tone", "Arms and thighs", "Pelvic floor"],
    "High-intensity electromagnetic energy makes muscles contract thousands of times in a session, building muscle and reducing stubborn fat. The HIPEX chair strengthens the pelvic floor while you sit fully clothed.", "4 sessions over 2 weeks", "/cm-slim-hipex-chair/"],
  ["InBody 380", "Body composition scan", null, 0, 0, true, ["Body fat", "Muscle mass", "Visceral fat"],
    "Stand on the scanner and hold two handles for about a minute. You get a printed report of fat, muscle, water and visceral fat, which we use to plan and track weight loss.", "Retest every 4 to 8 weeks", "/body-composition-analysis/"],
  ["Dr Platon Cold Plasma", "Cold plasma", null, 0, 0, false, ["Active acne", "Healing"],
    "Cold plasma reduces acne-causing bacteria on the skin and supports healing, without heat, needles or downtime.", "4 to 6 sessions", null],
  ["Skin Analyser", "Skin imaging", null, 0, 0, false, ["Pigmentation", "Pores", "Progress photos"],
    "Close-up imaging shows pigmentation, pores and texture that are hard to see in a mirror, so we can plan treatment and compare results visit by visit.", "At consultation and reviews", null],
];
const NM = MACH.length;
const machIco = svg('<rect x="6" y="3" width="12" height="18" rx="2"/><path d="M9 7h6M9 11h6"/><circle cx="12" cy="16" r="1.5"/>', 1.3);
const chev = (d) => svg(d === "l" ? '<path d="M15 5l-7 7 7 7"/>' : '<path d="M9 5l7 7-7 7"/>', 1.8);
const machHtml = `
 <div class="tv-mx" data-mx>
 <div class="tv-mx-rail" role="tablist" aria-label="Choose a machine">${MACH.map(([n, , im], i) => `<button type="button" role="tab" aria-selected="${i === 0}" data-mx-b="${i}"><span class="tv-mx-th">${im ? `<img src="${im}" alt="" width="40" height="40" loading="lazy" decoding="async">` : machIco}</span>${n}</button>`).join("")}</div>
 <div class="tv-mx-track" data-mx-track tabindex="0" aria-label="Machines at Facelit Kowdiar">${MACH.map(([n, type, im, w, h, only, best, txt, sess, url], i) => `
 <article class="tv-mx-slide" role="tabpanel" aria-label="${n}" data-mx-s="${i}">
 <div class="tv-mx-vis">${only ? `<span class="tv-mx-badge">${tick("currentColor")}Only at Kowdiar</span>` : ""}<span class="tv-mx-n">${String(i + 1).padStart(2, "0")} / ${NM}</span>${im ? `<img src="${im}" alt="${n} machine at Facelit Kowdiar, Trivandrum" width="${w}" height="${h}" loading="lazy" decoding="async">` : `<span class="tv-mx-ico">${machIco}</span>`}</div>
 <div class="tv-mx-info">
 <p class="cp-eyebrow">${type}</p>
 <h3 class="font-serif">${n}</h3>
 <p class="tv-mx-txt">${txt}</p>
 <p class="tv-mx-l">Best for</p><div class="tv-mx-best">${best.map((b) => `<span>${b}</span>`).join("")}</div>
 <p class="tv-mx-sess">${k.icons.clock ? svg(k.icons.clock) : ""}<span>${sess}</span></p>
 <div class="tv-mx-acts"><a href="/appointment/" class="tv-btn">Book a session</a>${url ? `<a href="${url}" class="tv-btn tv-btn--o">See the treatment</a>` : ""}</div>
 </div>
 </article>`).join("")}
 </div>
 <div class="tv-mx-nav"><button type="button" data-mx-prev aria-label="Previous machine">${chev("l")}</button><span data-mx-count>1 / ${NM}</span><button type="button" data-mx-next aria-label="Next machine">${chev("r")}</button></div>
 </div>`;
const technology = shell("kowdiar-machines", `${head("Technology", "Advanced Machines at Our Kowdiar Clinic", "Kowdiar is our flagship, with the full Facelit machine range. PicoCare 450, the CO2 laser, CM Slim and the InBody scan are only available here, so you don't need to travel for advanced treatments. Swipe or tap a machine to see what it treats.")}${machHtml}
 <p class="tv-small">See every machine and what it does on <a href="/ecosystem/">our technology page</a>.</p>`);

/* ---------------- Reviews (real, from the home page) ---------------- */
// [name, category, treatment label, text]
const R = [
  ["Anju Ashok", "skin", "Yellow Peel", "I had a wonderful experience with the Yellow Peel treatment at Facelit Clinic, Trivandrum. The procedure was clearly explained beforehand, which made me feel comfortable and confident. The treatment was smooth, and I felt well taken care of throughout. The staff members were polite, friendly, and very supportive. The clinic is clean, well-maintained, and has a calm, relaxing atmosphere. I noticed my skin looking brighter and more refreshed after the session. Highly recommended for anyone looking for quality and effective skin care treatments."],
  ["Ozza777", "laser", "Laser hair reduction", "I tried LHR for face hair removal at many places, but I wasn’t satisfied with the results. That’s when I found Facelit Skin Care in Trivandrum. I consulted Dr. Devi there, and she suggested a 6-session plan. But honestly, I started seeing big changes within just 2 sessions itself, and I’m really very happy! The staff and nurses are all very friendly and supportive. They make you feel comfortable and explain everything clearly. The whole atmosphere during the procedures was really good.🥰🥰🤗🤗🧿"],
  ["Soorya Susi", "skin", "Acne and dark spots", "I had severe acne on my face which left with dark spots it was horrible I was so down that I stopped going anywhere and stayed at home all the time I consulted several doctors in TVM still no change and one day my sister suggested this place and I went there on March this year with zero hopes. Now I am writing this review on August with a clear skin no pimples no dark spot and a happy heart thankyou soo much to the doctor aswathy mam and the nurse chechimar for helping me..❤️"],
  ["ANEESH ISSAC", "skin", "Skin consultation", "I had a wonderful visit to facelit skin kowdiar TVM clinic for my face issues. The care I received from the doctor was exceptional. They listened attentively to my concerns and provided personalised treatment that yielded positive results. The entire team at the clinic displayed a high level of professional staff and made me feel comfortable throughout my visit. I highly endorse facelit for their excellent service and expertise, highly recommended."],
  ["Akhil T", "skin", "Tan removal", "Today i visited Facelit Wellness for a skin tan removal treatment, and I must say, the experience exceeded all my expectations. From the moment I walked in, the front office staff welcomed me with warm smiles and professionalism. They were courteous, efficient, and made the registration process smooth and quick. A special thanks to the doctors, who were not only knowledgeable but took time to explain the entire procedure, step by step. Their attention to detail and genuine concern for my skin health made me feel completely at ease. The nurses and junior doctor were equally exceptional — polite, skilled, and ensured I was comfortable throughout the treatment. They maintained excellent hygiene and were very attentive to my skin's response during the session. Thank you, Facelit Wellness, for such a wonderful and satisfying experience. Highly recommend this place to anyone looking for trusted skincare treatments with professional care!"],
  ["Parvathi Nair", "laser", "Laser hair removal, GFC, HydraFacial", "We recently visited Facelit and had a very good experience.Extremely clean and efficient place. Courteous staff... Specially the front end team were very friendly and cleared our questions & queries very efficiently......... I strongly recommend for laser hair removal, GFC hair treatments and hydrafacials............! Writing this review after getting visible result.............. Dr.Gaya does a great job with so much professionalism and ease. Have to specially mention Ms.Arathy and Mrs.lathika and the other staffs who made me feel very comfortable with the entire procedure. The whole team are professionals who does these services with utmost care. I'm very satisfied to have chosen the finest skin clinic in Trivandrum for my skin problems."],
  ["ABIJITH P", "facial", "HydraFacial", "I had a great experience with the HydraFacial treatment at Facelit Clinic. The consultation was clear and professional, and the treatment was very comfortable. My skin felt instantly clean, fresh, and hydrated, with a healthy glow that was noticeable right away. The doctors and staff were very friendly, understanding, and made me feel completely at ease throughout the session. I’d definitely recommend Facelit Clinic to men looking for effective and professional skincare treatments."],
  ["Aiswarya Vinod", "facial", "Consultation and HydraFacial", "I’m just here to share my experience with Facelit. I was attended by Dr. Devi. She is very friendly and suggested many things for my skin. I took a session without any planning. But ended up knowing so many things about my skin and she advised some really good products according to my skin concerns. Furthermore, I got my hydra facial done at this clinic by Ms. Ligy, if I’m not wrong. She made sure that I was feeling comfortable all throughout the procedure. To sum up, a really good experience."],
  ["Fathima", "skin", "Acne treatment", "I had a very good experience at Facelit Clinic. Dr. Devi is very patient and understanding. She calmly listened to all my concerns, took time to understand my skin condition completely, and then prescribed the necessary treatment. The staff members are also very friendly and supportive, which made the whole experience comfortable. I am currently consulting here for my acne treatment and I feel confident about the care I am receiving. Highly recommended for anyone looking for a good skin and wellness clinic."],
  ["Naveen Kumar", "hair", "Hair restoration", "I recently visited Facelit Clinic for hair restoration treatment, and my experience was exceptional! The staff is incredibly professional, and they took the time to explain every detail about the procedure. The clinic is spotless and well-equipped, making me feel completely at ease"],
  ["Vineeth", "hair", "GFC hair treatment", "I have visited this place for GFC treatment and find it very good. The doctors are very professional & the staffs are very courteous & supportive. Thank you facelift. Highly recommended."],
  ["Amalamol Kuriakose", "hair", "Hair treatment", "Facelit Skin Hair Wellness is the best hair clinic in Trivandrum, providing top-quality hair treatments with expert care."],
  ["Rosni Sunil", "facial", "Peel and HydraFacial", "Best service and most friendly staff. I have done my peel as well as hydrafacial. Got the best possible results. So happy with all the procedure and follow up."],
  ["kavitha radhakrishnan", "laser", "Laser hair reduction", "Done LHR very friendly approach good experienced staffs highly recommended for those who looking for skin care"],
  ["vishnu prasad", "skin", "Skin treatment", "Great facilities and one of the best skin clinics in Trivandrum.Great doctors with exceptional skills.👍👍⭐⭐⭐⭐⭐"],
];
const RCATS = [["all", "All"], ["skin", "Acne, tan &amp; peels"], ["facial", "HydraFacial"], ["laser", "Laser hair"], ["hair", "Hair fall"]];
const stars5 = `<span class="tv-stars" role="img" aria-label="5 out of 5 stars">${I.star.repeat(5)}</span>`;
const slNav = (label) => `<div class="tv-slnav"><button type="button" data-sl-prev aria-label="Previous ${label}">${chev("l")}</button><button type="button" data-sl-next aria-label="Next ${label}">${chev("r")}</button></div>`;

// Latest @facelitclinics reels (newest first). Thumbnails saved from Instagram; Western-model thumbnails left out.
// [shortcode, image, w, h, title, who]
const IGU = "/wp-content/uploads/2026/12/", IG7 = "/wp-content/uploads/2026/07/";
const REELS = [
  ["DaxhZdAyfC8", IG7 + "instagram-DaxhZdAyfC8.webp", 360, 640, "Do clinical weight-loss treatments have side effects?", "Dr. Devi KR · Malayalam"],
  ["DafZHR4SrNo", IG7 + "instagram-DafZHR4SrNo.webp", 360, 640, "How do celebrities lose weight so fast?", "Facelit doctor · Malayalam"],
  ["DZHOLPwDaeE", IG7 + "instagram-DZHOLPwDaeE.webp", 427, 640, "Clear, glowing skin with medi peels", "Dr. Devi KR"],
  ["DVYfWrOEmKS", IGU + "instagram-DVYfWrOEmKS.webp", 400, 711, "Skin advice from our aesthetic physician", "Dr. Aswathy Sukumaran"],
  ["DVOHR-gEnh3", IGU + "instagram-DVOHR-gEnh3.webp", 400, 711, "CO2 laser in action", "Facelit Clinics"],
  ["DTDJjp0ki4I", IGU + "instagram-DTDJjp0ki4I.webp", 400, 711, "Laser hair reduction, step by step", "Facelit Clinics"],
  ["DSXT-fVkm4B", IGU + "instagram-DSXT-fVkm4B.webp", 400, 711, "Yellow Peel for brighter skin", "Facelit Clinics"],
  ["DSKoAlZkvO_", IGU + "instagram-DSKoAlZkvO_.webp", 400, 711, "Premium HydraFacial", "Facelit Clinics"],
];
const playIco = `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8 5.5v13l11-6.5z"/></svg>`;
const igIco = svg('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/>');

const reviews = shell("results", `${head("Reviews and videos", "What Trivandrum Patients Say About Facelit", "")}
 <div class="tv-rating"><b class="font-serif">4.9</b><div>${stars5}<span>Google rating from 130 reviews of our Kowdiar clinic</span></div><a href="${amp(MAPS)}" target="_blank" rel="noopener" class="tv-rating-link">See on Google ${arrow}</a></div>
 <div class="tv-slhead"><div class="cp-filter tv-rfilter" role="group" aria-label="Filter reviews by treatment">${RCATS.map(([v, t], i) => `<button type="button" data-rf="${v}" aria-pressed="${i === 0}">${t}</button>`).join("")}</div>${slNav("review")}</div>
 <div class="tv-sl" data-sl><div class="tv-rv" data-rv data-sl-track tabindex="0" aria-label="Patient reviews">${R.map(([n, c, t, txt]) => `<figure class="tv-rcard" data-rc="${c}"><div class="tv-rtop"><span class="tv-av" aria-hidden="true">${n.charAt(0).toUpperCase()}</span><div><figcaption>${n}</figcaption>${stars5}</div></div><span class="cp-tag">${t}</span><blockquote${txt.length > 260 ? ' class="tv-clamp"' : ""}>“${txt}”</blockquote>${txt.length > 260 ? '<button type="button" class="tv-rmore" aria-expanded="false">Read full review</button>' : ""}</figure>`).join("")}</div></div>
 <p class="tv-small">Reviews shared by Facelit patients, quoted as written. Results vary from person to person.</p>
 <div class="tv-ig">
 <div class="tv-slhead tv-slhead--ig"><div><p class="cp-eyebrow">On Instagram</p><h3 class="font-serif tv-ig-t">Watch Dr. Devi and Our Doctors Explain Treatments</h3><a class="tv-ig-follow" href="https://www.instagram.com/facelitclinics/" target="_blank" rel="noopener">${igIco}Follow @facelitclinics</a></div>${slNav("video")}</div>
 <div class="tv-sl" data-sl><ul class="tv-reels" data-sl-track tabindex="0" aria-label="Latest Facelit videos on Instagram">${REELS.map(([id, im, w, h, t, who]) => `<li><a class="tv-reel" href="https://www.instagram.com/reel/${id}/" target="_blank" rel="noopener"><img src="${im}" alt="${t}, Facelit Instagram video" width="${w}" height="${h}" loading="lazy" decoding="async"><span class="tv-play">${playIco}</span><span class="tv-reel-t"><small>${who}</small>${t}</span></a></li>`).join("")}</ul></div>
 </div>`);

/* ---------------- Doctor + medically reviewed + Google reviews ---------------- */
const D = k.DOCTOR;
// Short excerpts from real reviews that mention Dr. Devi, quoted as written.
const DQ = [
  ["Fathima", "Dr. Devi is very patient and understanding. She calmly listened to all my concerns, took time to understand my skin condition completely, and then prescribed the necessary treatment."],
  ["Ozza777", "I consulted Dr. Devi there, and she suggested a 6-session plan. But honestly, I started seeing big changes within just 2 sessions itself"],
  ["Aiswarya Vinod", "I was attended by Dr. Devi. She is very friendly and suggested many things for my skin."],
];
const doctor = shell("kowdiar-doctor", `
 <div class="tv-doc">
 <div class="tv-doc-ph"><img src="${D.img}" alt="${D.name}, ${D.qual}, founder of Facelit" width="1143" height="1376" loading="lazy" decoding="async"><span class="tv-doc-tag"><b>${D.name}</b>${D.qual} · Founder</span></div>
 <div>
 <p class="cp-eyebrow">Your doctors</p>
 <h2 class="cp-h2 font-serif">A Doctor Sees You First, Every Time</h2>
 <p class="cp-p">At Kowdiar, nothing is booked until a doctor has examined your skin, scalp or body and talked you through the options. ${D.name} (${D.qual}) founded Facelit and leads its medical team. She and the Kowdiar doctors decide every treatment plan, machine setting and follow-up.</p>
 ${list(["Honest advice, including when a treatment won't help you", "A written plan with the number of sessions and the cost before you start", "Settings and products chosen for Indian skin"])}
 <div class="tv-trust">
 <div class="tv-trust-g"><b class="font-serif">4.9</b><div>${stars5}<span>Google rating · 130 reviews</span><a href="#results">Read patient reviews ${arrow}</a></div></div>
 ${k.reviewer("December 2026")}
 </div>
 </div>
 </div>
 <div class="tv-dq">${DQ.map(([n, q]) => `<figure><blockquote>“${q}”</blockquote><figcaption>${stars5}<span>${n}</span></figcaption></figure>`).join("")}</div>`);

/* ---------------- First visit ---------------- */
const visit = shell("visit", `${head("Your first visit", "What Happens at Your First Visit to Facelit Kowdiar", "Most first visits take 30 to 45 minutes, or longer if you start a treatment the same day.")}
 ${k.timeline([
  ["Step 1", "Book or walk in", "Book on WhatsApp, by phone or with the form on this page. Walk-ins are welcome, but booking means a doctor is free when you arrive."],
  ["Step 2", "Meet the doctor", "A short history, then a close look at your skin, scalp or body. Some concerns get a skin analyser image, an InBody scan or blood tests."],
  ["Step 3", "Get a clear plan", "You'll hear what's causing the problem, which treatments suit you, how many sessions you need and what it will cost."],
  ["Step 4", "Start when you're ready", "Many treatments can start the same day. There's no pressure to decide on the spot."],
  ["Step 5", "Follow-up", "Aftercare advice, your next appointment and progress reviews, with WhatsApp support in between."],
 ])}
 <div class="cp-two">
 <div class="cp-card"><h3 class="font-serif">Bring with you</h3>${list(["A list of your current medicines and supplements", "Old prescriptions and recent blood test reports", "Photos of how your concern has changed, if you have them", "Your sunglasses for laser or peel days"])}</div>
 <div class="cp-card"><h3 class="font-serif">Tell us if you</h3>${list(["Are pregnant, trying to conceive or breastfeeding", "Take isotretinoin, blood thinners or steroids", "Get cold sores, keloids or easy scarring", "Have had a peel, laser or injection recently"], warn)}</div>
 </div>`);

/* ---------------- Getting here: route planner ----------------
 * Kept open on phones (user, 2026-12-23). Each area gets its own Google Maps directions link
 * (origin = area, destination = the clinic's GBP coordinates). Distances and times are estimates. */
const DEST = "8.5151281,76.9655446";
// [chip label, Maps origin, km, time, time unit, tip, zone 0|1|2]
const AREAS = [
  ["Vellayambalam", "Vellayambalam", "1", "5", "min drive", "Head towards Kowdiar; Jawahar Nagar is just off the main road.", 0],
  ["Sasthamangalam", "Sasthamangalam", "2", "7", "min drive", "A short drive via Vellayambalam.", 0],
  ["Pattom", "Pattom", "2.5", "10", "min drive", "Via Kuravankonam or Kowdiar Square.", 0],
  ["Vazhuthacaud", "Vazhuthacaud", "3", "10", "min drive", "Via Vellayambalam.", 0],
  ["Peroorkada", "Peroorkada", "3.5", "12", "min drive", "Down the Peroorkada road towards Kowdiar.", 0],
  ["Kesavadasapuram", "Kesavadasapuram", "3.5", "12", "min drive", "Via Pattom and Kuravankonam.", 0],
  ["Thampanoor", "Thampanoor", "5", "15–20", "min drive", "From Central railway station or the KSRTC bus stand, an auto or taxi is the easiest way.", 1],
  ["East Fort", "East Fort", "5.5", "20", "min drive", "Via MG Road and Vellayambalam.", 1],
  ["Ulloor & Medical College", "Ulloor", "5", "15–20", "min drive", "Via Kesavadasapuram and Pattom.", 1],
  ["Sreekaryam", "Sreekaryam", "7", "20–25", "min drive", "Via Ulloor and Kesavadasapuram.", 1],
  ["Airport", "Trivandrum International Airport", "9–10", "25–30", "min drive", "Flying in? Take a taxi straight from the airport.", 1],
  ["Technopark", "Technopark", "13", "30–40", "min drive", "Via the bypass or Sreekaryam. Weekend slots are popular with Technopark staff.", 2],
  ["Nedumangad", "Nedumangad", "16", "35", "min drive", "Via Peroorkada.", 2],
  ["Kovalam", "Kovalam", "17", "40", "min drive", "Via the bypass and Thampanoor.", 2],
  ["Neyyattinkara", "Neyyattinkara", "23", "45–55", "min drive", "Via NH 66 and Thampanoor.", 2],
  ["Attingal", "Attingal", "30", "50–60", "min drive", "Via Kazhakkoottam.", 2],
  ["Varkala", "Varkala", "45", "75–90", "min drive", "Via Attingal and Kazhakkoottam. Book a morning slot so you are home before dark.", 2],
  ["Nagercoil", "Nagercoil, Tamil Nadu", "75", "~2", "hour drive", "Our closest clinic for patients from Kanyakumari district. Ask for a single longer visit to save a second trip.", 2],
];
const ZONES = ["Within 15 min", "15 to 30 min", "30 min and more"];
const dirUrl = (o) => `https://www.google.com/maps/dir/?api=1&amp;origin=${encodeURIComponent(o.includes(",") ? o : o + ", Thiruvananthapuram, Kerala")}&amp;destination=${DEST}&amp;travelmode=driving`;
const meter = (km) => Math.max(6, Math.min(100, Math.round((Math.log(parseFloat(km) + 1) / Math.log(80)) * 100)));
const ROUTE = "M18 66 C 90 66, 96 18, 170 26 S 262 40, 302 20";
const gettingHere = shell("getting-here", `${head("Getting here", "How to Reach Facelit Kowdiar From Anywhere in Trivandrum", "Pick where you are starting from. You'll see the distance, the usual drive time and one-tap directions. Times are approximate and depend on traffic.")}
 <div class="tv-route" data-tvd>
 <div class="tv-rpick" role="group" aria-label="Choose your area">${ZONES.map((z, zi) => `<div class="tv-rzone"><p><i style="--z:${zi}"></i>${z}</p><div class="tv-dchips">${AREAS.map(([a, , , , , , zn], i) => (zn === zi ? `<button type="button" data-tvd-b="${i}" aria-pressed="${i === 0}">${a}</button>` : "")).join("")}</div></div>`).join("")}</div>
 <div class="tv-gocard">
 <div class="tv-rviz" aria-hidden="true"><svg viewBox="0 0 320 84" preserveAspectRatio="none"><path class="tv-rpath-bg" d="${ROUTE}"/><path class="tv-rpath" d="${ROUTE}" pathLength="1"/><circle class="tv-rstart" cx="18" cy="66" r="5"/><circle class="tv-rping" cx="302" cy="20" r="6"/><circle class="tv-rend" cx="302" cy="20" r="6"/><circle class="tv-rcar" r="4"><animateMotion dur="1.4s" begin="indefinite" fill="freeze" path="${ROUTE}" keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines=".4 0 .2 1"/></circle></svg>
 <div class="tv-rends"><span data-tvd-from>${AREAS[0][0]}</span><span>Facelit Kowdiar</span></div></div>
 <div aria-live="polite">${AREAS.map(([a, o, km, t, unit, tip], i) => `<div class="tv-dres" data-tvd-r="${i}"${i ? " hidden" : ""}><small>From ${a}</small><div class="tv-rstats"><div><b>${km}</b><span>km by road</span></div><div><b>${t}</b><span>${unit}</span></div></div><div class="tv-rmeter"><i style="width:${meter(km)}%"></i></div><div class="tv-rscale"><span>Next door</span><span>Across town</span><span>Day trip</span></div><p>${tip}</p><a class="tv-btn tv-btn--glow" href="${dirUrl(o)}" target="_blank" rel="noopener" data-fx-track="directions">${I.nav}<span>Directions from ${a}</span></a></div>`).join("")}</div>
 ${callBtn("tv-btn tv-btn--ghost")}
 </div>
 </div>
 <ul class="tv-rtips">${[[I.pin, "Search “Facelit Kowdiar” in Google Maps and it will take you to our door."], [I.car, "Auto and taxi drivers know Jawahar Nagar. Mention Kowdiar or Vellayambalam."], [I.car, "Parking is available at the clinic."], [I.phone, "Lost on the way? Call us and we'll guide you in."]].map(([ic, t]) => `<li>${ic}<span>${t}</span></li>`).join("")}</ul>`);

/* ---------------- Why Kowdiar ---------------- */
const why = shell("why", `
 <div class="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
 <div class="lg:sticky lg:top-28 lg:self-start">
 <p class="cp-eyebrow">Why Facelit Kowdiar</p>
 <h2 class="cp-h2 font-serif">Why Trivandrum Chooses Our Kowdiar Clinic</h2>
 ${k.img(A + "contact-hero.webp", "Facelit receptionist welcoming a patient at the clinic front desk", 1746, 1164, "cp-img cp-img--wide")}
 </div>
 ${k.whyList([
   ["Our flagship, with every machine", "Kowdiar has the full Facelit range, including PicoCare 450, CO2 laser, Vivace MNRF, Ultraformer III, CM Slim and InBody, so you don't need to go elsewhere for advanced care."],
   ["A doctor sees you first", "Every plan starts with a doctor's examination. We'll also tell you when a treatment isn't right for you."],
   ["Made for brown skin and Kerala weather", "Laser settings, peels and products are chosen for Indian skin, the coastal sun and the humidity."],
   ["Open all seven days, with parking", "9:30 am to 6:30 pm every day, including weekends, so you don't need to take a day off work."],
   ["Clear plans and costs", "You get the number of sessions and the cost up front. You decide when to start, with no pressure."],
   ["Rated 4.9 by our patients", "Our Kowdiar clinic has a 4.9 Google rating from 130 reviews."],
 ])}
 </div>`);

/* ---------------- FAQ ---------------- */
const faqs = [
  ["Where is the Facelit clinic in Trivandrum?", `Our clinic is at ${ADDR}. It is in Jawahar Nagar, a few minutes from Vellayambalam and Kowdiar Square. Search “Facelit Kowdiar” in Google Maps for directions.`],
  ["What are the clinic timings?", "We are open from 9:30 am to 6:30 pm, Monday to Sunday. Please call 73566 57222 before visiting on a public holiday."],
  ["Is there parking at the Kowdiar clinic?", "Yes, there is parking at the clinic. Autos and taxis can also drop you at the door."],
  ["Do I need an appointment, or can I walk in?", "Walk-ins are welcome, but we recommend booking on WhatsApp or by phone so a doctor is free when you arrive. Booking is quick and you can choose a time that suits you."],
  ["Will I see a doctor at my first visit?", "Yes. Every first visit includes a consultation with a doctor, who examines your skin, scalp or body before suggesting any treatment. Dr. Devi KR (MBBS, MD) founded Facelit and leads the medical team."],
  ["How much do treatments cost at Facelit Trivandrum?", "The cost depends on the treatment, the area and the number of sessions you need. After your consultation the doctor gives you a clear plan with the total cost before you start. Call or WhatsApp us for the current consultation fee."],
  ["Which treatments are only available at the Kowdiar clinic?", "Kowdiar is our flagship and has the full machine range. PicoCare 450 laser (pigmentation and tattoo removal), CO2 fractional laser, CM Slim with the HIPEX chair and InBody body composition are only offered here."],
  ["Can I start treatment on the same day as my consultation?", "Often, yes. Many treatments, such as HydraFacial, peels, laser hair reduction and skin tag removal, can start the same day if the doctor feels they suit you. Some need a patch test or blood tests first."],
  ["Is laser treatment safe for Indian skin?", "Yes, when the right machine and settings are used. We choose the laser, energy and number of sessions for your skin type, and do a test spot where needed. Brown skin needs careful settings to avoid pigmentation, which is why a doctor plans every laser session."],
  ["Do you treat men?", "Yes. Many of our patients at Kowdiar are men, mostly for acne, pigmentation, hair fall, HydraFacial and weight management."],
  ["Do you treat teenagers with acne?", "Yes. Teenagers with acne are seen by a doctor, and patients under 18 need a parent or guardian with them."],
  ["I'm only in Trivandrum for a few weeks. Can you plan around that?", "Yes. Tell us your dates when you book. We can suggest single-visit treatments, start a course while you are here and set up home care and WhatsApp follow-ups for after you leave."],
  ["How do I reach Kowdiar from Technopark or the railway station?", "Technopark is about 13 km away (30 to 40 minutes by car). Thampanoor, with the Central railway station and KSRTC bus stand, is about 5 km away (15 to 20 minutes). Use the distance finder above for other areas."],
];
const faq = shell("faq", `${head("Questions", "Facelit Trivandrum: Frequently Asked Questions", "")}
 <div class="cp-faq" data-faq>${accordion(faqs, false, 6)}</div>
 <div class="cp-center"><button type="button" class="cp-showmore" data-faqmore aria-expanded="false">More questions</button></div>`);

/* ---------------- Guides + other clinics ---------------- */
const more = shell("more", `${head("Read more", "Trivandrum Guides and Other Facelit Clinics", "")}
 ${k.links([
  ["/acne-scar-treatment-in-trivandrum/", "Guide", "Acne scar treatment in Trivandrum"],
  ["/scalp-treatment-in-trivandrum/", "Guide", "Scalp and dandruff treatment in Trivandrum"],
  ["/open-pores-treatment-in-trivandrum/", "Guide", "Open pores treatment in Trivandrum"],
  ["/dark-circles-causes-best-treatments-in-trivandrum/", "Guide", "Dark circles: causes and treatments"],
  ["/bridal-skincare-in-trivandrum/", "Guide", "Bridal skincare in Trivandrum"],
  ["/treatments/", "All treatments", "Find any Facelit treatment"],
  ["/locations/karunagappalli/", "Kollam", "Facelit Karunagappally"],
  ["/locations/guruvayur/", "Thrissur", "Facelit Guruvayur"],
 ])}`);

/* ---------------- Page CSS / JS ---------------- */
const pageCss = `<style>
/* hero: desktop full-bleed photo (as before), phones photo under the H1 */
.tv-hero{position:relative}
.tv-hero-bg{display:none}
.tv-hero-in{position:relative;z-index:1;padding:2.5rem 1.5rem}
@media(min-width:640px){.tv-hero-in{padding:3.5rem 2.5rem}}
@media(min-width:1024px){
 .tv-hero{min-height:640px;display:flex;align-items:center}
 .tv-hero-bg{display:block;position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:72% center}
 .tv-hero:before{content:"";position:absolute;inset:0;z-index:1;background:linear-gradient(90deg,rgba(250,244,234,.97) 0,rgba(250,244,234,.9) 38%,rgba(250,244,234,.35) 58%,rgba(250,244,234,0) 72%)}
 .tv-hero-in{z-index:2;max-width:41rem;padding:4rem 3.5rem}
 .tv-hero-m{display:none}
}
/* buttons */
.tv-btn{display:inline-flex;align-items:center;justify-content:center;gap:.4rem;min-height:2.9rem;padding:.6rem 1.1rem;border-radius:999px;background:#3a4d39;border:1px solid #3a4d39;color:#fdf7ef;font-size:.85rem;font-weight:500;text-align:center;line-height:1.15;transition:opacity .15s}
.tv-btn:hover{opacity:.88}.tv-btn svg{width:1.05rem;height:1.05rem;flex:none}
.tv-btn--wa{background:#167a43;border-color:#167a43}.tv-btn--o{background:#fff;color:#2d3c2d;border-color:rgba(58,77,57,.25)}
.tv-small{margin-top:1rem;font-size:.82rem;color:#5c574f}.tv-small a{text-decoration:underline;text-underline-offset:3px;color:#2d3c2d}
.tv-stars{display:inline-flex;gap:2px;color:#d99a2b}.tv-stars svg{width:.85rem;height:.85rem}
/* treatments: search + groups */
.tv-tx{margin-top:1.5rem;display:grid;gap:.75rem}
.tv-search{display:flex;align-items:center;gap:.6rem;padding:.2rem 1rem;border-radius:999px;border:1px solid rgba(58,77,57,.2);background:#fff}
.tv-search svg{width:1.15rem;height:1.15rem;color:#986a3e;flex:none}
.tv-search input{flex:1;min-width:0;border:0;background:transparent;padding:.75rem 0;font-size:16px;color:#1c1a17;outline:none}
.tv-search:focus-within{border-color:#3a4d39;box-shadow:0 0 0 3px rgba(58,77,57,.12)}
.tv-qchips{display:flex;gap:.4rem;overflow-x:auto;scrollbar-width:none;margin-bottom:.25rem}.tv-qchips::-webkit-scrollbar{display:none}
.tv-qchips button{flex:none;padding:.4rem .8rem;border-radius:999px;background:rgba(152,106,62,.1);color:#986a3e;font-size:.78rem;font-weight:500;cursor:pointer}
.tv-qchips button[aria-pressed=true]{background:#986a3e;color:#fff}
.tv-tx-none{padding:.9rem 1rem;border-radius:1rem;background:#fff;font-size:.9rem;color:#4a463f}.tv-tx-none a{text-decoration:underline;font-weight:500}
.tv-grp{border:1px solid rgba(28,26,23,.09);border-radius:1.3rem;background:rgba(255,255,255,.55);overflow:hidden}
.tv-grp[hidden]{display:none}
.tv-grp>summary{list-style:none;display:flex;align-items:center;gap:.85rem;padding:1rem 1.1rem;cursor:pointer}
.tv-grp>summary::-webkit-details-marker,.tv-tr summary::-webkit-details-marker{display:none}
.tv-grp-ic{flex:none;display:flex;align-items:center;justify-content:center;width:2.6rem;height:2.6rem;border-radius:.9rem;background:#3a4d39;color:#f3d9bd}.tv-grp-ic svg{width:1.3rem;height:1.3rem}
.tv-grp-t{flex:1;min-width:0}.tv-grp-t b{display:block;font-size:1.15rem;line-height:1.25;font-weight:400;color:#2d3c2d}.tv-grp-t small{display:block;margin-top:.15rem;font-size:.8rem;color:#6b655c}
.tv-grp-n{flex:none;min-width:1.9rem;padding:.2rem .5rem;border-radius:999px;background:rgba(152,106,62,.12);color:#986a3e;font-size:.75rem;font-weight:600;text-align:center}
.tv-grp-p,.tv-tr-p{flex:none;display:flex;color:#986a3e}.tv-grp-p svg,.tv-tr-p svg{width:1.15rem;height:1.15rem;transition:transform .2s}
.tv-grp[open]>summary .tv-grp-p svg,.tv-tr details[open] .tv-tr-p svg{transform:rotate(45deg)}
.tv-grp[open]>summary{border-bottom:1px solid rgba(28,26,23,.07)}
.tv-grp-list{display:grid;padding:.35rem .6rem .7rem}
@media(min-width:900px){.tv-grp-list{grid-template-columns:repeat(2,minmax(0,1fr));column-gap:1.25rem;padding:.5rem 1.1rem 1rem}}
.tv-tr{border-bottom:1px solid rgba(28,26,23,.07);min-width:0}.tv-tr[hidden]{display:none}
.tv-tr summary{list-style:none;display:grid;grid-template-columns:minmax(0,1fr) auto;column-gap:.75rem;align-items:center;padding:.8rem .5rem;cursor:pointer}
.tv-tr summary h3{grid-column:1;font-size:1.05rem;line-height:1.3;color:#2d3c2d}
.tv-tr summary small{grid-column:1;font-size:.76rem;color:#986a3e;margin-top:.1rem}
.tv-tr-p{grid-column:2;grid-row:1/span 2}
.tv-tr-b{padding:0 .5rem 1rem}
.tv-tr-b>p{font-size:.9rem;line-height:1.6;color:#4a463f}
.tv-tr-b dl{display:grid;gap:.4rem;margin:.75rem 0 0}
.tv-tr-b dl>div{display:grid;grid-template-columns:6.5rem minmax(0,1fr);gap:.6rem;padding:.5rem .7rem;border-radius:.75rem;background:#f6f1e8}
.tv-tr-b dt{font-size:.68rem;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:#986a3e;padding-top:.15rem}
.tv-tr-b dd{margin:0;font-size:.86rem;line-height:1.5;color:#2d3c2d}
.tv-tr-a{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:.6rem;margin-top:.85rem}
.tv-tr-more{display:inline-flex;align-items:center;gap:.3rem;font-size:.84rem;font-weight:500;color:#2d3c2d;text-decoration:underline;text-underline-offset:3px}.tv-tr-more svg{width:.8rem;height:.8rem}
.tv-tr-book{padding:.6rem 1.2rem;border-radius:999px;background:#3a4d39;color:#fdf7ef;font-size:.84rem;font-weight:500}
/* finder */
.tv-contain{object-fit:contain!important;background:#f6f1e8;padding:1rem}
.tv-flink{margin-top:.75rem}
/* machines spotlight */
@media(max-width:767px){.cp-finder .cp-fchips{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;padding-bottom:.2rem}.cp-finder .cp-fchips::-webkit-scrollbar{display:none}.cp-finder .cp-fchips button{flex:none}.cp-finder .cp-fcard .cp-img{max-height:170px}.tv-doc .tv-doc-ph img{max-height:260px}.tv-mx .tv-mx-vis{height:260px}}
.tv-mx{margin-top:1.5rem}
.tv-mx-rail{position:relative;display:flex;gap:.45rem;overflow-x:auto;scrollbar-width:none;padding-bottom:.35rem;scroll-behavior:smooth}.tv-mx-rail::-webkit-scrollbar{display:none}
.tv-mx-rail button{flex:none;display:inline-flex;align-items:center;gap:.5rem;padding:.3rem .9rem .3rem .3rem;border-radius:999px;border:1px solid rgba(58,77,57,.18);background:rgba(255,255,255,.6);color:#2d3c2d;font-size:.8rem;font-weight:500;cursor:pointer;white-space:nowrap}
.tv-mx-rail button[aria-selected=true]{background:#3a4d39;border-color:#3a4d39;color:#fdf7ef}
.tv-mx-th{display:flex;align-items:center;justify-content:center;width:2.1rem;height:2.1rem;border-radius:999px;background:#fff;overflow:hidden}
.tv-mx-th img{height:1.9rem;width:auto;object-fit:contain;mix-blend-mode:multiply}.tv-mx-th svg{width:1.1rem;height:1.1rem;color:#986a3e}
.tv-mx-track{position:relative;display:flex;gap:1rem;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;margin-top:.9rem;scroll-behavior:smooth;-webkit-overflow-scrolling:touch}.tv-mx-track::-webkit-scrollbar{display:none}
.tv-mx-track:focus-visible{outline:2px solid #3a4d39;outline-offset:4px;border-radius:1.6rem}
.tv-mx-slide{flex:0 0 100%;min-width:0;scroll-snap-align:start;display:grid;border-radius:1.6rem;overflow:hidden;border:1px solid rgba(28,26,23,.08);background:#fffdf9}
@media(min-width:900px){.tv-mx-slide{grid-template-columns:minmax(0,1fr) minmax(0,1.05fr)}}
.tv-mx-vis{position:relative;display:flex;align-items:center;justify-content:center;height:300px;padding:2.75rem 1rem 1.25rem;background:radial-gradient(120% 90% at 50% 70%,#fffaf2 0,#f3e8d6 55%,#e7d6bd 100%)}
.tv-mx-vis:after{content:"";position:absolute;left:22%;right:22%;bottom:1.1rem;height:1.4rem;border-radius:50%;background:radial-gradient(closest-side,rgba(58,47,30,.22),transparent);pointer-events:none}
@media(min-width:900px){.tv-mx-vis{height:auto;min-height:460px;padding:3.5rem 2rem 2rem}}
.tv-mx-vis img{position:relative;z-index:1;max-height:100%;max-width:80%;width:auto;height:auto;object-fit:contain;mix-blend-mode:multiply}
@media(min-width:900px){.tv-mx-vis img{max-height:390px}}
.tv-mx-ico{display:flex;align-items:center;justify-content:center;width:8rem;height:8rem;border-radius:2rem;background:rgba(255,255,255,.7);color:#986a3e}.tv-mx-ico svg{width:4rem;height:4rem}
.tv-mx-badge{position:absolute;z-index:2;left:1rem;top:1rem;display:inline-flex;align-items:center;gap:.35rem;padding:.35rem .75rem;border-radius:999px;background:#3a4d39;color:#fdf7ef;font-size:.72rem;font-weight:600;letter-spacing:.04em}.tv-mx-badge svg{width:.95rem;height:.95rem}
.tv-mx-n{position:absolute;z-index:2;right:1rem;top:1.05rem;font-size:.75rem;font-weight:600;letter-spacing:.1em;color:#986a3e}
.tv-mx-info{padding:1.3rem 1.2rem 1.4rem;display:flex;flex-direction:column}
@media(min-width:900px){.tv-mx-info{padding:2.5rem 2.5rem 2.25rem;justify-content:center}}
.tv-mx-info h3{margin-top:.35rem;font-size:1.75rem;line-height:1.15;color:#2d3c2d}@media(min-width:900px){.tv-mx-info h3{font-size:2.2rem}}
.tv-mx-txt{margin-top:.7rem;font-size:.92rem;line-height:1.65;color:#4a463f}
.tv-mx-l{margin-top:1rem;font-size:.68rem;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#986a3e}
.tv-mx-best{display:flex;flex-wrap:wrap;gap:.35rem;margin-top:.45rem}.tv-mx-best span{padding:.35rem .7rem;border-radius:999px;background:#eef3ea;color:#2d3c2d;font-size:.78rem;font-weight:500}
.tv-mx-sess{display:flex;align-items:center;gap:.45rem;margin-top:.9rem;font-size:.85rem;color:#2d3c2d}.tv-mx-sess svg{width:1.05rem;height:1.05rem;color:#986a3e;flex:none}
.tv-mx-acts{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:1.15rem}
@media(max-width:479px){.tv-mx-acts .tv-btn{flex:1}}
.tv-mx-nav,.tv-slnav{display:flex;align-items:center;justify-content:center;gap:.75rem;margin-top:.9rem}
.tv-slnav{margin-top:0;justify-content:flex-end;flex:none}
.tv-mx-nav span{min-width:4rem;text-align:center;font-size:.82rem;font-weight:600;color:#2d3c2d}
.tv-mx-nav button,.tv-slnav button{display:flex;align-items:center;justify-content:center;width:2.6rem;height:2.6rem;border-radius:999px;border:1px solid rgba(58,77,57,.22);background:#fff;color:#2d3c2d;cursor:pointer;transition:background .15s,opacity .15s}
.tv-mx-nav button:hover,.tv-slnav button:hover{background:#3a4d39;color:#fdf7ef}
.tv-mx-nav button:disabled,.tv-slnav button:disabled{opacity:.35;pointer-events:none}
.tv-mx-nav svg,.tv-slnav svg{width:1.1rem;height:1.1rem}
/* doctor */
.tv-doc{display:grid;gap:1.5rem;align-items:center}@media(min-width:900px){.tv-doc{grid-template-columns:minmax(0,.75fr) minmax(0,1.25fr);gap:3rem}}
.tv-doc>*{min-width:0}
.tv-doc-ph{position:relative}.tv-doc-ph img{width:100%;max-height:480px;object-fit:cover;object-position:50% 15%;border-radius:1.4rem}
@media(max-width:899px){.tv-doc-ph img{max-height:320px}}
.tv-doc-tag{position:absolute;left:.8rem;bottom:.8rem;display:flex;flex-direction:column;padding:.55rem .85rem;border-radius:.9rem;background:rgba(253,247,239,.94);font-size:.75rem;color:#5c574f}.tv-doc-tag b{font-size:.95rem;color:#2d3c2d}
.tv-trust{display:grid;gap:.75rem;margin-top:1.25rem}@media(min-width:1100px){.tv-trust{grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);align-items:stretch}}
.tv-trust .cp-rev{margin-top:0;max-width:none}
.tv-trust-g{display:flex;align-items:center;gap:.9rem;padding:.85rem 1rem;border-radius:1.1rem;background:#3a4d39;color:#fdf7ef}
.tv-trust-g>b{font-size:2.3rem;line-height:1}.tv-trust-g>div{display:flex;flex-direction:column;gap:.15rem;font-size:.8rem;color:rgba(253,247,239,.85)}
.tv-trust-g .tv-stars{color:#e8b75c}.tv-trust-g a{display:inline-flex;align-items:center;gap:.3rem;color:#fdf7ef;font-weight:500;text-decoration:underline;text-underline-offset:3px}.tv-trust-g a svg{width:.8rem;height:.8rem}
.tv-dq{display:flex;gap:.75rem;margin-top:1.5rem;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none}.tv-dq::-webkit-scrollbar{display:none}
.tv-dq figure{flex:0 0 82%;scroll-snap-align:start;margin:0;padding:1rem 1.1rem;border-radius:1.2rem;background:#fff;border:1px solid rgba(28,26,23,.07);display:flex;flex-direction:column;justify-content:space-between;gap:.7rem}
@media(min-width:768px){.tv-dq figure{flex:1 1 0}}
.tv-dq blockquote{margin:0;font-size:.9rem;line-height:1.6;color:#4a463f}
.tv-dq figcaption{display:flex;align-items:center;gap:.5rem;font-size:.8rem;font-weight:600;color:#2d3c2d}
/* local care */
.tv-season .cp-p{margin-top:.25rem}.tv-season-two{margin-top:1rem!important}
@media(min-width:768px){.tv-season-two{grid-template-columns:repeat(2,minmax(0,1fr))!important}}
.tv-season .cp-list a{text-decoration:underline;text-underline-offset:3px;color:#2d3c2d;font-weight:500}
/* reviews + reels sliders */
.tv-rating{display:flex;flex-wrap:wrap;align-items:center;gap:.6rem 1rem;margin-top:1.25rem;padding:1rem 1.15rem;border-radius:1.2rem;background:#3a4d39;color:#fdf7ef}
.tv-rating>b{font-size:2.6rem;line-height:1}.tv-rating>div{display:flex;flex-direction:column;gap:.25rem;font-size:.85rem;color:rgba(253,247,239,.85)}
.tv-rating .tv-stars{color:#e8b75c}.tv-rating-link{margin-left:auto;display:inline-flex;align-items:center;gap:.35rem;padding:.5rem .9rem;border-radius:999px;background:#fdf7ef;color:#2d3c2d;font-size:.82rem;font-weight:500}.tv-rating-link svg{width:.8rem;height:.8rem}
@media(max-width:479px){.tv-rating-link{margin-left:0;width:100%;justify-content:center}}
.tv-slhead{display:flex;align-items:flex-end;justify-content:space-between;gap:1rem;margin-top:1.1rem}
.tv-slhead>*:first-child{min-width:0}
.tv-rfilter{margin-top:0!important}
@media(max-width:639px){.tv-slhead .tv-slnav{display:none}}
.tv-sl{position:relative;margin-top:1rem}
.tv-rv,.tv-reels{display:flex;gap:1rem;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;scroll-behavior:smooth;-webkit-overflow-scrolling:touch;padding:0 0 .25rem;margin:0;list-style:none}
.tv-rv::-webkit-scrollbar,.tv-reels::-webkit-scrollbar{display:none}
.tv-rv:focus-visible,.tv-reels:focus-visible{outline:2px solid #3a4d39;outline-offset:4px;border-radius:1rem}
.tv-rcard{flex:0 0 86%;scroll-snap-align:start;margin:0;display:flex;flex-direction:column;gap:.65rem;align-items:flex-start;padding:1.15rem;border:1px solid rgba(28,26,23,.09);border-radius:1.3rem;background:rgba(255,255,255,.7)}
@media(min-width:640px){.tv-rcard{flex-basis:calc(50% - .5rem)}}@media(min-width:1024px){.tv-rcard{flex-basis:calc(33.333% - .67rem)}}
.tv-rcard[hidden]{display:none}
.tv-rtop{display:flex;align-items:center;gap:.7rem}.tv-av{display:flex;align-items:center;justify-content:center;width:2.5rem;height:2.5rem;border-radius:99px;background:#e9e1d2;color:#3a4d39;font-weight:600}
.tv-rcard figcaption{font-size:.9rem;font-weight:600;color:#2d3c2d}
.tv-rcard .cp-tag{margin-top:0}
.tv-rcard blockquote{margin:0;font-size:.9rem;line-height:1.6;color:#4a463f}
.tv-clamp{display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden}.tv-rcard.is-open .tv-clamp{display:block}
.tv-rmore{font-size:.82rem;font-weight:500;color:#2d3c2d;text-decoration:underline;text-underline-offset:3px;cursor:pointer}
.tv-ig{margin-top:2rem;padding-top:1.75rem;border-top:1px solid rgba(28,26,23,.08)}
.tv-slhead--ig{margin-top:0}
.tv-ig-t{margin-top:.3rem;font-size:1.45rem;line-height:1.2;color:#2d3c2d}@media(min-width:640px){.tv-ig-t{font-size:1.75rem}}
.tv-ig-follow{display:inline-flex;align-items:center;gap:.4rem;margin-top:.6rem;font-size:.85rem;font-weight:500;color:#2d3c2d;text-decoration:underline;text-underline-offset:3px}.tv-ig-follow svg{width:1.05rem;height:1.05rem;color:#c1356b}
.tv-reels li{flex:0 0 58%;scroll-snap-align:start}
@media(min-width:640px){.tv-reels li{flex-basis:calc(33.333% - .67rem)}}@media(min-width:1024px){.tv-reels li{flex-basis:calc(20% - .8rem)}}
.tv-reel{position:relative;display:block;aspect-ratio:9/16;border-radius:1.2rem;overflow:hidden;background:#e9e2d7}
.tv-reel img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .5s}.tv-reel:hover img{transform:scale(1.04)}
.tv-reel:after{content:"";position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,.78),rgba(0,0,0,0) 55%)}
.tv-play{position:absolute;z-index:1;right:.6rem;top:.6rem;display:flex;align-items:center;justify-content:center;width:2rem;height:2rem;border-radius:999px;background:rgba(28,26,23,.55);color:#fff;backdrop-filter:blur(4px)}.tv-play svg{width:.95rem;height:.95rem;margin-left:1px}
.tv-reel-t{position:absolute;z-index:1;left:.8rem;right:.8rem;bottom:.8rem;font-size:.88rem;font-weight:500;line-height:1.3;color:#fff}.tv-reel-t small{display:block;margin-bottom:.2rem;font-size:.7rem;font-weight:500;color:rgba(255,255,255,.8)}
/* visit info (bottom) */
.tv-info{display:grid;gap:1.5rem}@media(min-width:1024px){.tv-info{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:3rem;align-items:stretch}}
.tv-info>*{min-width:0}
.tv-open{display:inline-flex;align-items:center;gap:.55rem;margin-top:1rem;padding:.45rem .9rem;border-radius:999px;background:#eef3ea;color:#2d3c2d;font-size:.85rem;font-weight:500}
.tv-open i{width:.55rem;height:.55rem;border-radius:99px;background:#3a8a4f;box-shadow:0 0 0 4px rgba(58,138,79,.18)}
.tv-open.is-closed{background:#f6ece2}.tv-open.is-closed i{background:#b5652e;box-shadow:0 0 0 4px rgba(181,101,46,.16)}
.tv-dl{display:grid;gap:.6rem;margin:1.1rem 0 0}
.tv-dl>div{display:grid;grid-template-columns:7rem minmax(0,1fr);gap:.75rem;padding:.7rem .85rem;border-radius:1rem;background:rgba(255,255,255,.6);border:1px solid rgba(28,26,23,.07)}
.tv-dl dt{display:flex;align-items:flex-start;gap:.4rem;font-size:.72rem;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:#986a3e;padding-top:.15rem}
.tv-dl dt svg{width:1rem;height:1rem;flex:none}
.tv-dl dd{margin:0;font-size:.92rem;line-height:1.5;color:#2d3c2d}.tv-dl dd a{font-weight:600;text-decoration:underline;text-underline-offset:3px}
@media(max-width:479px){.tv-dl>div{grid-template-columns:1fr;gap:.2rem}}
.tv-acts,.tv-dacts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.5rem;margin-top:1.1rem}
.tv-acts .tv-btn,.tv-dacts .tv-btn{padding:.6rem .5rem}
.tv-dacts{grid-template-columns:repeat(2,minmax(0,1fr))}
@media(max-width:479px){.tv-acts .tv-btn span{font-size:.78rem}.tv-acts>.tv-btn:first-child span{white-space:nowrap}.tv-acts{grid-template-columns:1fr 1fr}.tv-acts>.tv-btn:first-child{grid-column:1/-1}}
.tv-map{position:relative;min-height:280px;border-radius:1.25rem;overflow:hidden;background:#efe9de;border:1px solid rgba(28,26,23,.08)}
@media(min-width:1024px){.tv-map{min-height:100%}}
.tv-map iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.tv-map-btn{position:absolute;left:.75rem;bottom:.75rem;display:inline-flex;align-items:center;gap:.4rem;padding:.55rem .9rem;border-radius:999px;background:#fdf7ef;color:#2d3c2d;font-size:.8rem;font-weight:500;box-shadow:0 8px 20px -10px rgba(0,0,0,.4)}
.tv-map-btn svg{width:.95rem;height:.95rem}
/* route planner (getting here) */
.tv-route{display:grid;gap:1.1rem;margin-top:1.25rem}@media(min-width:900px){.tv-route{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:2rem;align-items:start}}
.tv-route>*{min-width:0}
.tv-rpick{display:grid;gap:.9rem}
.tv-rzone p{display:flex;align-items:center;gap:.45rem;margin-bottom:.45rem;font-size:.68rem;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:#986a3e}
.tv-rzone p i{width:.5rem;height:.5rem;border-radius:999px;background:hsl(calc(140 - var(--z)*50) 35% 45%);box-shadow:0 0 0 3px hsl(calc(140 - var(--z)*50) 35% 45% / .18)}
.tv-dchips{display:flex;flex-wrap:wrap;gap:.45rem}
@media(max-width:639px){.tv-dchips{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin:-.3rem -1.25rem -.6rem;padding:.3rem 1.25rem .9rem;scroll-padding:0 1.25rem;scroll-snap-type:x proximity}.tv-dchips::-webkit-scrollbar{display:none}.tv-dchips button{scroll-snap-align:start}}
.tv-dchips button{flex:none;padding:.55rem .95rem;border-radius:999px;border:1px solid rgba(58,77,57,.2);background:rgba(255,255,255,.6);color:#2d3c2d;font-size:.84rem;cursor:pointer;white-space:nowrap;transition:background .2s,color .2s,box-shadow .2s,transform .15s}
.tv-dchips button:active{transform:scale(.96)}
.tv-dchips button[aria-pressed=true]{background:#1f2b20;border-color:#1f2b20;color:#f3e3c7;box-shadow:0 6px 18px -8px rgba(31,43,32,.7),inset 0 0 0 1px rgba(217,185,138,.35)}
.tv-gocard{position:relative;overflow:hidden;padding:1.25rem;border-radius:1.6rem;color:#f4ede2;background:radial-gradient(120% 80% at 100% 0%,rgba(201,163,106,.22),transparent 55%),linear-gradient(160deg,#243225,#151d16);box-shadow:0 30px 60px -30px rgba(21,29,22,.8),inset 0 0 0 1px rgba(255,255,255,.06)}
@media(min-width:640px){.tv-gocard{padding:1.6rem}}
.tv-gocard:before{content:"";position:absolute;inset:0;pointer-events:none;background-image:linear-gradient(rgba(255,255,255,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.045) 1px,transparent 1px);background-size:22px 22px;-webkit-mask-image:linear-gradient(180deg,#000,transparent 75%);mask-image:linear-gradient(180deg,#000,transparent 75%)}
.tv-gocard>*{position:relative}
.tv-rviz svg{display:block;width:100%;height:84px;overflow:visible}
.tv-rpath-bg{fill:none;stroke:rgba(255,255,255,.12);stroke-width:2;stroke-dasharray:3 6;vector-effect:non-scaling-stroke}
.tv-rpath{fill:none;stroke:#d9b98a;stroke-width:2.5;stroke-linecap:round;stroke-dasharray:1;stroke-dashoffset:0;vector-effect:non-scaling-stroke;filter:drop-shadow(0 0 6px rgba(217,185,138,.6))}
.tv-gocard.is-go .tv-rpath{animation:tvDraw 1.4s cubic-bezier(.4,0,.2,1) both}@keyframes tvDraw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
.tv-rstart{fill:#151d16;stroke:#f4ede2;stroke-width:2}
.tv-rend{fill:#d9b98a}.tv-rping{fill:none;stroke:#d9b98a;stroke-width:1.5;transform-box:fill-box;transform-origin:center;animation:tvPing 2s ease-out infinite}
@keyframes tvPing{from{transform:scale(1);opacity:.9}to{transform:scale(3.2);opacity:0}}
.tv-rcar{fill:#fff;filter:drop-shadow(0 0 5px #fff)}
.tv-rends{display:flex;justify-content:space-between;gap:1rem;margin-top:.35rem;font-size:.72rem;letter-spacing:.06em;color:rgba(244,237,226,.65)}.tv-rends span:last-child{color:#d9b98a;text-align:right}
.tv-route .tv-dres{margin-top:1rem}
.tv-route .tv-dres small{font-size:.68rem;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:#d9b98a}
.tv-rstats{display:grid;grid-template-columns:1fr 1fr;gap:.6rem;margin-top:.55rem}
.tv-rstats>div{padding:.8rem .9rem;border-radius:1rem;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}
.tv-rstats b{display:block;font-family:var(--font-serif,Georgia),serif;font-weight:400;font-size:clamp(1.7rem,7vw,2.3rem);line-height:1.05;color:#fff}
.tv-rstats span{font-size:.76rem;color:rgba(244,237,226,.7)}
.tv-rmeter{position:relative;height:6px;margin-top:1rem;border-radius:999px;background:rgba(255,255,255,.1);overflow:hidden}
.tv-rmeter i{position:absolute;inset:0 auto 0 0;border-radius:inherit;background:linear-gradient(90deg,#7fb08a,#d9b98a,#e08a5f);transform-origin:left;animation:tvGrow .9s cubic-bezier(.4,0,.2,1) both}@keyframes tvGrow{from{transform:scaleX(0)}to{transform:none}}
.tv-rscale{display:flex;justify-content:space-between;margin-top:.35rem;font-size:.66rem;letter-spacing:.04em;color:rgba(244,237,226,.5)}
.tv-route .tv-dres p{margin-top:.8rem;font-size:.9rem;line-height:1.55;color:rgba(244,237,226,.85)}
.tv-route .tv-dres{animation:tvIn .3s ease}
.tv-btn--glow{margin-top:1rem;width:100%;background:#d9b98a;color:#1f2b20;box-shadow:0 10px 30px -10px rgba(217,185,138,.8)}.tv-btn--glow:hover{background:#e6c99d}
.tv-btn--glow span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tv-btn--ghost{margin-top:.55rem;width:100%;background:transparent;color:#f4ede2;border:1px solid rgba(255,255,255,.22)}.tv-btn--ghost:hover{background:rgba(255,255,255,.06)}
.tv-rtips{display:grid;grid-template-columns:1fr 1fr;gap:.5rem;margin-top:1.2rem}@media(max-width:639px){.tv-rtips li{flex-direction:column;gap:.4rem;padding:.75rem;font-size:.8rem}}@media(min-width:1024px){.tv-rtips{grid-template-columns:repeat(4,1fr)}}
.tv-rtips li{display:flex;gap:.65rem;align-items:flex-start;padding:.85rem .95rem;border-radius:1rem;background:rgba(255,255,255,.6);border:1px solid rgba(28,26,23,.07);font-size:.86rem;line-height:1.45;color:#4a463f}
.tv-rtips svg{flex:none;width:1.1rem;height:1.1rem;margin-top:.1rem;color:#986a3e}
@media(prefers-reduced-motion:reduce){.tv-rping,.tv-rmeter i,.tv-rcard.is-go .tv-rpath{animation:none}}
.tv-dres{animation:tvIn .25s ease}@keyframes tvIn{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}
@media(prefers-reduced-motion:reduce){.tv-dres{animation:none}.tv-mx-track,.tv-rv,.tv-reels,.tv-mx-rail{scroll-behavior:auto}}
</style>`;

const pageJs = `<script>(function(){
var d=document;
function idxOf(track){var k=track.children,b=0,best=1e9;for(var i=0;i<k.length;i++){if(k[i].hidden)continue;var x=Math.abs(k[i].offsetLeft-k[0].offsetLeft-track.scrollLeft);if(x<best){best=x;b=i}}return b}
/* opening hours badge (IST) */
var o=d.querySelector('[data-tv-open]');if(o){var n=new Date(),t=new Date(n.getTime()+(n.getTimezoneOffset()+330)*60000),m=t.getHours()*60+t.getMinutes(),s=o.querySelector('span');
if(m>=570&&m<1110){s.textContent='Open now · closes at 6:30 pm'}else{o.classList.add('is-closed');s.textContent=m<570?'Closed now · opens today at 9:30 am':'Closed now · opens tomorrow at 9:30 am'}}
/* treatments: search + groups */
var tx=d.querySelector('[data-tx]');if(tx){var f0=tx.querySelector('[data-first]');if(f0&&matchMedia('(min-width:768px)').matches){f0.open=true;f0.setAttribute('data-open','')}
var q=tx.querySelector('[data-tx-q]'),none=tx.querySelector('[data-tx-none]'),gs=[].slice.call(tx.querySelectorAll('[data-grp]')),chips=[].slice.call(tx.querySelectorAll('[data-tx-chip]'));
function run(){var v=q.value.trim().toLowerCase(),w=v.split(/\\s+/).filter(Boolean),tot=0;
gs.forEach(function(g){var c=0;g.querySelectorAll('[data-s]').forEach(function(r){var ok=w.every(function(x){return r.getAttribute('data-s').indexOf(x)>=0});r.hidden=!ok;if(ok)c++});
g.querySelector('[data-grp-n]').textContent=c;g.hidden=!!v&&!c;g.open=v?c>0:g.hasAttribute('data-open');tot+=c});
none.hidden=!v||tot>0;chips.forEach(function(b){b.setAttribute('aria-pressed',b.textContent.toLowerCase()===v)})}
q.addEventListener('input',run);
chips.forEach(function(b){b.addEventListener('click',function(){q.value=q.value.toLowerCase()===b.textContent.toLowerCase()?'':b.textContent;run()})});
}
/* machines spotlight */
var mx=d.querySelector('[data-mx]');if(mx){var tr=mx.querySelector('[data-mx-track]'),sl=[].slice.call(tr.children),rail=mx.querySelector('.tv-mx-rail'),bs=[].slice.call(rail.querySelectorAll('[data-mx-b]')),cnt=mx.querySelector('[data-mx-count]'),pv=mx.querySelector('[data-mx-prev]'),nx=mx.querySelector('[data-mx-next]'),cur=0;
function go(i){i=Math.max(0,Math.min(sl.length-1,i));tr.scrollTo({left:sl[i].offsetLeft-sl[0].offsetLeft})}
function mark(i){if(i===cur&&bs[i].getAttribute('aria-selected')==='true')return;cur=i;bs.forEach(function(b,k){b.setAttribute('aria-selected',k===i)});cnt.textContent=(i+1)+' / '+sl.length;pv.disabled=i===0;nx.disabled=i===sl.length-1;
var b=bs[i];rail.scrollTo({left:b.offsetLeft-rail.clientWidth/2+b.clientWidth/2})}
var rq;tr.addEventListener('scroll',function(){cancelAnimationFrame(rq);rq=requestAnimationFrame(function(){mark(idxOf(tr))})},{passive:true});
bs.forEach(function(b,i){b.addEventListener('click',function(){go(i)})});pv.addEventListener('click',function(){go(cur-1)});nx.addEventListener('click',function(){go(cur+1)});
tr.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){e.preventDefault();go(cur+1)}if(e.key==='ArrowLeft'){e.preventDefault();go(cur-1)}});
cur=-1;mark(0)}
/* generic sliders (reviews, reels): arrows live in the nearest preceding .tv-slhead */
d.querySelectorAll('[data-sl]').forEach(function(w){var tr=w.querySelector('[data-sl-track]'),h=w.previousElementSibling;while(h&&!h.classList.contains('tv-slhead'))h=h.previousElementSibling;if(!h)return;
var pv=h.querySelector('[data-sl-prev]'),nx=h.querySelector('[data-sl-next]');if(!pv)return;
function st(){pv.disabled=tr.scrollLeft<4;nx.disabled=tr.scrollLeft+tr.clientWidth>=tr.scrollWidth-4}
pv.addEventListener('click',function(){tr.scrollBy({left:-tr.clientWidth*.9})});nx.addEventListener('click',function(){tr.scrollBy({left:tr.clientWidth*.9})});
tr.addEventListener('scroll',function(){requestAnimationFrame(st)},{passive:true});window.addEventListener('resize',st);st();w._st=st});
/* review filter + read more */
var rv=d.querySelector('[data-rv]'),rf=d.querySelector('.tv-rfilter');if(rv&&rf){rf.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var v=b.getAttribute('data-rf');
rf.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});rv.querySelectorAll('[data-rc]').forEach(function(c){c.hidden=v!=='all'&&c.getAttribute('data-rc')!==v});rv.scrollLeft=0;var w=rv.closest('[data-sl]');if(w&&w._st)w._st()});
rv.addEventListener('click',function(e){var b=e.target.closest('.tv-rmore');if(!b)return;var c=b.closest('.tv-rcard'),op=c.classList.toggle('is-open');b.textContent=op?'Show less':'Read full review';b.setAttribute('aria-expanded',op)})}
/* distance picker */
var dw=d.querySelector('[data-tvd]');if(dw){var rc=dw.querySelector('.tv-gocard'),car=dw.querySelector('animateMotion'),fr=dw.querySelector('[data-tvd-from]'),rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function play(){if(rm)return;rc.classList.remove('is-go');void rc.offsetWidth;rc.classList.add('is-go');try{car.beginElement()}catch(e){}}
dw.addEventListener('click',function(e){var b=e.target.closest('[data-tvd-b]');if(!b)return;var i=b.getAttribute('data-tvd-b');
dw.querySelectorAll('[data-tvd-b]').forEach(function(x){x.setAttribute('aria-pressed',x===b)});dw.querySelectorAll('[data-tvd-r]').forEach(function(r){r.hidden=r.getAttribute('data-tvd-r')!==i});fr.textContent=b.textContent;play();
if(matchMedia('(max-width:899px)').matches){var t=rc.getBoundingClientRect().top;if(t>innerHeight*.55)rc.scrollIntoView({behavior:rm?'auto':'smooth',block:'center'})}});
if('IntersectionObserver'in window){var io=new IntersectionObserver(function(en){if(en[0].isIntersecting){play();io.disconnect()}},{threshold:.4});io.observe(rc)}}
})();</script>`;

const sections = [pageCss, heroHtml, jumpHtml, treatments, finder, technology, doctor, seasons, visit, why, reviews, faq, info, gettingHere, more,
  k.cta("Ready to visit Facelit Kowdiar?", "Book a consultation at our Trivandrum clinic. A doctor will check your skin, hair or body, explain what's going on and give you a clear plan with costs before you start."),
  pageJs];

const jsonPath = process.argv[2];
const cur = JSON.parse(fs.readFileSync(jsonPath, "utf8")).head;
k.writePage(jsonPath, sections, {
  title: cur.title, desc: cur.description,
  image: "https://facelit.in" + OG_IMG,
  faqs,
  crumbs: [["Home", "https://facelit.in/"], ["Locations", "https://facelit.in/locations/"], ["Trivandrum", "https://facelit.in/locations/trivandrum/"]],
  reviewed: { date: "2026-12-23" },
});

// Clinic details that the shared MedicalClinic schema (lib/clinics.ts, added at render) doesn't carry: hours, geo, map, services.
// Same @id, so search engines merge the two nodes.
const page = JSON.parse(fs.readFileSync(jsonPath, "utf8"));
page.head.jsonld = page.head.jsonld.filter((j) => !j.includes('"openingHoursSpecification"'));
page.head.jsonld.push(JSON.stringify({
  "@context": "https://schema.org", "@type": "MedicalClinic", "@id": "https://facelit.in/locations/trivandrum/#clinic",
  url: "https://facelit.in/locations/trivandrum/", hasMap: MAPS, image: "https://facelit.in" + OG_IMG,
  geo: { "@type": "GeoCoordinates", latitude: 8.5151281, longitude: 76.9655446 },
  openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "09:30", closes: "18:30" }],
  areaServed: ["Thiruvananthapuram", "Kowdiar", "Vellayambalam", "Pattom", "Kazhakkoottam", "Neyyattinkara", "Attingal"].map((n) => ({ "@type": "Place", name: n })),
  availableService: T.map(([n]) => ({ "@type": "MedicalProcedure", name: n.replace(/&amp;/g, "&") })),
}));
fs.writeFileSync(jsonPath, JSON.stringify(page));
console.log("trivandrum: sections", sections.length, "treatments", NT, "faqs", faqs.length);
