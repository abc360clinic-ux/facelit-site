// Rebuilds /locations/guruvayur/ as a full landing page for the Guruvayur clinic (Dec 2026), on the same design as
// /locations/trivandrum/ and /locations/karunagappalli/ (shared styles and scripts in loc-assets.mjs).
// User, 2026-12-23: same rules as Karunagappally: no machines on this page, and only Dr. Devi's and creator/influencer
// reels (no Dr. Aswathy).
// Facts: "TREATMENT, MACHINES LOCATION WISE.xlsx" (GVR tab: treatments), the Dec 2026 Business Profile audit
// (hours 10:00-19:00 all week, 4.9 from 18 reviews, opened 1 Feb 2026), the Guruvayur Google Ads keyword plan and
// campaign clicks (pigmentation campaigns first, then medi-facials; strong searches for hair loss, weight loss,
// warts and skin tags, laser hair reduction, Botox and hydra facial).
// Google does not give coordinates for this listing, so the map, directions and schema use the listing name and
// address (no guessed geo).
// The Guruvayur review texts are not available to us yet, so the review slider shows real Facelit reviews (from the
// Kowdiar clinic) and says so; the 4.9 rating and link are Guruvayur's own.
// Usage (from facelit-site/): node scripts/locations/guruvayur.mjs content/pages/locations__guruvayur.json
import fs from "node:fs";
import * as k from "../treatment-kit/kit.mjs";
import { pageCss, pageJs as pageJsFor } from "./loc-assets.mjs";
const { shell, head, list, tabs, accordion, arrow, plus, warn } = k;

const LOC = "Guruvayur"; // lead/location value used by the forms and the contact dock
const A = "/wp-content/uploads/2026/08/", B = "/wp-content/uploads/2026/07/";
const TEL = "tel:+919895111059", TEL_T = "98951 11059";
const WA = "https://wa.me/919895111059?text=" + encodeURIComponent("Hi Facelit Guruvayur! I found you on facelit.in. I'd like to book a consultation at your Guruvayur clinic (MVK Jahas Arcade, Pancharamukku). Could you please share the available slots?");
const PLACE = "Facelit Skin Hair & Wellness Clinic Guruvayur"; // the name Google Maps resolves for this listing
const MAPS = "https://www.google.com/maps/place/Facelit+Skin+Hair+%26+Wellness+Clinic+Guruvayur/data=!4m2!3m1!1s0x0:0xc4555ef53eb8077c";
const ADDR = "1st Floor, MVK Jahas Arcade, Pancharamukku, Guruvayur, Kerala 680101";
const RATING = "4.9", NREV = "18";
const amp = (u) => u.replace(/&/g, "&amp;");
const svg = (p, sw = 1.6) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const I = {
  pin: svg('<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'),
  phone: svg('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>'),
  nav: svg('<path d="M3 11l18-8-8 18-2-8-8-2z"/>'),
  clock: svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  car: svg('<path d="M5 16V11l2-5h10l2 5v5"/><path d="M3 16h18v3H3z"/><circle cx="7.5" cy="13.5" r=".8" fill="currentColor"/><circle cx="16.5" cy="13.5" r=".8" fill="currentColor"/>'),
  stairs: svg('<path d="M3 20h5v-5h5v-5h5V5h3"/>'),
  wa: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg>`,
  star: `<svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 1.4 9.8 5.7l4.7.4-3.6 3.1 1.1 4.5L8 11.4l-3.9 2.3 1.1-4.5L1.5 6.1l4.7-.4z"/></svg>`,
};
const callBtn = (cls = "tv-btn") => `<a href="${TEL}" class="${cls}" data-fx-open="call" data-fx-loc="${LOC}">${I.phone}<span>Call ${TEL_T}</span></a>`;
const waBtn = (cls = "tv-btn tv-btn--wa") => `<a href="${amp(WA)}" class="${cls}" target="_blank" rel="noopener" data-fx-open="whatsapp" data-fx-loc="${LOC}">${I.wa}<span>WhatsApp</span></a>`;
const mapBtn = (cls = "tv-btn tv-btn--o") => `<a href="${amp(MAPS)}" class="${cls}" target="_blank" rel="noopener">${I.nav}<span>Directions</span></a>`;
const stars5 = `<span class="tv-stars" role="img" aria-label="5 out of 5 stars">${I.star.repeat(5)}</span>`;
const chev = (d) => svg(d === "l" ? '<path d="M15 5l-7 7 7 7"/>' : '<path d="M9 5l7 7-7 7"/>', 1.8);

/* ---------------- Hero (same photo the page had before) ---------------- */
const HERO_IMG = A + "loc-hero.webp";
const HERO_ALT = "Facelit skin, hair and laser clinic in Guruvayur, Thrissur";
const OG_IMG = HERO_IMG;
const heroFacts = [[`${RATING} ★`, `Google rating, ${NREV} reviews`], ["25+", "treatments here"], ["7 days", "10 am to 7 pm"], ["Doctor-led", "consultation first"]];
const heroHtml = `
 <section class="mx-auto max-w-7xl px-5 pb-4 pt-32 sm:px-8 sm:pb-5 sm:pt-36">
 <div class="liquid-glass--section overflow-hidden rounded-[1.75rem] border border-ink/8 lg:rounded-[2.35rem] tv-hero">
 <img class="tv-hero-bg" src="${HERO_IMG}" alt="" width="1828" height="976" fetchpriority="high" decoding="async">
 <div class="tv-hero-in">
 <div class="mb-5 flex flex-wrap gap-2">${["Pancharamukku, Guruvayur", "Thrissur", "Doctor-led"].map((t) => `<span class="rounded-full border border-forest/15 bg-white/35 px-3 py-1.5 text-[10px] font-medium tracking-[0.13em] text-forest uppercase">${t}</span>`).join("")}</div>
 <h1 class="max-w-3xl font-serif-medium text-[2.15rem] leading-[1.12] tracking-tight text-forest sm:text-5xl md:text-[3.15rem]">Skin, Hair and Laser Clinic in Guruvayur</h1>
 <img src="${HERO_IMG}" alt="${HERO_ALT}" width="1828" height="976" class="cp-hero-m tv-hero-m" fetchpriority="high" decoding="async">
 <div class="prose mt-6 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg"><p>Facelit Guruvayur is on the first floor of MVK Jahas Arcade at Pancharamukku, a short drive from the temple. People from Chavakkad, Kunnamkulam, Pavaratty, Thrissur and families visiting the temple town come here for pigmentation, dull skin, hair fall, weight concerns, warts and unwanted hair. A doctor sees you first, so you get the same care as our Trivandrum clinic, close to home.</p></div>
 <div class="cp-facts" role="list">${heroFacts.map(([b, s]) => `<div class="cp-fact" role="listitem"><b>${b}</b><span>${s}</span></div>`).join("")}</div>
 <div class="mt-8 flex flex-wrap items-center gap-3">
 <a href="/appointment/" class="btn-3d-forest btn-press inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium whitespace-nowrap">Book Now</a>
 <a href="${amp(WA)}" target="_blank" rel="noopener" data-fx-open="whatsapp" data-fx-loc="${LOC}" class="btn-press liquid-glass--chip inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium whitespace-nowrap text-ink">WhatsApp us</a>
 </div>
 </div>
 </div>
 </section>`;

const jumpHtml = k.jump([["treatments", "Treatments"], ["finder", "Find your plan"], ["our-doctors", "Doctors"], ["local-care", "Guruvayur care"], ["results", "Reviews &amp; videos"], ["faq", "FAQs"], ["clinic-info", "Timings &amp; map"]]);

/* ---------------- Clinic info (near the bottom, as on Trivandrum) ---------------- */
const info = shell("clinic-info", `
 <div class="tv-info">
 <div class="tv-info-main">
 ${head("Visit us", "Visit Facelit Aesthetic and Longevity Clinic Guruvayur: Address, Timings and Map", "")}
 <p class="tv-open" data-tv-open><i aria-hidden="true"></i><span>Open all week, 10 am to 7 pm</span></p>
 <dl class="tv-dl">
 <div><dt>${I.pin}Address</dt><dd>${ADDR}</dd></div>
 <div><dt>${I.clock}Timings</dt><dd>Monday to Sunday, 10 am to 7 pm. Please call ahead on public holidays and big temple festival days.</dd></div>
 <div><dt>${I.phone}Phone</dt><dd><a href="${TEL}" data-fx-track="call" data-fx-loc="${LOC}">+91 ${TEL_T}</a> (calls and WhatsApp)</dd></div>
 <div><dt>${I.stairs}Finding us</dt><dd>We are on the first floor of MVK Jahas Arcade at Pancharamukku. Auto drivers in Guruvayur know Pancharamukku.</dd></div>
 </dl>
 <div class="tv-acts">${callBtn()}${waBtn()}${mapBtn()}</div>
 </div>
 <div class="tv-map">
 <iframe title="Map showing Facelit clinic at MVK Jahas Arcade, Pancharamukku, Guruvayur" src="https://www.google.com/maps?q=${encodeURIComponent(PLACE)}&amp;z=16&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
 <a href="${amp(MAPS)}" target="_blank" rel="noopener" class="tv-map-btn">${I.nav}Open in Google Maps</a>
 </div>
 </div>`);

/* ---------------- Treatments (GVR list; no machine names) ----------------
 * Popular = what Guruvayur and Thrissur search and click most: pigmentation (the clinic's main campaign), medi-facials,
 * hair loss, weight loss, warts and skin tags, laser hair reduction, anti-wrinkle injections and hydra facial. */
// [name, url|null, cats, label, desc, tags[], how, downtime, sessions]
const T = [
  ["Pigmentation &amp; Melasma Care", "/best-treatment-for-melasma-on-face/", "popular skin", "Most asked for", "Cosmelan and depigmentation peels, carbon laser and prescription care for melasma, tan and dark patches.", ["Melasma", "Tan", "Dark spots"], "The doctor finds the type of pigment first, then combines peels, laser sessions and sun care.", "0 to 7 days, depending on the treatment", "4 to 8"],
  ["Medi-Facials", null, "popular skin", "Most asked for", "Clinical facials chosen by the doctor for dull, tired or tanned skin: medi-facials, Pumpkin Facial and Hydraderm.", ["Dull skin", "Events", "Clogged pores"], "A quick skin check, then deep cleansing, exfoliation and active serums picked for your skin type.", "Minimal", "Monthly, or 2 to 3 before an event"],
  ["Hair Fall Treatment", "/best-hair-treatments/", "popular hair", "Most asked for", "GFC, PRP, exosomes or QR678, chosen after a scalp check and, if needed, blood tests.", ["Hair fall", "Thinning", "Postpartum"], "Growth factors or peptides are placed into the scalp to wake up weak follicles.", "Minimal", "4 to 8, a month apart"],
  ["Medical Weight Loss", "/medical-weight-management/", "popular body", "Most asked for", "A doctor-led plan that looks for the cause first, with prescription medicines, including weight-loss injections, where suitable.", ["Obesity", "PCOS", "Plateaus"], "A doctor review, blood tests if needed and a plan built around Kerala food. Medicines are prescribed only after a full check.", "None", "Reviews every 2 to 4 weeks"],
  ["Skin Tag, Wart &amp; Mole Removal", "/skin-tag-removal-trivandrum-cautery-treatment/", "popular skin", "Most asked for", "Quick removal of skin tags, warts and small moles on the neck, face and underarms.", ["Skin tags", "Warts", "Moles"], "The doctor checks each growth, numbs the area and removes it with cautery.", "Small scabs for 5 to 7 days", "Usually 1"],
  ["Laser Hair Reduction", "/laser-hair-reduction/", "popular body", "Most asked for", "Long-lasting reduction of unwanted hair on the upper lip, chin, underarms, arms and legs.", ["Upper lip &amp; chin", "Underarms", "Full body"], "Laser light targets the pigment in the hair root, with settings matched to brown skin.", "Minimal", "6 to 8, 4 to 6 weeks apart"],
  ["Anti-Wrinkle Injections", "/botox-treatments/", "popular ageing", "Most asked for", "Relaxes the muscles behind forehead lines, frown lines and crow's feet.", ["Forehead lines", "Crow's feet"], "Tiny doses are placed into specific muscles by the doctor.", "Minimal", "Every 3 to 4 months"],
  ["Hydra Facial", "/hydrafacial-treatments/", "popular skin", "Most asked for", "Cleanse, extract and hydrate in one sitting, so you leave with clean, glowing skin.", ["Glow", "Pores", "Hydration"], "Gentle suction clears pores while hydrating serums go into the skin.", "Minimal", "Monthly"],
  ["Chemical &amp; Black Peels", "/chemical-peel-treatment/", "skin", "Skin", "Medical peels, including the Black Peel, that calm acne, unclog pores and brighten uneven skin.", ["Acne", "Oily skin", "Uneven tone"], "Acids such as salicylic, mandelic and glycolic loosen oil and dead skin.", "0 to 5 days", "4 to 6"],
  ["Carbon Laser Peel", null, "skin", "Skin", "The quick “Hollywood peel” for oily skin, open pores and dullness, popular before functions.", ["Oily skin", "Pores", "Glow"], "A thin carbon layer is applied and then cleared with a laser, taking oil and dead skin with it.", "None", "4 to 6"],
  ["MNRF", "/mnrf-treatment/", "skin", "Skin", "Microneedling with radiofrequency for acne scars, open pores and early skin laxity.", ["Scars", "Open pores", "Tightening"], "Fine needles deliver gentle heat under the skin to rebuild collagen.", "1 to 3 days", "3 to 4"],
  ["Microneedling", "/microneedling/", "skin", "Skin", "Dermapen microneedling for shallow scars, pores and fine lines.", ["Scars", "Pores"], "Controlled micro-injuries prompt the skin to repair itself with fresh collagen.", "1 to 3 days", "3 to 6"],
  ["Exosome Skin Treatment", "/exosomes-skin-treatment/", "skin", "Skin", "Exosomes to speed repair, calm sensitive skin and bring back glow.", ["Dullness", "Healing"], "Exosomes carry repair signals into the skin, often after microneedling.", "0 to 2 days", "4 to 6"],
  ["PRP Face", "/prp-face-treatment/", "skin", "Skin", "Your own platelets for glow, fine lines and tired under-eye skin.", ["Dark circles", "Fine lines"], "Platelet-rich plasma from a small blood sample is applied or injected into the skin.", "0 to 2 days", "3 to 6"],
  ["Keloid Treatment", null, "skin", "Skin", "Steroid injections to flatten and soften raised keloids and thick scars.", ["Keloids", "Raised scars"], "The doctor injects medicine directly into the scar to shrink it over time.", "Minimal", "Every 4 to 6 weeks"],
  ["Glutathione &amp; Antioxidant IV", "/glutathione-iv-drip/", "skin", "Skin", "Antioxidant drips that support brighter, more even skin and general wellness.", ["Dull skin", "Wellness"], "A doctor-checked drip given over about 30 to 45 minutes.", "None", "4 to 8, weekly"],
  ["Hydrating Fillers", "/hydrating-fillers-treatment/", "ageing", "Anti-ageing", "Hyaluronic acid for lips, cheeks, under-eye hollows and jawline.", ["Lips", "Under-eyes", "Volume"], "Gel is placed with a fine needle or cannula to restore volume and shape.", "1 to 3 days of mild swelling", "Lasts 6 to 18 months"],
  ["Profhilo", "/profhilo-treatment/", "ageing", "Anti-ageing", "An ultra-pure skin booster that hydrates and firms thin, crepey skin.", ["Crepey skin", "Neck"], "Five small injection points on each side spread the booster under the skin.", "1 day", "2, a month apart"],
  ["PDRN &amp; Skin Boosters", "/pdrn-skin-treatment-in-kerala/", "ageing", "Anti-ageing", "PDRN and other boosters for repair, glow and fine texture.", ["Glow", "Repair"], "Micro-injections deliver repair molecules evenly across the face.", "1 day", "3, two to four weeks apart"],
  ["Thread Lift", null, "ageing", "Anti-ageing", "PDO, cog and mono threads to lift and support sagging cheeks and jawline.", ["Sagging", "Jawline"], "Dissolvable threads are placed under the skin to lift and trigger collagen.", "3 to 5 days", "Usually 1"],
  ["HIFU Skin Tightening", "/hifu/", "ageing", "Anti-ageing", "Focused ultrasound that lifts the jawline, jowls and double chin without surgery.", ["Jowls", "Double chin"], "Ultrasound heats deep lifting layers so they tighten over 2 to 3 months.", "Minimal", "1 for most"],
  ["GFC Hair Treatment", "/gfc-hair-treatment/", "hair", "Hair", "Growth factors concentrated from your own blood, stronger than standard PRP.", ["Pattern thinning", "Crown"], "Concentrated growth factors are injected into thinning areas.", "Minimal", "4 to 6"],
  ["PRP Hair Treatment", "/hair-prp/", "hair", "Hair", "Your own platelets injected into the scalp to strengthen weak roots.", ["Early hair fall"], "Platelet-rich plasma is placed into the scalp with fine needles.", "Minimal", "4 to 6"],
  ["QR678 Hair Growth", "/qr678-hair-growth/", "hair", "Hair", "A patented peptide formula given as quick microinjections, no blood draw needed.", ["Hair fall", "Thinning"], "Peptides that support the hair growth cycle are injected into the scalp.", "Minimal", "6 to 8"],
  ["Exosome Hair Treatment", "/exosomes-hair-treatments/", "hair", "Hair", "Concentrated growth signals with scalp microneedling, also suited to postpartum shedding.", ["Thinning", "Weak roots"], "Exosomes go into the scalp after gentle microneedling.", "0 to 1 day", "4 to 6"],
  ["Scalp Peel &amp; Dandruff Care", null, "hair", "Hair", "Clears flakes, oil build-up and itch that get worse in the monsoon.", ["Dandruff", "Itchy scalp"], "A medical peel lifts build-up from the scalp, with prescription care if needed.", "None", "3 to 4"],
];
const NT = T.length;
const GROUPS = [
  ["popular", "Most asked for in Guruvayur", "What people around Guruvayur and Thrissur search for and book most", icon("star")],
  ["skin", "Skin, acne and glow", "Peels, carbon laser, scar care, growth removal and IV drips", icon("spark")],
  ["ageing", "Anti-ageing and lifting", "Fillers, boosters, threads and HIFU", icon("lift")],
  ["hair", "Hair fall and scalp", "GFC, PRP, QR678, exosomes and scalp care", icon("hair")],
];
function icon(n) {
  const p = { star: '<path d="M12 3l2.6 5.6 6 .6-4.5 4 1.3 6L12 16.2 6.6 19.2l1.3-6-4.5-4 6-.6z"/>', spark: k.icons.spark, lift: k.icons.lift,
    hair: '<path d="M6 20c0-7 1-13 6-16"/><path d="M10 20c0-6 1-10 4-13"/><path d="M14 20c0-5 1-8 4-10"/>' }[n];
  return svg(p);
}
const groupOf = (c) => (/popular/.test(c) ? "popular" : /^skin/.test(c) ? "skin" : /^ageing/.test(c) ? "ageing" : "hair");
const KW = { "Medi-Facials": "facial glow bridal wedding dull pumpkin", "Hydra Facial": "hydrafacial hydra facial glow pores", "Pigmentation &amp; Melasma Care": "pigment melasma tan dark spots freckles cosmelan",
  "Hair Fall Treatment": "hair loss baldness thinning alopecia", "Laser Hair Reduction": "hair removal facial hair upper lip chin underarm pcos lhr", "Medical Weight Loss": "obesity belly fat weight loss injection pcos thyroid diabetes",
  "Skin Tag, Wart &amp; Mole Removal": "skin tag wart mole growth cautery", "Chemical &amp; Black Peels": "acne pimples breakouts oily blackheads black peel", "Carbon Laser Peel": "hollywood peel oily pores acne",
  "Anti-Wrinkle Injections": "botox wrinkles lines", "Hydrating Fillers": "lips under eye dark circles hollows", "HIFU Skin Tightening": "sagging double chin jawline lift wrinkles", "Thread Lift": "sagging lift wrinkles",
  "Scalp Peel &amp; Dandruff Care": "dandruff itchy scalp", "Glutathione &amp; Antioxidant IV": "skin brightening glow iv drip injection", "MNRF": "acne scars pores" };
const plain = (s) => s.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").toLowerCase();
const row = ([n, url, c, , d, tags, how, down, sess]) => `<article class="tv-tr" data-s="${plain([n, d, tags.join(" "), KW[n] || ""].join(" ")).replace(/"/g, "")}"><details>
 <summary><h3 class="font-serif">${n}</h3><small>${tags.join(" · ")}</small><span class="tv-tr-p" aria-hidden="true">${plus}</span></summary>
 <div class="tv-tr-b"><p>${d}</p><dl><div><dt>How it works</dt><dd>${how}</dd></div><div><dt>Downtime</dt><dd>${down}</dd></div><div><dt>Sessions</dt><dd>${sess}</dd></div></dl>
 <div class="tv-tr-a">${url ? `<a href="${url}" class="tv-tr-more">About this treatment ${arrow}</a>` : ""}<a href="/appointment/" class="tv-tr-book">Book now</a></div></div>
 </details></article>`;
const treatHtml = `
 <div class="tv-tx" data-tx>
 <label class="tv-search">${svg('<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>')}<span class="sr-only">Search treatments</span><input type="search" placeholder="Search a concern, e.g. melasma or hair fall" autocomplete="off" data-tx-q></label>
 <div class="tv-qchips" aria-label="Popular searches">${["Melasma", "Hair fall", "Weight loss", "Warts", "Facial hair", "Botox", "Glow"].map((q) => `<button type="button" data-tx-chip>${q}</button>`).join("")}</div>
 <p class="tv-tx-none" hidden data-tx-none>No exact match. Tell us your concern on <a href="${amp(WA)}" target="_blank" rel="noopener" data-fx-open="whatsapp" data-fx-loc="${LOC}">WhatsApp</a> and the team will guide you.</p>
 ${GROUPS.map(([g, t, sub, ic], gi) => { const rows = T.filter((r) => groupOf(r[2]) === g); return `<details class="tv-grp" data-grp${gi === 0 ? " data-first" : ""}>
 <summary><span class="tv-grp-ic">${ic}</span><span class="tv-grp-t"><b class="font-serif">${t}</b><small>${sub}</small></span><span class="tv-grp-n" data-grp-n>${rows.length}</span><span class="tv-grp-p" aria-hidden="true">${plus}</span></summary>
 <div class="tv-grp-list">${rows.map(row).join("\n ")}</div>
 </details>`; }).join("\n ")}
 </div>`;
const treatments = shell("treatments", `${head("Treatments in Guruvayur", "Skin, Hair and Laser Treatments in Guruvayur", `Our Guruvayur clinic offers ${NT} treatments for the face, hair and body. Open a group or search your concern, then tap a treatment to see how it works, the downtime and the usual number of sessions.`)}${treatHtml}`);

/* ---------------- Plan finder ---------------- */
const F = [
  { v: "pig", label: "Pigmentation &amp; melasma", img: ["/wp-content/uploads/2026/12/melasma-pigmentation-indian-skin.webp", "Indian woman with melasma, brown pigmentation patches on her cheeks, a concern treated with Cosmelan, depigmentation peels and carbon laser at Facelit Guruvayur", 1200, 904], title: "Fading pigmentation and melasma",
    text: "The concern Guruvayur asks us about most. Sun on the Chavakkad coast, heat and hormones all darken melasma and tan, so most plans pair Cosmelan or depigmentation peels with laser sessions and a strict sunscreen routine.",
    now: "Consultation, then a depigmentation peel or Cosmelan in the first weeks", event: "Start about 3 months ahead, and nothing new in the final 2 weeks",
    sessions: "4 to 8", combine: "Carbon laser, glutathione IV, prescription creams", link: ["/best-treatment-for-melasma-on-face/", "Melasma treatment explained"] },
  { v: "glow", label: "Dull skin &amp; glow", img: ["/wp-content/uploads/2026/12/dull-tanned-skin-indian-woman.webp", "Indian woman checking dull, tanned, uneven skin in a mirror, helped by a medi-facial, HydraFacial, skin boosters or glutathione IV at Facelit Guruvayur", 1200, 904], title: "Getting your glow back",
    text: "A medi-facial or hydra facial clears congested pores and hydrates skin worn out by sun, sweat and travel. It is the most popular choice before a temple wedding or a family function.",
    now: "A medi-facial or hydra facial, done the same day", event: "A brightening peel 3 to 4 weeks before, then a hydra facial 3 to 5 days before the day",
    sessions: "1 before an event, then monthly", combine: "Carbon laser peel, glutathione IV, skin boosters", link: ["/hydrafacial-treatments/", "About hydra facials"] },
  { v: "hair", label: "Hair fall &amp; thinning", img: ["/wp-content/uploads/2026/12/hair-thinning-crown-indian-man.webp", "Indian man showing hair thinning and hair fall at the crown, a concern treated with GFC, PRP, QR678 and exosome hair treatments at Facelit Guruvayur", 1200, 904], title: "Stopping hair fall and thinning",
    text: "Stress, crash diets, thyroid problems, PCOS, new motherhood, hard water and the long monsoon all show up as hair fall. The doctor checks your scalp and may ask for blood tests before suggesting a plan.",
    now: "Scalp check and blood tests, then GFC, PRP or QR678 sessions", event: "Start 4 to 6 months ahead, because new growth takes time to show",
    sessions: "4 to 8, about a month apart", combine: "Scalp peel, exosomes, nutrition advice", link: ["/best-hair-treatments/", "Hair treatment in Guruvayur"] },
  { v: "wt", label: "Weight &amp; belly fat", img: ["/wp-content/uploads/2026/12/belly-fat-weight-concern-indian-woman.webp", "Indian woman measuring her waist over belly fat and weight gain, helped by a doctor-led weight loss plan, weight loss injections and diet advice at Facelit Guruvayur", 1200, 904], title: "Losing weight with a doctor's help",
    text: "Many people ask us about weight-loss injections. The doctor first looks for causes such as PCOS, thyroid or insulin resistance, then decides whether medicines suit you and builds a plan around the food you actually eat.",
    now: "A doctor review and blood tests, then your plan the same week", event: "Start 3 to 6 months ahead for steady, safe weight loss",
    sessions: "Reviews every 2 to 4 weeks", combine: "Diet advice, HIFU for a double chin", link: ["/medical-weight-management/", "About medical weight management"] },
  { v: "lhr", label: "Unwanted hair", img: ["/wp-content/uploads/2026/12/unwanted-facial-hair-upper-lip-chin-woman.webp", "Indian woman with unwanted facial hair on the upper lip and chin, often linked to PCOS, treated with laser hair reduction for brown skin at Facelit Guruvayur", 1200, 904], title: "Reducing unwanted hair for good",
    text: "Upper lip, chin, underarms or full body. Settings are chosen for brown skin and your hair type, and facial hair linked to PCOS gets a medical check too.",
    now: "A patch test, then your first session; repeat every 4 to 6 weeks", event: "Start about 6 months ahead to finish most sessions before the day",
    sessions: "6 to 8", combine: "PCOS and hormone check if needed", link: ["/laser-hair-reduction/", "About laser hair reduction"] },
  { v: "tags", label: "Warts &amp; skin tags", img: ["/wp-content/uploads/2026/12/skin-tags-warts-neck-indian-skin.webp", "Skin tags and small warts on the neck of an Indian woman, usually removed in a single short visit at Facelit Guruvayur", 1200, 904], title: "Removing warts, skin tags and moles",
    text: "Small growths on the neck, underarms and face are common and quick to remove. The doctor checks each one first, then removes it with cautery after numbing the area.",
    now: "Removal in a single visit for most small tags and warts", event: "Have them removed at least 2 weeks before, so the small scabs can heal",
    sessions: "Usually 1", combine: "A full skin check, scar care afterwards", link: ["/skin-tag-removal-trivandrum-cautery-treatment/", "About skin tag removal"] },
  { v: "age", label: "Wrinkles &amp; sagging", img: ["/wp-content/uploads/2026/12/wrinkles-ageing-skin-indian-woman.webp", "Indian woman in her late 40s with forehead lines, crow's feet and loose skin, treated with anti-wrinkle injections, Profhilo, HIFU and threads at Facelit Guruvayur", 1200, 904], title: "Softening lines and lifting sagging skin",
    text: "Forehead lines, crow's feet, a softer jawline or thin, crepey skin. The doctor looks at your face as a whole and suggests the smallest change that will make a visible difference.",
    now: "Anti-wrinkle injections or a skin booster, often on the same day", event: "Injections 2 to 3 weeks before; HIFU or threads 2 to 3 months before",
    sessions: "Usually 1 to 3", combine: "Profhilo, PDRN, HIFU, thread lift", link: ["/anti-aging-treatments/", "Anti-ageing in Guruvayur"] },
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
 <p class="cp-fcard-eb">Your suggested plan in Guruvayur</p>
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
const finder = shell("finder", `${head("Find your plan", "Not Sure Where to Start? Find Your Plan", "Pick your main concern and when you want to see results. You'll see the plan most people start with at our Guruvayur clinic. The doctor will confirm it at your consultation.")}${finderHtml}`);

/* ---------------- Doctor + medically reviewed + Google rating ---------------- */
const D = k.DOCTOR;
const DQ = [
  ["Fathima", "Dr. Devi is very patient and understanding. She calmly listened to all my concerns, took time to understand my skin condition completely, and then prescribed the necessary treatment."],
  ["Ozza777", "I consulted Dr. Devi there, and she suggested a 6-session plan. But honestly, I started seeing big changes within just 2 sessions itself"],
  ["Aiswarya Vinod", "I was attended by Dr. Devi. She is very friendly and suggested many things for my skin."],
];
const doctor = shell("our-doctors", `
 <div class="tv-doc">
 <div class="tv-doc-ph"><img src="${D.img}" alt="${D.name}, ${D.qual}, founder of Facelit" width="1143" height="1376" loading="lazy" decoding="async"><span class="tv-doc-tag"><b>${D.name}</b>${D.qual} · Founder</span></div>
 <div>
 <p class="cp-eyebrow">Your doctors</p>
 <h2 class="cp-h2 font-serif">A Doctor Sees You First, Every Time</h2>
 <p class="cp-p">In Guruvayur, nothing is booked until a doctor has examined your skin, scalp or body and talked you through the options. ${D.name} (${D.qual}) founded Facelit and leads its medical team, and every Facelit clinic follows the treatment protocols she sets.</p>
 ${list(["Honest advice, including when a treatment won't help you", "A written plan with the number of sessions and the cost before you start", "Settings and products chosen for Indian skin"])}
 <div class="tv-trust">
 <div class="tv-trust-g"><b class="font-serif">${RATING}</b><div>${stars5}<span>Google rating · ${NREV} reviews of this clinic</span><a href="#results">Read patient reviews ${arrow}</a></div></div>
 ${k.reviewer("December 2026")}
 </div>
 </div>
 </div>
 <p class="tv-small tv-dq-h">What patients say about Dr. Devi</p>
 <div class="tv-dq">${DQ.map(([n, q]) => `<figure><blockquote>“${q}”</blockquote><figcaption>${stars5}<span>${n}</span></figcaption></figure>`).join("")}</div>`);

/* ---------------- Guruvayur through the year ---------------- */
const lnk = (h, t) => `<a href="${h}">${t}</a>`;
const season = (lead, issues, helps) => `<div class="tv-season"><p class="cp-p">${lead}</p><div class="cp-two cp-two--tight tv-season-two"><div class="cp-card"><h3 class="font-serif">What we see</h3>${list(issues, warn)}</div><div class="cp-card"><h3 class="font-serif">What helps</h3>${list(helps)}</div></div></div>`;
const seasons = shell("local-care", `${head("Guruvayur skin and hair", "Skin and Hair Care for Life in the Temple Town", "Guruvayur is a temple town a few kilometres from the Chavakkad coast, with strong sun, a heavy monsoon and a wedding calendar like nowhere else in Kerala. This is what we see through the year, and what helps.")}
 ${tabs("seasons", [
  { tab: "Temple weddings", body: season("Guruvayur temple is where many Kerala families choose to marry, and the auspicious days in Chingam and Medam are especially busy. Brides, grooms and families want to look their best in photos, and the best results come from starting early.",
    ["Last-minute pigmentation and tan", "Stress breakouts before the day", "Unwanted facial and body hair", "Dull skin from late nights, travel and fasting"],
    ["A bridal skin plan that starts 3 to 6 months ahead", "Laser hair reduction early, so most sessions are done", `${lnk("/chemical-peel-treatment/", "Peels")} or carbon laser in the middle months`, `A ${lnk("/hydrafacial-treatments/", "hydra facial")} or medi-facial 3 to 5 days before, nothing new after that`]) },
  { tab: "Coastal sun", body: season("From March to May the sun is fierce, and the humidity from the coast at Chavakkad and Blangad makes it feel worse. Queuing outside the temple or a ride on a two-wheeler is enough to darken skin.",
    ["Tan on the face, neck, arms and feet", "Melasma and sun spots getting darker", "Oily skin, sweat breakouts and clogged pores", "Heat rash and redness"],
    ["Sunscreen every morning, topped up at lunch", `${lnk("/best-treatment-for-melasma-on-face/", "Depigmentation peels and laser sessions")} for tan and melasma`, `${lnk("/chemical-peel-treatment/", "Medical peels")} to lift dead, tanned skin`, `${lnk("/how-to-get-rid-of-tan-on-face-and-body/", "Simple tan care")} between visits`]) },
  { tab: "Monsoon", body: season("Thrissur gets a long, heavy south-west monsoon from June to September, followed by the north-east rains. That means months of damp air, wet hair and clothes that never fully dry.",
    ["Dandruff, an itchy scalp and more hair fall", "Fungal infections in skin folds", "Dull, congested skin and back acne", "Frizzy, weak hair"],
    ["Scalp peels and prescription care for dandruff", "A doctor's check for any itchy rash, rather than over-the-counter creams", `${lnk("/gfc-hair-treatment/", "GFC")}, PRP or QR678 for hair fall`, "Drying hair fully before tying it up"]) },
  { tab: "Home from the Gulf", body: season("Many families in Guruvayur, Chavakkad and across Thrissur have someone working in the Gulf. If you are home for only a few weeks, tell us your dates and we will plan around them.",
    ["Sun damage and pigmentation from desert heat", "Hair fall from hard water and stress", "Weight gain from long working hours", "Little time for a full course of treatment"],
    ["Single-visit options: hydra facial, anti-wrinkle injections, fillers or HIFU", "Starting a peel, hair or weight-loss plan here and continuing at home abroad", "WhatsApp follow-ups with our team after you fly back", "Overseas phone numbers are fine in our booking form"]) },
  { tab: "Visiting Guruvayur", body: season("Thousands of people visit Guruvayur every week for darshan, a family function or a wedding. If you are staying for a day or two, you can fit in a consultation and a quick treatment, as we are open until 7 pm every day.",
    ["Sun and dust from long temple queues", "Dull, tired skin before a function", "A concern you have been putting off at home"],
    ["A consultation and a same-day medi-facial or hydra facial", "Skin tag or wart removal in a single visit", "A clear plan you can continue near home, with WhatsApp follow-ups", "Book ahead on WhatsApp so a doctor is free when you arrive"]) },
 ])}`);

/* ---------------- Reviews + Instagram ---------------- */
// Real Facelit reviews from the home page, quoted as written. They are from our Kowdiar clinic, and the page says so.
// Reviews naming other doctors are left out (user, 2026-12-23).
const R = [
  ["Fathima", "skin", "Acne treatment", "I had a very good experience at Facelit Clinic. Dr. Devi is very patient and understanding. She calmly listened to all my concerns, took time to understand my skin condition completely, and then prescribed the necessary treatment. The staff members are also very friendly and supportive, which made the whole experience comfortable. I am currently consulting here for my acne treatment and I feel confident about the care I am receiving. Highly recommended for anyone looking for a good skin and wellness clinic."],
  ["Ozza777", "laser", "Laser hair reduction", "I tried LHR for face hair removal at many places, but I wasn’t satisfied with the results. That’s when I found Facelit Skin Care in Trivandrum. I consulted Dr. Devi there, and she suggested a 6-session plan. But honestly, I started seeing big changes within just 2 sessions itself, and I’m really very happy! The staff and nurses are all very friendly and supportive. They make you feel comfortable and explain everything clearly. The whole atmosphere during the procedures was really good.🥰🥰🤗🤗🧿"],
  ["Aiswarya Vinod", "facial", "Consultation and HydraFacial", "I’m just here to share my experience with Facelit. I was attended by Dr. Devi. She is very friendly and suggested many things for my skin. I took a session without any planning. But ended up knowing so many things about my skin and she advised some really good products according to my skin concerns. Furthermore, I got my hydra facial done at this clinic by Ms. Ligy, if I’m not wrong. She made sure that I was feeling comfortable all throughout the procedure. To sum up, a really good experience."],
  ["Anju Ashok", "skin", "Yellow Peel", "I had a wonderful experience with the Yellow Peel treatment at Facelit Clinic, Trivandrum. The procedure was clearly explained beforehand, which made me feel comfortable and confident. The treatment was smooth, and I felt well taken care of throughout. The staff members were polite, friendly, and very supportive. The clinic is clean, well-maintained, and has a calm, relaxing atmosphere. I noticed my skin looking brighter and more refreshed after the session. Highly recommended for anyone looking for quality and effective skin care treatments."],
  ["Akhil T", "skin", "Tan removal", "Today i visited Facelit Wellness for a skin tan removal treatment, and I must say, the experience exceeded all my expectations. From the moment I walked in, the front office staff welcomed me with warm smiles and professionalism. They were courteous, efficient, and made the registration process smooth and quick. A special thanks to the doctors, who were not only knowledgeable but took time to explain the entire procedure, step by step. Their attention to detail and genuine concern for my skin health made me feel completely at ease. The nurses and junior doctor were equally exceptional — polite, skilled, and ensured I was comfortable throughout the treatment. They maintained excellent hygiene and were very attentive to my skin's response during the session. Thank you, Facelit Wellness, for such a wonderful and satisfying experience. Highly recommend this place to anyone looking for trusted skincare treatments with professional care!"],
  ["ABIJITH P", "facial", "HydraFacial", "I had a great experience with the HydraFacial treatment at Facelit Clinic. The consultation was clear and professional, and the treatment was very comfortable. My skin felt instantly clean, fresh, and hydrated, with a healthy glow that was noticeable right away. The doctors and staff were very friendly, understanding, and made me feel completely at ease throughout the session. I’d definitely recommend Facelit Clinic to men looking for effective and professional skincare treatments."],
  ["Naveen Kumar", "hair", "Hair restoration", "I recently visited Facelit Clinic for hair restoration treatment, and my experience was exceptional! The staff is incredibly professional, and they took the time to explain every detail about the procedure. The clinic is spotless and well-equipped, making me feel completely at ease"],
  ["Vineeth", "hair", "GFC hair treatment", "I have visited this place for GFC treatment and find it very good. The doctors are very professional & the staffs are very courteous & supportive. Thank you facelift. Highly recommended."],
  ["Rosni Sunil", "facial", "Peel and HydraFacial", "Best service and most friendly staff. I have done my peel as well as hydrafacial. Got the best possible results. So happy with all the procedure and follow up."],
  ["kavitha radhakrishnan", "laser", "Laser hair reduction", "Done LHR very friendly approach good experienced staffs highly recommended for those who looking for skin care"],
];
const RCATS = [["all", "All"], ["skin", "Acne, tan &amp; peels"], ["facial", "Hydra facial"], ["laser", "Laser hair"], ["hair", "Hair fall"]];
const slNav = (label) => `<div class="tv-slnav"><button type="button" data-sl-prev aria-label="Previous ${label}">${chev("l")}</button><button type="button" data-sl-next aria-label="Next ${label}">${chev("r")}</button></div>`;

// Only Dr. Devi KR's reels and creator/influencer reels (user, 2026-12-23). Newest first; the creator who visited
// [shortcode, image, w, h, title, who]
const IGU = "/wp-content/uploads/2026/12/", IG7 = "/wp-content/uploads/2026/07/";
const REELS = [
  ["DaxhZdAyfC8", IG7 + "instagram-DaxhZdAyfC8.webp", 360, 640, "Do clinical weight-loss treatments have side effects?", "Dr. Devi KR · Malayalam"],
  ["DZHOLPwDaeE", IG7 + "instagram-DZHOLPwDaeE.webp", 427, 640, "Clear, glowing skin with medi peels", "Dr. Devi KR"],
  ["DTnN2xiklOh", IGU + "instagram-DTnN2xiklOh.webp", 400, 711, "Inside a Facelit clinic", "Creator visit"],
  ["DSARqcIkoZN", IGU + "instagram-DSARqcIkoZN.webp", 400, 711, "Skin advice for brides-to-be", "Dr. Devi KR"],
  ["DTDJjp0ki4I", IGU + "instagram-DTDJjp0ki4I.webp", 400, 711, "Laser hair reduction, step by step", "Creator visit"],
  ["DRmSOyWkrl8", IGU + "instagram-DRmSOyWkrl8.webp", 400, 711, "Winter skin care", "Dr. Devi KR"],
  ["DRCcBD6klrk", IGU + "instagram-DRCcBD6klrk.webp", 400, 711, "Laser hair reduction, explained", "Dr. Devi KR"],
];
const playIco = `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8 5.5v13l11-6.5z"/></svg>`;
const igIco = svg('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/>');
const reviews = shell("results", `${head("Reviews and videos", "What Patients Say About Facelit", "")}
 <div class="tv-rating"><b class="font-serif">${RATING}</b><div>${stars5}<span>Google rating from ${NREV} reviews of our Guruvayur clinic</span></div><a href="${amp(MAPS)}" target="_blank" rel="noopener" class="tv-rating-link">Read them on Google ${arrow}</a></div>
 <div class="tv-slhead"><div class="cp-filter tv-rfilter" role="group" aria-label="Filter reviews by treatment">${RCATS.map(([v, t], i) => `<button type="button" data-rf="${v}" aria-pressed="${i === 0}">${t}</button>`).join("")}</div>${slNav("review")}</div>
 <div class="tv-sl" data-sl><div class="tv-rv" data-rv data-sl-track tabindex="0" aria-label="Patient reviews">${R.map(([n, c, t, txt]) => `<figure class="tv-rcard" data-rc="${c}"><div class="tv-rtop"><span class="tv-av" aria-hidden="true">${n.charAt(0).toUpperCase()}</span><div><figcaption>${n}</figcaption>${stars5}</div></div><span class="cp-tag">${t}</span><blockquote${txt.length > 260 ? ' class="tv-clamp"' : ""}>“${txt}”</blockquote>${txt.length > 260 ? '<button type="button" class="tv-rmore" aria-expanded="false">Read full review</button>' : ""}</figure>`).join("")}</div></div>
 <p class="tv-small">These reviews are from patients of our Kowdiar clinic in Trivandrum, quoted as written. Every Facelit clinic follows the same treatment protocols. For Guruvayur reviews, see <a href="${amp(MAPS)}" target="_blank" rel="noopener">our Google profile</a>. Results vary from person to person.</p>
 <div class="tv-ig">
 <div class="tv-slhead tv-slhead--ig"><div><p class="cp-eyebrow">On Instagram</p><h3 class="font-serif tv-ig-t">Watch Dr. Devi and Creators Who Visited Facelit</h3><a class="tv-ig-follow" href="https://www.instagram.com/facelitclinics/" target="_blank" rel="noopener">${igIco}Follow @facelitclinics</a></div>${slNav("video")}</div>
 <div class="tv-sl" data-sl><ul class="tv-reels" data-sl-track tabindex="0" aria-label="Facelit videos on Instagram">${REELS.map(([id, im, w, h, t, who]) => `<li><a class="tv-reel" href="https://www.instagram.com/reel/${id}/" target="_blank" rel="noopener"><img src="${im}" alt="${t}, Facelit Instagram video" width="${w}" height="${h}" loading="lazy" decoding="async"><span class="tv-play">${playIco}</span><span class="tv-reel-t"><small>${who}</small>${t}</span></a></li>`).join("")}</ul></div>
 </div>`);

/* ---------------- First visit ---------------- */
const visit = shell("visit", `${head("Your first visit", "What Happens at Your First Visit to Facelit Guruvayur", "Most first visits take 30 to 45 minutes, or longer if you start a treatment the same day.")}
 ${k.timeline([
  ["Step 1", "Book or walk in", "Book on WhatsApp, by phone or with the form on this page. Walk-ins are welcome, but booking means a doctor is free when you arrive."],
  ["Step 2", "Meet the doctor", "A short history, then a close look at your skin, scalp or body. Some concerns need blood tests before a plan is made."],
  ["Step 3", "Get a clear plan", "You'll hear what's causing the problem, which treatments suit you, how many sessions you need and what it will cost."],
  ["Step 4", "Start when you're ready", "Many treatments can start the same day. There's no pressure to decide on the spot."],
  ["Step 5", "Follow-up", "Aftercare advice, your next appointment and progress reviews, with WhatsApp support in between."],
 ])}
 <div class="cp-two">
 <div class="cp-card"><h3 class="font-serif">Bring with you</h3>${list(["A list of your current medicines and supplements", "Old prescriptions and recent blood test reports", "Photos of how your concern has changed, if you have them", "Your sunglasses for laser or peel days"])}</div>
 <div class="cp-card"><h3 class="font-serif">Tell us if you</h3>${list(["Are pregnant, trying to conceive or breastfeeding", "Take isotretinoin, blood thinners or steroids", "Get cold sores, keloids or easy scarring", "Have had a peel, laser or injection recently"], warn)}</div>
 </div>`);

/* ---------------- Getting here: route planner (kept open on phones) ---------------- */
const DEST = encodeURIComponent(PLACE);
// [chip label, Maps origin, km, time, time unit, tip, zone 0|1|2]. Approximate road distances from Pancharamukku.
const AREAS = [
  ["Guruvayur temple", "Guruvayur Sri Krishna Temple", "2", "7", "min drive", "A short auto ride from the East Nada or West Nada. Ask for Pancharamukku.", 0],
  ["Railway station", "Guruvayur Railway Station", "2", "7", "min drive", "Take an auto from Guruvayur station and ask for MVK Jahas Arcade, Pancharamukku.", 0],
  ["Mammiyur", "Mammiyur, Guruvayur", "2", "6", "min drive", "A short drive through town.", 0],
  ["Kottapady", "Kottapady, Guruvayur", "3", "8", "min drive", "A short drive through town.", 0],
  ["Chavakkad", "Chavakkad, Thrissur", "5", "12", "min drive", "Via the Chavakkad–Guruvayur road.", 0],
  ["Pavaratty", "Pavaratty, Thrissur", "6", "15", "min drive", "Via Kottapady.", 0],
  ["Blangad &amp; Chavakkad beach", "Chavakkad Beach, Thrissur", "8", "20", "min drive", "Via Chavakkad town.", 1],
  ["Kunnamkulam", "Kunnamkulam, Thrissur", "10", "20–25", "min drive", "Via the Kunnamkulam–Guruvayur road.", 1],
  ["Chettuva", "Chettuva, Thrissur", "10", "20", "min drive", "Via Chavakkad on NH 66.", 1],
  ["Punnayurkulam", "Punnayurkulam, Thrissur", "12", "25", "min drive", "Via Chavakkad or Vadakkekad.", 1],
  ["Vadanappally", "Vadanappally, Thrissur", "16", "30", "min drive", "Via Chettuva and Chavakkad on NH 66.", 1],
  ["Thrissur city", "Thrissur, Kerala", "26", "45–55", "min drive", "Via Pavaratty and Mundur, or a train to Guruvayur station.", 2],
  ["Thriprayar", "Thriprayar, Thrissur", "25", "40–45", "min drive", "Via Vadanappally and Chavakkad on NH 66.", 2],
  ["Ponnani", "Ponnani, Kerala", "28", "45–50", "min drive", "Via Punnayurkulam and Chavakkad.", 2],
  ["Wadakkanchery", "Wadakkanchery, Thrissur", "30", "50–60", "min drive", "Via Kunnamkulam.", 2],
  ["Kodungallur", "Kodungallur, Thrissur", "45", "75–90", "min drive", "Via Thriprayar on NH 66. Book a morning slot to beat the traffic.", 2],
];
const ZONES = ["Within 15 min", "15 to 30 min", "30 min and more"];
const dirUrl = (o) => `https://www.google.com/maps/dir/?api=1&amp;origin=${encodeURIComponent(o.includes(",") ? o : o + ", Thrissur, Kerala")}&amp;destination=${DEST}&amp;travelmode=driving`;
const meter = (km) => Math.max(6, Math.min(100, Math.round((Math.log(parseFloat(km) + 1) / Math.log(46)) * 100)));
const ROUTE = "M18 66 C 90 66, 96 18, 170 26 S 262 40, 302 20";
const gettingHere = shell("getting-here", `${head("Getting here", "How to Reach Facelit Guruvayur From Across Thrissur", "Pick where you are starting from. You'll see the distance, the usual drive time and one-tap directions. Times are approximate and depend on traffic, especially on busy temple days.")}
 <div class="tv-route" data-tvd>
 <div class="tv-rpick" role="group" aria-label="Choose your area">${ZONES.map((z, zi) => `<div class="tv-rzone"><p><i style="--z:${zi}"></i>${z}</p><div class="tv-dchips">${AREAS.map(([a, , , , , , zn], i) => (zn === zi ? `<button type="button" data-tvd-b="${i}" aria-pressed="${i === 0}">${a}</button>` : "")).join("")}</div></div>`).join("")}</div>
 <div class="tv-gocard">
 <div class="tv-rviz" aria-hidden="true"><svg viewBox="0 0 320 84" preserveAspectRatio="none"><path class="tv-rpath-bg" d="${ROUTE}"/><path class="tv-rpath" d="${ROUTE}" pathLength="1"/><circle class="tv-rstart" cx="18" cy="66" r="5"/><circle class="tv-rping" cx="302" cy="20" r="6"/><circle class="tv-rend" cx="302" cy="20" r="6"/><circle class="tv-rcar" r="4"><animateMotion dur="1.4s" begin="indefinite" fill="freeze" path="${ROUTE}" keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines=".4 0 .2 1"/></circle></svg>
 <div class="tv-rends"><span data-tvd-from>${AREAS[0][0]}</span><span>Facelit Guruvayur</span></div></div>
 <div aria-live="polite">${AREAS.map(([a, o, km, t, unit, tip], i) => `<div class="tv-dres" data-tvd-r="${i}"${i ? " hidden" : ""}><small>From ${a}</small><div class="tv-rstats"><div><b>${km}</b><span>km by road</span></div><div><b>${t}</b><span>${unit}</span></div></div><div class="tv-rmeter"><i style="width:${meter(km)}%"></i></div><div class="tv-rscale"><span>Next door</span><span>Nearby town</span><span>Day trip</span></div><p>${tip}</p><a class="tv-btn tv-btn--glow" href="${dirUrl(o)}" target="_blank" rel="noopener" data-fx-track="directions">${I.nav}<span>Directions from ${a}</span></a></div>`).join("")}</div>
 ${callBtn("tv-btn tv-btn--ghost")}
 </div>
 </div>
 <ul class="tv-rtips">${[[I.pin, "Search “Facelit Guruvayur” in Google Maps and it will take you to our door."], [I.car, "Auto drivers know Pancharamukku and MVK Jahas Arcade."], [I.stairs, "We are on the first floor of MVK Jahas Arcade."], [I.phone, "Lost on the way? Call us and we'll guide you in."]].map(([ic, t]) => `<li>${ic}<span>${t}</span></li>`).join("")}</ul>`);

/* ---------------- Why Guruvayur ---------------- */
const why = shell("why", `
 <div class="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
 <div class="lg:sticky lg:top-28 lg:self-start">
 <p class="cp-eyebrow">Why Facelit Guruvayur</p>
 <h2 class="cp-h2 font-serif">Why Thrissur Chooses Our Guruvayur Clinic</h2>
 ${k.img("/wp-content/uploads/2026/12/dermatologist-consultation-kerala-clinic.webp", "Facelit doctor examining an Indian patient's skin during a consultation at the Guruvayur skin and hair clinic", 1200, 800, "cp-img cp-img--wide")}
 </div>
 ${k.whyList([
   ["Close to home", "No need to drive to Thrissur city or Kochi. We are in Guruvayur, a short trip from Chavakkad, Kunnamkulam, Pavaratty and the coast."],
   ["A doctor sees you first", "Every plan starts with a doctor's examination. We'll also tell you when a treatment isn't right for you."],
   ["Made for brown skin and Kerala weather", "Peels, laser settings and products are chosen for Indian skin, the strong sun and the humidity."],
   ["Open all seven days, until 7 pm", "10 am to 7 pm every day, including weekends, so you can come after work or around a temple visit."],
   ["Clear plans and costs", "You get the number of sessions and the cost up front. You decide when to start, with no pressure."],
   [`Rated ${RATING} by our patients`, `Our Guruvayur clinic has a ${RATING} Google rating from ${NREV} reviews.`],
 ])}
 </div>`);

/* ---------------- FAQ ---------------- */
const faqs = [
  ["Where is the Facelit clinic in Guruvayur?", `Our clinic is on the first floor of MVK Jahas Arcade, Pancharamukku, Guruvayur, Kerala 680101, a short drive from the temple. Search “Facelit Guruvayur” in Google Maps for directions.`],
  ["What are the clinic timings?", `We are open from 10 am to 7 pm, Monday to Sunday. Please call ${TEL_T} before visiting on a public holiday or a big temple festival day.`],
  ["Do I need an appointment, or can I walk in?", "Walk-ins are welcome, but we recommend booking on WhatsApp or by phone so a doctor is free when you arrive. Booking is quick and you can choose a time that suits you."],
  ["Will I see a doctor at my first visit?", "Yes. Every first visit includes a consultation with a doctor, who examines your skin, scalp or body before suggesting any treatment. Dr. Devi KR (MBBS, MD) founded Facelit and leads the medical team."],
  ["How much do treatments cost at Facelit Guruvayur?", "The cost depends on the treatment, the area and the number of sessions you need. After your consultation the doctor gives you a clear plan with the total cost before you start. Call or WhatsApp us for the current consultation fee."],
  ["Which treatments are available in Guruvayur?", "Pigmentation and melasma care, medi-facials, hydra facial, chemical and Black Peels, carbon laser, laser hair reduction, MNRF, microneedling, exosomes, PRP, wart and skin tag removal, anti-wrinkle injections, fillers, Profhilo, skin boosters, thread lifts, HIFU, hair fall treatments (GFC, PRP, QR678, exosomes), glutathione IV and doctor-led weight loss. If you need a treatment we only offer in Trivandrum, we will arrange it at our Kowdiar clinic."],
  ["Do you offer weight-loss injections?", "Yes, when they are right for you. A doctor first checks your health, history and blood tests, and looks for causes such as PCOS or thyroid problems. Weight-loss medicines, including injections, are prescribed only when suitable, alongside a food and activity plan and regular reviews."],
  ["Can I start treatment on the same day as my consultation?", "Often, yes. Many treatments, such as medi-facials, hydra facial, peels, laser hair reduction and wart or skin tag removal, can start the same day if the doctor feels they suit you. Some need a patch test or blood tests first."],
  ["I'm visiting Guruvayur for a temple visit or a wedding. Can I come in?", "Yes. Tell us your dates when you book. A consultation and a quick treatment, such as a medi-facial, hydra facial or wart removal, can usually be done in one visit, and we will give you a plan to continue near home."],
  ["Do you treat men?", "Yes. Men come to us for pigmentation, hair fall, weight loss, hydra facials, warts and laser hair reduction."],
  ["I'm home from the Gulf for a few weeks. Can you plan around that?", "Yes. Tell us your dates when you book. We can suggest single-visit treatments, start a course while you are here and set up home care and WhatsApp follow-ups for after you leave."],
  ["How do I reach the clinic from Thrissur or Kunnamkulam?", "Thrissur city is about 26 km away (45 to 55 minutes by car) and Kunnamkulam about 10 km (20 to 25 minutes). Guruvayur railway station is about 2 km from the clinic. Use the route planner above for other areas."],
];
const faq = shell("faq", `${head("Questions", "Facelit Guruvayur: Frequently Asked Questions", "")}
 <div class="cp-faq" data-faq>${accordion(faqs, false, 6)}</div>
 <div class="cp-center"><button type="button" class="cp-showmore" data-faqmore aria-expanded="false">More questions</button></div>`);

/* ---------------- Guides + other clinics ---------------- */
const more = shell("more", `${head("Read more", "Guruvayur Guides and Other Facelit Clinics", "")}
 ${k.links([
  ["/best-treatment-for-melasma-on-face/", "Guide", "The best treatment for melasma"],
  ["/weight-loss-injections/", "Guide", "Weight-loss injections explained"],
  ["/how-to-get-rid-of-tan-on-face-and-body/", "Guide", "Getting rid of tan on the face and body"],
  ["/best-hair-treatments/", "Treatment", "Hair fall treatments"],
  ["/chemical-peel-treatment/", "Treatment", "Chemical peels"],
  ["/anti-aging-treatments/", "Treatment", "Anti-ageing treatments"],
  ["/locations/trivandrum/", "Trivandrum", "Facelit Kowdiar, our flagship"],
  ["/locations/karunagappalli/", "Kollam", "Facelit Karunagappally"],
 ])}`);

const sections = [pageCss, heroHtml, jumpHtml, treatments, finder, doctor, seasons, visit, why, reviews, faq, info, gettingHere, more,
  k.cta("Ready to visit Facelit Guruvayur?", "Book a consultation at our Guruvayur clinic. A doctor will check your skin, hair or body, explain what's going on and give you a clear plan with costs before you start."),
  pageJsFor({ open: 600, close: 1140, openT: "10 am", closeT: "7 pm" })];

const jsonPath = process.argv[2];
const cur = JSON.parse(fs.readFileSync(jsonPath, "utf8")).head;
k.writePage(jsonPath, sections, {
  title: cur.title, desc: cur.description,
  image: "https://facelit.in" + OG_IMG,
  faqs,
  crumbs: [["Home", "https://facelit.in/"], ["Locations", "https://facelit.in/locations/"], ["Guruvayur", "https://facelit.in/locations/guruvayur/"]],
  reviewed: { date: "2026-12-23" },
});

// Hours, map and services for the shared MedicalClinic node (same @id as lib/clinics.ts adds at render).
const page = JSON.parse(fs.readFileSync(jsonPath, "utf8"));
page.head.jsonld = page.head.jsonld.filter((j) => !j.includes('"openingHoursSpecification"'));
page.head.jsonld.push(JSON.stringify({
  "@context": "https://schema.org", "@type": "MedicalClinic", "@id": "https://facelit.in/locations/guruvayur/#clinic",
  url: "https://facelit.in/locations/guruvayur/", hasMap: MAPS, image: "https://facelit.in" + OG_IMG,
  openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "10:00", closes: "19:00" }],
  areaServed: ["Guruvayur", "Chavakkad", "Kunnamkulam", "Pavaratty", "Thrissur", "Ponnani", "Vadanappally"].map((n) => ({ "@type": "Place", name: n })),
  availableService: T.map(([n]) => ({ "@type": "MedicalProcedure", name: n.replace(/&amp;/g, "&") })),
}));
fs.writeFileSync(jsonPath, JSON.stringify(page));
console.log("guruvayur: sections", sections.length, "treatments", NT, "faqs", faqs.length);
