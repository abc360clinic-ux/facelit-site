// Builds /semaglutide/ (medicine guide). Usage (from facelit-site/): node scripts/glp1/semaglutide.mjs
import * as k from "../treatment-kit/kit.mjs";
import * as g from "./shared.mjs";
const { shell, head, img, list, accordion, warn, tick, arrow } = k;

const file = g.ensurePage("semaglutide");
const HERO = [g.IMG.consult[0], "Facelit doctor explaining semaglutide doses and side effects to a patient in Trivandrum"];

const forms = [
  ["Wegovy", "Weekly pen", "Weight management", "0.25 mg rising to 2.4 mg", "Made for weight loss in adults who meet the medical criteria.", 0],
  ["Ozempic", "Weekly pen", "Type 2 diabetes", "0.25 mg rising to 0.5, 1 or 2 mg", "The same medicine at diabetes doses. Weight loss is a side benefit.", 1],
  ["Rybelsus", "Daily tablet", "Type 2 diabetes", "3 mg rising to 7 or 14 mg", "Semaglutide by mouth, taken on an empty stomach every morning.", 1],
  ["Generic semaglutide", "Weekly injection", "Depends on the brand", "Follows the original doses", "Indian brands launched from March 2026. Some are approved for weight management.", 1],
];

// Dose schedules: [label, unit, steps[[when, dose, note]]]
const schedules = {
  wegovy: ["Wegovy (weight)", "mg weekly", [
    ["Weeks 1–4", 0.25, "A starter dose so your body gets used to the medicine. Appetite may begin to drop, but weight loss is small."],
    ["Weeks 5–8", 0.5, "Hunger usually quietens. Nausea is most likely in the first 2 to 3 days after each increase."],
    ["Weeks 9–12", 1, "Weight loss usually becomes noticeable. Keep meals small and protein-first."],
    ["Weeks 13–16", 1.7, "Close to the full dose. Some people stay here if they're losing well or side effects bother them."],
    ["Week 17 onwards", 2.4, "The usual maintenance dose for weight management, reviewed by your doctor."],
  ]],
  ozempic: ["Ozempic (diabetes)", "mg weekly", [
    ["Weeks 1–4", 0.25, "A starter dose to let your stomach adjust. It isn't meant to control sugar fully yet."],
    ["Week 5 onwards", 0.5, "The first treatment dose. Your doctor checks your sugar readings and HbA1c."],
    ["If more control is needed", 1, "Raised after at least 4 weeks on 0.5 mg if sugar needs more help."],
    ["If still needed", 2, "The highest dose, after at least 4 weeks on 1 mg."],
  ]],
  rybelsus: ["Rybelsus (tablet)", "mg daily", [
    ["First 30 days", 3, "A starter dose. Take it on waking with a small sip of water, then wait 30 minutes before food."],
    ["Day 31 onwards", 7, "The first treatment dose for type 2 diabetes."],
    ["If more control is needed", 14, "Raised after at least 30 days on 7 mg. Newer tablet strengths use different numbers, so follow your prescription."],
  ]],
};

const doseTool = `
<div class="sm-dose" data-dose>
 <div class="gl-pick" role="group" aria-label="Choose a medicine" style="margin-top:0">${Object.entries(schedules).map(([key, [label]], i) => `<button type="button" data-s="${key}" aria-pressed="${i === 0}">${label}</button>`).join("")}</div>
 ${Object.entries(schedules).map(([key, [, unit, steps]], i) => { const max = Math.max(...steps.map((s) => s[1])); return `<div class="sm-sched" data-sched="${key}"${i ? " hidden" : ""}>
 <div class="sm-bars" role="group" aria-label="Dose steps">${steps.map(([when, dose], j) => `<button type="button" data-step="${j}" aria-pressed="${j === 0}"><span class="sm-bar" style="height:${Math.max(14, (dose / max) * 100)}%"><b>${dose}</b></span><small>${when}</small></button>`).join("")}</div>
 <p class="sm-unit">Doses in ${unit}. Tap a step.</p>
 ${steps.map(([when, dose, note], j) => `<div class="sm-note" data-note="${j}"${j ? " hidden" : ""}><b>${when}: ${dose} ${unit}</b><p>${note}</p></div>`).join("")}
 </div>`; }).join("\n ")}
 <p class="cp-note">Usual schedules from the product information. Your doctor may go slower, or keep you on a lower dose that's working well. Never raise the dose on your own.</p>
</div>`;

const sites = `<svg class="sm-body" viewBox="0 0 160 260" aria-hidden="true"><g fill="#f3efe4" stroke="#3a4d39" stroke-width="2"><circle cx="80" cy="30" r="20"/><path d="M50 60h60l14 70-14 4-8-40v60l6 100H92l-12-80-12 80H52l6-100V94l-8 40-14-4z"/></g><g fill="#986a3e"><circle cx="70" cy="118" r="6"/><circle cx="90" cy="118" r="6"/><circle cx="66" cy="178" r="6"/><circle cx="94" cy="178" r="6"/><circle cx="117" cy="98" r="6"/><circle cx="43" cy="98" r="6"/></g></svg>`;

const faqs = [
  ["What is semaglutide?", "Semaglutide is a prescription medicine that copies GLP-1, a gut hormone that signals fullness and helps control blood sugar. It's sold as Wegovy (weekly, for weight management), Ozempic (weekly, for type 2 diabetes), Rybelsus (daily tablet, for type 2 diabetes) and, since 2026, several generic brands in India."],
  ["Is Ozempic the same as Wegovy?", "They contain the same medicine, semaglutide. Ozempic is approved for type 2 diabetes and goes up to 2 mg a week. Wegovy is approved for weight management and goes up to 2.4 mg a week. Your doctor decides which is right for you."],
  ["Is generic semaglutide as good as the original?", "Generic brands approved by India's drug regulator contain the same medicine and should work in the same way. Buy only the brand your doctor prescribes, from a licensed pharmacy, and check that it has been kept cold."],
  ["What dose of semaglutide is used for weight loss?", "Wegovy starts at 0.25 mg a week and usually rises every 4 weeks through 0.5, 1 and 1.7 mg to 2.4 mg a week. Some people do well on a lower dose and stay there."],
  ["What if I miss a dose?", "For weekly Wegovy, take the missed dose if your next dose is more than 2 days away; if it's less than 2 days away, skip it and carry on as normal. For Ozempic, you can take it within 5 days of the missed day. If you miss more than one dose, ask us before restarting, as you may need a lower dose."],
  ["Which day and time should I inject?", "Any time of day, with or without food, on the same day each week. You can change your injection day as long as your last dose was at least 2 days (48 hours) earlier."],
  ["Can I drink alcohol on semaglutide?", "Small amounts are usually fine, but alcohol can worsen nausea and, with some diabetes medicines, cause low sugar. Heavy drinking raises the risk of pancreatitis, so keep it low."],
  ["Does semaglutide cause hair loss?", "It doesn't directly, but any fast weight loss can trigger temporary hair shedding a few months in. Enough protein, iron and vitamins help, and it usually settles. Our hair team can support you."],
  ["Is semaglutide good for the heart and kidneys?", "In a large trial of people with heart disease and overweight, semaglutide lowered the risk of heart attack, stroke and heart-related death by about 20%. It has also shown kidney benefits in people with type 2 diabetes and kidney disease."],
  ["I have an operation coming up. What should I do?", "Tell your surgeon and anaesthetist that you take semaglutide. Because it slows stomach emptying, they may ask you to pause a dose or follow a liquid diet before the procedure."],
  ["How should I store semaglutide in Kerala's heat?", "Keep unopened pens in the fridge at 2 to 8°C, never in the freezer. Once in use, follow the leaflet, which usually allows a few weeks below 30°C. Kerala rooms often go above that, so the fridge is safer. Never leave pens in a parked car."],
];

const doseJs = `var dw=document.querySelector('[data-dose]');if(dw){dw.addEventListener('click',function(e){var s=e.target.closest('[data-s]'),st=e.target.closest('[data-step]');
if(s){dw.querySelectorAll('[data-s]').forEach(function(x){x.setAttribute('aria-pressed',x===s)});dw.querySelectorAll('[data-sched]').forEach(function(x){x.hidden=x.dataset.sched!==s.dataset.s})}
if(st){var sc=st.closest('[data-sched]');sc.querySelectorAll('[data-step]').forEach(function(x){x.setAttribute('aria-pressed',x===st)});sc.querySelectorAll('[data-note]').forEach(function(x){x.hidden=x.dataset.note!==st.dataset.step})}})}`;

const pageCss = `<style>
.sm-forms{display:grid;gap:.9rem;margin-top:1.5rem}@media(min-width:760px){.sm-forms{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(min-width:1100px){.sm-forms{grid-template-columns:repeat(4,minmax(0,1fr))}}
.sm-dose{margin-top:1.5rem;padding:1.1rem;border-radius:1.3rem;background:#fff;border:1px solid rgba(58,77,57,.14)}
@media(min-width:640px){.sm-dose{padding:1.5rem}}
.sm-bars{display:flex;gap:.5rem;align-items:flex-end;height:11rem;margin-top:1.25rem}
.sm-bars button{flex:1;min-width:0;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:stretch;gap:.4rem;padding:0;border:0;background:transparent;cursor:pointer;color:#2d3c2d}
.sm-bar{display:flex;align-items:flex-start;justify-content:center;border-radius:.6rem .6rem .25rem .25rem;background:#efe7da;transition:background-color .15s;padding-top:.35rem}
.sm-bar b{font:600 .85rem Onest,sans-serif;color:#7a5530}
.sm-bars button[aria-pressed=true] .sm-bar{background:linear-gradient(180deg,#3a4d39,#2d3c2d)}.sm-bars button[aria-pressed=true] .sm-bar b{color:#fdf7ef}
.sm-bars small{font-size:.68rem;line-height:1.2;color:#5c574f;text-align:center;min-height:2.5em}
.sm-unit{margin:.5rem 0 .75rem;font-size:.78rem;color:#986a3e}
.sm-note{padding:.9rem 1rem;border-radius:1rem;background:#f3efe4}.sm-note b{font:600 .95rem Onest,sans-serif;color:#2d3c2d}.sm-note p{margin:.3rem 0 0;font-size:.92rem;line-height:1.55;color:#2d3c2d}
.sm-inject{display:grid;gap:1.5rem;align-items:start;margin-top:1.5rem}@media(min-width:900px){.sm-inject{grid-template-columns:12rem minmax(0,1fr)}}
.sm-body{width:9rem;height:auto;margin:0 auto;display:block}
.sm-legend{display:flex;align-items:center;gap:.4rem;justify-content:center;margin-top:.5rem;font-size:.78rem;color:#5c574f}.sm-legend i{width:.7rem;height:.7rem;border-radius:50%;background:#986a3e}
.sm-steps{list-style:none;margin:0;padding:0;display:grid;gap:.6rem;counter-reset:s}
.sm-steps li{display:grid;grid-template-columns:2rem minmax(0,1fr);gap:.75rem;align-items:start;padding:.85rem 1rem;border-radius:1rem;background:#fff;border:1px solid rgba(58,77,57,.12);font-size:.92rem;line-height:1.55;color:#2d3c2d}
.sm-steps li::before{counter-increment:s;content:counter(s);display:grid;place-items:center;width:2rem;height:2rem;border-radius:50%;background:#3a4d39;color:#fdf7ef;font:600 .85rem Onest,sans-serif}
.sm-steps b{display:block}
@media(max-width:640px){.sm-bars{gap:.3rem;height:10rem}.sm-bars small{font-size:.6rem}}
</style>`;

const sections = [
  k.hero({
    tags: ["Medicine guide", "Prescription only", "Semaglutide"], h1: "Semaglutide in Trivandrum: Wegovy, Ozempic &amp; Rybelsus Explained",
    img: HERO, pos: "65% 40%",
    intro: "Confused by Wegovy, Ozempic, Rybelsus and the new generic brands? They're all semaglutide. This guide explains which is which, how the dose goes up, how to inject and store it in Kerala's heat, and how to handle side effects, written by the team that prescribes and monitors it at Facelit.",
    facts: [["Weekly", "Pen injection"], ["0.25 mg", "Usual starting dose"], ["4 weeks", "Between dose steps"], ["Rx only", "Doctor prescribed"]],
    cta2: ["#doses", "See the dose steps"],
  }),
  shell("", k.jump([["names", "One medicine, many names"], ["doses", "Dose steps"], ["inject", "How to inject"], ["side-effects", "Side effects"], ["cautions", "Cautions"], ["genuine", "Genuine or fake?"], ["faq", "FAQs"]]), "p-0 bg-transparent border-0"),

  shell("names", `${head("One medicine, many names", "What Is Semaglutide?", "Semaglutide copies GLP-1, the gut hormone that tells your brain you're full and keeps blood sugar steady. It comes in four forms in India.")}
 <div class="sm-forms">${forms.map(([n, form, appr, dose, note, alt]) => `<article class="gl-card"><span class="gl-badge${alt ? " gl-badge--alt" : ""}">${appr}</span><h3 class="font-serif">${n}</h3><p>${note}</p><dl><div><dt>Form</dt><dd>${form}</dd></div><div><dt>Doses</dt><dd>${dose}</dd></div></dl></article>`).join("")}</div>
 <p class="cp-note" style="margin-top:1rem">A higher-dose semaglutide tablet for weight loss is approved in the US, UK and EU, but not yet in India. Using Ozempic or Rybelsus for weight loss without diabetes is a decision for your doctor.</p>
 ${g.rxNote}`),

  shell("doses", `${head("Dose steps", "How the Semaglutide Dose Goes Up", "Semaglutide starts low and rises in steps, so your stomach can adjust. Pick a medicine and tap each step to see what usually happens.")}${doseTool}`),

  shell("inject", `${head("How to use it", "Injecting Semaglutide, Step by Step", "We'll show you in the clinic on your first visit. Keep this page handy for the weeks after.")}
 <div class="sm-inject">
 <div>${sites}<p class="sm-legend"><i></i>Injection sites: tummy, front of thighs, back of upper arms</p></div>
 <ol class="sm-steps">
 <li><span><b>Check the pen.</b>Right medicine, right dose, in date, and the liquid is clear and colourless.</span></li>
 <li><span><b>Pick a site.</b>Your tummy (at least 5 cm from the belly button), the front of a thigh or the back of an upper arm. Use a different spot each week.</span></li>
 <li><span><b>Inject and hold.</b>Press the pen against clean skin and hold it for as long as your pen's leaflet says before lifting it away.</span></li>
 <li><span><b>Same day each week.</b>Any time of day, with or without food. Set a phone reminder.</span></li>
 <li><span><b>Store it cold.</b>Unopened pens in the fridge (2 to 8°C), never frozen. Kerala rooms often pass 30°C, so the fridge is safer for pens in use too. Never leave a pen in a parked car.</span></li>
 </ol>
 </div>
 <div class="cp-two" style="margin-top:1.5rem">
 <div class="cp-card"><h3 class="font-serif">Missed a weekly dose?</h3>${list(["<b>Wegovy:</b> next dose more than 2 days away? Take it now. Less than 2 days? Skip it.", "<b>Ozempic:</b> take it within 5 days of the missed day, otherwise skip it.", "Missed 2 or more weeks? Call us before restarting, as you may need a lower dose."])}</div>
 <div class="cp-card"><h3 class="font-serif">Taking Rybelsus tablets?</h3>${list(["Take it first thing on waking, on an empty stomach.", "Swallow it whole with no more than half a glass (120 ml) of plain water.", "Wait at least 30 minutes before eating, drinking or taking other tablets."])}</div>
 </div>`),

  shell("side-effects", `
 <div class="cp-split cp-split--top">
 <div>
 ${head("Side effects", "Common Side Effects and What Helps", "Most are mild, happen after a dose increase and settle within days to weeks.")}
 <div class="cp-faq cp-faq--compact">${accordion([
   ["Nausea", "Eat slowly, stop at the first sign of fullness, and keep the first few days after a dose increase light. Plain rice, curd, idli and fruit are easier than fried or very spicy food."],
   ["Vomiting or diarrhoea", "Sip water, tender coconut water or ORS. If it lasts more than a day or you can't keep fluids down, call us."],
   ["Constipation", "More water, vegetables, fruit and a daily walk. We can suggest a gentle remedy if needed."],
   ["Acidity, burping or reflux", "Smaller dinners, no lying down for 2 to 3 hours after eating, and less tea, coffee and fried food."],
   ["Feeling tired or dizzy", "Often from eating or drinking too little. Every meal needs protein, and aim for about 2 to 2.5 litres of fluid a day unless told otherwise."],
   ["Injection site redness", "Mild and short-lived. Rotating sites each week helps."],
 ])}</div>
 </div>
 <div class="cp-split-sep">${head("Get help straight away", "Warning Signs", "")}
 <div class="cp-card">${list(["Severe tummy pain, especially spreading to the back (possible pancreatitis)", "Pain under the right ribs, fever or yellow eyes (possible gallstones)", "Vomiting that won't stop, or very little urine", "A lump in the neck, trouble swallowing or a hoarse voice that won't go", "Rash, swelling of the face or trouble breathing", "Sudden changes in vision, if you have diabetes"], warn)}</div>
 <p class="cp-note">These are rare, and they're the reason semaglutide should always be prescribed and monitored by a doctor.</p>
 </div>
 </div>`),

  shell("cautions", `${head("Before you start", "Who Shouldn't Take Semaglutide, and Who Needs Extra Care", "")}
 <div class="cp-two" style="margin-top:1.5rem">
 <div class="cp-card"><h3 class="font-serif">Not suitable if you</h3>${list(["Are pregnant or breastfeeding", "Are planning a pregnancy in the next 2 months (stop at least 2 months before trying)", "Or a close family member have had medullary thyroid cancer or MEN2", "Have had pancreatitis", "Are allergic to semaglutide"], warn)}</div>
 <div class="cp-card"><h3 class="font-serif">Tell your doctor if you</h3>${list(["Take insulin or sulfonylureas, as your dose may need lowering", "Have diabetic eye disease, as fast sugar changes need eye checks", "Have kidney disease, gallstones or severe stomach problems", "Take thyroxine with Rybelsus, as levels may need checking", "Have an operation or endoscopy coming up", "Have ever had an eating disorder or depression"], warn)}</div>
 </div>`),

  shell("genuine", `
 <div class="cp-split cp-split--top">
 <div>
 ${head("Stay safe", "How to Make Sure Your Semaglutide Is Genuine", "Demand rose sharply once generics arrived in 2026, and so did unlicensed sellers. Fake or badly stored pens can contain the wrong dose or nothing at all.")}
 ${list(["Use it only with a doctor's prescription, after a proper assessment", "Buy from a licensed pharmacy that gives a bill with the batch number", "Check the seal, batch number and expiry date on every pack", "Make sure it's cold when you collect it", "Never share pens, even with family"])}
 </div>
 <div class="cp-split-sep">
 <div class="cp-card"><h3 class="font-serif">Red flags</h3>${list(["Sold online or on social media without a prescription", "\"Semaglutide\" drops, sprays, patches or capsules", "Unlabelled vials, or loose pens without a box", "Prices far below every pharmacy", "Shipped at room temperature"], warn)}</div>
 </div>
 </div>`),

  shell("", `
 <div class="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
 <div>
 <p class="cp-eyebrow">At Facelit</p>
 <h2 class="cp-h2 font-serif">Semaglutide, Prescribed and Monitored</h2>
 ${g.doctorCard("Dr. Devi KR prescribes and reviews semaglutide at our clinics in Trivandrum, Karunagappally and Guruvayur.")}
 </div>
 <div>
 ${list(["A full assessment and blood tests before any prescription", "The right form and dose for your health, goals and budget", "Pen training on your first visit", "Reviews about every 4 weeks while the dose rises", "Nutrition, muscle protection and a plan for coming off"])}
 <div class="mt-6 flex flex-wrap gap-3"><a class="cp-fbtn" href="/semaglutide-weight-loss/">See our semaglutide weight loss programme ${arrow}</a></div>
 </div>
 </div>`),

  shell("faq", `${head("Questions", "Semaglutide FAQs", "")}
 <div class="cp-faq" data-faq>${accordion(faqs, false, 6)}</div>
 <div class="cp-center"><button type="button" class="cp-showmore" data-faqmore aria-expanded="false">More questions</button></div>`),

  shell("", `${head("Read next", "More on Semaglutide and GLP-1", "")}${g.related(["semawl", "glp", "inj", "mwm", "nut", "bca"])}`),

  k.cta("Have questions about semaglutide?", "Book a doctor consultation. We'll check whether it's safe for you, explain Wegovy, Ozempic, Rybelsus and generic options, and give you the full plan and cost before you decide."),
];

sections[2] = sections[2].replace("</section>", `${g.css}${pageCss}</section>`);
sections[sections.length - 3] = sections[sections.length - 3].replace("</section>", `<script>(function(){${doseJs}})();</script></section>`);

k.writePage(file, sections, {
  title: "Semaglutide Guide: Wegovy, Ozempic & Rybelsus | Facelit",
  desc: "Semaglutide explained by Facelit doctors in Trivandrum: Wegovy vs Ozempic vs Rybelsus, generic brands, dose steps, injecting, storage, side effects and safety.",
  image: "https://facelit.in" + HERO[0],
  faqs,
  crumbs: [["Home", "https://facelit.in/"], ["Weight management", "https://facelit.in/obesity-and-weight-management/"], ["Weight Loss Injections", "https://facelit.in/weight-loss-injections/"], ["Semaglutide", "https://facelit.in/semaglutide/"]],
});
g.addJsonLd(file, [{ "@type": "Drug", name: "Semaglutide", nonProprietaryName: "semaglutide", url: "https://facelit.in/semaglutide/",
  drugClass: { "@type": "DrugClass", name: "GLP-1 receptor agonist" }, prescriptionStatus: "https://schema.org/PrescriptionOnly",
  administrationRoute: "Subcutaneous injection (weekly) or oral tablet (daily)", proprietaryName: ["Wegovy", "Ozempic", "Rybelsus"],
  description: "A GLP-1 receptor agonist used for chronic weight management (Wegovy and some generic brands) and type 2 diabetes (Ozempic, Rybelsus)." }]);
