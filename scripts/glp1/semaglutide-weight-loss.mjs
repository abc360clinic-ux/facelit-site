// Builds /semaglutide-weight-loss/ (Facelit's semaglutide programme). Usage (from facelit-site/): node scripts/glp1/semaglutide-weight-loss.mjs
import * as k from "../treatment-kit/kit.mjs";
import * as g from "./shared.mjs";
const { shell, head, img, list, tabs, accordion, warn, arrow } = k;

const file = g.ensurePage("semaglutide-weight-loss");
const HERO = [g.IMG.waist[0], "Loose jeans around a slimmer waist after a semaglutide weight loss programme at Facelit"];

const milestones = [
  [5, "Early health gains", "Blood sugar and blood pressure often start to improve. With PCOS, periods may become more regular."],
  [10, "Bigger changes", "Fatty liver often improves, and snoring, breathlessness and knee pain often ease."],
  [15, "The trial average", "The average loss with semaglutide in the main trial (STEP-1), with bigger gains in sugar control and mobility."],
];
// STEP-1: share of people on semaglutide 2.4 mg reaching each level of loss at 68 weeks
const reach = [[5, 86, "about 9 in 10"], [10, 69, "about 7 in 10"], [15, 50, "about 5 in 10"], [20, 32, "about 3 in 10"]];

const calc = `
<div class="sw-calc" data-calc>
 <div class="sw-in">
 <label for="sw-w">Your current weight (kg)</label>
 <input id="sw-w" type="number" inputmode="decimal" min="40" max="250" placeholder="e.g. 85" data-cw>
 <p class="sw-hint">We'll show what 5, 10 and 15% of your weight would be, and what each step can do for your health.</p>
 </div>
 <div class="sw-ms">${milestones.map(([p, t, d]) => `<article class="sw-m"><span class="sw-p">${p}%</span><b data-kg="${p}">&#8212;</b><small data-to="${p}">Enter your weight</small><h3 class="font-serif">${t}</h3><p>${d}</p></article>`).join("")}</div>
</div>
<div class="sw-reach">
 <p class="sw-rh">How many people reached each level in the STEP-1 trial</p>
 ${reach.map(([p, pct, words]) => `<div class="sw-r"><span>Lost ${p}% or more</span><span class="sw-dots" aria-label="${words}">${Array.from({ length: 10 }, (_, i) => `<i${i < Math.round(pct / 10) ? ' class="on"' : ""}></i>`).join("")}</span><b>${words}</b></div>`).join("")}
 <p class="cp-note">68 weeks of semaglutide 2.4 mg with diet and activity support (STEP-1). About 1 in 7 people lost less than 5%. Your result depends on your dose, health and habits.</p>
</div>`;

const plate = [
  ["Breakfast", "2 idli or a small piece of puttu with cherupayar or kadala curry, or an egg omelette with vegetables. Tea or coffee with less sugar."],
  ["Lunch", "Half the plate vegetables (thoran, avial), a quarter fish curry, chicken or dal, and a quarter matta rice, about one cup cooked. Curd or moru on the side."],
  ["Dinner", "Lighter and earlier: 1 or 2 chapatis or a small bowl of kanji with payar, plus fish, chicken, egg or paneer and vegetables."],
  ["Snacks", "Fruit, roasted chana, a boiled egg or a glass of moru. Save pazham pori and other fried tea-time snacks for rare treats."],
];

const faqs = [
  ["How much weight can I lose with semaglutide?", "In the main trial, people lost about 15% of their body weight on average over 68 weeks. About 5 in 10 lost 15% or more and about 3 in 10 lost 20% or more, while about 1 in 7 lost less than 5%. Use the calculator on this page to see what those numbers mean for you."],
  ["How much will I lose in the first month?", "Usually not much. The first month is a low starter dose to help your stomach adjust. Weight loss picks up from the second or third month as the dose rises."],
  ["Do I still need to diet?", "Not a crash diet. You'll naturally eat less, so the focus is on what you eat: protein at every meal, plenty of vegetables, smaller rice portions and fewer fried snacks and sugary drinks."],
  ["Can I still eat rice?", "Yes. Most of our patients keep rice, in a smaller portion, about a cup of cooked matta rice at lunch, with more vegetables and protein on the plate."],
  ["Will I lose muscle on semaglutide?", "Fast weight loss can include some muscle. Eating enough protein, doing simple strength exercises 2 or 3 times a week and checking your body composition every 4 to 8 weeks helps you lose fat and keep strength."],
  ["What is \"Ozempic face\" and can I avoid it?", "It's the hollow, tired look that can follow fast weight loss, because the face loses fat too. Losing weight steadily and eating enough protein helps. If it happens, our aesthetic team can restore volume and skin quality with treatments like <a href=\"/hydrating-fillers-treatment/\">hydrating fillers</a> and <a href=\"/profhilo-treatment/\">Profhilo</a>."],
  ["What if semaglutide doesn't work for me?", "Some people lose less than expected. We check your dose, how you're taking it, your eating, sleep and medicines, and look for problems like an underactive thyroid. If semaglutide still isn't enough, tirzepatide (Mounjaro) is often the next option."],
  ["How long does the programme last?", "Most people stay on semaglutide for at least 6 to 12 months, and many longer. After that we either continue a maintenance dose or taper slowly with support. We plan this with you from the start."],
  ["Will I regain the weight when I stop?", "In a trial follow-up, people who stopped semaglutide without ongoing support regained about two-thirds of the weight they'd lost within a year. So our programme works on habits from the first visit and plans a slow, supported stop."],
  ["Which clinics offer the programme?", "Our clinics in Trivandrum (Kowdiar), Karunagappally (Kollam) and Guruvayur (Thrissur). Your reviews can be at whichever is closest to you."],
  ["How much does the semaglutide programme cost?", "It depends on the brand, the dose and how long you need it. Generic semaglutide, available in India since 2026, has widened the options. You'll get the full cost of your plan at your consultation, before you start."],
];

const calcJs = `var c=document.querySelector('[data-calc]');if(c){var w=c.querySelector('[data-cw]');function f(){var v=parseFloat(w.value);[5,10,15].forEach(function(p){var kg=c.querySelector('[data-kg="'+p+'"]'),to=c.querySelector('[data-to="'+p+'"]');if(v>=40&&v<=250){var l=v*p/100;kg.textContent=l.toFixed(1)+' kg';to.textContent='to about '+Math.round(v-l)+' kg'}else{kg.textContent='\\u2014';to.textContent='Enter your weight'}})}w.addEventListener('input',f)}`;

const pageCss = `<style>
.sw-calc{display:grid;gap:1.25rem;margin-top:1.5rem}@media(min-width:900px){.sw-calc{grid-template-columns:minmax(0,.7fr) minmax(0,2fr);align-items:start}}
.sw-in{padding:1.2rem;border-radius:1.25rem;background:linear-gradient(160deg,#3a4d39,#2d3c2d);color:#fdf7ef}
.sw-in label{display:block;font:500 .95rem Onest,sans-serif;margin-bottom:.6rem}
.sw-in input{width:100%;padding:.85rem 1rem;border:0;border-radius:.9rem;background:#fdf7ef;font-size:1.2rem;color:#2d3c2d}
.sw-hint{margin:.75rem 0 0;font-size:.85rem;line-height:1.5;opacity:.8}
.sw-ms{display:grid;gap:.75rem}@media(min-width:640px){.sw-ms{grid-template-columns:repeat(3,minmax(0,1fr))}}
.sw-m{padding:1.1rem;border-radius:1.2rem;background:#fff;border:1px solid rgba(58,77,57,.12)}
.sw-p{display:inline-block;padding:.2rem .6rem;border-radius:999px;background:#efe7da;color:#7a5530;font:600 .78rem Onest,sans-serif}
.sw-m b{display:block;margin-top:.6rem;font:600 1.7rem Onest,sans-serif;color:#3a4d39}.sw-m small{display:block;font-size:.8rem;color:#986a3e}
.sw-m h3{margin:.7rem 0 .3rem;font-size:1.15rem;color:#2d3c2d}.sw-m p{margin:0;font-size:.88rem;line-height:1.5;color:#5c574f}
.sw-reach{margin-top:1.25rem;padding:1.1rem 1.2rem;border-radius:1.2rem;background:#fff;border:1px solid rgba(58,77,57,.12)}
.sw-rh{margin:0 0 .7rem;font:600 .72rem Onest,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#986a3e}
.sw-r{display:grid;grid-template-columns:8.5rem auto minmax(0,1fr);gap:.75rem;align-items:center;padding:.45rem 0;font-size:.88rem;color:#2d3c2d}
.sw-r+.sw-r{border-top:1px dashed rgba(58,77,57,.12)}.sw-r b{font-weight:500;color:#3a4d39}
.sw-dots{display:flex;gap:.22rem}.sw-dots i{width:.8rem;height:.8rem;border-radius:50%;background:#efe7da}.sw-dots i.on{background:#3a4d39}
@media(max-width:640px){.sw-r{grid-template-columns:minmax(0,1fr) auto;grid-template-areas:"a c" "d d"}.sw-r>span:first-child{grid-area:a}.sw-r b{grid-area:c;font-size:.8rem}.sw-dots{grid-area:d}}
.sw-why{display:grid;gap:.9rem;margin-top:1.5rem}@media(min-width:900px){.sw-why{grid-template-columns:repeat(3,minmax(0,1fr))}}
.sw-why article{padding:1.2rem;border-radius:1.2rem;background:#fff;border:1px solid rgba(58,77,57,.12)}
.sw-why small{font:600 .62rem Onest,sans-serif;letter-spacing:.13em;text-transform:uppercase;color:#986a3e}.sw-why h3{margin:.35rem 0 .4rem;font-size:1.2rem;color:#2d3c2d}.sw-why p{margin:0;font-size:.9rem;line-height:1.55;color:#5c574f}
.sw-why .sw-fix{margin-top:.75rem;padding-top:.7rem;border-top:1px dashed rgba(58,77,57,.15);color:#2d3c2d}.sw-fix b{color:#3a4d39}
</style>`;

const sections = [
  k.hero({
    tags: ["Weight management", "Doctor-led programme", "Semaglutide"], h1: "Semaglutide Weight Loss Programme in Trivandrum",
    img: HERO, pos: "50% 50%",
    intro: "Tried every diet, lost the weight, then watched it come back? Semaglutide quietens the constant hunger that makes diets so hard to keep up. Our doctor-led programme pairs the weekly injection with Kerala-friendly meals, muscle protection and regular reviews, so the weight comes off steadily and you have a plan to keep it off.",
    facts: [["~15%", "Average loss in STEP-1"], ["Weekly", "Injection"], ["~4 weeks", "Between doctor reviews"], ["No", "Crash diets"]],
    cta2: ["#calculator", "What could I lose?"],
  }),
  shell("", k.jump([["calculator", "What could I lose?"], ["why", "Why diets stop working"], ["programme", "The programme"], ["eating", "Eating on semaglutide"], ["muscle", "Keeping muscle"], ["results", "Results"], ["faq", "FAQs"]]), "p-0 bg-transparent border-0"),

  shell("calculator", `${head("Set realistic goals", "What Could Semaglutide Weight Loss Mean for You?", "Doctors measure success in percentages of body weight, because that's what changes your health. Enter your weight to see your numbers.")}${calc}`),

  shell("why", `${head("Why it's hard", "Why Diets Stop Working, and What Changes on Semaglutide", "When you lose weight, your body works to put it back on. These are the three main ways it does that.")}
 <div class="sw-why">
 <article><small>Problem 1</small><h3 class="font-serif">Hunger rises as weight falls</h3><p>After weight loss, hunger hormones go up and fullness hormones go down, so you feel hungrier than before you started.</p><p class="sw-fix"><b>On semaglutide:</b> the fullness signal is boosted for the whole week, so smaller meals feel enough.</p></article>
 <article><small>Problem 2</small><h3 class="font-serif">Constant food noise</h3><p>Thinking about the next meal, snacking when you're not hungry, and cravings in the evening wear down even the best plan.</p><p class="sw-fix"><b>On semaglutide:</b> most people say the noise goes quiet, making good choices far easier.</p></article>
 <article><small>Problem 3</small><h3 class="font-serif">Weight comes back</h3><p>Crash diets cost muscle and slow your metabolism, so weight returns once normal eating resumes.</p><p class="sw-fix"><b>In our programme:</b> protein, strength exercise and a planned exit, so results last after the injections.</p></article>
 </div>`),

  shell("programme", `
 <div class="cp-split cp-split--top">
 <div>
 ${head("The programme", "Your First Year on Semaglutide", "Tap each stage to see what happens and what we do.")}
 ${tabs("year", [
   { tab: "Before you start", body: `<p class="cp-p" style="margin-top:0">A doctor's consultation, blood tests (sugar, thyroid, liver, kidney, lipids) and an InBody test to measure fat, muscle and visceral fat.</p>${list(["Check semaglutide is safe for you", "Agree a realistic target", "Set your eating and activity plan"])}` },
   { tab: "Months 1–4", body: `<p class="cp-p" style="margin-top:0">The dose rises every 4 weeks from 0.25 mg, as long as you're coping well. Appetite drops first, then weight.</p>${list(["Pen training on day one", "Reviews about every 4 weeks", "Help with nausea and other side effects"])}` },
   { tab: "Months 5–12", body: `<p class="cp-p" style="margin-top:0">You stay on the dose that works for you while most of the weight comes off.</p>${list(["InBody checks every 4 to 8 weeks", "Repeat blood tests at 3 to 6 months", "Plateau plan if weight stalls"])}` },
   { tab: "After year one", body: `<p class="cp-p" style="margin-top:0">We decide together: continue a maintenance dose, or taper slowly with extra support.</p>${list(["No sudden stopping", "Coaching to hold your new weight", "Check-ins after you stop"])}` },
 ])}
 </div>
 <div class="cp-split-sep">${head("What's included", "Every Programme Includes", "")}
 <div class="cp-faq cp-faq--compact">${accordion([
   ["Doctor assessment and prescription", "A full check of your health and medicines, and an honest answer on whether semaglutide suits you."],
   ["Genuine medicine and pen training", "An approved brand from a licensed source, and a hands-on lesson in using and storing the pen."],
   ["Regular doctor reviews", "Dose changes, side effect support and progress checks about every 4 weeks while the dose rises."],
   ["Nutrition support", "A realistic Kerala meal plan with enough protein, built around the food you already eat."],
   ["Body composition tracking", "InBody tests so you can see fat going down and muscle staying put."],
   ["A plan for coming off", "A maintenance or taper plan agreed in advance, with coaching to keep your results."],
 ], false)}</div>
 ${g.rxNote}
 </div>
 </div>`),

  shell("eating", `${head("Eating on semaglutide", "A Kerala Plate That Works with Semaglutide", "You'll eat less, so every meal has to count. Start with protein and vegetables, and keep your rice, just less of it.")}
 <div class="gl-cards gl-cards--4">${plate.map(([m, d]) => `<article class="gl-card"><small>Example</small><h3 class="font-serif">${m}</h3><p>${d}</p></article>`).join("")}</div>
 <div class="cp-two" style="margin-top:1.25rem">
 <div class="cp-card"><h3 class="font-serif">On dose-increase days</h3>${list(["Keep meals small and plain for 2 to 3 days", "Avoid oily, fried and very spicy food", "Sip water, moru or tender coconut water through the day", "Stop eating at the first sign of fullness"])}</div>
 <div class="cp-card"><h3 class="font-serif">Things that slow results</h3>${list(["Sweet tea, juices and soft drinks", "Skipping protein because you're not hungry", "Large late-night dinners", "Alcohol, which adds calories and worsens nausea"], warn)}</div>
 </div>`),

  shell("muscle", `
 <div class="cp-split">
 <div>
 ${head("Keeping muscle", "Keep Your Muscle While You Lose Weight", "Fast weight loss can take muscle with it, which leaves you weaker and makes weight easier to regain. Three habits protect it.")}
 <div class="gl-how" style="grid-template-columns:1fr">
 <div><b>1</b><h3 class="font-serif">Protein at every meal</h3><p>Fish, eggs, chicken, dal, payar, kadala, curd or paneer. Your nutrition specialist sets your daily target.</p></div>
 <div><b>2</b><h3 class="font-serif">Strength exercise 2 or 3 times a week</h3><p>Squats, wall push-ups and resistance bands at home are enough to start.</p></div>
 <div><b>3</b><h3 class="font-serif">Measure, don't guess</h3><p>An InBody test every 4 to 8 weeks shows whether you're losing fat or muscle, so we can adjust early.</p></div>
 </div>
 </div>
 ${img(...g.IMG.fruit, "cp-img cp-img--43")}
 </div>`),

  shell("results", `
 <div class="cp-split cp-split--top">
 <div>
 ${head("Results", "What Progress Usually Looks Like", "Every body is different, but this is a common pattern.")}
 ${k.timeline([["Weeks 1–4", "Appetite changes", "You notice you're satisfied sooner. The scale moves only a little."], ["Months 2–4", "Steady loss", "Weight comes off more clearly as the dose rises."], ["Months 4–6", "Health gains", "Repeat tests often show better sugar, blood pressure and liver numbers."], ["Months 6–15", "Most of the change", "In trials, weight loss continued for over a year before levelling off."]])}
 <div class="cp-card" style="margin-top:1.25rem"><h3 class="font-serif">If your weight stalls</h3>${list(["We check your dose and whether it's time to step up", "We look at liquid calories, snacking and sleep", "We rule out thyroid and medicine causes", "If semaglutide isn't enough, we discuss tirzepatide"])}</div>
 </div>
 <div>
 <div class="cp-gallery"><figure>${img(...g.IMG.before)}<figcaption>Before</figcaption></figure><figure>${img(...g.IMG.after)}<figcaption>After</figcaption></figure></div>
 <p class="cp-note">Illustrative model images. Results vary from person to person.</p>
 </div>
 </div>`),

  shell("", `
 <div class="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
 <div>
 <p class="cp-eyebrow">Why Facelit</p>
 <h2 class="cp-h2 font-serif">What You Get with Facelit</h2>
 ${g.doctorCard("Dr. Devi KR leads the semaglutide programme at our clinics in Trivandrum, Karunagappally and Guruvayur.")}
 <p class="cp-note">Not sure semaglutide is right for you? <a href="/glp-1-weight-loss/#eligible">Check your eligibility</a> or read our <a href="/semaglutide/">semaglutide medicine guide</a>.</p>
 </div>
 ${k.whyList([
   ["A doctor at every review", "Your prescription, every dose change and every review are handled by a doctor."],
   ["Food you actually eat", "Meal plans built around the Kerala food you already cook and eat."],
   ["Muscle and metabolism protected", "Protein targets and InBody tracking, so the weight you lose is mostly fat."],
   ["Honest about results", "Realistic targets, and a clear plan if semaglutide isn't working well enough."],
   ["Face and skin care under one roof", "Help with loose skin or facial hollowing from our aesthetic team if you need it."],
 ])}
 </div>`),

  shell("faq", `${head("Questions", "Semaglutide Weight Loss FAQs", "")}
 <div class="cp-faq" data-faq>${accordion(faqs, false, 6)}</div>
 <div class="cp-center"><button type="button" class="cp-showmore" data-faqmore aria-expanded="false">More questions</button></div>`),

  shell("", `${head("Read next", "More on Semaglutide and Weight Management", "")}${g.related(["sema", "glp", "inj", "nut", "bca", "coach"])}`),

  k.cta("Ready to lose weight without fighting hunger?", "Book a doctor consultation. We'll check whether semaglutide is safe and suitable for you, and give you the full plan and cost before you start."),
];

sections[2] = sections[2].replace("</section>", `${g.css}${pageCss}</section>`);
sections[sections.length - 3] = sections[sections.length - 3].replace("</section>", `<script>(function(){${calcJs}})();</script></section>`);

k.writePage(file, sections, {
  title: "Semaglutide weight loss programme in Kerala | Facelit",
  desc: "Lost weight, then watched it come back? Weekly semaglutide with Kerala meal plans, muscle protection and doctor reviews. Trivandrum, Kollam, Guruvayur.",
  image: "https://facelit.in" + HERO[0],
  faqs,
  procedure: { name: "Semaglutide Weight Loss Programme", procedureType: "https://schema.org/NoninvasiveProcedure", bodyLocation: "Subcutaneous injection in the abdomen, thigh or upper arm",
    howPerformed: "Once-weekly semaglutide injection started at 0.25 mg and increased about every 4 weeks to the effective dose, alongside a nutrition plan, strength exercise and body composition tracking.",
    preparation: "Doctor consultation, medicine review, blood tests and InBody body composition analysis; screening for pregnancy, pancreatitis and medullary thyroid cancer history.",
    followup: "Doctor reviews about every 4 weeks during dose escalation, InBody checks every 4 to 8 weeks, repeat blood tests at 3 to 6 months, and a planned maintenance or taper." },
  crumbs: [["Home", "https://facelit.in/"], ["Weight management", "https://facelit.in/obesity-and-weight-management/"], ["Weight Loss Injections", "https://facelit.in/weight-loss-injections/"], ["Semaglutide Weight Loss", "https://facelit.in/semaglutide-weight-loss/"]],
});
