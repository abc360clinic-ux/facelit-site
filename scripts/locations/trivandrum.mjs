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

/* ---------------- Hero ---------------- */
const HERO_IMG = A + "facelit-trivandrum-clinic-scaled-1.webp";
const heroHtml = k.hero({
  tags: ["Kowdiar, Thiruvananthapuram", "Doctor-led", "Since 2023"],
  h1: "Skin, Hair and Laser Clinic in Kowdiar, Trivandrum",
  img: [HERO_IMG, "Reception of the Facelit skin, hair and laser clinic in Jawahar Nagar, Kowdiar, Trivandrum"],
  pos: "62% center",
  intro: `Facelit's flagship clinic is in Jawahar Nagar, Kowdiar, a few minutes from Vellayambalam and Sasthamangalam. People from across Trivandrum come here for pigmentation, acne, dull skin, hair fall, unwanted hair and weight concerns. A doctor sees you first, and every treatment and machine Facelit offers in Kerala is under this one roof.`,
  facts: [["4.9 ★", "Google rating, 130 reviews"], ["30+", "treatments at Kowdiar"], ["7 days", "9:30 am to 6:30 pm"], ["11", "advanced machines"]],
  cta2: [WA, "WhatsApp us"],
}).replace(`<a href="${WA}"`, `<a href="${amp(WA)}" target="_blank" rel="noopener" data-fx-open="whatsapp" data-fx-loc="Trivandrum"`);
if (!heroHtml.includes('data-fx-open="whatsapp"')) throw new Error("hero WhatsApp button not patched");

const jumpHtml = k.jump([["clinic-info", "Timings &amp; map"], ["treatments", "Treatments"], ["finder", "Find your plan"], ["local-care", "Trivandrum care"], ["results", "Reviews"], ["technology", "Machines"], ["getting-here", "Getting here"], ["faq", "FAQs"]]);

/* ---------------- Clinic info (address, live open/closed, actions, map) ---------------- */
const info = shell("clinic-info", `
 <div class="tv-info">
 <div class="tv-info-main">
 ${head("Visit us", "Facelit Kowdiar: Address, Timings and Contact", "")}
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
const menuHtml = `
 <div class="cp-filter" role="group" aria-label="Filter treatments">
 ${[["all", `All ${NT}`], ["popular", "Most asked for"], ["skin", "Skin"], ["hair", "Hair"], ["ageing", "Anti-ageing"], ["body", "Body"], ["weight", "Weight"]].map(([f, t], i) => `<button type="button" data-f="${f}" aria-pressed="${i === 0}">${t}</button>`).join("")}
 </div>
 <div class="cp-grid cp-grid--3 cp-swipe" data-peels>
 ${T.map(([n, url, c, lvl, d, tags, how, down, sess]) => `<article class="cp-card cp-peel${/popular/.test(c) ? " tv-pop" : ""}" data-c="${c}"><div class="cp-peel-top"><h3 class="font-serif">${url ? `<a href="${url}">${n}</a>` : n}</h3><span class="cp-lvl">${lvl}</span></div><p>${d}</p><div>${tags.map((t) => `<span class="cp-tag">${t}</span>`).join("")}</div><details class="cp-pd"><summary>Details ${plus}</summary><dl><dt>How it works</dt><dd>${how}</dd><dt>Downtime</dt><dd>${down}</dd><dt>Sessions</dt><dd>${sess}</dd></dl></details><div class="cp-book tv-book">${url ? `<a href="${url}" class="tv-more">About this ${arrow}</a>` : ""}<a href="/appointment/">Book now</a></div></article>`).join("\n ")}
 </div>${k.swipeHint}
 <div class="cp-center"><button type="button" class="cp-showmore" data-showmore data-noun="treatments" aria-expanded="false">Show all</button></div>`;
const treatments = shell("treatments", `${head("Treatments at Kowdiar", "Skin, Hair, Laser and Body Treatments in Trivandrum", `Our Kowdiar clinic offers ${NT} treatments, more than any other Facelit. The ones Trivandrum asks about most come first: medi-facials, pigmentation, hair fall, laser hair reduction, weight loss and skin tag removal. Tap <b>Details</b> on any card to see how it works, the downtime and the usual number of sessions.`)}${menuHtml}`);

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

/* ---------------- Machines at Kowdiar ---------------- */
// [name, image|null, w, h, what it treats, link|null]
const MACH = [
  ["PicoCare 450", M + "picocare-450-machine.webp", 470, 790, "Picosecond laser for melasma, pigmentation, tan and tattoo removal.", "/pico-450-laser/"],
  ["CO2 + Erbium Glass 1550nm", A + "WhatsApp-Image-2025-01-24-at-15.28.39_e9c9182a.webp", 331, 343, "Fractional laser for acne scars, open pores and rough texture.", "/co2-fractional-laser/"],
  ["Vivace MNRF", M + "vivace-mnrf-machine.webp", 320, 740, "Microneedling radiofrequency for scars, pores and skin tightening.", "/mnrf-treatment/"],
  ["Ultraformer III HIFU", M + "ultraformer-iii-machine.webp", 294, 730, "Focused ultrasound to lift the jawline, jowls, brows and double chin.", "/hifu/"],
  ["HydraFacial Elite", M + "hydrafacial-elite-machine.webp", 420, 750, "The original HydraFacial for deep cleansing, extraction and hydration.", "/hydrafacial-treatments/"],
  ["Candela GentleMax Pro", M + "gentlemax-pro-machine.webp", 355, 830, "Laser hair reduction for the face and body, suited to brown skin.", "/laser-hair-reduction/"],
  ["InMode Optimas", M + "inmode-optimas-machine.webp", 350, 744, "Laser and light platform for hair reduction, pigmentation and redness.", null],
  ["CM Slim + HIPEX Chair", M + "cm-slim-machine.webp", 310, 588, "Muscle toning and fat reduction, plus pelvic floor strengthening.", "/cm-slim-hipex-chair/"],
  ["Dr Platon Cold Plasma", null, 0, 0, "Cold plasma to calm active acne and help skin heal.", null],
  ["InBody 380", null, 0, 0, "Body composition scan for fat, muscle and visceral fat.", "/body-composition-analysis/"],
  ["Skin Analyser", null, 0, 0, "Close-up skin imaging to track pigmentation, pores and progress.", null],
];
const machIcon = svg('<rect x="6" y="3" width="12" height="18" rx="2"/><path d="M9 7h6M9 11h6"/><circle cx="12" cy="16" r="1.5"/>');
const technology = shell("technology", `${head("Technology", "Advanced Machines at Our Kowdiar Clinic", "Kowdiar is our flagship, with the full Facelit machine range. PicoCare 450, CO2 laser, CM Slim and the InBody scan are only available here, so Trivandrum patients don't need to travel for advanced treatments.")}
 <div class="tv-mach cp-swipe">${MACH.map(([n, im, w, h, d, url]) => `<article class="tv-mcard">${im ? `<div class="tv-mimg"><img src="${im}" alt="${n} machine at Facelit Kowdiar, Trivandrum" width="${w}" height="${h}" loading="lazy" decoding="async"></div>` : `<div class="tv-mimg tv-mimg--ico">${machIcon}</div>`}<h3 class="font-serif">${n}</h3><p>${d}</p>${url ? `<a href="${url}" class="tv-mlink">Treatments ${arrow}</a>` : ""}</article>`).join("")}</div>${k.swipeHint}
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
const reviews = shell("results", `${head("Reviews", "What Trivandrum Patients Say About Facelit", "")}
 <div class="tv-rating"><b class="font-serif">4.9</b><div>${stars5}<span>Google rating from 130 reviews of our Kowdiar clinic</span></div><a href="${amp(MAPS)}" target="_blank" rel="noopener" class="tv-rating-link">See on Google ${arrow}</a></div>
 <div class="cp-filter tv-rfilter" role="group" aria-label="Filter reviews by treatment">${RCATS.map(([v, t], i) => `<button type="button" data-rf="${v}" aria-pressed="${i === 0}">${t}</button>`).join("")}</div>
 <div class="tv-rv cp-swipe" data-rv>${R.map(([n, c, t, txt]) => `<figure class="tv-rcard" data-rc="${c}"><div class="tv-rtop"><span class="tv-av" aria-hidden="true">${n.charAt(0).toUpperCase()}</span><div><figcaption>${n}</figcaption>${stars5}</div></div><span class="cp-tag">${t}</span><blockquote${txt.length > 260 ? ' class="tv-clamp"' : ""}>“${txt}”</blockquote>${txt.length > 260 ? '<button type="button" class="tv-rmore" aria-expanded="false">Read full review</button>' : ""}</figure>`).join("")}</div>${k.swipeHint}
 <p class="tv-small">Reviews shared by Facelit patients, quoted as written. Results vary from person to person.</p>`);

/* ---------------- Doctor ---------------- */
const D = k.DOCTOR;
const doctor = shell("doctor", `
 <div class="tv-doc">
 <img src="${D.img}" alt="${D.name}, ${D.qual}, founder of Facelit" width="1143" height="1376" loading="lazy" decoding="async">
 <div>
 <p class="cp-eyebrow">Your doctors</p>
 <h2 class="cp-h2 font-serif">A Doctor Sees You First, Every Time</h2>
 <p class="cp-p">At Kowdiar, nothing is booked until a doctor has examined your skin, scalp or body and talked you through the options. ${D.name} (${D.qual}) founded Facelit and leads its medical team. She is a ${D.role.replace("&amp;", "and")} doctor, and she and the Kowdiar doctors decide every treatment plan, setting and follow-up.</p>
 ${list(["Honest advice, including when a treatment won't help you", "A written plan with the number of sessions and the cost before you start", "Settings and products chosen for Indian skin", "Progress photos and reviews at each visit"])}
 <a class="cp-textlink" href="${D.url}">About ${D.name} and the Facelit team ${arrow}</a>
 </div>
 </div>`);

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

/* ---------------- Getting here (interactive distance picker) ---------------- */
// [area, km, minutes, tip]. Approximate road distances from Jawahar Nagar, Kowdiar.
const AREAS = [
  ["Vellayambalam", "1", "5", "Head towards Kowdiar; Jawahar Nagar is just off the main road."],
  ["Sasthamangalam", "2", "7", "A short drive via Vellayambalam."],
  ["Pattom", "2.5", "10", "Via Kuravankonam or Kowdiar Square."],
  ["Peroorkada", "3.5", "12", "Down the Peroorkada road towards Kowdiar."],
  ["Kesavadasapuram", "3.5", "12", "Via Pattom and Kuravankonam."],
  ["Vazhuthacaud", "3", "10", "Via Vellayambalam."],
  ["Thampanoor (railway station, KSRTC)", "5", "15 to 20", "An auto or taxi from Central station or the KSRTC bus stand is the easiest way."],
  ["East Fort", "5.5", "20", "Via MG Road and Vellayambalam."],
  ["Ulloor and Medical College", "5", "15 to 20", "Via Kesavadasapuram and Pattom."],
  ["Sreekaryam", "7", "20 to 25", "Via Ulloor and Kesavadasapuram."],
  ["Kazhakkoottam and Technopark", "13", "30 to 40", "Via the bypass or Sreekaryam. Weekend slots are popular with Technopark staff."],
  ["Trivandrum Airport", "9 to 10", "25 to 30", "A taxi straight from the airport if you are flying in."],
  ["Kovalam", "17", "40", "Via the bypass and Thampanoor."],
  ["Nedumangad", "16", "35", "Via Peroorkada."],
  ["Neyyattinkara", "23", "45 to 55", "Via NH 66 and Thampanoor."],
  ["Attingal", "30", "50 to 60", "Via Kazhakkoottam."],
  ["Varkala", "45", "75 to 90", "Via Attingal and Kazhakkoottam."],
  ["Nagercoil", "75", "About 2 hours", "Our closest clinic for patients from Kanyakumari district."],
];
const gettingHere = shell("getting-here", `${head("Getting here", "How to Reach Facelit Kowdiar From Anywhere in Trivandrum", "Tap your area to see roughly how far we are. Distances and times are approximate and depend on traffic.")}
 <div class="tv-dist" data-tvd>
 <div class="tv-dchips" role="group" aria-label="Choose your area">${AREAS.map(([a], i) => `<button type="button" data-tvd-b="${i}" aria-pressed="${i === 0}">${a}</button>`).join("")}</div>
 <div class="tv-dout" aria-live="polite">${AREAS.map(([a, km, min, tip], i) => `<div class="tv-dres" data-tvd-r="${i}"${i ? " hidden" : ""}><small>From ${a}</small><div class="tv-dnum"><div><b class="font-serif">${km}</b><span>km by road</span></div><div><b class="font-serif">${min}</b><span>minutes by car</span></div></div><p>${tip}</p></div>`).join("")}
 <div class="tv-dacts">${mapBtn("tv-btn")}${callBtn("tv-btn tv-btn--o")}</div>
 </div>
 </div>
 ${list(["Search “Facelit Kowdiar” in Google Maps and it will take you to our door", "Auto and taxi drivers know Jawahar Nagar; mention Kowdiar or Vellayambalam", "Parking is available at the clinic", "Call us if you get lost and we'll guide you in"])}`);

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
 <div class="cp-center"><button type="button" class="cp-showmore" data-faqmore aria-expanded="false">More questions</button></div>
 ${k.reviewer("December 2026")}`);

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
.tv-dacts{grid-template-columns:repeat(2,minmax(0,1fr))}
.tv-btn{display:inline-flex;align-items:center;justify-content:center;gap:.4rem;min-height:2.9rem;padding:.6rem .5rem;border-radius:999px;background:#3a4d39;border:1px solid #3a4d39;color:#fdf7ef;font-size:.85rem;font-weight:500;text-align:center;line-height:1.15;transition:opacity .15s}
.tv-btn:hover{opacity:.88}.tv-btn svg{width:1.05rem;height:1.05rem;flex:none}
.tv-btn--wa{background:#167a43;border-color:#167a43}.tv-btn--o{background:#fff;color:#2d3c2d;border-color:rgba(58,77,57,.25)}
@media(max-width:479px){.tv-acts .tv-btn span{font-size:.78rem}.tv-acts>.tv-btn:first-child span{white-space:nowrap}.tv-acts{grid-template-columns:1fr 1fr}.tv-acts>.tv-btn:first-child{grid-column:1/-1}}
.tv-map{position:relative;min-height:260px;border-radius:1.25rem;overflow:hidden;background:#efe9de;border:1px solid rgba(28,26,23,.08)}
@media(min-width:1024px){.tv-map{min-height:100%}}
.tv-map iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.tv-map-btn{position:absolute;left:.75rem;bottom:.75rem;display:inline-flex;align-items:center;gap:.4rem;padding:.55rem .9rem;border-radius:999px;background:#fdf7ef;color:#2d3c2d;font-size:.8rem;font-weight:500;box-shadow:0 8px 20px -10px rgba(0,0,0,.4)}
.tv-map-btn svg{width:.95rem;height:.95rem}
.cp-peel h3 a{color:inherit}.cp-peel h3 a:hover{text-decoration:underline;text-underline-offset:3px}
.tv-pop{border-color:rgba(152,106,62,.35);background:linear-gradient(180deg,rgba(253,247,239,.95),rgba(255,255,255,.55))}
.tv-book{display:flex;align-items:center;justify-content:space-between;gap:.75rem}
.tv-more{display:inline-flex;align-items:center;gap:.3rem;font-size:.82rem;color:#2d3c2d;text-decoration:underline;text-underline-offset:3px}.tv-more svg{width:.8rem;height:.8rem}
.tv-contain{object-fit:contain!important;background:#f6f1e8;padding:1rem}
.tv-flink{margin-top:.75rem}
.tv-season .cp-p{margin-top:.25rem}.tv-season-two{margin-top:1rem!important}
@media(min-width:768px){.tv-season-two{grid-template-columns:repeat(2,minmax(0,1fr))!important}}
.tv-season .cp-list a{text-decoration:underline;text-underline-offset:3px;color:#2d3c2d;font-weight:500}
.tv-mach{display:grid;gap:1rem;margin-top:1.75rem;grid-template-columns:repeat(2,minmax(0,1fr))}
@media(min-width:768px){.tv-mach{grid-template-columns:repeat(3,minmax(0,1fr))}}@media(min-width:1024px){.tv-mach{grid-template-columns:repeat(4,minmax(0,1fr))}}
.tv-mcard{display:flex;flex-direction:column;border:1px solid rgba(28,26,23,.09);border-radius:1.3rem;background:rgba(255,255,255,.55);padding:1rem}
.tv-mimg{display:flex;align-items:center;justify-content:center;height:170px;border-radius:1rem;background:#f6f1e8;margin-bottom:.85rem;overflow:hidden}
.tv-mimg img{max-height:150px;width:auto;object-fit:contain}.tv-mimg--ico svg{width:3rem;height:3rem;color:#986a3e}
.tv-mcard h3{font-size:1.1rem;line-height:1.25;color:#3a4d39}.tv-mcard p{margin-top:.4rem;font-size:.86rem;line-height:1.55;color:#5c574f;flex:1}
.tv-mlink{display:inline-flex;align-items:center;gap:.3rem;margin-top:.7rem;font-size:.82rem;font-weight:500;color:#2d3c2d;text-decoration:underline;text-underline-offset:3px}.tv-mlink svg{width:.8rem;height:.8rem}
.tv-small{margin-top:1rem;font-size:.82rem;color:#5c574f}.tv-small a{text-decoration:underline;text-underline-offset:3px;color:#2d3c2d}
.tv-rating{display:flex;flex-wrap:wrap;align-items:center;gap:.6rem 1rem;margin-top:1.25rem;padding:1rem 1.15rem;border-radius:1.2rem;background:#3a4d39;color:#fdf7ef}
.tv-rating>b{font-size:2.6rem;line-height:1}.tv-rating>div{display:flex;flex-direction:column;gap:.25rem;font-size:.85rem;color:rgba(253,247,239,.85)}
.tv-rating .tv-stars{color:#e8b75c}.tv-rating-link{margin-left:auto;display:inline-flex;align-items:center;gap:.35rem;padding:.5rem .9rem;border-radius:999px;background:#fdf7ef;color:#2d3c2d;font-size:.82rem;font-weight:500}.tv-rating-link svg{width:.8rem;height:.8rem}
@media(max-width:479px){.tv-rating-link{margin-left:0;width:100%;justify-content:center}}
.tv-stars{display:inline-flex;gap:2px;color:#d99a2b}.tv-stars svg{width:.85rem;height:.85rem}
.tv-rfilter{margin-top:1.1rem!important}
.tv-rv{display:grid;gap:1rem;margin-top:1.1rem;grid-template-columns:repeat(1,minmax(0,1fr))}
@media(min-width:640px){.tv-rv{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(min-width:1024px){.tv-rv{grid-template-columns:repeat(3,minmax(0,1fr))}}
.tv-rcard{margin:0;display:flex;flex-direction:column;gap:.65rem;align-items:flex-start;padding:1.15rem;border:1px solid rgba(28,26,23,.09);border-radius:1.3rem;background:rgba(255,255,255,.6)}
.tv-rcard[hidden]{display:none}
.tv-rtop{display:flex;align-items:center;gap:.7rem}.tv-av{display:flex;align-items:center;justify-content:center;width:2.5rem;height:2.5rem;border-radius:99px;background:#e9e1d2;color:#3a4d39;font-weight:600}
.tv-rcard figcaption{font-size:.9rem;font-weight:600;color:#2d3c2d}
.tv-rcard blockquote{margin:0;font-size:.9rem;line-height:1.6;color:#4a463f}
.tv-clamp{display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden}.tv-rcard.is-open .tv-clamp{display:block}
.tv-rmore{font-size:.82rem;font-weight:500;color:#2d3c2d;text-decoration:underline;text-underline-offset:3px;cursor:pointer}
.tv-doc{display:grid;gap:1.5rem;align-items:center}@media(min-width:768px){.tv-doc{grid-template-columns:minmax(0,.7fr) minmax(0,1.3fr);gap:3rem}}
.tv-doc>*{min-width:0}.tv-doc img{width:100%;max-height:440px;object-fit:cover;object-position:50% 15%;border-radius:1.4rem}
@media(max-width:767px){.tv-doc img{max-height:300px}}
.tv-dist{display:grid;gap:1rem;margin-top:1.25rem}@media(min-width:900px){.tv-dist{grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);align-items:start}}
.tv-dist>*{min-width:0}
.tv-dchips{display:flex;flex-wrap:wrap;gap:.45rem}
@media(max-width:639px){.tv-dchips{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin:0 -1rem;padding:0 1rem .25rem}.tv-dchips::-webkit-scrollbar{display:none}}
.tv-dchips button{flex:none;padding:.5rem .9rem;border-radius:999px;border:1px solid rgba(58,77,57,.2);background:rgba(255,255,255,.55);color:#2d3c2d;font-size:.82rem;cursor:pointer;white-space:nowrap}
.tv-dchips button[aria-pressed=true]{background:#3a4d39;border-color:#3a4d39;color:#fdf7ef}
.tv-dout{padding:1.15rem;border-radius:1.3rem;background:#fff;border:1px solid rgba(28,26,23,.08)}
.tv-dres small{font-size:.7rem;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#986a3e}
.tv-dnum{display:grid;grid-template-columns:1fr 1fr;gap:.6rem;margin-top:.6rem}.tv-dnum>div{padding:.75rem;border-radius:1rem;background:#f6f1e8}
.tv-dnum b{display:block;font-size:1.6rem;line-height:1.1;color:#3a4d39}.tv-dnum span{font-size:.78rem;color:#5c574f}
.tv-dres p{margin-top:.7rem;font-size:.9rem;line-height:1.55;color:#4a463f}
.tv-dres{animation:tvIn .25s ease}@keyframes tvIn{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}
@media(prefers-reduced-motion:reduce){.tv-dres{animation:none}}
@media(max-width:639px){.tv-mach.cp-swipe,.tv-rv.cp-swipe{display:flex}.tv-mach.cp-swipe>*{flex-basis:62%}.tv-rv.cp-swipe>*{flex-basis:86%}}
</style>`;

const pageJs = `<script>(function(){
var d=document;
var o=d.querySelector('[data-tv-open]');if(o){var n=new Date(),t=new Date(n.getTime()+(n.getTimezoneOffset()+330)*60000),m=t.getHours()*60+t.getMinutes(),s=o.querySelector('span');
if(m>=570&&m<1110){s.textContent='Open now · closes at 6:30 pm'}else{o.classList.add('is-closed');s.textContent=m<570?'Closed now · opens today at 9:30 am':'Closed now · opens tomorrow at 9:30 am'}}
var rv=d.querySelector('[data-rv]'),rf=d.querySelector('.tv-rfilter');if(rv&&rf){rf.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var v=b.getAttribute('data-rf');
rf.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});rv.querySelectorAll('[data-rc]').forEach(function(c){c.hidden=v!=='all'&&c.getAttribute('data-rc')!==v});rv.scrollLeft=0});
rv.addEventListener('click',function(e){var b=e.target.closest('.tv-rmore');if(!b)return;var c=b.closest('.tv-rcard'),op=c.classList.toggle('is-open');b.textContent=op?'Show less':'Read full review';b.setAttribute('aria-expanded',op)})}
var w=d.querySelector('[data-tvd]');if(w){w.addEventListener('click',function(e){var b=e.target.closest('[data-tvd-b]');if(!b)return;var i=b.getAttribute('data-tvd-b');
w.querySelectorAll('[data-tvd-b]').forEach(function(x){x.setAttribute('aria-pressed',x===b)});w.querySelectorAll('[data-tvd-r]').forEach(function(r){r.hidden=r.getAttribute('data-tvd-r')!==i})})}
})();</script>`;

const sections = [pageCss, heroHtml, jumpHtml, info, treatments, finder, seasons, technology, reviews, doctor, visit, gettingHere, why, faq, more,
  k.cta("Ready to visit Facelit Kowdiar?", "Book a consultation at our Trivandrum clinic. A doctor will check your skin, hair or body, explain what's going on and give you a clear plan with costs before you start."),
  pageJs];

const jsonPath = process.argv[2];
const cur = JSON.parse(fs.readFileSync(jsonPath, "utf8")).head;
k.writePage(jsonPath, sections, {
  title: cur.title, desc: cur.description,
  image: "https://facelit.in" + HERO_IMG,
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
  url: "https://facelit.in/locations/trivandrum/", hasMap: MAPS, image: "https://facelit.in" + HERO_IMG,
  geo: { "@type": "GeoCoordinates", latitude: 8.5151281, longitude: 76.9655446 },
  openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "09:30", closes: "18:30" }],
  areaServed: ["Thiruvananthapuram", "Kowdiar", "Vellayambalam", "Pattom", "Kazhakkoottam", "Neyyattinkara", "Attingal"].map((n) => ({ "@type": "Place", name: n })),
  availableService: T.map(([n]) => ({ "@type": "MedicalProcedure", name: n.replace(/&amp;/g, "&") })),
}));
fs.writeFileSync(jsonPath, JSON.stringify(page));
console.log("trivandrum: sections", sections.length, "treatments", NT, "faqs", faqs.length);
