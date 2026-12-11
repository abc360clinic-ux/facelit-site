// Builds the redesigned /treatments/ page: every Facelit treatment, found by concern or by search.
// Usage (from facelit-site/): node scripts/treatments-hub/build.mjs content/pages/treatments.json
import fs from "fs";
import * as k from "../treatment-kit/kit.mjs";
const { shell, head, img, list, accordion, warn, arrow } = k;

const A = "/wp-content/uploads/2026/08/";
const B = "/wp-content/uploads/2026/07/";
const M = "/wp-content/uploads/2026/11/";

const HERO = [A + "about-hero.webp", "Facelit doctor talking through a treatment plan with an Indian patient in Trivandrum"];

const CATS = {
  skin: ["Skin", "/skin-treatments/"],
  hair: ["Hair", "/best-hair-treatments/"],
  ageing: ["Anti-ageing", "/anti-aging-treatments/"],
  body: ["Body", "/body-treatments/"],
  weight: ["Weight", "/obesity-and-weight-management/"],
};

// key: [url, name, cats (first = label), image, alt, w, h, machine?, line, bestFor, downtime, sessions, noDowntime?, needleFree?, search words]
const T = {
  peel: ["/chemical-peel-treatment/", "Chemical Peel", "skin", A + "blog-glow.webp", "Chemical peel being applied to a woman's face", 1400, 933, 0, "Doctor-grade peels that clear acne, fade marks and brighten dull skin.", "Acne, marks, tan, dullness", "0–7 days", "4–6", 0, 1, "acne pimples breakouts marks spots tan dull oily blackheads whiteheads pigmentation peel glow"],
  co2: ["/co2-fractional-laser/", "CO2 Fractional Laser", "skin", A + "WhatsApp-Image-2025-01-24-at-15.28.39_e9c9182a.webp", "CO2 + Erbium Glass 1550nm laser machine at Facelit", 331, 343, 1, "CO2 + Erbium Glass 1550nm laser that resurfaces scars, pores and rough texture.", "Acne scars, pores, texture", "3–5 days", "3–5", 0, 1, "acne scars pits pores texture resurfacing laser wrinkles chickenpox accident scars"],
  exoskin: ["/exosomes-skin-treatment/", "Exosome Skin Treatment", "skin ageing", B + "707-skin-care.webp", "Smiling Indian woman with fresh, glowing skin", 1080, 1080, 0, "Lab-made exosomes that speed skin repair, boost glow and soften fine lines.", "Dullness, fine lines, healing", "0–2 days", "4–6", 0, 1, "exosomes glow dull fine lines healing sensitive skin repair"],
  hydra: ["/hydrafacial-treatments/", "HydraFacial", "skin", M + "hydrafacial-elite-machine.webp", "Original HydraFacial machine at Facelit", 420, 750, 1, "The original HydraFacial: cleanse, extract and hydrate in one sitting.", "Clogged pores, dullness, dehydration", "None", "Monthly", 1, 1, "facial hydrafacial blackheads clogged pores dull dry dehydrated glow wedding party"],
  mn: ["/microneedling/", "Microneedling", "skin", A + "anti-aging-after-scaled-1.webp", "Indian woman with smooth, even skin after microneedling", 1920, 2560, 0, "Dermapen microneedling that rebuilds collagen for scars, pores and fine lines.", "Acne scars, pores, fine lines", "1–3 days", "3–6", 0, 0, "microneedling dermapen acne scars pores fine lines texture collagen"],
  pico: ["/pico-450-laser/", "PICO 450 Laser", "skin", M + "picocare-450-machine.webp", "PicoCare 450 picosecond laser machine at Facelit", 470, 790, 1, "PicoCare 450 picosecond laser for melasma, pigmentation, tan and tattoos.", "Pigmentation, melasma, tattoos", "0–7 days", "4–10", 0, 1, "pico laser pigmentation melasma dark spots tan freckles age spots tattoo removal uneven tone"],
  mnrf: ["/mnrf-treatment/", "MNRF Treatment", "skin body", B + "256-r.webp", "Doctor treating acne scars on an Indian woman's cheek with an MNRF handpiece", 1080, 1080, 0, "Fine needles and radiofrequency heat rebuild collagen under scars and loose skin.", "Acne scars, pores, stretch marks", "1–3 days", "3–4", 0, 0, "mnrf vivace radiofrequency acne scars pores stretch marks loose skin tightening"],
  exohair: ["/exosomes-hair-treatments/", "Exosome Hair Treatment", "hair", A + "hair-treatments-hero.webp", "Indian woman with thick, healthy hair", 2159, 1440, 0, "Concentrated growth signals with scalp microneedling. No blood draw needed.", "Hair fall, thinning, weak roots", "0–1 day", "4–6", 0, 0, "hair fall loss thinning exosomes scalp regrowth women men postpartum"],
  gfc: ["/gfc-hair-treatment/", "GFC Hair Treatment", "hair", B + "248-Untitled-design-18.webp", "Doctor giving GFC injections into a thinning parting", 1080, 1080, 0, "Growth factors concentrated from your own blood. Stronger than standard PRP.", "Pattern thinning, crown", "None", "4–6", 1, 0, "gfc growth factor hair fall loss baldness thinning crown pattern men women regrowth"],
  prp: ["/hair-prp/", "PRP Hair Treatment", "hair", B + "250-Untitled-design-15.webp", "Doctor giving PRP injections into a man's thinning hair", 1080, 1080, 0, "Your own platelets injected into the scalp to strengthen weak roots.", "Early hair fall", "None", "4–6", 1, 0, "prp platelet hair fall loss thinning scalp regrowth"],
  qr: ["/qr678-hair-growth/", "QR678 Hair Growth", "hair", B + "249-Untitled-design.webp", "Doctor giving QR678 microinjections into a man's hair", 1080, 1080, 0, "A patented growth-peptide formula given as quick microinjections.", "Hair fall, thinning", "None", "6–8", 1, 0, "qr678 peptide hair fall loss thinning regrowth no blood"],
  botox: ["/botox-treatments/", "Botox", "ageing", A + "NCTF-Treatment.webp", "Doctor giving a precise anti-wrinkle injection", 1080, 1080, 0, "Relaxes the muscles behind expression lines for a smoother, fresher look.", "Forehead, frown and crow's feet lines", "None", "Every 3–4 months", 1, 0, "botox wrinkles forehead lines frown lines crows feet anti wrinkle injection ageing aging jaw sweating"],
  fillers: ["/hydrating-fillers-treatment/", "Hydrating Fillers", "ageing", A + "anti-aging-hero.webp", "Indian woman with plump, hydrated skin", 1716, 1144, 0, "Hyaluronic acid to hydrate skin and restore lips, cheeks and under-eyes.", "Volume loss, hollows, lips", "1–3 days", "Lasts 6–18 months", 0, 0, "fillers hyaluronic lips cheeks under eye hollows dark circles volume skin booster"],
  prof: ["/profhilo-treatment/", "Profhilo", "ageing", A + "skin-hero-1.webp", "Smiling Indian woman with firm, glowing skin", 1726, 1152, 0, "Ultra-pure skin booster that hydrates and firms thin, crepey skin.", "Crepey skin, early laxity", "1 day", "2, a month apart", 0, 0, "profhilo skin booster crepey dry thin skin laxity neck glow hydration"],
  prpface: ["/prp-face-treatment/", "PRP Face Treatment", "ageing skin", A + "skin-after-1-scaled.webp", "Indian woman with clear, refreshed skin", 1920, 2560, 0, "Your own platelets to boost collagen, glow and tired under-eye skin.", "Fine lines, dark circles, texture", "0–2 days", "1–6", 0, 0, "prp vampire facial dark circles under eye fine lines glow texture acne scars"],
  hifu: ["/hifu/", "HIFU (Ultraformer III)", "ageing body", M + "ultraformer-iii-machine.webp", "Ultraformer III HIFU machine at Facelit", 294, 730, 1, "Focused ultrasound that lifts jowls, jawline and brows without surgery.", "Sagging, jowls, double chin", "None", "1 for most", 1, 1, "hifu ultraformer sagging loose skin jowls jawline double chin face lift tightening brow"],
  cm: ["/cm-slim/", "CM Slim", "body", M + "cm-slim-machine.webp", "CM Slim body sculpting machine at Facelit", 310, 588, 1, "Muscle toning that builds muscle and reduces stubborn fat.", "Tummy, buttocks, arms, thighs", "None", "4, over 2 weeks", 1, 1, "cm slim emsculpt belly fat tummy stubborn fat abs buttocks thighs arms muscle toning"],
  lhr: ["/laser-hair-reduction/", "Laser Hair Reduction", "body", M + "gentlemax-pro-machine.webp", "Candela GentleMax Pro laser hair reduction machine", 355, 830, 1, "Long-term reduction of unwanted hair on the face and body.", "Underarms, legs, face, bikini", "None", "6–8", 1, 1, "laser hair removal reduction unwanted hair underarms legs arms face upper lip chin bikini pcos facial hair"],
  glu: ["/glutathione-iv-drip/", "Glutathione IV Drip", "body skin", B + "466-iv-drip-tvm-1.webp", "Glutathione IV drip bag", 515, 515, 0, "An antioxidant drip that supports brighter, more even skin.", "Dull or uneven skin tone", "None", "4–8, weekly", 1, 0, "glutathione iv drip brightening tan dull skin tone antioxidant wellness"],
  mwm: ["/medical-weight-management/", "Medical Weight Management", "weight", A + "about-hero.webp", "Facelit doctor planning a weight loss programme with a patient", 1151, 768, 0, "Doctor-led weight loss that finds and treats the cause, from PCOS to insulin resistance.", "Obesity, PCOS, plateaus", "None", "Reviews every 2–4 weeks", 1, 1, "weight loss obesity overweight pcos thyroid diabetes insulin resistance plateau doctor"],
  inj: ["/weight-loss-injections/", "Weight Loss Injections", "weight", A + "waight-loss-jpg-1.webp", "Waist in loose jeans after doctor-supervised weight loss", 1080, 1080, 0, "Doctor-prescribed weekly medicines such as tirzepatide and semaglutide, closely monitored.", "Obesity with health risks", "None", "Weekly injection", 1, 0, "weight loss injections tirzepatide semaglutide mounjaro ozempic wegovy glp-1 obesity"],
  nut: ["/nutrition-counselling/", "Nutrition Counselling", "weight", A + "obesity-weight-management-hero-1.webp", "Indian woman with fruit and water after nutrition counselling", 1769, 1180, 0, "Practical Kerala meal plans. No crash diets, and no giving up rice.", "Weight loss, PCOS, diabetes", "None", "Regular follow-ups", 1, 1, "nutrition diet dietitian meal plan weight loss pcos diabetes kerala food"],
  coach: ["/lifestyle-coaching/", "Lifestyle Coaching", "weight", A + "obesity-weight-management-hero.webp", "Fit, smiling Indian woman living a healthier lifestyle", 1769, 1180, 0, "Sleep, movement, stress and routine: the habits that make weight loss last.", "Yo-yo dieting, low energy", "None", "8–12 weeks", 1, 1, "lifestyle coaching habits sleep stress exercise energy yo-yo dieting"],
  bca: ["/body-composition-analysis/", "Body Composition Analysis", "weight body", A + "about-hero.webp", "Doctor explaining a body composition report", 1151, 768, 0, "An InBody test that measures fat, muscle and visceral fat in about a minute.", "Anyone starting a plan", "None", "Retest every 4–8 weeks", 1, 1, "body composition analysis inbody bmi fat muscle visceral fat test"],
  contour: ["/body-contouring/", "Body Contouring", "body weight", A + "obesity-after-scaled-1.webp", "Indian woman with a firmer, more toned shape after body contouring", 1920, 2560, 0, "CM Slim, HIFU and more to shape stubborn areas and tighten loose skin.", "Stubborn areas near goal weight", "None", "Short courses", 1, 1, "body contouring shaping sculpting stubborn fat love handles loose skin tummy non surgical"],
};
const N = Object.keys(T).length;

// Concern picker: [id, group, label, icon, why it happens, [[treatment, why it helps]], where most people start]
const ic = {
  ...k.icons,
  hair: '<path d="M6 20c0-7 1-13 6-16"/><path d="M10 20c0-6 1-10 4-13"/><path d="M14 20c0-5 1-8 4-10"/>',
  scale: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8.5 10a4 4 0 0 1 7 0"/><path d="M12 10l1.2-1.8"/>',
  body: '<path d="M9 3c-.5 4 .5 6 0 9s-2 5-1 9"/><path d="M15 3c.5 4-.5 6 0 9s2 5 1 9"/>',
  eye: '<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z"/><circle cx="12" cy="12" r="2.5"/>',
  razor: '<path d="M5 19L19 5"/><path d="M8 8l3 3M11 5l3 3"/><path d="M16 16h4v4"/>',
};
const concerns = [
  ["acne", "Skin", "Acne &amp; breakouts", "spark", "Oil, clogged pores and inflammation, often made worse by Kerala's heat and humidity, hormones or the wrong products.", [["peel", "Unclogs pores and calms active acne"], ["hydra", "Deep cleans and extracts without scrubbing"]], "A consultation, prescribed skincare and a course of peels. We treat marks once breakouts settle."],
  ["scars", "Skin", "Acne scars", "pores", "Deep acne damages the collagen under the skin and leaves pits behind. Creams can't fill them; collagen has to be rebuilt.", [["mnrf", "Needles and heat rebuild collagen under the scar"], ["co2", "Resurfaces deep, stubborn scars"], ["mn", "A gentler option for shallow scars"]], "Most people need 3 to 4 sessions a month apart. Your scar type decides which one we use."],
  ["pigment", "Skin", "Pigmentation &amp; melasma", "tone", "Sun, hormones and heat switch on extra pigment. Brown skin can darken further if it's treated too harshly.", [["pico", "Breaks up pigment with ultra-short, low-heat pulses"], ["peel", "Lifts surface pigment and evens tone"]], "A gentle course plus daily sunscreen. Melasma needs a long-term plan, not a quick fix."],
  ["dull", "Skin", "Tan &amp; dull skin", "sun", "Sun, pollution, late nights and dehydration leave skin flat and uneven.", [["hydra", "Instant glow, back to work the same day"], ["exoskin", "Repairs and refreshes tired skin"], ["glu", "Antioxidant support for a more even tone"]], "A HydraFacial shows a difference the same day. Start 4 to 6 weeks before a big event."],
  ["pores", "Skin", "Open pores &amp; texture", "pores", "Pores stretch with oil, age and loss of collagen, and rough texture often follows acne.", [["co2", "Tightens pores and smooths texture"], ["mnrf", "Firms the skin around pores"], ["hydra", "Keeps pores clean in between"]], "A course of collagen treatment, with regular deep cleansing to hold the result."],
  ["hairgone", "Skin", "Unwanted hair", "razor", "Facial and body hair can be genetic or hormonal (PCOS is a common cause), and shaving or waxing never ends.", [["lhr", "Long-term reduction on the face and body"]], "6 to 8 sessions, 4 to 6 weeks apart. If facial hair is new or sudden, we check hormones first."],
  ["hairfall", "Hair", "Hair fall", "hair", "Stress, low iron or vitamin D, thyroid problems, illness and childbirth all trigger shedding.", [["exohair", "Growth signals with no blood draw"], ["prp", "Your own platelets to strengthen roots"], ["qr", "Quick peptide microinjections"]], "A scalp check and, where needed, blood tests to find the cause before any treatment."],
  ["thin", "Hair", "Thinning &amp; baldness", "hair", "Pattern hair loss slowly shrinks the follicles. Treatment works best while they are still alive.", [["gfc", "Concentrated growth factors for pattern thinning"], ["exohair", "Supports weak, thinning roots"], ["prp", "A well-studied first step"]], "Start early. Most plans are 4 to 6 sessions, with regrowth visible from about 3 months."],
  ["lines", "Ageing", "Wrinkles &amp; fine lines", "wave", "Repeated expressions etch lines, and collagen drops every year from our late twenties.", [["botox", "Softens forehead, frown and crow's feet lines"], ["prpface", "Boosts collagen for finer lines"], ["mn", "Smooths early lines and texture"]], "Botox for movement lines, collagen treatments for fine lines. Many people combine the two."],
  ["sag", "Ageing", "Sagging &amp; jowls", "lift", "Loss of collagen and fat pads lets the jawline and cheeks drop.", [["hifu", "Lifts jowls, jawline and brows without surgery"], ["mnrf", "Tightens loose skin"], ["prof", "Firms thin, crepey skin"]], "HIFU is usually a single session, with the full lift showing over 2 to 3 months."],
  ["eyes", "Ageing", "Dark circles &amp; hollows", "eye", "Thin skin, pigment and lost volume under the eyes cast shadows that concealer can't hide.", [["prpface", "Improves thin, dark under-eye skin"], ["fillers", "Fills hollows that cast shadows"]], "We first check whether your circles come from pigment, thin skin or hollows, because each needs a different fix."],
  ["crepey", "Ageing", "Dry, crepey skin", "drop", "Skin loses hyaluronic acid and moisture with age, sun and hormonal change.", [["prof", "Deep hydration that firms the skin"], ["fillers", "Restores lost volume and hydration"], ["exoskin", "Repairs and refreshes"]], "Profhilo is 2 sessions a month apart, with results lasting about 6 months."],
  ["fat", "Body", "Stubborn fat", "body", "Some fat stays put on the tummy, hips or arms even when you eat well and exercise.", [["cm", "Builds muscle and reduces stubborn fat"], ["contour", "Shapes stubborn areas near your goal weight"]], "4 CM Slim sessions over 2 weeks. Best for people close to their goal weight."],
  ["loose", "Body", "Loose skin &amp; stretch marks", "stretch", "Pregnancy, weight change and growth spurts stretch the skin faster than collagen can keep up.", [["mnrf", "Rebuilds collagen in stretch marks and scars"], ["hifu", "Tightens loose skin and a double chin"]], "Newer, pink stretch marks respond better than old white ones. Expect a course of sessions."],
  ["weight", "Weight", "Weight gain &amp; obesity", "scale", "Weight is rarely about willpower alone. Hormones, sleep, stress, medicines and metabolism all play a part.", [["mwm", "Finds and treats the medical cause"], ["inj", "Prescribed medicine when it is medically right"], ["bca", "Measures fat, muscle and visceral fat"]], "A doctor's assessment and an InBody test, then a plan that fits your life."],
  ["pcos", "Weight", "PCOS &amp; slow metabolism", "leaf", "Insulin resistance and hormone imbalance make weight easy to gain and hard to lose.", [["mwm", "Medical care for the hormonal cause"], ["nut", "Kerala meals that steady blood sugar"], ["coach", "Habits that make results last"]], "Blood tests, a realistic meal plan and regular reviews. Small, steady losses add up."],
];

const meta = (t) => `<span class="tx-meta"><i>${t[10] === "None" ? "Minimal downtime" : "Downtime " + t[10]}</i><i>${t[11]}${/^\d+(–\d+)?$/.test(t[11]) ? " sessions" : ""}</i></span>`;
const thumb = (t, size = 1) => `<span class="tx-th${t[7] ? " tx-th--m" : ""}"><img src="${t[3]}" alt="${t[4]}" width="${t[5]}" height="${t[6]}" loading="lazy" decoding="async"></span>`;

const concernPicker = `
<div class="tx-pick">
 <div class="tx-chips" role="group" aria-label="Choose your concern">
 ${["Skin", "Hair", "Ageing", "Body", "Weight"].map((g) => `<p class="tx-g">${g === "Ageing" ? "Ageing" : g}</p><div class="tx-cg">${concerns.filter((c) => c[1] === g).map((c) => `<button type="button" data-con="${c[0]}" aria-pressed="${c[0] === "acne"}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ic[c[3]]}</svg>${c[2]}</button>`).join("")}</div>`).join("\n ")}
 </div>
 <div class="tx-res" aria-live="polite" data-conres>
 ${concerns.map(([id, g, label, , why, recs, start]) => `<article class="tx-ans" data-conp="${id}"${id === "acne" ? "" : " hidden"}>
 <p class="cp-eyebrow">${g} concern</p>
 <h3 class="font-serif">${label}</h3>
 <p class="tx-why"><b>Why it happens.</b> ${why}</p>
 <p class="tx-sub">What our doctors use</p>
 <div class="tx-recs">${recs.map(([key, help]) => { const t = T[key]; return `<a href="${t[0]}">${thumb(t)}<span><b>${t[1]}</b><span>${help}</span>${meta(t)}</span>${arrow}</a>`; }).join("")}</div>
 <div class="tx-start"><b>Where most people start</b><p>${start}</p></div>
 <a href="/appointment/" class="cp-fbtn">Book a consultation ${arrow}</a>
 </article>`).join("\n ")}
 </div>
</div>`;

const catCount = (c) => Object.values(T).filter((t) => t[2].split(" ").includes(c)).length;
const directory = `
<div class="tx-tools">
 <label class="tx-search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><span class="sr-only">Search treatments</span><input type="search" placeholder="Search a treatment or concern, e.g. hair fall" autocomplete="off" data-q></label>
 <div class="cp-filter tx-filter" role="group" aria-label="Filter by area">
 <button type="button" data-f="all" aria-pressed="true">All ${N}</button>${Object.entries(CATS).map(([c, [l]]) => `<button type="button" data-f="${c}" aria-pressed="false">${l} ${catCount(c)}</button>`).join("")}
 </div>
 <div class="tx-toggles" role="group" aria-label="Quick filters"><button type="button" data-t="nd" aria-pressed="false">Minimal downtime</button><button type="button" data-t="nf" aria-pressed="false">No needles</button></div>
</div>
<p class="tx-count" aria-live="polite" data-count></p>
<div class="tx-list" data-list>
 ${Object.values(T).map((t) => `<article class="tx-item" data-c="${t[2]}" data-nd="${t[12]}" data-nf="${t[13]}" data-k="${(t[1] + " " + t[9] + " " + t[14]).toLowerCase().replace(/&amp;/g, "and").replace(/[^a-z0-9 ]/g, " ")}"><a href="${t[0]}">${thumb(t)}<span class="tx-b"><small>${CATS[t[2].split(" ")[0]][0]}</small><b>${t[1]}</b><span class="tx-line">${t[8]}</span>${meta(t)}</span>${arrow}</a></article>`).join("\n ")}
</div>
<div class="tx-empty" data-empty hidden><b>No treatment matches that yet.</b><p>Tell us what's bothering you and our doctors will point you to the right option, even if it's not on this list.</p><a href="/appointment/" class="cp-fbtn">Ask a doctor ${arrow}</a></div>
<div class="cp-center"><button type="button" class="cp-showmore" data-txmore aria-expanded="false">Show all ${N} treatments</button></div>`;

const catImgs = {
  skin: [A + "skin-hero-1.webp", "Indian woman with clear, glowing skin", 1726, 1152, "Acne, scars, pigmentation, tan, pores, dull skin"],
  hair: [A + "hair-treatments-hero.webp", "Indian woman with thick, healthy hair", 2159, 1440, "Hair fall, thinning, pattern baldness"],
  ageing: [A + "anti-aging-hero.webp", "Indian woman with smooth, youthful skin", 1716, 1144, "Lines, sagging, dark circles, crepey skin"],
  body: [A + "stretch-marks-on-tummy.webp", "Stretch marks on a tummy", 700, 466, "Stubborn fat, loose skin, stretch marks, unwanted hair"],
  weight: [A + "obesity-weight-management-hero.webp", "Fit, smiling Indian woman after a weight loss programme", 1769, 1180, "Obesity, PCOS, plateaus, yo-yo dieting"],
};
const categories = `
<div class="tx-cats cp-swipe">
 ${Object.entries(CATS).map(([c, [l, u]]) => { const [s, alt, w, h, treats] = catImgs[c]; return `<a class="tx-cat" href="${u}">${img(s, alt, w, h, "cp-img cp-img--43")}<span><small>${catCount(c)} treatments</small><b class="font-serif">${l === "Weight" ? "Weight management" : l} treatments</b><span>${treats}</span><i class="cp-textlink">Explore ${l.toLowerCase()} ${arrow}</i></span></a>`; }).join("\n ")}
</div>${k.swipeHint}`;

const tech = [
  ["/co2-fractional-laser/", A + "WhatsApp-Image-2025-01-24-at-15.28.39_e9c9182a.webp", 331, 343, "CO2 + Erbium Glass 1550nm", "Scars, pores, texture"],
  ["/pico-450-laser/", M + "picocare-450-machine.webp", 470, 790, "PicoCare 450", "Pigmentation, melasma, tattoos"],
  ["/mnrf-treatment/", M + "vivace-mnrf-machine.webp", 320, 740, "Vivace MNRF", "Acne scars, pores, stretch marks"],
  ["/hydrafacial-treatments/", M + "hydrafacial-elite-machine.webp", 420, 750, "Original HydraFacial", "Deep cleanse and hydration"],
  ["/hifu/", M + "ultraformer-iii-machine.webp", 294, 730, "Ultraformer III", "Lifting and tightening"],
  ["/laser-hair-reduction/", M + "gentlemax-pro-machine.webp", 355, 830, "Candela GentleMax Pro", "Laser hair reduction"],
  ["/cm-slim/", M + "cm-slim-machine.webp", 310, 588, "CM Slim", "Muscle toning, stubborn fat"],
];
const techStrip = `
<div class="tx-tech cp-swipe">
 ${tech.map(([u, s, w, h, n, d]) => `<a class="sk-t" href="${u}"><div><img src="${s}" alt="${n} machine at Facelit" width="${w}" height="${h}" loading="lazy" decoding="async"></div><h3 class="font-serif">${n}</h3><p>${d}</p></a>`).join("\n ")}
</div>${k.swipeHint}
<a class="cp-textlink" href="/ecosystem/">See all our machines ${arrow}</a>`;

const clinics = [
  ["/locations/trivandrum/", B + "Asset-2-2.webp", 924, 521, "Facelit skin and hair clinic in Kowdiar, Thiruvananthapuram", "Kowdiar, Trivandrum", "Our flagship clinic, with the full range of machines and treatments."],
  ["/locations/karunagappalli/", B + "Asset-5-2.webp", 603, 402, "Facelit skin and hair clinic in Karunagappally, Kollam", "Karunagappally, Kollam", "Skin, hair and selected technologies for Kollam and nearby towns."],
  ["/locations/guruvayur/", B + "Asset-6-2.webp", 604, 403, "Facelit skin and hair clinic in Guruvayur, Thrissur", "Guruvayur, Thrissur", "Skin, hair and selected technologies for Thrissur district."],
];

const faqs = [
  ["Which treatment is right for me?", "It depends on your concern, your skin or hair type, your health and how much downtime you can take. Use the concern picker on this page for a quick guide, then book a consultation. The doctor examines you and confirms the plan, which may be simpler than you expect."],
  ["Do I need a consultation before a treatment?", "Yes. Every treatment at Facelit starts with a doctor's consultation, so we can check that it suits you, rule out anything that needs a different approach and choose safe settings for your skin."],
  ["What should I bring to my first visit?", "A list of the medicines and supplements you take, details of any past treatments and how your skin reacted, and recent blood reports if you have them. Blood reports are especially useful for hair fall and weight concerns."],
  ["Which treatments have little or no downtime?", "HydraFacial, Botox, HIFU, CM Slim, laser hair reduction, glutathione IV, PRP, GFC and QR678 hair treatments usually let you go straight back to work, though you may see mild redness for a few hours. Peels, microneedling, MNRF and CO2 laser can mean a few days of redness or peeling. Use the Minimal downtime filter above to see them all."],
  ["Are these treatments safe for Indian skin?", "Yes, when the right technology and settings are used. Brown skin darkens more easily after heat or irritation, so our doctors choose lasers and peels with care, prepare the skin when needed and give clear aftercare. Daily sunscreen is part of every skin plan."],
  ["How many sessions will I need?", "It varies. HydraFacial is often monthly, Botox lasts about 3 to 4 months, HIFU is usually one session, and scar, pigmentation and hair treatments are mostly 3 to 8 sessions. You'll know the number before you start."],
  ["Can I combine treatments?", "Often, yes. Microneedling with exosomes, Pico laser with peels, or Botox with a skin booster can work better together. Your doctor plans the order and the gap between them so your skin has time to recover."],
  ["How much do treatments cost?", "The cost depends on the treatment, the area and the number of sessions. After your consultation you get a clear plan with the sessions and the full cost before you commit."],
  ["Do you treat men?", "Yes. Many of our patients are men, most often for hair loss, acne scars, pigmentation, beard-line laser hair reduction and weight management."],
  ["Are results permanent?", "Some last a long time, but very few are permanent. Laser hair reduction gives long-term reduction, not total removal, and ageing and weight continue to change. A simple maintenance plan keeps your results for longer."],
  ["Which clinic offers which treatment?", "Our Kowdiar clinic in Trivandrum has the full range. Karunagappally and Guruvayur offer selected technologies, so call us before you book a machine-based treatment there."],
];

const pageCss = `<style>
.tx-pick{display:grid;gap:1.25rem;margin-top:1.75rem}
@media(min-width:1000px){.tx-pick{grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:2.5rem;align-items:start}.tx-res{position:sticky;top:6.5rem}}
.tx-g{margin:.9rem 0 .45rem;font:600 .66rem Onest,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#986a3e}.tx-g:first-child{margin-top:0}
.tx-cg{display:flex;flex-wrap:wrap;gap:.45rem}
.tx-cg button{display:inline-flex;align-items:center;gap:.45rem;padding:.55rem .85rem;border-radius:999px;border:1px solid rgba(58,77,57,.18);background:#fff;color:#2d3c2d;font:500 .86rem Onest,sans-serif;cursor:pointer;transition:background-color .15s,color .15s,border-color .15s}
.tx-cg button svg{width:1.05rem;height:1.05rem;flex:none;color:#986a3e}
.tx-cg button:hover{border-color:#3a4d39}
.tx-cg button[aria-pressed=true]{background:#3a4d39;border-color:#3a4d39;color:#fdf7ef}.tx-cg button[aria-pressed=true] svg{color:#e9d6bd}
.tx-ans{background:#fff;border:1px solid rgba(58,77,57,.14);border-radius:1.4rem;padding:1.35rem 1.2rem 1.4rem;scroll-margin-top:6rem}
@media(min-width:640px){.tx-ans{padding:1.8rem 1.8rem 1.9rem}}
.tx-ans h3{margin:.35rem 0 .6rem;font-size:1.65rem;line-height:1.2;color:#2d3c2d}
.tx-why{margin:0;font-size:.95rem;line-height:1.6;color:#5c574f}.tx-why b{color:#2d3c2d}
.tx-sub{margin:1.15rem 0 .55rem;font:600 .66rem Onest,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#986a3e}
.tx-recs{display:grid;gap:.55rem}
.tx-recs a{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:.85rem;align-items:center;padding:.6rem .8rem .6rem .6rem;border:1px solid rgba(58,77,57,.14);border-radius:1rem;text-decoration:none;color:#2d3c2d;background:#fdfaf4;transition:border-color .15s,background-color .15s}
.tx-recs a:hover{border-color:#3a4d39;background:#f3efe4}
.tx-recs b{display:block;font:600 .98rem Onest,sans-serif}.tx-recs a>span>span{display:block;font-size:.86rem;line-height:1.4;color:#5c574f}
.tx-recs svg,.tx-item a>svg{width:1rem;height:1rem;color:#986a3e}
.tx-th{display:block;width:3.6rem;height:3.6rem;border-radius:.8rem;overflow:hidden;background:#f3efe4;flex:none}
.tx-th img{width:100%;height:100%;object-fit:cover;margin:0}
.tx-th--m img{object-fit:contain;padding:.25rem}
.tx-start{margin-top:1rem;padding:.85rem 1rem;border-radius:1rem;background:#f3efe4}.tx-start b{font:600 .8rem Onest,sans-serif;color:#3a4d39}.tx-start p{margin:.25rem 0 0;font-size:.9rem;line-height:1.5;color:#2d3c2d}
.tx-ans .cp-fbtn{margin-top:1.1rem}
.tx-tools{display:grid;gap:.75rem;margin-top:1.5rem}
@media(min-width:900px){.tx-tools{grid-template-columns:minmax(0,22rem) minmax(0,1fr);align-items:center}.tx-toggles{grid-column:1/-1}}
.tx-search{display:flex;align-items:center;gap:.6rem;padding:0 1rem;border-radius:999px;border:1px solid rgba(58,77,57,.22);background:#fff}
.tx-search:focus-within{border-color:#3a4d39;box-shadow:0 0 0 3px rgba(58,77,57,.12)}
.tx-search svg{width:1.1rem;height:1.1rem;color:#986a3e;flex:none}
.tx-search input{flex:1;min-width:0;border:0;background:transparent;padding:.8rem 0;font:400 .95rem Onest,sans-serif;color:#2d3c2d;outline:none}
.tx-filter{margin-top:0}
.tx-toggles{display:flex;gap:.5rem;flex-wrap:wrap}
.tx-toggles button{display:inline-flex;align-items:center;gap:.4rem;padding:.45rem .85rem;border-radius:999px;border:1px dashed rgba(152,106,62,.55);background:transparent;color:#7a5530;font:500 .8rem Onest,sans-serif;cursor:pointer}
.tx-toggles button::before{content:"";width:.7rem;height:.7rem;border-radius:.2rem;border:1.5px solid currentColor}
.tx-toggles button[aria-pressed=true]{background:#986a3e;border-color:#986a3e;border-style:solid;color:#fff}
.tx-toggles button[aria-pressed=true]::before{background:#fff;border-color:#fff;box-shadow:inset 0 0 0 2px #986a3e}
.tx-count{margin:1rem 0 .6rem;font-size:.85rem;color:#5c574f}
.tx-list{display:grid;gap:.6rem}
@media(min-width:760px){.tx-list{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(min-width:1100px){.tx-list{grid-template-columns:repeat(3,minmax(0,1fr))}}
.tx-item[hidden]{display:none}
.tx-item a{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:.85rem;align-items:center;height:100%;padding:.75rem .85rem .75rem .75rem;border:1px solid rgba(58,77,57,.12);border-radius:1.1rem;background:#fff;text-decoration:none;color:#2d3c2d;transition:border-color .15s,transform .15s}
.tx-item a:hover{border-color:#3a4d39;transform:translateY(-1px)}
.tx-item .tx-th{width:4.4rem;height:4.4rem}
.tx-b{display:flex;flex-direction:column;gap:.15rem;min-width:0}
.tx-b small{font:600 .62rem Onest,sans-serif;letter-spacing:.13em;text-transform:uppercase;color:#986a3e}
.tx-b b{font:600 1rem Onest,sans-serif;line-height:1.3}
.tx-line{font-size:.84rem;line-height:1.4;color:#5c574f}
.tx-meta{display:flex;flex-wrap:wrap;gap:.1rem .55rem;margin-top:.25rem}.tx-meta i{font-style:normal;font-size:.74rem;color:#986a3e;white-space:nowrap}.tx-meta i+i::before{content:"·";margin-right:.55rem;color:#c9b59c}
.tx-empty{margin-top:.5rem;padding:1.4rem;border-radius:1.2rem;border:1px dashed rgba(58,77,57,.3);text-align:center}.tx-empty b{font:600 1.05rem Onest,sans-serif;color:#2d3c2d}.tx-empty p{margin:.4rem auto 1rem;max-width:30rem;font-size:.92rem;color:#5c574f}
.tx-cats{gap:1rem;margin-top:1.75rem}
@media(min-width:900px){.tx-cats{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));margin-left:0;margin-right:0;padding:0;overflow:visible}}
.tx-cat{display:flex;flex-direction:column;background:#fff;border:1px solid rgba(58,77,57,.12);border-radius:1.25rem;overflow:hidden;text-decoration:none;color:#2d3c2d;transition:border-color .15s,transform .15s}
.tx-cat:hover{border-color:#3a4d39;transform:translateY(-2px)}.tx-cat .cp-img{border-radius:0;margin:0}
.tx-cat>span{display:flex;flex-direction:column;gap:.35rem;padding:.9rem 1rem 1.1rem;flex:1}
.tx-cat small{font:600 .62rem Onest,sans-serif;letter-spacing:.13em;text-transform:uppercase;color:#986a3e}.tx-cat b{font-size:1.2rem;line-height:1.25;font-weight:400}.tx-cat>span>span{font-size:.85rem;line-height:1.45;color:#5c574f}
.tx-cat .cp-textlink{margin-top:auto;padding-top:.3rem;font-style:normal}
.tx-two{display:grid;gap:1rem;margin-top:1.75rem}@media(min-width:800px){.tx-two{grid-template-columns:1fr 1fr}}
.tx-steps{list-style:none;margin:2rem 0 0;padding:0;display:grid;gap:.9rem;counter-reset:s}
@media(min-width:800px){.tx-steps{grid-template-columns:repeat(4,minmax(0,1fr))}}
.tx-steps li{padding:1.2rem 1.1rem;border-radius:1.1rem;background:rgba(253,247,239,.08);border:1px solid rgba(253,247,239,.16)}
.tx-steps li::before{counter-increment:s;content:"0" counter(s);display:block;font:600 .72rem Onest,sans-serif;letter-spacing:.14em;color:#e9d6bd}
.tx-steps h3{margin:.45rem 0 .35rem;font-size:1.2rem;color:#fdf7ef}.tx-steps p{margin:0;font-size:.9rem;line-height:1.55;color:rgba(253,247,239,.75)}
.tx-tech{gap:.75rem;margin-top:1.5rem;margin-bottom:.5rem}
@media(min-width:900px){.tx-tech{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));margin-left:0;margin-right:0;padding:0;overflow:visible}}
.tx-tech.cp-swipe>*{flex:0 0 44%}
.sk-t{display:flex;flex-direction:column;gap:.3rem;background:#fff;border:1px solid rgba(58,77,57,.12);border-radius:1.1rem;padding:.8rem;text-decoration:none;color:#2d3c2d}
.sk-t:hover{border-color:#3a4d39}.sk-t>div{display:flex;justify-content:center;height:140px;margin-bottom:.4rem}.sk-t img{height:100%;width:auto;object-fit:contain}
.sk-t h3{margin:0;font-size:1rem;line-height:1.25;color:#2d3c2d}.sk-t p{margin:0;font-size:.8rem;line-height:1.4;color:#5c574f}
.tx-doc{display:grid;gap:1.25rem;align-items:center;margin-top:1.5rem;padding:1rem;border-radius:1.25rem;background:#fff;border:1px solid rgba(58,77,57,.12)}
@media(min-width:640px){.tx-doc{grid-template-columns:9rem minmax(0,1fr)}}
.tx-doc img{width:9rem;height:10.5rem;object-fit:cover;object-position:top;border-radius:1rem;margin:0}
.tx-doc small{font:600 .62rem Onest,sans-serif;letter-spacing:.13em;text-transform:uppercase;color:#986a3e}.tx-doc b{display:block;margin:.25rem 0;font:600 1.1rem Onest,sans-serif;color:#2d3c2d}.tx-doc p{margin:0;font-size:.9rem;line-height:1.55;color:#5c574f}
.tx-clin{display:grid;gap:.9rem;margin-top:1.5rem}@media(min-width:800px){.tx-clin{grid-template-columns:repeat(3,minmax(0,1fr))}}
.tx-clin a{display:flex;flex-direction:column;background:#fff;border:1px solid rgba(58,77,57,.12);border-radius:1.2rem;overflow:hidden;text-decoration:none;color:#2d3c2d}
.tx-clin a:hover{border-color:#3a4d39}.tx-clin .cp-img{border-radius:0;margin:0}
.tx-clin a>span{padding:.9rem 1rem 1.1rem;display:flex;flex-direction:column;gap:.3rem}.tx-clin b{font:600 1.02rem Onest,sans-serif}.tx-clin a>span>span{font-size:.86rem;line-height:1.45;color:#5c574f}
@media(max-width:759px){.tx-cats.cp-swipe>.tx-cat{flex:0 0 78%}}
@media(max-width:640px){.tx-cg{display:grid;grid-template-columns:1fr 1fr;gap:.4rem}.tx-cg button{padding:.55rem .6rem;font-size:.8rem;line-height:1.25;text-align:left;border-radius:.8rem}.tx-g{margin-top:.75rem}
.tx-item a{grid-template-columns:auto minmax(0,1fr);padding:.65rem .75rem .65rem .65rem;gap:.75rem}.tx-item a>svg,.tx-recs a>svg{display:none}.tx-recs a{grid-template-columns:auto minmax(0,1fr)}.tx-item .tx-th{width:3.8rem;height:3.8rem}
.tx-line{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.tx-doc{grid-template-columns:5.5rem minmax(0,1fr);gap:.9rem;padding:.8rem}.tx-doc img{width:5.5rem;height:6.6rem}}
.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
</style>`;

const pageJs = `<script>(function(){
var d=document;
// Concern picker
var pick=d.querySelector('.tx-pick');
if(pick){pick.addEventListener('click',function(e){var b=e.target.closest('[data-con]');if(!b)return;var id=b.getAttribute('data-con');
 pick.querySelectorAll('[data-con]').forEach(function(x){x.setAttribute('aria-pressed',x===b)});
 var shown;pick.querySelectorAll('[data-conp]').forEach(function(p){var on=p.getAttribute('data-conp')===id;p.hidden=!on;if(on)shown=p});
 if(shown&&window.innerWidth<1000){var r=shown.getBoundingClientRect();if(r.top>window.innerHeight*.6||r.top<0)shown.scrollIntoView({behavior:'smooth',block:'start'})}
});}
// Directory: search + area filter + quick filters + show all
var list=d.querySelector('[data-list]');
if(list){var items=[].slice.call(list.children),q=d.querySelector('[data-q]'),bar=d.querySelector('.tx-filter'),tg=d.querySelector('.tx-toggles'),more=d.querySelector('[data-txmore]'),cnt=d.querySelector('[data-count]'),empty=d.querySelector('[data-empty]'),f='all',nd=false,nf=false,open=false,LIMIT=9;
 function apply(){var words=(q.value||'').toLowerCase().replace(/[^a-z0-9 ]/g,' ').split(/\\s+/).filter(Boolean),narrowed=f!=='all'||nd||nf||words.length,n=0,shown=0;
  items.forEach(function(it){var hay=it.getAttribute('data-k'),m=(f==='all'||(' '+it.getAttribute('data-c')+' ').indexOf(' '+f+' ')>=0)&&(!nd||it.getAttribute('data-nd')==='1')&&(!nf||it.getAttribute('data-nf')==='1')&&words.every(function(w){return hay.indexOf(w)>=0||(w.length>4&&hay.indexOf(w.slice(0,-1))>=0)});
   if(m)n++;var vis=m&&(narrowed||open||n<=LIMIT);it.hidden=!vis;if(vis)shown++});
  cnt.textContent=narrowed?(n?n+' treatment'+(n>1?'s':'')+' match':''):'Showing '+shown+' of '+items.length+' treatments';
  empty.hidden=n>0;more.parentNode.hidden=narrowed;more.textContent=open?'Show fewer treatments':'Show all '+items.length+' treatments';more.setAttribute('aria-expanded',open)}
 q.addEventListener('input',apply);
 bar.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;f=b.getAttribute('data-f');bar.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});apply()});
 tg.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);if(b.getAttribute('data-t')==='nd')nd=on;else nf=on;apply()});
 more.addEventListener('click',function(){open=!open;apply();if(!open)list.scrollIntoView({block:'start',behavior:'smooth'})});
 apply();}
})();</script>`;

const D = k.DOCTOR;
const sections = [
  k.hero({
    tags: ["Skin", "Hair", "Anti-ageing", "Body", "Weight"], h1: "Skin, Hair &amp; Weight Loss Treatments in Trivandrum",
    img: HERO, pos: "70% 40%",
    intro: "Acne that keeps coming back, scars, pigmentation, hair fall, early lines or weight that won't shift? Start with the problem, not the treatment name. Pick your concern below to see what our doctors actually use for it, how many sessions it takes and how much downtime to expect.",
    facts: [[String(N), "Treatments"], ["16", "Concerns covered"], ["3", "Clinics in Kerala"], ["Doctor-led", "Every plan"]],
    cta2: ["#concern", "Find my treatment"],
  }),
  shell("", k.jump([["concern", "Start with your concern"], ["all", "All treatments"], ["areas", "By area"], ["choose", "Choosing safely"], ["journey", "How it works"], ["technology", "Technology"], ["clinics", "Clinics"], ["faq", "FAQs"]]), "p-0 bg-transparent border-0"),

  shell("concern", `${head("Start with your concern", "What Would You Like to Fix?", "Tap the concern that sounds most like yours. You'll see why it happens, the treatments our doctors use for it and where most people start.")}${concernPicker}`),

  shell("all", `${head("Every treatment we offer", `All ${N} Treatments at Facelit`, "Know what you're looking for? Search by name or concern, filter by area, or show only treatments with minimal downtime or no needles.")}${directory}`),

  shell("areas", `${head("Browse by area", "Treatment Categories", "Each area has its own guide with concern matchers, comparisons and FAQs.")}${categories}`),

  shell("choose", `${head("Before you book anywhere", "How to Choose a Treatment Safely", "A good clinic welcomes these questions. Ask them wherever you go, including here.")}
 <div class="tx-two">
 <div class="cp-card"><h3 class="font-serif">Questions worth asking</h3>${list(["Who examines me, and who actually does the treatment?", "Which machine or product is used, and is it the original?", "Is it safe for my skin type, and what is the risk of pigmentation?", "How many sessions will I need, and what is the full cost?", "How much downtime should I plan for?", "What result is realistic for me, and how long will it last?"])}</div>
 <div class="cp-card"><h3 class="font-serif">Warning signs</h3>${list(["Being sold a package before anyone has examined you", "Promises of guaranteed or permanent results", "The same plan for every patient, whatever the concern", "Strong lasers or peels on brown skin with no preparation", "No clear aftercare or follow-up", "Pressure to decide on the same day"], warn)}</div>
 </div>`),

  shell("journey", `
 <div class="bg-forest text-cream cp-shell">
 <p class="text-[11px] font-medium tracking-[0.15em] text-cream/60 uppercase">How it works</p>
 <h2 class="mt-4 max-w-3xl font-serif text-3xl leading-tight tracking-tight text-cream sm:text-4xl lg:text-5xl">From First Visit to Lasting Results</h2>
 <ol class="tx-steps">
 <li><h3 class="font-serif">Consult</h3><p>Tell the doctor what bothers you, what you've tried and what you want to change.</p></li>
 <li><h3 class="font-serif">Assess</h3><p>A skin or scalp check, an InBody test or blood tests, depending on your concern.</p></li>
 <li><h3 class="font-serif">Plan</h3><p>The treatment that fits, with the number of sessions, downtime and cost set out before you start.</p></li>
 <li><h3 class="font-serif">Treat &amp; review</h3><p>Treatment, clear aftercare and follow-ups to check progress and adjust the plan.</p></li>
 </ol>
 </div>`, "p-0"),

  shell("technology", `${head("Our technology", "Machines Behind Your Results", "Medical-grade machines, chosen for results and used by doctors who know Indian skin.")}${techStrip}`),

  shell("", `
 <div class="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
 <div>
 <p class="cp-eyebrow">Why Facelit</p>
 <h2 class="cp-h2 font-serif">Why People Choose Facelit</h2>
 <div class="tx-doc"><img src="${D.img}" alt="${D.name}, ${D.qual}, Facelit" width="1143" height="1376" loading="lazy" decoding="async"><div><small>Led by</small><b><a href="${D.url}">${D.name}</a>, ${D.qual}</b><p>${D.role}. Founder, ${D.org}.</p></div></div>
 </div>
 ${k.whyList([
   ["Doctor-led from the first visit", "A doctor examines you and plans your treatment. No sales pitch before a diagnosis."],
   ["The right treatment, not the priciest", "We recommend what your concern needs, and tell you honestly when something won't help."],
   ["Planned for Indian skin", "Careful settings, skin preparation and aftercare to keep the risk of pigmentation low."],
   ["Original, advanced machines", "CO2 + Erbium Glass, PicoCare 450, Vivace MNRF, the original HydraFacial, Ultraformer III and more."],
   ["Care for the whole person", "Skin, hair, ageing and weight under one roof, so one problem isn't treated in isolation."],
 ])}
 </div>`),

  shell("clinics", `${head("Near you", "Our Clinics in Kerala", "Kowdiar has every treatment on this page. Call Karunagappally or Guruvayur to check which machines they have.")}
 <div class="tx-clin">${clinics.map(([u, s, w, h, alt, n, d]) => `<a href="${u}">${img(s, alt, w, h, "cp-img cp-img--43")}<span><b>${n}</b><span>${d}</span><i class="cp-textlink" style="font-style:normal">Clinic details ${arrow}</i></span></a>`).join("")}</div>`),

  shell("faq", `${head("Questions", "Treatment FAQs", "")}
 <div class="cp-faq" data-faq>
 ${accordion(faqs, false, 6)}
 </div>
 <div class="cp-center"><button type="button" class="cp-showmore" data-faqmore aria-expanded="false">More questions</button></div>`),

  k.cta("Still not sure what you need?", "Book a consultation. A doctor will look at the problem, explain your options in plain words and recommend only what will help."),
];

sections[2] = sections[2].replace("</section>", `${pageCss}</section>`);
sections[sections.length - 2] = sections[sections.length - 2].replace("</section>", `${pageJs}</section>`); // after the directory markup

const jsonPath = process.argv[2];
const title = "Skin, Hair & Weight Loss Treatments in Trivandrum | Facelit";
k.writePage(jsonPath, sections, {
  title,
  desc: "Find the right treatment for acne, scars, pigmentation, hair fall, wrinkles or weight. Doctor-led care at Facelit in Trivandrum, Karunagappally and Guruvayur.",
  image: "https://facelit.in" + HERO[0],
  faqs,
  crumbs: [["Home", "https://facelit.in/"], ["Treatments", "https://facelit.in/treatments/"]],
});

// Add an ItemList of every treatment.
const page = JSON.parse(fs.readFileSync(jsonPath, "utf8"));
page.head.jsonld = page.head.jsonld.filter((j) => !/"ItemList"/.test(j));
page.head.jsonld.push(JSON.stringify({ "@context": "https://schema.org", "@type": "ItemList", name: "Treatments at Facelit", numberOfItems: N,
  itemListElement: Object.values(T).map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t[1].replace(/&amp;/g, "&"), url: "https://facelit.in" + t[0] })) }));
fs.writeFileSync(jsonPath, JSON.stringify(page));
