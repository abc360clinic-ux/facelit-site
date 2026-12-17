// Builds /glp-1-weight-loss/. Usage (from facelit-site/): node scripts/glp1/glp1.mjs
import * as k from "../treatment-kit/kit.mjs";
import * as g from "./shared.mjs";
const { shell, head, img, list, accordion, warn, arrow } = k;

const file = g.ensurePage("glp-1-weight-loss");
const HERO = [g.IMG.fit[0], "Healthy, smiling Indian woman after GLP-1 weight loss treatment at Facelit"];

// "What's getting in the way?" picker: [id, label, title, why, how GLP-1 helps, what we add, link]
const problems = [
  ["hunger", "Always hungry", "Hunger That Never Switches Off", "Some people feel hungry soon after eating, think about food all day and find it hard to stop once they start. Doctors call this \"food noise\", and it comes from hormones and brain signals.", "GLP-1 medicines act on the appetite centre in the brain. Most people notice they feel full sooner, crave less and stop thinking about food so much, often within the first few weeks.", "Protein-first meals and regular eating times, so a smaller appetite still gives your body what it needs.", ["/nutrition-counselling/", "Nutrition counselling"]],
  ["regain", "Weight keeps coming back", "Lost It, Then Regained It", "When you lose weight, hunger hormones rise and your body burns slightly less energy, which pushes the weight back up. It's the reason so many diets work for a few months and then stall.", "GLP-1 medicines counter that rebound hunger, which makes a lower weight easier to hold while new habits settle in.", "A plan for life after the medicine, with coaching, body composition checks and a slow taper when it's time to stop.", ["/lifestyle-coaching/", "Lifestyle coaching"]],
  ["pcos", "PCOS", "PCOS and Stubborn Weight", "Insulin resistance in PCOS makes weight easy to gain, especially around the middle, and hard to lose with diet alone.", "GLP-1 medicines improve how the body handles sugar and reduce appetite. Losing even 5 to 10% of body weight often helps cycles, skin and energy.", "Hormone tests, reliable contraception (these medicines are not for pregnancy) and a PCOS-friendly meal plan.", ["/medical-weight-management/", "Medical weight management"]],
  ["sugar", "Diabetes or prediabetes", "High Sugar and Weight Together", "Extra weight, especially belly fat, makes insulin work less well, which raises blood sugar, which in turn makes weight harder to lose.", "GLP-1 medicines lower blood sugar and weight at the same time. Some, like Ozempic and Rybelsus, are approved specifically for type 2 diabetes.", "Close sugar monitoring and changes to your other diabetes medicines, so your sugar doesn't drop too low.", ["/semaglutide/", "Semaglutide medicine guide"]],
  ["liver", "Fatty liver, BP or cholesterol", "Fatty Liver, Blood Pressure and Cholesterol", "These usually rise together with weight, particularly visceral fat stored around the organs.", "Weight loss of around 10% often improves fatty liver, blood pressure and cholesterol. In a large trial, semaglutide also lowered the risk of heart attack and stroke in people with heart disease.", "Baseline liver, lipid and sugar tests, repeated at 3 to 6 months so you can see the change.", ["/body-composition-analysis/", "Body composition analysis"]],
  ["joints", "Knee pain or snoring", "Knee Pain, Snoring and Low Energy", "Every extra kilo adds load on the knees with each step, and fat around the neck can narrow the airway at night.", "Steady weight loss with GLP-1 treatment takes load off the joints and often improves snoring, sleep and daytime energy.", "Low-impact activity that's kind to your knees, and a sleep review if you snore heavily.", ["/lifestyle-coaching/", "Lifestyle coaching"]],
];

const options = [
  ["Semaglutide injection", "Wegovy, generic semaglutide", "Weekly pen", "Weight management", "About 15% (STEP-1)", "Most adults starting GLP-1 treatment for weight", "Approved for weight in India"],
  ["Tirzepatide", "Mounjaro", "Weekly pen", "Weight management and type 2 diabetes", "About 21% on the top dose (SURMOUNT-1)", "When more weight loss is needed, or semaglutide hasn't worked well enough", "Acts on GLP-1 and GIP"],
  ["Ozempic", "Semaglutide", "Weekly pen", "Type 2 diabetes", "Lower doses than Wegovy", "Type 2 diabetes with extra weight", "Diabetes medicine"],
  ["Rybelsus", "Oral semaglutide", "Daily tablet", "Type 2 diabetes", "Smaller weight loss", "Type 2 diabetes when injections aren't wanted", "Diabetes medicine"],
];

const faqs = [
  ["What is GLP-1?", "GLP-1 (glucagon-like peptide-1) is a hormone your gut releases after you eat. It tells your brain you've had enough, slows how fast your stomach empties and helps control blood sugar. GLP-1 medicines copy this hormone, but last much longer in the body."],
  ["Is GLP-1 the same as semaglutide?", "Not quite. GLP-1 is the hormone, and \"GLP-1 medicines\" is the group. Semaglutide (Wegovy, Ozempic, Rybelsus and generic brands) is one GLP-1 medicine. Tirzepatide (Mounjaro) acts on GLP-1 and a second hormone, GIP."],
  ["Do I need to be diabetic to take a GLP-1 medicine?", "No. Wegovy, Mounjaro and some generic semaglutide brands are approved in India for weight management in people without diabetes, if they meet the medical criteria. Ozempic and Rybelsus are approved for type 2 diabetes."],
  ["How much weight can I lose on a GLP-1 medicine?", "In large trials, people lost about 15% of their body weight on average with semaglutide and about 21% with the highest dose of tirzepatide, over roughly 16 to 18 months, alongside diet and activity. Some people lose more and some less."],
  ["How fast does GLP-1 treatment work?", "Appetite often drops within the first few weeks. Weight loss is gentle at first, because the dose is raised slowly every 4 weeks, then picks up over the following months."],
  ["Are GLP-1 medicines safe?", "For suitable adults under medical supervision, yes. Nausea and other stomach side effects are common at first and usually settle. Rare but serious problems include pancreatitis and gallbladder disease, which is why we check your health first and review you regularly."],
  ["Do GLP-1 supplements or \"natural GLP-1\" products work?", "No supplement, tea or patch works like a prescription GLP-1 medicine. Fibre and protein help you feel full, but products sold as \"natural GLP-1\" or \"GLP-1 boosters\" are not the same thing."],
  ["What happens when I stop?", "Appetite comes back, and many people regain weight if they stop suddenly without new habits in place. We plan how long you'll take it and how to come off it, and some people stay on a lower dose."],
  ["Can I take a GLP-1 medicine if I have PCOS or thyroid problems?", "Often, yes. PCOS is a common reason people benefit. An underactive thyroid treated with tablets is usually fine. GLP-1 medicines are not used if you or a close family member has had medullary thyroid cancer or MEN2."],
  ["How much does GLP-1 treatment cost?", "It depends on the medicine, the dose and how long you need it. Since generic semaglutide arrived in India in 2026 there are more options. Your doctor will explain them and the full cost of your plan at the consultation."],
];

const pickerJs = `var pk=document.querySelector('[data-glpick]');if(pk){pk.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var id=b.dataset.p;pk.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});document.querySelectorAll('[data-glans]').forEach(function(a){a.hidden=a.dataset.glans!==id})})}`;

const sections = [
  k.hero({
    tags: ["Weight management", "Doctor-prescribed", "GLP-1"], h1: "GLP-1 Weight Loss Treatment in Trivandrum",
    img: HERO, pos: "60% 30%",
    intro: "Always hungry, thinking about food all day, and the weight comes back every time you diet? GLP-1 medicines work on the hunger signals behind that. At Facelit, a doctor checks whether they're safe for you, prescribes the right one and reviews you at every dose step, alongside food and activity support that fits Kerala life.",
    facts: [["GLP-1", "Gut hormone medicines"], ["Weekly", "Most are one injection"], ["15–21%", "Average loss in trials"], ["3 clinics", "Trivandrum, Kollam, Thrissur"]],
    cta2: ["#eligible", "Am I eligible?"],
  }),
  shell("", k.jump([["overview", "What is GLP-1?"], ["problem", "Your situation"], ["how", "How it works"], ["options", "Options"], ["eligible", "Eligibility"], ["programme", "Programme"], ["safety", "Safety"], ["faq", "FAQs"]]), "p-0 bg-transparent border-0"),

  shell("overview", `
 <div class="cp-split">
 <div>
 <p class="cp-eyebrow">Overview</p>
 <h2 class="cp-h2 font-serif">What Is GLP-1 Weight Loss Treatment?</h2>
 <div class="cp-prose">
 <p><b>GLP-1</b> is a hormone your gut releases after a meal. It tells your brain you're full, slows down digestion and keeps blood sugar steady. In people living with obesity, this \"I've had enough\" signal is often weaker, so hunger wins.</p>
 <p><b>GLP-1 medicines</b>, such as semaglutide (Wegovy, Ozempic, Rybelsus) and tirzepatide (Mounjaro), copy that hormone and last for days instead of minutes. Smaller meals feel satisfying, cravings quieten and weight comes down steadily. They are prescription medicines, used with a plan for food, activity and life after treatment.</p>
 </div>
 <details class="cp-more">
 <summary>Read more: why GLP-1 is different from older weight loss pills ${k.plus}</summary>
 <div class="cp-prose">
 <p>Older weight loss medicines usually gave a few kilos of loss at most. In large trials, GLP-1 medicines helped people lose around 15 to 21% of their body weight on average, and improved blood sugar, blood pressure and cholesterol along the way.</p>
 <p>In India, generic semaglutide arrived in March 2026, so there are now more options and prices. That has also brought unlicensed sellers and look-alike products, so getting a prescription from a doctor who monitors you matters more than ever.</p>
 </div>
 </details>
 ${g.rxNote}
 </div>
 <div class="cp-stack">${img(...g.IMG.before)}${img(...g.IMG.after)}</div>
 </div>`),

  shell("problem", `${head("Start with your situation", "What's Getting in the Way of Your Weight Loss?", "Tap the one that sounds most like you to see how GLP-1 treatment helps, and what else we add.")}
 <div class="gl-pick" role="group" aria-label="Choose your situation" data-glpick>${problems.map(([id, label], i) => `<button type="button" data-p="${id}" aria-pressed="${i === 0}">${label}</button>`).join("")}</div>
 ${problems.map(([id, , title, why, how, add, [u, l]], i) => `<article class="gl-ans" data-glans="${id}"${i ? " hidden" : ""}>
 <h3 class="font-serif">${title}</h3>
 <p><b>Why it happens.</b> ${why}</p>
 <p><b>How GLP-1 helps.</b> ${how}</p>
 <p class="gl-help"><b>What we add:</b> ${add}</p>
 <a class="cp-textlink" href="${u}">${l} ${arrow}</a>
 </article>`).join("\n ")}`),

  shell("how", `${head("How it works", "What GLP-1 Does in Your Body", "It works in three places at once: your brain, your stomach and your blood sugar.")}
 <div class="gl-how">
 <div><b>1</b><h3 class="font-serif">Brain: quieter appetite</h3><p>Acts on the appetite centre, so you feel satisfied sooner and food \"noise\" fades.</p></div>
 <div><b>2</b><h3 class="font-serif">Stomach: full for longer</h3><p>Slows how fast the stomach empties, so a normal meal keeps you full for hours.</p></div>
 <div><b>3</b><h3 class="font-serif">Blood sugar: steadier</h3><p>Helps insulin work when sugar rises after food, cutting spikes and crashes.</p></div>
 </div>`),

  shell("options", `${head("Your options", "GLP-1 Medicines We Prescribe", "Four options, each suited to different people. Your doctor recommends one after your assessment.")}
 <div class="gl-cards gl-cards--4">${options.map(([n, b, form, appr, loss, best, badge], i) => `<article class="gl-card"><span class="gl-badge${i > 1 ? " gl-badge--alt" : ""}">${badge}</span><small>${b}</small><h3 class="font-serif">${n}</h3><dl><div><dt>How taken</dt><dd>${form}</dd></div><div><dt>Approved for</dt><dd>${appr}</dd></div><div><dt>Weight loss</dt><dd>${loss}</dd></div><div><dt>Often used for</dt><dd>${best}</dd></div></dl></article>`).join("")}</div>
 <p class="cp-note" style="margin-top:1rem">Trial figures are averages over 68 to 72 weeks, alongside diet and activity. A higher-dose semaglutide tablet for weight loss is approved in some countries but not yet in India. <a href="/semaglutide/">Semaglutide doses and side effects</a> · <a href="/weight-loss-injections/">Mounjaro vs Wegovy</a></p>`),

  shell("eligible", `${head("Eligibility check", "Could GLP-1 Treatment Be Right for You?", "Indians develop diabetes and heart risk at lower weights, so Indian guidelines use lower BMI cut-offs. Enter your details for a quick guide.")}${g.elig()}`),

  shell("programme", `
 <div class="bg-forest text-cream cp-shell">
 <p class="text-[11px] font-medium tracking-[0.15em] text-cream/60 uppercase">How treatment works at Facelit</p>
 <h2 class="mt-4 max-w-3xl font-serif text-3xl leading-tight tracking-tight text-cream sm:text-4xl lg:text-5xl">Your GLP-1 Programme, Step by Step</h2>
 ${k.processTabs([
   { tab: "01 · Assess", img: g.IMG.consult, lead: "We start by finding out why the weight is there.", items: ["Weight history, health conditions and current medicines.", "Blood tests: sugar, thyroid, liver, kidney and lipids.", "InBody body composition analysis.", "An honest answer on whether GLP-1 treatment suits you."] },
   { tab: "02 · Start low", img: g.IMG.desk, lead: "If it's right for you, you start gently.", items: ["The right medicine at the lowest dose.", "Hands-on training with the pen and how to store it.", "A simple, protein-first eating plan.", "Tips to keep nausea mild."] },
   { tab: "03 · Step up", img: g.IMG.fruit, lead: "The dose rises only when you're ready.", items: ["Reviews about every 4 weeks.", "Dose changes based on progress and side effects.", "Body composition checks to protect muscle.", "Repeat blood tests at 3 to 6 months."] },
   { tab: "04 · Maintain", img: g.IMG.fit, lead: "Holding your result is part of the plan.", items: ["A maintenance dose or a slow, planned taper.", "Coaching on food, activity and sleep.", "Check-ins after you stop.", "Help with loose skin or facial volume loss if needed."] },
 ])}
 </div>`, "p-0"),

  shell("safety", `
 <div class="cp-split cp-split--top">
 <div>
 ${head("Safety first", "Who Should Not Take GLP-1 Medicines", "Safe for most suitable adults under medical care, but not for everyone.")}
 <div class="cp-two">
 <div class="cp-card"><h3 class="font-serif">Not suitable if you</h3>${list(["Are pregnant, breastfeeding or trying to conceive", "Have a personal or family history of medullary thyroid cancer or MEN2", "Have had pancreatitis", "Are allergic to the medicine"], warn)}</div>
 <div class="cp-card"><h3 class="font-serif">Needs extra care if you</h3>${list(["Have gallstones or severe stomach problems", "Have kidney disease or diabetic eye disease", "Take insulin or sulfonylureas", "Have a history of an eating disorder"], warn)}</div>
 </div>
 </div>
 <div class="cp-split-sep">
 ${head("Common side effects", "What to Expect", "")}
 <div class="cp-faq cp-faq--compact">${accordion([
   ["Nausea", "The most common side effect, mainly in the first days after a dose increase. Smaller meals, less oily food and stopping when you're just full help a lot."],
   ["Constipation or loose stools", "Water, fibre and movement help. Tell us if it lasts more than a few days, as we can slow your dose increase."],
   ["Reflux and burping", "Avoid big late dinners and lying down soon after eating."],
   ["Tiredness", "Usually from eating too little. Make sure every meal has protein and you drink enough water."],
 ], false)}</div>
 <p class="cp-note">Call us straight away for severe tummy pain that spreads to the back, yellow eyes, or vomiting that won't stop.</p>
 </div>
 </div>`),

  shell("", `
 <div class="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
 <div>
 <p class="cp-eyebrow">Why Facelit</p>
 <h2 class="cp-h2 font-serif">Doctor-Led GLP-1 Care in Kerala</h2>
 ${g.doctorCard("Dr. Devi KR assesses, prescribes and reviews GLP-1 treatment at our clinics in Trivandrum, Karunagappally and Guruvayur.")}
 </div>
 ${k.whyList([
   ["A diagnosis before a prescription", "We look for the reasons behind your weight, from PCOS to thyroid problems and medicines, before talking about injections."],
   ["Genuine medicines, properly stored", "Approved medicines from licensed sources, kept cold, never grey-market pens."],
   ["Honest advice", "If GLP-1 treatment isn't right or safe for you, we'll say so and offer other ways forward."],
   ["Muscle protected", "Protein-focused eating and InBody tracking, so the weight you lose is mostly fat."],
   ["Skin and face care too", "If fast weight loss leaves loose skin or a hollow face, our aesthetic team can help."],
 ])}
 </div>`),

  shell("faq", `${head("Questions", "GLP-1 Weight Loss FAQs", "")}
 <div class="cp-faq" data-faq>${accordion(faqs, false, 6)}</div>
 <div class="cp-center"><button type="button" class="cp-showmore" data-faqmore aria-expanded="false">More questions</button></div>`),

  shell("", `${head("Read next", "More on GLP-1 and Weight Management", "")}${g.related(["sema", "semawl", "inj", "mwm", "nut", "bca"])}`),

  k.cta("Wondering if GLP-1 treatment is right for you?", "Book a doctor consultation. We'll check your health, go through the options with you, and prescribe only if it's safe and likely to help."),
];

sections[2] = sections[2].replace("</section>", `${g.css}</section>`);
sections[sections.length - 3] = sections[sections.length - 3].replace("</section>", `<script>(function(){${pickerJs}\n${g.eligJs}})();</script></section>`);

k.writePage(file, sections, {
  title: "GLP-1 weight loss treatment in Kerala, doctor-led | Facelit",
  desc: "Always hungry, and the weight keeps coming back? GLP-1 medicines quieten that hunger. A doctor checks they suit you first. Trivandrum, Kollam, Guruvayur.",
  image: "https://facelit.in" + HERO[0],
  faqs,
  procedure: { name: "GLP-1 Weight Loss Treatment", procedureType: "https://schema.org/NoninvasiveProcedure", bodyLocation: "Subcutaneous injection in the abdomen, thigh or upper arm, or oral tablet",
    howPerformed: "After a medical assessment, a GLP-1 receptor agonist (semaglutide) or dual GIP/GLP-1 receptor agonist (tirzepatide) is prescribed, started at a low dose and increased about every 4 weeks.",
    preparation: "Doctor consultation, medicine review, blood tests and body composition analysis; screening for pregnancy, pancreatitis and medullary thyroid cancer history.",
    followup: "Reviews about every 4 weeks, repeat blood tests, body composition tracking, nutrition and lifestyle support, and a planned maintenance or taper." },
  crumbs: [["Home", "https://facelit.in/"], ["Weight management", "https://facelit.in/obesity-and-weight-management/"], ["GLP-1 Weight Loss", "https://facelit.in/glp-1-weight-loss/"]],
});
