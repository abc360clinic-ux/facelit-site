const UP = "/wp-content/uploads/2026/12/";
const ic = {
  steth: '<path d="M6 3v5a4 4 0 008 0V3M10 12v3a5 5 0 0010 0v-2"/><circle cx="20" cy="11" r="2"/>',
  tube: '<path d="M9 3h6M10 3v14a2 2 0 004 0V3M10 11h4"/>',
  bowl: '<path d="M3 11h18a9 9 0 01-6 8.5V21H9v-1.5A9 9 0 013 11zM8 11c0-4 2-6 5-7 0 3 0 5-2 7M15 11c0-2 1-3 3-4 0 2 0 3-1 4"/>',
  chart: '<path d="M4 4v16h16M8 15l4-5 3 3 5-7"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  cal: '<rect x="4" y="5" width="16" height="16" rx="3"/><path d="M4 10h16M8 3v4M16 3v4M9 15l2 2 4-4"/>',
  pen: '<path d="M14 4l6 6M17 7l-9 9-4 4-1-1 4-4 9-9M10 12l2 2M13 9l2 2"/>',
  scale: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8 10a5 5 0 018 0zM12 10l1-3"/>',
  phone: '<path d="M5 3h4l2 5-3 2a12 12 0 006 6l2-3 5 2v4a2 2 0 01-2 2C10 21 3 14 3 5a2 2 0 012-2z"/>',
  shield: '<path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
  heart: '<path d="M12 20s-8-4.8-8-10.5A4.5 4.5 0 0112 7a4.5 4.5 0 018 2.5C20 15.2 12 20 12 20z"/>',
  pin: '<path d="M12 21s7-6.5 7-12a7 7 0 00-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  prev: '<path d="M15 5l-7 7 7 7"/>', next: '<path d="M9 5l7 7-7 7"/>', close: '<path d="M6 6l12 12M18 6L6 18"/>',
};
const svg = (n) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ic[n]}</svg>`;
const GOALS = ["Lose weight", "Manage a condition (diabetes, PCOS, thyroid)", "Improve overall metabolic health", "Maintain my results"];
const TARGETS = ["Under 5 kg", "5–15 kg", "15–30 kg", "More than 30 kg", "Not sure"];
// c.scan: the body composition analyser is listed only for the Trivandrum clinic, so only that page promises the scan
const CARE = [["steth", "Consult", "Your health history"], ["tube", "Blood tests", "Know your numbers"], ["bowl", "Your plan", "Treatment and food"], ["chart", "Follow-ups", "Track and adjust"]];
const WHY = (scan) => [["steth", "Checked first", "Consultation and tests before anything is prescribed."], ["target", "Your plan, not a template", "Treatment and food plan built around your body and goals."], ["cal", "Reviewed regularly", "Follow-ups to adjust as your body responds."], ["chart", "Tracked properly", `Follow-up reviews ${scan ? "and body scans " : ""}show your real progress.`]];
const PROG = (scan) => [["steth", "Doctor consultation", "A detailed history and health check before anything is prescribed."], ["tube", "Blood tests", "Relevant tests to understand your metabolic health and check that treatment is right for you."], ["pen", "Doctor-prescribed GLP-1 medication", "Only if it suits you. The dose and duration are decided and managed by your doctor."], ["bowl", "Nutrition plan", "A practical plan built around Kerala meals: rice, appam, puttu, fish curry, sadya and tea-time snacks."], ...(scan ? [["scale", "Body composition scan", "Tracks fat and muscle, not just the number on the scale."]] : []), ["chart", "Follow-up reviews", "Regular check-ins to track your progress and adjust your plan."]];
const BENEFITS = (tvm) => [["dress-with-confidence", "Dress With Confidence", "Sarees, outfits and everyday wear that feel right on you.", "Confident woman smiling softly"], ["move-comfortably", "Move Comfortably", `Stairs, ${tvm ? "Kovalam" : "evening"} walks and long days with steadier energy.`, "Woman smiling as she walks up the stairs at home"], ["enjoy-every-photo", "Enjoy Every Photo", "Be in the picture at weddings and family gatherings, without hesitation.", "Family smiling together while a relative takes their photo"], ["there-for-family", "Be There for Family", "More energy for your family, festivals and Onam sadyas.", "Mother laughing while her daughter rides on her back"], ["look-after-health", "Look After Your Health", "Your doctor tracks markers such as sugar, BP and cholesterol, so progress is more than the scale.", "Smiling mother giving a thumbs up while her daughter hugs her"]];
const STEPS = (scan) => [["Book &amp; Test", "Tell us your goal. We confirm a slot, then the doctor consults and orders the relevant tests."], ["Get Your Plan", "Treatment, Kerala-friendly food and activity, all in one personalised plan."], ["Stay Supervised", "Regular doctor reviews and adjustments as your body responds."], ["Track Progress", `Follow-up reviews ${scan ? "and body composition scans " : ""}show how you are really doing.`]];
const FEATURES = [["shield", "Medically Supervised"], ["steth", "Doctor-Led Plan"], ["heart", "Personalised Care"], ["chart", "Progress Tracking"]];
const FAQ = (c) => [
  ["Am I suitable for GLP-1 treatment?", "That is decided by the doctor after a consultation and relevant tests. It is not suitable for everyone, and your doctor will tell you honestly if another approach is better for you."],
  ["Are there side effects?", "Some people experience effects such as nausea or digestive discomfort. Your doctor will explain these before you start and guide you on managing them."],
  ["How much does it cost?", "The cost depends on your plan. You will get clear pricing at your consultation, before you decide on anything."],
  ["How soon will I see results?", "This varies from person to person. Your doctor will explain what to realistically expect for your body and goals."],
  ["Will I need to stay on it forever?", "Your doctor will discuss how long treatment is likely to last for you and what happens after, so you know the plan before you start."],
  ["What is GLP-1 therapy?", "GLP-1 medicines are prescription medicines that act on appetite and blood sugar regulation. They can help with weight loss when prescribed to the right person and used under medical supervision."],
  ["Will the plan work with Kerala food?", "Yes. Your nutrition plan is built around what you actually eat, such as rice, fish, coconut-based curries and festival meals, rather than a generic diet chart."],
  ["Who supervises my treatment?", "Your plan, dosing and follow-ups are managed by a doctor and adjusted based on how your body responds."],
  ["How do I get started?", `Tap <button type="button" class="tl" data-mf-open>Book My Consultation</button>, or <button type="button" class="tl" data-fx-open="whatsapp">WhatsApp us</button> or call <a href="tel:${c.tel}" data-fx-track="call" data-fx-loc="${c.loc}">${c.phone}</a>. We are at ${c.address}${c.slug === "trivandrum" ? ", close to Pattom, Vellayambalam and Kesavadasapuram" : ""}.`],
];
const cta = (t, cls = "") => `<button type="button" class="mbtn ${cls}" data-mf-open>${t}</button>`;
const nav = (id, what) => `<div class="arrows"><button type="button" data-slide="${id}" data-dir="-1" aria-label="Previous ${what}">${svg("prev")}</button><button type="button" data-slide="${id}" data-dir="1" aria-label="Next ${what}">${svg("next")}</button></div>`;
const form = (c, kind) => { const id = `${kind}-glp1-${c.slug}`; return `<form class="lead" id="${id}" name="${id}" data-booking-form data-booking-variant="appointment" data-booking-source="${id}" novalidate>
<input type="hidden" name="treatment" value="GLP-1 weight loss"><input type="hidden" name="location" value="${c.loc}">
<div class="prog" aria-hidden="true"><i></i><i></i></div>
<fieldset class="s1"><legend>Your main goal</legend><div class="opts">${GOALS.map((t) => `<label class="opt"><input type="radio" name="regarding" value="${t}"><span>${t}</span></label>`).join("")}</div>
<button class="mbtn go" type="button" data-next>Continue</button></fieldset>
<div class="s2"><button class="picked" type="button" data-back><span></span><b>Change</b></button>
<label>Your name<input name="name" type="text" autocomplete="name" maxlength="80" placeholder="Full name" required></label>
<label>Mobile number<input name="phone" type="tel" inputmode="tel" autocomplete="tel" maxlength="18" placeholder="10-digit mobile number" required></label>
${kind === "lead" ? `<label>Weight you want to lose <small>(optional)</small><select name="target"><option value="">Select</option>${TARGETS.map((t) => `<option>${t}</option>`).join("")}</select></label>
<label>Area or pincode <small>(optional)</small><input name="area" type="text" maxlength="60" autocomplete="postal-code"></label>` : ""}
<label class="chk"><input type="checkbox" name="consent" value="yes" required><span>I agree to be contacted by Facelit about my enquiry.</span></label>
<button class="mbtn go" type="submit">Request My Callback</button></div>
<p class="fmsg" data-booking-status role="status" aria-live="polite"></p></form>
<p class="fnote">${c.area}, ${c.city}. Your details are used only to contact you about your enquiry.</p>`; };

export const body = (c) => {
  const tvm = c.slug === "trivandrum", scan = tvm, maps = `https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(c.query)}`;
  return `<section class="hero"><img class="hbg" src="${UP}glp1-hero-doctor-led-weight-loss.webp" alt="Smiling woman in activewear holding a bottle of lemon water" width="1600" height="1067" fetchpriority="high" decoding="async">
<div class="wrap"><div class="htxt"><p class="place">${svg("pin")}Doctor-led weight loss · ${c.area}, ${c.city}</p><h1><span class="nb">GLP-1</span> Weight Loss Treatment <em>in ${c.city}</em></h1>
<p class="intro">Doctor-supervised GLP-1 therapy, backed by blood tests, a nutrition plan built around Kerala food and regular follow-ups at our ${tvm ? "Kowdiar" : c.city} clinic.</p>${cta("Check If GLP-1 Is Right for Me", "big")}</div></div></section>
<section class="wrap proof"><dl class="stats"><div><dt>Years of experience</dt><dd>10+</dd></div><div><dt>Happy patients</dt><dd>5000+</dd></div><div><dt>Google rating</dt><dd>${c.rating}★</dd></div></dl>
<p class="disc">GLP-1 medicines are prescription-only and suitable only after a doctor’s assessment. Results vary based on metabolism, adherence and lifestyle.</p></section>

<section class="sec"><div class="wrap"><h2>A doctor at every step</h2><ol class="care">${CARE.map(([i, t, d]) => `<li><i>${svg(i)}</i><div><b>${t}</b><span>${d}</span></div></li>`).join("")}</ol>
<p class="small">Results vary from person to person.</p><p class="left">${cta("See My Plan")}</p></div></section>

<section class="sec tint"><div class="wrap why"><div><p class="kick">Why a doctor matters</p><h2>Weight loss that starts with your health, not a dose</h2><p class="sub">GLP-1 is a prescription medicine. It works best when a doctor decides if it suits you, and stays with you afterwards.</p>
<img loading="lazy" decoding="async" src="/wp-content/uploads/2026/08/about-hero.webp" alt="Doctor talking with a patient at a consultation table" width="1151" height="768"></div>
<div><ul class="ben">${WHY(scan).map(([i, t, d]) => `<li>${svg(i)}<div><h3>${t}</h3><p>${d}</p></div></li>`).join("")}</ul>
<p class="small">Results may vary from person to person. Consultation with a healthcare professional is recommended.</p>${cta("Talk to a Doctor About My Plan", "wide")}</div></div></section>

<section class="sec"><div class="wrap"><div class="shead"><div><h2>Know your starting point</h2><p>Check your BMI in 10 seconds, then let our doctor explain what it means for you.</p></div></div>
<div class="bmi"><div class="bin"><div class="seg2" role="group" aria-label="Height unit"><button type="button" data-u="ft" aria-pressed="true">Feet</button><button type="button" data-u="cm" aria-pressed="false">Cm</button></div>
<label for="bmi-w">Weight<output id="bmi-wo" for="bmi-w">59 kg</output></label><input id="bmi-w" type="range" min="35" max="180" value="59">
<label for="bmi-h">Height<output id="bmi-ho" for="bmi-h">5′4″</output></label><input id="bmi-h" type="range" min="130" max="210" value="163">
<p>BMI is a general guide, not a diagnosis. Your doctor will assess you in person. Results vary between individuals.</p></div>
<div class="bout"><div class="bres"><p><b id="bmi-v">22.2</b> BMI</p><span id="bmi-c">Healthy range</span></div>
<div class="bar"><i id="bmi-p"></i></div><div class="ticks" aria-hidden="true"><span style="left:0">14</span><span style="left:17.3%">18.5</span><span style="left:34.6%">23</span><span style="left:51.9%">27.5</span><span style="left:100%">40</span></div>
<p id="bmi-m" role="status">You’re in the usual range. A doctor can help with energy, metabolism and staying healthy.</p><p class="cut">Ranges use the BMI cut-offs for Asian and Indian adults.</p>${cta("Discuss My BMI With a Doctor", "light wide")}</div></div></div></section>

<section class="sec tint"><div class="wrap"><div class="shead"><div><h2>What’s included in your Facelit <span class="nb">GLP-1</span> programme</h2><p>Everything in one place, under one doctor.</p></div></div>
<div class="pgrid"><div class="pcard"><h3>Included in your programme</h3><ul>${PROG(scan).map(([i, t, d]) => `<li><i>${svg(i)}</i><div><b>${t}</b><span>${d}</span></div></li>`).join("")}</ul></div>
<div class="addon"><img loading="lazy" decoding="async" src="${UP}medifacial-hero-glowing-skin.webp" alt="Woman with glowing skin in soft sunlight" width="1600" height="1068"><div><p class="badge">Optional add-on</p><h3>Skin &amp; body treatments</h3><p>Want your skin and body to look their best as you lose weight? Ask about Facelit’s skin and body treatments at your consultation.</p></div></div></div>
<p class="vnote">Pricing is shared at your consultation, before you commit to anything.</p><p class="mid">${cta("Get My Personalised Plan")}</p></div></section>

<section class="sec"><div class="wrap"><div class="shead"><div><p class="kick">What you are working towards</p><h2>The everyday things that get easier</h2></div>${nav("mf-ben", "benefits")}</div></div>
<ul class="slider life" id="mf-ben" tabindex="0" aria-label="Benefits">${BENEFITS(tvm).map(([i, t, d, alt]) => `<li><img loading="lazy" decoding="async" src="${UP}glp1-${i}.webp" alt="${alt}" width="640" height="640"><h3>${t}</h3><p>${d}</p></li>`).join("")}</ul>
<p class="wrap mid">${cta("Start My Journey")}</p></section>

<section class="wrap"><div class="talk"><h2>Your first step is a conversation</h2><p>Tell us your goal. A Facelit doctor’s team will explain whether GLP-1 suits you, what to expect and what it costs, with no pressure to start.</p>
<div><button type="button" class="mbtn light" data-mf-open>Book My Consultation</button><button type="button" class="mbtn line" data-fx-open="whatsapp">WhatsApp Us</button></div></div></section>

<section class="sec"><div class="wrap"><h2>How it works in 4 simple steps</h2><ol class="steps">${STEPS(scan).map(([t, d]) => `<li><h3>${t}</h3><p>${d}</p></li>`).join("")}</ol><p class="left">${cta("Book My Consultation")}</p></div></section>

<section class="sec tint"><div class="wrap doc"><div class="dpic"><img loading="lazy" decoding="async" src="/wp-content/uploads/2026/07/devi.webp" alt="Dr. Devi KR, Facelit" width="1143" height="1376"></div>
<div><p class="kick">Meet your doctor</p><h2>Dr. Devi KR</h2><p class="role">MBBS, MD · Consultant Physician Specialist in Longevity, Obesity &amp; Aesthetic Management</p>
<p>Weight is shaped by metabolism, hormones, sleep, stress and lifestyle, not just willpower. Kerala’s rice-based meals, festival feasting, humid weather that discourages outdoor exercise and long desk hours all play a part. At Facelit, ${tvm ? "Kowdiar" : c.city}, your doctor looks at the full picture before recommending a plan, and stays involved at every review.</p>
<ul class="feat">${FEATURES.map(([i, t]) => `<li>${svg(i)}${t}</li>`).join("")}</ul>${cta("Book With Dr. Devi")}</div></div></section>

<section class="sec"><div class="wrap faq"><div><h2><span class="nb">GLP-1</span> treatment: your questions answered</h2></div><div>${FAQ(c).map(([q, a], i) => `<details name="mf-faq"${i ? "" : " open"}><summary>${q}</summary><p>${a}</p></details>`).join("")}
<p class="still">Still unsure? Ask a doctor, no obligation.</p>${cta("Ask a Doctor Now", "wide")}</div></div></section>

<section class="wrap" id="book"><div class="book"><div><h2>Book Your Consultation</h2><p>Share your details and we will call you to confirm your slot.</p>
<div class="visit"><p class="about">At Facelit Aesthetic &amp; Longevity Clinic, our doctors look at the whole picture, not just the symptoms. Through consultation, tests and personalised nutrition and lifestyle guidance, we help you reach and keep a healthier weight.</p>
<p>${svg("pin")}<span><b>Visit Our Clinic</b>Facelit, ${c.address}, Kerala<a href="${maps}" target="_blank" rel="noopener">Get directions</a></span></p>
<iframe class="map" title="Facelit ${c.city} on the map" referrerpolicy="no-referrer-when-downgrade" data-src="https://www.google.com/maps?q=${encodeURIComponent(c.query)}&amp;output=embed"></iframe></div></div>
<div class="fcard">${form(c, "lead")}</div></div></section>
<dialog id="mf-dlg" aria-labelledby="mf-dt"><button type="button" class="x" aria-label="Close">${svg("close")}</button><h2 id="mf-dt">Check if <span class="nb">GLP-1</span> is right for you</h2><p class="dsub">Share a few details and our team will call you to confirm your consultation slot.</p>${form(c, "book")}</dialog>`;
};
