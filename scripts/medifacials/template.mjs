const UP = "/wp-content/uploads/2026/12/";
const ic = {
  shield: '<path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
  doctor: '<path d="M6 3v5a4 4 0 008 0V3M10 12v3a5 5 0 0010 0v-2"/><circle cx="20" cy="11" r="2"/>',
  heart: '<path d="M12 20s-8-4.8-8-10.5A4.5 4.5 0 0112 7a4.5 4.5 0 018 2.5C20 15.2 12 20 12 20z"/>',
  award: '<circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 21l5-3 5 3-1.5-7"/>',
  drop: '<path d="M12 3s7 7 7 11.5a7 7 0 01-14 0C5 10 12 3 12 3z"/><path d="M9 15a3 3 0 003 3"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
  spark: '<path d="M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2z"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  pin: '<path d="M12 21s7-6.5 7-12a7 7 0 00-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  prev: '<path d="M15 5l-7 7 7 7"/>', next: '<path d="M9 5l7 7-7 7"/>', close: '<path d="M6 6l12 12M18 6L6 18"/>',
};
const svg = (n) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ic[n]}</svg>`;
const C = { dull: "Dull or tired skin", pig: "Pigmentation or tan", acne: "Acne or acne marks", hydra: "HydraFacial / Medifacial", peel: "Chemical peel or microneedling", pico: "Pico laser", unsure: "Not sure, need a doctor’s advice" };
// name, photo, height, concern pre-selected in the form
const TREATMENTS = [["Hydrafacial", "hydrafacial", 800, C.hydra], ["Micro Needling", "micro-needling", 800, C.peel], ["Pico Laser Therapy", "pico-laser", 800, C.pico], ["Advanced Chemical Peel", "chemical-peel", 800, C.peel], ["Microdermabrasion", "microdermabrasion", 800, C.unsure], ["HIFU Treatment", "hifu", 800, C.unsure], ["Bollywood Facial", "carbon-facial", 640, C.hydra], ["Skin Boosters", "skin-boosters", 800, C.unsure]];
const TAGS = [["Dull skin?", C.dull], ["Uneven tone?", C.pig], ["Pigmentation?", C.pig], ["Rough texture?", C.unsure], ["Dehydration?", C.hydra]];
// Google reviews already published on /locations/*, quoted as written ("…" marks a cut)
const REVIEWS = [
  ["ABIJITH P", "HydraFacial", "The consultation was clear and professional, and the treatment was very comfortable. My skin felt instantly clean, fresh, and hydrated, with a healthy glow that was noticeable right away."],
  ["Rosni Sunil", "Peel and HydraFacial", "Best service and most friendly staff. I have done my peel as well as hydrafacial. Got the best possible results. So happy with all the procedure and follow up."],
  ["Anju Ashok", "Yellow Peel", "The treatment was smooth, and I felt well taken care of throughout. … I noticed my skin looking brighter and more refreshed after the session."],
  ["Fathima", "Acne treatment", "Dr. Devi is very patient and understanding. She calmly listened to all my concerns, took time to understand my skin condition completely, and then prescribed the necessary treatment."],
  ["Akhil T", "Tan removal", "A special thanks to the doctors, who were not only knowledgeable but took time to explain the entire procedure, step by step."],
  ["Aiswarya Vinod", "Consultation", "I was attended by Dr. Devi. She is very friendly and suggested many things for my skin. … To sum up, a really good experience."],
  ["ANEESH ISSAC", "Skin consultation", "They listened attentively to my concerns and provided personalised treatment that yielded positive results."],
];
const QUOTES = [["My skin felt instantly clean, fresh, and hydrated", "ABIJITH P"], ["Got the best possible results", "Rosni Sunil"], ["I noticed my skin looking brighter and more refreshed", "Anju Ashok"], ["Dr. Devi is very patient and understanding", "Fathima"], ["A really good experience", "Aiswarya Vinod"]];
const REELS = ["DeduHsXqx8b", "DeO4g7Zqv5_", "Dd8uJi2KHnc", "Dca7sCYyDqZ", "DXcIuaDiSrV"];
const BENEFITS = [["shield", "Doctor-Approved", "Treatments planned and supervised by a physician"], ["drop", "Instant Glow &amp; Hydration", "See visible results from day one"], ["sun", "Pigmentation &amp; Tan Reduction", "Even out your skin tone naturally"], ["spark", "Acne &amp; Texture Improvement", "Smoother, clearer skin over a course of sessions"], ["clock", "No Downtime, High Safety", "Return to your routine immediately"]];
const FEATURES = [["shield", "Medical-Grade Safety"], ["doctor", "Doctor-Led Treatments"], ["heart", "Personalized Care"], ["award", "Proven Results"]];
const FAQ = (c) => [
  ["What is a medifacial?", "A medifacial is a clinic-based facial that goes beyond a regular salon facial. It uses medical-grade devices and active ingredients, chosen after your skin has been assessed by a doctor."],
  ["Do I need a consultation first?", "Yes. Every plan starts with a consultation where the doctor understands your skin concerns, skin type and goals, and then recommends the treatment that suits you."],
  ["Which treatments do you offer?", "Medifacials, HydraFacial, chemical peels, microneedling and Pico laser, among others. Which one is right for you is decided at your consultation."],
  ["Is it suitable for Kerala’s humid, sunny climate?", "Yes. Your plan takes your skin type and our local climate into account, since humidity, sun exposure and sweat all affect skin concerns like dullness, pigmentation and acne."],
  ["Is there any downtime?", "It depends on the treatment. Gentle treatments like HydraFacial usually let you return to your routine the same day, while peels or laser can cause temporary redness or peeling. Your doctor will tell you what to expect."],
  ["How many sessions will I need?", "This varies from person to person. The doctor advises on the number of sessions after assessing your skin. Results vary between individuals."],
  ["How much does it cost?", "The cost depends on the treatment and the number of sessions. You’ll get clear information at your consultation, before you decide on anything."],
  ["Where is the clinic and how do I book?", `We’re at ${c.address}. Book on <button type="button" class="tl" data-fx-open="whatsapp">WhatsApp</button> or call <a href="tel:${c.tel}" data-fx-track="call" data-fx-loc="${c.loc}">${c.phone}</a>.`],
];
const cta = (t, cls = "") => `<button type="button" class="mbtn ${cls}" data-mf-open>${t}</button>`;
const nav = (id, what) => `<div class="arrows"><button type="button" data-slide="${id}" data-dir="-1" aria-label="Previous ${what}">${svg("prev")}</button><button type="button" data-slide="${id}" data-dir="1" aria-label="Next ${what}">${svg("next")}</button></div>`;
// site.js sends [data-booking-form] to /api/booking/ and goes to /thank-you/, where the conversion is counted
const form = (c, kind) => { const id = `${kind}-medifacials-${c.slug}`; return `<form class="lead" id="${id}" name="${id}" data-booking-form data-booking-variant="appointment" data-booking-source="${id}" novalidate>
<input type="hidden" name="treatment" value="MediFacials"><input type="hidden" name="location" value="${c.loc}">
<div class="prog" aria-hidden="true"><i></i><i></i></div>
<fieldset class="s1"><legend>What would you like help with?</legend><div class="opts">${Object.values(C).map((t) => `<label class="opt"><input type="radio" name="regarding" value="${t}"><span>${t}</span></label>`).join("")}</div>
<button class="mbtn go" type="button" data-next>Continue</button></fieldset>
<div class="s2"><button class="picked" type="button" data-back><span></span><b>Change</b></button>
<label>Your name<input name="name" type="text" autocomplete="name" maxlength="80" placeholder="Full name" required></label>
<label>Mobile number<input name="phone" type="tel" inputmode="tel" autocomplete="tel" maxlength="18" placeholder="10-digit mobile number" required></label>
<label class="chk"><input type="checkbox" name="consent" value="yes" required><span>I agree to be contacted by Facelit about my enquiry.</span></label>
<button class="mbtn go" type="submit">Book My Consultation</button></div>
<p class="fmsg" data-booking-status role="status" aria-live="polite"></p></form>
<p class="fnote">${c.area}, ${c.city}. Your details are used only to contact you about your enquiry.</p>`; };

export const body = (c) => {
  const maps = `https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(c.query)}`;
  return `<section class="hero"><img class="hbg" src="${UP}medifacial-hero-glowing-skin.webp" alt="Woman with clear, glowing skin in soft sunlight" width="1600" height="1068" fetchpriority="high" decoding="async">
<div class="wrap"><div class="htxt"><p class="place">${svg("pin")}Facelit, ${c.area}</p><h1>${c.city}’s <em>Doctor-Led Clinic for Glow,</em> Hydration &amp; Advanced Skin Treatments</h1>
<p class="intro">Experience instant glow with our premium HydraFacial, Hollywood Peel &amp; customized skin treatments. Doctor-led care at Facelit, ${c.area}, ${c.city}</p>${cta("Check Slot Availability This Week", "big")}</div></div></section>
<section class="wrap proof"><dl class="stats"><div><dt>Years Experience</dt><dd>10+</dd></div><div><dt>Happy Patients</dt><dd>5000+</dd></div><div><dt>Google Rating</dt><dd>${c.rating}★</dd></div></dl>
<ul class="checks"><li>Done with dull, tired skin from Kerala’s humidity, sun &amp; monsoon weather?</li><li>Searching “best medi facial in ${c.city}”? Meet the physician-led team at Facelit, ${c.area}</li><li>HydraFacial, medifacials, chemical peels, microneedling &amp; Pico laser, all under one roof</li></ul></section>
<div class="marq"><div class="track">${[0, 1].map((i) => `<div${i ? ' aria-hidden="true"' : ""}>${QUOTES.map(([q, n]) => `<span>“${q}” – ${n}</span>`).join("")}</div>`).join("")}</div></div>

<section class="sec tsec"><div class="wrap"><h2>Our treatments include</h2></div>
<ul class="slider treat" id="mf-treat" tabindex="0" aria-label="Treatments">${TREATMENTS.map(([t, i, h, k]) => `<li><button type="button" data-mf-open data-concern="${k}" data-treat="${t}"><img loading="lazy" decoding="async" src="${UP}medifacial-${i}.webp" alt="" width="640" height="${h}"><span>${t}<i>${svg("next")}</i></span></button></li>`).join("")}</ul>
<div class="tnav"><button type="button" class="tar" data-tgo="-1" aria-label="Previous treatments">${svg("prev")}</button><div class="tdots"></div><button type="button" class="tar" data-tgo="1" aria-label="Next treatments">${svg("next")}</button></div>
<p class="tcount" aria-live="polite"></p>
<p class="wrap mid">${cta("Book a Skin Consultation")}</p></section>

<section class="sec"><div class="wrap doc"><div class="dpic"><img loading="lazy" decoding="async" src="/wp-content/uploads/2026/07/devi.webp" alt="Dr. Devi KR, Facelit" width="1143" height="1376"></div>
<div><p class="kick">Meet your skin expert</p><h2>Dr. Devi KR</h2><ul class="cred"><li>MBBS</li><li>MD General Physician</li><li>Aesthetic &amp; Cosmetic Medicine</li></ul>
<p>At Facelit, we believe everyone deserves to look refreshed and confident. Our treatments are designed specifically for concerns like pigmentation, acne, dull skin, and under-eye issues — especially common in Kerala’s humid, sunny climate.</p>
<ul class="feat">${FEATURES.map(([i, t]) => `<li>${svg(i)}${t}</li>`).join("")}</ul>${cta("Speak to Our Skin Expert")}</div></div></section>

<section class="wrap"><div class="uniq"><img loading="lazy" decoding="async" src="${UP}dull-tanned-skin-indian-woman.webp" alt="Woman checking dull, tanned skin in a mirror" width="1200" height="904">
<div><h2>Your Skin Is Unique —<br><em>Your Medi-Facial Should Be Too.</em></h2><p>We analyze your unique skin concerns and craft a personalized treatment plan that addresses your specific needs.</p>
<div class="tags" role="group" aria-label="Your skin concerns">${TAGS.map(([t, k]) => `<button type="button" aria-pressed="false" data-tag="${k}">${t}</button>`).join("")}</div>
<button type="button" class="mbtn light" data-mf-open data-tags>Check Slot Availability This Week</button></div></div></section>

<section class="sec"><div class="wrap"><div class="shead"><div><h2>Happy Patients, Great Results!</h2><p>With a rating of ${c.rating} our commitment and patients satisfaction speaks for itself.</p></div>${nav("mf-rev", "review")}</div>
<div class="jump" data-jump="mf-rev" role="group" aria-label="Reviews by treatment">${REVIEWS.map((r, i) => `<button type="button" aria-pressed="${!i}">${r[1]}</button>`).join("")}</div></div>
<ul class="slider rev" id="mf-rev" tabindex="0" aria-label="Reviews">${REVIEWS.map(([n, t, x]) => `<li><p class="stars" role="img" aria-label="5 out of 5 stars">★★★★★</p><blockquote>“${x}”</blockquote><p class="who"><b>${n}</b>${t} · Google Review</p></li>`).join("")}</ul>
<div class="wrap"><p class="rnote">${c.slug === "trivandrum" ? "" : "These reviews are from patients of another Facelit clinic. "}<a href="${maps}" target="_blank" rel="noopener">See all ${c.reviews} Google reviews of our ${c.city} clinic</a></p><p class="mid">${cta("Get upto 20% off - Contact us Now")}</p></div></section>

<section class="sec tint"><div class="wrap"><div class="shead"><div><h2>Hear It From Our Doctors</h2><p>Tap play to watch, with sound, right here.</p></div>${nav("mf-reels", "video")}</div></div>
<div class="slider reels" id="mf-reels" tabindex="0" role="group" aria-label="Videos">${REELS.map((r, i) => `<div><iframe data-src="https://www.instagram.com/reel/${r}/embed/" title="Facelit reel ${i + 1}" allow="encrypted-media" allowfullscreen></iframe></div>`).join("")}</div></section>

<section class="sec"><div class="wrap vs" data-side="us"><div class="seg" role="group" aria-label="Compare"><button type="button" aria-pressed="false" data-side="them">Others</button><button type="button" aria-pressed="true" data-side="us">Facelit</button></div>
<div class="vgrid"><div class="them"><p class="badge">Others</p><h2>Why Conventional Skin Treatments Often Fall Short</h2><ul><li>Superficial approaches that treat symptoms, not the underlying cause.</li><li>One-size-fits-all protocols with no personalized skin assessment.</li><li>Temporary improvements and inconsistent results.</li><li>Products or treatments that may irritate sensitive skin without proper evaluation.</li></ul></div>
<div class="us"><p class="badge">Facelit Aesthetic &amp; Longevity Clinic</p><h2>Why Our Clinical Approach Delivers Lasting Change</h2><ul><li>Root-cause evaluation by trained Aesthetic &amp; Cosmetic Consultants.</li><li>Personalized treatment plans — never generic templates.</li><li>Combination of proven technologies: HydraFacial, lasers, chemical peels, microneedling, medi-facials.</li><li>Medical-grade machines &amp; high-potency actives for deeper, longer-lasting results.</li></ul></div></div>
<p class="vnote">All treatments are tailored for Indian skin types and delivered in a comfortable clinic environment with progress tracking after each session.</p><p class="mid">${cta("Talk to Us — We're Available Now")}</p></div></section>

<section class="sec tint"><div class="wrap"><div class="shead"><div><h2>Why Medical-Grade Medi-Facials?</h2><p>Experience the difference that clinical expertise and advanced technology make.</p></div></div>
<ul class="ben">${BENEFITS.map(([i, t, d]) => `<li>${svg(i)}<div><h3>${t}</h3><p>${d}</p></div></li>`).join("")}</ul><p class="mid">${cta("Speak to Our Skin Expert Now")}</p></div></section>

<section class="sec"><div class="wrap faq"><h2>Frequently Asked Questions</h2><div>${FAQ(c).map(([q, a], i) => `<details name="mf-faq"${i ? "" : " open"}><summary>${q}</summary><p>${a}</p></details>`).join("")}</div></div></section>

<section class="wrap" id="book"><div class="book"><div><h2>Book Your Skin Consultation</h2><p>Share your details and our team will call you to confirm your slot.</p>
<div class="visit"><p>${svg("pin")}<span><b>Facelit Aesthetic &amp; Longevity Clinic</b>${c.address}, Kerala<a href="${maps}" target="_blank" rel="noopener">Get directions</a></span></p>
<iframe class="map" title="Facelit ${c.city} on the map" referrerpolicy="no-referrer-when-downgrade" data-src="https://www.google.com/maps?q=${encodeURIComponent(c.query)}&amp;output=embed"></iframe></div></div>
<div class="fcard">${form(c, "lead")}</div></div></section>
<dialog id="mf-dlg" aria-labelledby="mf-dt"><button type="button" class="x" aria-label="Close">${svg("close")}</button><h2 id="mf-dt">Book Your Skin Consultation</h2><p class="dsub">Share your details and our team will call you to confirm your slot.</p>${form(c, "book")}</dialog>`;
};
