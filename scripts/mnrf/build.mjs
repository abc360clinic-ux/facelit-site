// Builds the redesigned /mnrf-treatment/ page.
// Usage (from facelit-site/): node scripts/mnrf/build.mjs content/pages/mnrf-treatment.json
// Then rerun scripts/seo/apply.mjs (see the SEO roadmap notes).
import * as k from "../treatment-kit/kit.mjs";
const { shell, head, img, list, tabs, accordion, warn, arrow, plus } = k;

const A = "/wp-content/uploads/2026/08/";
const B = "/wp-content/uploads/2026/07/";
const MACHINE = "/wp-content/uploads/2026/11/vivace-mnrf-machine.webp";
const HERO = B + "256-r.webp"; // Vivace MNRF handpiece on an Indian patient's cheek
const UPDATED = "December 2026";

const benefits = [
  ["wave", "Shallower Acne Scars", "Heat under each scar builds new collagen, so rolling and boxcar scars slowly lift and catch less light."],
  ["pores", "Smaller-looking Pores", "Collagen around each pore firms it up, so open pores on the nose and cheeks look tighter."],
  ["lift", "Firmer Skin", "Radiofrequency heat tightens loose skin on the cheeks, jawline and neck."],
  ["clock", "Softer Fine Lines", "Thicker, firmer skin softens lines around the eyes, mouth and forehead."],
  ["stretch", "Flatter Stretch Marks", "Deeper body settings help stretch marks on the tummy, hips and thighs look flatter and narrower."],
  ["layers", "Smoother Texture", "Rough, uneven skin feels smoother and make-up sits better."],
  ["shield", "Suits Indian Skin", "Most of the heat goes under the surface, so the risk of dark marks is lower than with many resurfacing lasers."],
  ["heal", "Short Recovery", "Redness and tiny dots for 1 to 3 days. Most people go back to work within a day or two."],
];

// Interactive plan finder: concern + how much downtime you can take.
const finderResults = [
  { v: "scars", label: "Pitted acne scars", img: [A + "skin-before-1-scaled.webp", "Indian woman with acne scars on her cheeks before MNRF", 1920, 2560], title: "Acne Scar Plan",
    text: "MNRF sends heat under each scar to build new collagen. Rolling and boxcar scars respond best. Deep, tethered scars may need subcision in the same plan.",
    light: "Moderate settings with pinkness and tiny dots for a day or two. You may need one extra session.", deep: "Deeper scar settings with 2 to 3 days of redness and small scabs, for a stronger result per session.",
    sessions: "3–4, sometimes 5, every 4–6 weeks", combine: "Subcision, TCA CROSS, PRP" },
  { v: "pores", label: "Open pores", img: [A + "lage-pores.webp", "Open pores on brown Indian skin", 1080, 1080], title: "Pore Tightening Plan",
    text: "Collagen built around each pore firms the opening, so pores on the nose and cheeks look smaller and skin looks smoother.",
    light: "Shallow to medium depth with a day of mild pinkness.", deep: "Medium depth over the nose and cheeks with 2 days of redness, for oily skin with large pores.",
    sessions: "3, every 4 weeks", combine: "Salicylic peel between sessions" },
  { v: "laxity", label: "Loose skin &amp; jawline", img: [A + "anti-aging-before-scaled-1.webp", "Indian woman in her 40s with early loose skin along the jawline", 1920, 2560], title: "Skin Tightening Plan",
    text: "Radiofrequency heat tightens existing collagen and builds new collagen, firming early sagging on the cheeks, jawline and neck.",
    light: "Medium depth over the lower face and neck with a day or two of redness.", deep: "Deeper settings along the jawline and neck with 2 to 3 days of redness and mild swelling.",
    sessions: "3–4, every 4–6 weeks", combine: "HIFU for deeper lifting" },
  { v: "lines", label: "Fine lines", img: [A + "8193-e1740745969395.webp", "Fine lines around the eye on Indian skin", 1080, 1009], title: "Fine Line Plan",
    text: "MNRF thickens and firms the skin, so fine lines around the eyes, mouth and forehead soften over a few months.",
    light: "Gentle settings with a day of pinkness, very careful around the eyes.", deep: "Medium depth on the cheeks and forehead with 2 days of redness.",
    sessions: "3, every 4–6 weeks", combine: "PRP or exosomes after MNRF" },
  { v: "stretch", label: "Stretch marks", img: [B + "147-9.webp", "Stretch marks on the abdomen", 1080, 1080], title: "Stretch Mark Plan",
    text: "Deeper body settings rebuild collagen inside the marks so they become flatter, narrower and closer to your skin colour.",
    light: "Medium depth on newer, pinkish marks, with redness that clothes can cover.", deep: "Deeper settings on older, white marks with 2 to 3 days of redness and small scabs.",
    sessions: "3–5, every 4–6 weeks", combine: "PRP" },
];

const concerns = [
  { tab: "Acne scars", img: [A + "skin-before-1-scaled.webp", "Indian woman with pitted acne scars and post-acne marks", 1920, 2560], title: "Pitted acne scars",
    text: "When a deep pimple heals, it can pull the skin down and leave a dent. Make-up sits in these dents instead of hiding them. MNRF needles go to the depth of the scar and release heat there, which breaks up stiff scar tissue and starts new collagen. Over 3 to 4 sessions the dents get shallower and catch less light.",
    more: ["Best for rolling and boxcar scars", "Works on old scars too", "Settings suited to brown skin"], rec: ["Subcision", "TCA CROSS", "PRP"], sessions: "3–4, every 4–6 weeks",
    link: ["/acne-scar-treatment-in-trivandrum/", "All acne scar treatments"] },
  { tab: "Open pores", img: [A + "lage-pores.webp", "Large open pores on brown Indian skin", 1080, 1080], title: "Open, enlarged pores",
    text: "Pores look bigger when the skin around them loses firmness, and oily Kerala weather doesn't help. MNRF heats the skin around each pore and builds collagen there, so pores look tighter and the surface looks smoother.",
    more: ["Smaller-looking pores", "Smoother nose and cheeks", "Better make-up finish"], rec: ["Salicylic peel"], sessions: "3, every 4 weeks",
    link: ["/open-pores-treatment-in-trivandrum/", "Open pores treatment"] },
  { tab: "Loose skin", img: [A + "anti-aging-before-scaled-1.webp", "Indian woman with early loss of firmness on the cheeks and jawline", 1920, 2560], title: "Loose skin on the face and neck",
    text: "From our 30s, collagen drops and skin starts to soften along the jawline and neck. MNRF heat firms the existing collagen and triggers new collagen, giving a tighter, more defined look without surgery.",
    more: ["Firmer cheeks and jawline", "Tighter neck skin", "Natural, gradual change"], rec: ["HIFU"], sessions: "3–4, every 4–6 weeks",
    link: ["/anti-aging-treatments/", "Anti-ageing treatments"] },
  { tab: "Fine lines", img: [A + "8193-e1740745969395.webp", "Fine lines and crepey skin around the eye on Indian skin", 1080, 1009], title: "Fine lines and wrinkles",
    text: "Fine lines show first where the skin is thinnest. MNRF thickens the skin and improves its firmness, so fine lines around the eyes, mouth and forehead soften. Deep expression lines usually need other treatments as well.",
    more: ["Softer lines", "Firmer, thicker skin", "Results build for months"], rec: ["PRP", "Exosomes"], sessions: "3, every 4–6 weeks" },
  { tab: "Stretch marks", img: [B + "147-9.webp", "Stretch marks on the tummy", 1080, 1080], title: "Stretch marks",
    text: "Stretch marks are torn support fibres under the skin, often after pregnancy, growth spurts or weight change. Deeper body MNRF rebuilds collagen inside the marks, so they become flatter and less noticeable.",
    more: ["Tummy, hips, thighs, arms and buttocks", "Works on old white marks", "Flatter, narrower marks"], rec: ["PRP"], sessions: "3–5, every 4–6 weeks",
    link: ["/how-can-you-reduce-stretch-marks-with-advanced-treatments/", "Reducing stretch marks"] },
  { tab: "Rough texture", img: [B + "233-5.webp", "Rough, uneven texture on an Indian cheek", 1080, 1080], title: "Rough, uneven texture",
    text: "Old breakouts, sun and oil leave skin bumpy and uneven. MNRF smooths the surface from underneath, so skin feels softer and looks more even in daylight.",
    more: ["Smoother skin surface", "More even look in photos", "Make-up sits better"], rec: ["Chemical peel"], sessions: "2–3, every 4 weeks" },
];

// Scar-type self-check. Profile drawings: cross-section of the skin surface.
const skin = (d, extra = "") => `<svg viewBox="0 0 120 44" aria-hidden="true"><path d="${d}" fill="#e8cdae" stroke="#a87c55" stroke-width="1.4" stroke-linejoin="round"/>${extra}</svg>`;
const scarTypes = [
  ["Rolling scars", 3, "Very well", "Wide, shallow dips with soft, sloping edges. Skin looks wavy, especially under side light.",
    "MNRF on its own often works well. Tethered scars may also need subcision.",
    skin("M0 14 C14 14 18 27 30 27 C42 27 46 14 60 14 C74 14 78 27 90 27 C102 27 106 14 120 14 V44 H0 Z")],
  ["Boxcar scars", 2, "Well", "Round or oval dents with sharp, straight edges and a flat base, often on the cheeks and temples.",
    "Shallow boxcars respond well. Deep ones may need TCA CROSS or CO2 laser in the plan.",
    skin("M0 14 H22 V27 H44 V14 H76 V27 H98 V14 H120 V44 H0 Z")],
  ["Ice-pick scars", 1, "Partly", "Narrow, deep holes, like large open pores. They are small at the surface but go deep.",
    "We usually treat these first with TCA CROSS, then use MNRF for the skin around them.",
    skin("M0 14 H31 L35 39 L39 14 H81 L85 37 L89 14 H120 V44 H0 Z")],
  ["Raised scars", 0, "Not suitable", "Firm bumps above the skin surface, or keloids that grow beyond the original spot.",
    "MNRF isn't used here. Raised scars are treated with injections or other methods.",
    skin("M0 14 H34 C42 14 42 3 60 3 C78 3 78 14 86 14 H120 V44 H0 Z")],
  ["Dark or red marks", 0, "Not the first choice", "Flat brown or red spots left after pimples. They are a colour change, not a dent.",
    "These fade better with peels, pigment lasers and a home routine. MNRF is for dents.",
    skin("M0 14 H120 V44 H0 Z", '<ellipse cx="30" cy="14" rx="9" ry="2.6" fill="#8a5a36" opacity=".75"/><ellipse cx="66" cy="14" rx="7" ry="2.2" fill="#b0473f" opacity=".6"/><ellipse cx="96" cy="14" rx="8" ry="2.4" fill="#8a5a36" opacity=".6"/>')],
];
const scarCards = `
 <div class="cp-grid cp-grid--3 cp-swipe">
 ${scarTypes.map(([t, n, fit, look, plan, svg]) => `<article class="cp-card cp-depth cp-scar">${svg}<h3 class="font-serif">${t}</h3><p>${look}</p><div class="cp-bar" aria-hidden="true">${[1, 2, 3].map((x) => `<i${x <= n ? ' class="on"' : ""}></i>`).join("")}</div><div class="cp-meta"><div><b>How MNRF does:</b> ${fit}</div><div><b>Our plan:</b> ${plan}</div></div></article>`).join("\n ")}
 </div>${k.swipeHint}`;

// The page's original packages: 1, 2 and 3 sessions. No prices are published yet.
const packages = [
  ["1 Session", "Starter", "Try MNRF on one concern, or top up the results of an earlier course.", ["Top-up", "Mild concerns"], "Mild texture, open pores, or a yearly top-up after a full course", "1–3 days"],
  ["2 Sessions", "Short course", "Two sessions 4 to 6 weeks apart for mild acne scars, pores and early fine lines.", ["Mild scars", "Pores"], "Mild acne scars, open pores, early fine lines", "1–3 days after each"],
  ["3 Sessions", "Full course", "Our full course for pitted acne scars, loose skin and stretch marks. Most people need 3 to 4 sessions, so this covers most plans.", ["Acne scars", "Tightening"], "Moderate acne scars, loose skin on the face or neck, stretch marks", "1–3 days after each"],
];
const packageCards = `
 <div class="cp-grid cp-grid--3 cp-swipe">
 ${packages.map(([n, lvl, d, tags, best, down]) => `<article class="cp-card cp-peel"><div class="cp-peel-top"><h3 class="font-serif" style="white-space:nowrap">${n}</h3><span class="cp-lvl">${lvl}</span></div><p>${d}</p><div>${tags.map((t) => `<span class="cp-tag">${t}</span>`).join("")}</div><details class="cp-pd"><summary>Details ${plus}</summary><dl><dt>Best for</dt><dd>${best}</dd><dt>Downtime</dt><dd>${down}</dd><dt>Gap between sessions</dt><dd>4–6 weeks</dd></dl></details><div class="cp-book"><a href="/appointment/">Book now</a></div></article>`).join("\n ")}
 </div>${k.swipeHint}`;

const faqs = [
  ["Will MNRF remove my acne scars completely?", "No treatment removes acne scars 100%, and we won't promise that. MNRF makes pitted scars shallower and much less noticeable. Most people see a clear change after 3 to 4 sessions. Deep ice-pick scars usually need TCA CROSS as well."],
  ["How many MNRF sessions will I need?", "Most people need 3 to 4 sessions, about a month apart (4 to 6 weeks). Mild pores or texture may need 2 or 3. Deep acne scars and old stretch marks can need 5. Your doctor will give you a number at your consultation."],
  ["Does MNRF hurt?", "We apply numbing cream for 30 to 45 minutes first. Most people feel prickling and warmth, a bit stronger over the jaw and forehead. It's uncomfortable at times but very manageable, and we can pause whenever you need."],
  ["When can I go back to work after MNRF?", "Most people go back to work in a day or two. Expect redness like mild sunburn and tiny dots in a grid pattern for 1 to 3 days. Deeper scar settings can take 2 to 3 days to settle, so many people book their session before a weekend."],
  ["Is MNRF safe for Indian skin? Will it cause dark patches?", "MNRF suits Indian skin well, because most of the heat goes under the surface. Any heat treatment can still leave temporary dark marks if the settings are too strong or the skin gets sun afterwards. We set the energy for your skin type and ask you to wear sunscreen every day."],
  ["How much does MNRF cost in Trivandrum?", "The cost depends on the area treated, how deep your scars are, the number of sessions and any add-ons like PRP. We offer 1, 2 and 3-session packages. Your doctor will tell you the full cost of your plan at the consultation, before you start."],
  ["MNRF or CO2 laser: which is better for acne scars?", "Both work. MNRF has shorter downtime and a lower risk of dark marks on brown skin. <a href=\"/co2-fractional-laser/\">CO2 laser</a> resurfaces the top layer as well, which helps very deep scars but takes 5 to 7 days to heal. For some scars we use both over a course."],
  ["Can I get MNRF if I still get pimples?", "Not over active, inflamed pimples, because needling can spread the infection. If you still get breakouts, we first bring them under control with medicines or peels, then start MNRF for the scars."],
  ["How long do MNRF results last?", "Scars that have filled in with new collagen stay improved. Your skin keeps ageing, so for firmness and pores, a top-up session once a year helps keep results. Daily sunscreen protects your collagen."],
  ["Where can I get MNRF treatment in Kerala?", "Facelit offers MNRF at our clinics in <a href=\"/locations/trivandrum/\">Trivandrum (Kowdiar)</a>, <a href=\"/locations/karunagappalli/\">Karunagappally (Kollam)</a> and <a href=\"/locations/guruvayur/\">Guruvayur (Thrissur)</a>. Call your nearest clinic or book online for a consultation."],
];

const sections = [
  k.hero({
    tags: ["Skin", "Vivace MNRF", "Doctor-led"], h1: "MNRF Treatment in Trivandrum",
    img: [HERO, "Doctor treating acne scars on an Indian woman's cheek with a Vivace MNRF handpiece at Facelit"], pos: "center 40%",
    intro: "Pitted acne scars that make-up can't hide? MNRF uses fine needles and heat to rebuild collagen under the scar. Most people need 3 to 4 sessions, about a month apart. It also tightens open pores and loose skin, and because most of the heat stays under the surface, it suits Indian skin when the settings are right.",
    facts: [["30–60 min", "Treatment time"], ["1–3 days", "Redness"], ["3–4", "Sessions for most"], ["4–6 weeks", "Between sessions"]],
    cta2: ["#finder", "Find your plan"],
  }),
  k.jump([["overview", "Overview"], ["scars", "Scar types"], ["finder", "Find your plan"], ["concerns", "Concerns"], ["cost", "Packages &amp; cost"], ["process", "Process"], ["results", "Results"], ["aftercare", "Aftercare"], ["compare", "Compare"], ["faq", "FAQs"]]),

  shell("overview", `
 <div class="cp-split">
 <div>
 <p class="cp-eyebrow">Treatment overview</p>
 <h2 class="cp-h2 font-serif">What is MNRF Treatment?</h2>
 <div class="cp-prose">
 <p>MNRF stands for microneedling radiofrequency. A handpiece with very fine needles presses into the skin, and each needle releases a short burst of radiofrequency heat at its tip. The needles make tiny channels, and the heat warms the deeper layer of the skin, where collagen is made.</p>
 <p>Your skin repairs both by making fresh collagen and elastin over the next 3 to 6 months. That new collagen pushes up the floor of pitted scars, firms the skin around open pores and tightens loose skin. Because the heat is released under the surface, the top layer heals fast and the risk of dark marks on brown skin stays low.</p>
 </div>
 ${k.reviewer(UPDATED)}
 <details class="cp-more">
 <summary>Read more: MNRF vs plain microneedling ${plus}</summary>
 <div class="cp-prose">
 <p>Plain microneedling relies on the needles alone. MNRF adds heat at the needle tip, which gives:</p>
 ${list(["<b>Stronger collagen building</b>, so deeper scars and loose skin respond better.", "<b>Real tightening</b> from the heat, which needles alone can't give.", "<b>Treatment at the right depth</b>, shallow for pores and deeper for scars, in the same session.", "<b>Fewer sessions</b> for many people with moderate to deep scars."])}
 <p>For glow, mild marks and very sensitive skin, <a href="/microneedling/">plain microneedling</a> can be the gentler choice. Your doctor will tell you which one suits your skin.</p>
 </div>
 </details>
 <div class="cp-layers" aria-label="How MNRF works">
 <div class="cp-layer"><i style="background:#e9d3b8"></i><div><b>1. Fine needles</b><span>Make tiny channels in the skin, too small to scar.</span></div></div>
 <div class="cp-layer"><i style="background:#c4945f"></i><div><b>2. Radiofrequency heat</b><span>Released at the needle tips, under the surface, where scars sit.</span></div></div>
 <div class="cp-layer"><i style="background:#7d5530"></i><div><b>3. New collagen</b><span>Builds for 3 to 6 months, lifting scars and firming skin.</span></div></div>
 </div>
 </div>
 <div class="cp-stack" style="grid-template-columns:minmax(0,1fr)">
 ${img(B + "233-5.webp", "Close-up of uneven texture and open pores on Indian skin, the kind of skin MNRF treats", 1080, 1080, "cp-img cp-img--43")}
 <figure style="margin:0"><img src="${B}238-MNRF-infographic-1-1.webp" alt="MNRF in three steps: numbing cream for 30 to 45 minutes, the MNRF device over the area, then the face is cleansed" width="1207" height="619" class="cp-img cp-img--diagram" style="aspect-ratio:1207/619" loading="lazy" decoding="async"><figcaption class="cp-note">An MNRF session in three steps: numbing cream for 30 to 45 minutes, MNRF over the area, then your skin is cleansed and soothed.</figcaption></figure>
 </div>
 </div>`),

  shell("scars", `${head("Check your scars", "Which Acne Scars Do You Have?", "MNRF works very well on some scars and hardly at all on others. Find yours below. Quick check: stand side-on to a window and look in a mirror. Scars that cast a shadow are dents, and those are the ones MNRF treats.")}
 ${scarCards}
 <p class="cp-note">Most people have a mix of scar types. Your doctor will check them under good light and build one plan for all of them. Read more on <a href="/how-to-fade-acne-scars-on-dark-skin/">fading acne scars on dark skin</a>.</p>`),

  shell("finder", `${head("Find your plan", "Which MNRF Plan Is Right for You?", "Pick what bothers you most and how much downtime you can take. You'll see the plan our doctors most often suggest. We confirm your final plan at your consultation.")}
 ${k.finder({ q1: "What would you most like to fix?", q2: { label: "How much downtime can you take?", dt: "Your settings", options: [["light", "Back to work the next day"], ["deep", "2 to 3 days of redness is fine"]] }, results: finderResults })}`),

  shell("", `${head("What to expect", "Benefits of MNRF Treatment", "One treatment for scars, pores and loose skin, working through your skin's own collagen.")}${k.benefitsGrid(benefits)}`),

  shell("device", `${head("Our technology", "Vivace MNRF at Facelit", "Results depend on the machine and on the doctor who sets it. Here's what we use.")}
 ${k.machine({ imgSrc: MACHINE, imgAlt: "Vivace MNRF microneedling radiofrequency machine at Facelit, Trivandrum", w: 320, h: 740,
   name: "Vivace MNRF", text: "Vivace is a medical-grade microneedling radiofrequency system. Its motorised handpiece sends fine needles straight into the skin and releases radiofrequency heat at the depth your doctor sets, so scars, pores and loose skin are each treated at the right layer. The handpiece also has built-in LED light.",
   tags: ["Microneedling + radiofrequency", "Adjustable depth", "Sterile single-use tips", "Face, neck &amp; body"],
   specs: [["Adjustable depth", "Shallow for pores, deeper for scars"], ["RF heat", "Released under the skin surface"], ["Motorised", "Needles go in straight and evenly"], ["Single-use tip", "A sterile tip for every patient"]],
   link: ["/vivace-mnrf/", "See the Vivace MNRF machine"] })}`),

  shell("concerns", `${head("Is it right for you?", "Skin Problems MNRF Can Treat", "Tap a concern to see how MNRF helps, what we may pair it with and how many sessions you may need.")}
 ${k.concernTabs("concerns", concerns)}`),

  shell("cost", `${head("Packages &amp; cost", "MNRF Treatment Cost in Trivandrum", "Choose 1, 2 or 3 sessions. You'll know the full cost of your plan at your consultation, before you start.")}
 ${packageCards}
 <div class="cp-two" style="margin-top:2rem">
 <div class="cp-card"><h3 class="font-serif">What decides the cost</h3>${list(["<b>The area:</b> face only, face and neck, or a body area such as the tummy", "<b>Your scars:</b> deeper scars need deeper settings and sometimes more sessions", "<b>Number of sessions:</b> most plans need 3 to 4, and we offer 1, 2 and 3-session packages", "<b>Add-ons:</b> PRP, subcision or TCA CROSS, only if your scars need them"])}</div>
 <div class="cp-card"><h3 class="font-serif">Before you pay, you'll know</h3>${list(["Your scar types and what MNRF can and can't do for them", "How many sessions you're likely to need", "The total cost of the plan, not just one session", "What downtime to plan for after each session"])}</div>
 </div>
 <p class="cp-note">*T&amp;C apply. Get in touch with our team to learn more.</p>`),

  shell("process", `
 <div class="bg-forest text-cream cp-shell">
 <p class="text-[11px] font-medium tracking-[0.15em] text-cream/60 uppercase">Your appointment</p>
 <h2 class="mt-4 max-w-3xl font-serif text-3xl leading-tight tracking-tight text-cream sm:text-4xl lg:text-5xl">MNRF Procedure: Step by Step</h2>
 ${k.processTabs([
   { tab: "01 · Before", img: [A + "about-hero.webp", "Facelit doctor consulting an Indian patient about acne scars before MNRF", 1151, 768], lead: "Your first visit is a consultation. Your doctor checks your scars and skin and agrees a plan with you.",
     items: ["Your doctor examines your scars under good light and checks which types you have.", "Tell us about medicines, cold sores, keloids, pregnancy, and any pacemaker or metal implants.", "Isotretinoin needs to be stopped for about 6 months first.", "Stop retinoids, glycolic or salicylic acid and scrubs 5 to 7 days before.", "Avoid sun and tanning for 2 weeks before.", "Come with clean skin and no make-up."] },
   { tab: "02 · During", img: [HERO, "Doctor using a Vivace MNRF handpiece on an Indian patient's cheek", 1080, 1080], lead: "Plan for about 1.5 hours in clinic, including 30 to 45 minutes of numbing.",
     items: ["Your skin is cleansed and numbing cream goes on for 30 to 45 minutes.", "The numbing cream is removed and the skin is disinfected.", "Your doctor sets the needle depth and energy for each area.", "The handpiece is pressed over the skin in passes. You'll feel prickling and warmth.", "Treatment itself takes 30 to 60 minutes, depending on the area.", "A soothing serum and sunscreen go on before you leave."] },
   { tab: "03 · After", img: [A + "skin-after-1-scaled.webp", "Indian woman with calm, smoother skin after a course of MNRF", 1920, 2560], lead: "Your skin will look like it has mild sunburn for a day or two. The full aftercare plan is below.",
     items: ["Redness and warmth for 1 to 3 days.", "Tiny dots in a grid pattern that fade in 2 to 4 days.", "Mild swelling, more along the jaw or under the eyes.", "Dryness and light flaking around days 3 to 5.", "No make-up for 24 hours.", "Next session in 4 to 6 weeks."] },
 ])}
 </div>`, "p-0"),

  shell("results", `
 <div class="cp-split cp-split--top">
 <div>
 ${head("Recovery &amp; results", "MNRF Results Timeline", "MNRF works through your own collagen, so the change is gradual and keeps building after each session.")}
 ${k.timeline([["Day 1–3", "Red &amp; warm", "Skin looks like mild sunburn, with tiny dots in a grid pattern."], ["Day 3–7", "Settling", "Dots fade, light flaking passes and skin feels smoother."], ["Weeks 4–6", "Collagen builds", "Pores look tighter and texture improves. Time for the next session."], ["After 3–4 sessions", "Lasting change", "Scars are shallower and skin is firmer. Results keep improving for 3 to 6 months."]])}
 <div class="cp-card" style="margin-top:1.5rem"><h3 class="font-serif">Planning for a wedding or event?</h3>${list(["Start 4 to 5 months before the day, so you can fit in 3 or 4 sessions", "Book your last MNRF session at least 4 to 6 weeks before", "Book each session before a weekend or day off", "Don't try anything new on your skin in the final 2 weeks"])}</div>
 </div>
 <div>
 <div class="cp-gallery">
 <figure>${img(A + "skin-before-1-scaled.webp", "Indian woman with acne scars and marks before treatment", 1920, 2560, "cp-img").replace('class="cp-img"', 'class="cp-img" style="aspect-ratio:3/4"')}<figcaption>Before</figcaption></figure>
 <figure>${img(A + "skin-after-1-scaled.webp", "The same Indian woman with smoother skin after a course of treatment", 1920, 2560, "cp-img").replace('class="cp-img"', 'class="cp-img" style="aspect-ratio:3/4"')}<figcaption>After a course</figcaption></figure>
 </div>
 <p class="cp-note">Model images. Results vary with your skin, scar type and number of sessions.</p>
 <div class="cp-two cp-two--tight" style="margin-top:1rem">
 <div class="cp-card"><h3 class="font-serif">A good fit if you</h3>${list(["Have pitted acne scars (rolling or boxcar)", "Have open pores or rough texture", "Have early loose skin on the face or neck", "Want results with a short recovery"])}</div>
 <div class="cp-card"><h3 class="font-serif">Wait if you have</h3>${list(["Active, inflamed acne or a skin infection", "Taken isotretinoin in the last 6 months", "A fresh tan or sunburn", "A tendency to form keloids"], warn)}</div>
 </div>
 </div>
 </div>`),

  shell("", `${head("Treatment areas", "MNRF for Face and Body", "Adjustable needle depth means we can treat thin and thick skin safely.")}
 ${k.areas([["Face", "Acne scars, pores, texture, fine lines"], ["Jawline &amp; neck", "Loose skin and neck lines"], ["Chest", "Crepey skin and sun damage"], ["Hands", "Thin, crepey skin"], ["Tummy", "Stretch marks and loose skin"], ["Thighs &amp; buttocks", "Stretch marks"]])}`),

  shell("aftercare", `
 <div class="cp-split cp-split--top">
 <div>${head("Aftercare", "MNRF Aftercare", "Good aftercare helps you heal fast and protects brown skin from dark marks.")}${tabs("aftercare", [
   { tab: "First 48 hours", body: `<div class="cp-two cp-two--tight"><div class="cp-card"><h3 class="font-serif">Do</h3>${list(["Wash gently with cool water and a mild cleanser", "Use only the soothing cream you're given", "Use sunscreen, even indoors near windows", "Sleep on a clean pillowcase"])}</div><div class="cp-card"><h3 class="font-serif">Avoid</h3>${list(["Make-up for 24 hours", "Gym, sauna, steam and swimming", "Direct sun and heat", "Touching or scratching the dots"], warn)}</div></div>` },
   { tab: "Days 3–7", body: `<div class="cp-two cp-two--tight"><div class="cp-card"><h3 class="font-serif">Do</h3>${list(["SPF 30 to 50 every day, reapplied outdoors", "Keep skin well moisturised", "Let flakes and tiny scabs fall off on their own", "Drink plenty of water"])}</div><div class="cp-card"><h3 class="font-serif">Avoid</h3>${list(["Retinoids and acids for 5 to 7 days", "Scrubs and face brushes", "Waxing, threading or facials on the area", "Picking at dry skin"], warn)}</div></div>` },
   { tab: "Between sessions", body: `<div class="cp-two cp-two--tight"><div class="cp-card"><h3 class="font-serif">Morning</h3>${list(["Gentle cleanser", "Serum your doctor suggests", "Moisturiser", "Sunscreen, reapplied outdoors"])}</div><div class="cp-card"><h3 class="font-serif">Night</h3>${list(["Gentle cleanser", "Treatment cream your doctor suggests", "Barrier-repair moisturiser", "Next session in 4 to 6 weeks"])}</div></div>` },
 ])}</div>
 <div class="cp-split-sep">${head("Your skin type", "MNRF for Every Skin Type", "")}<div class="cp-faq cp-faq--compact">${accordion([
   ["Indian and brown skin", "MNRF suits brown skin well because the heat goes under the surface. If you tend to get dark marks, your doctor may start you on a skin-prep routine 2 weeks before, and uses careful settings."],
   ["Oily, acne-prone skin", "A good fit for scars and pores once breakouts are under control. We never treat over active, inflamed pimples."],
   ["Sensitive skin", "We start with gentler settings and build up over the course, with calming care afterwards."],
   ["Dry skin", "Expect a little more flaking. A barrier-repair moisturiser for the first week helps."],
   ["Mature skin", "Good for firmness, fine lines and crepey neck skin. For deeper sagging, your doctor may suggest HIFU as well."],
 ])}</div></div>
 </div>`),

  shell("compare", `${head("Compare treatments", "MNRF vs Microneedling, CO2 Laser and Chemical Peels", "How MNRF compares with other treatments for acne scars, pores and texture.")}
 ${k.compareTable(["MNRF (Vivace)", '<a href="/microneedling/">Microneedling</a>', '<a href="/co2-fractional-laser/">CO2 laser</a>', '<a href="/chemical-peel-treatment/">Chemical peel</a>'], [
   ["Best for", "Pitted scars, pores, loose skin", "Mild scars, pores, glow", "Deep scars, wrinkles, texture", "Marks, pigmentation, dullness"],
   ["How it works", "Needles with radiofrequency heat", "Needles only", "Laser resurfacing + heat", "Acid removes the top layer"],
   ["Skin tightening", "Yes", "Mild", "Yes", "No"],
   ["Downtime", "1–3 days", "1–3 days", "5–7 days", "0–7 days"],
   ["Sessions", "3–4", "3–6", "3–5", "4–6"],
   ["Risk of dark marks on brown skin", "Low", "Very low", "Moderate (managed with care)", "Low with the right peel"],
 ])}`),

  shell("", `
 <div class="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
 <div class="lg:sticky lg:top-28 lg:self-start">
 <p class="cp-eyebrow">Why Facelit</p>
 <h2 class="cp-h2 font-serif">Why Choose Facelit for MNRF in Kerala?</h2>
 <p class="cp-lead">What to look for in any MNRF clinic, and how we meet it.</p>
 <figure style="margin:0">${img("/wp-content/uploads/2026/07/devi.webp", "Dr. Devi KR, MBBS, MD, founder of Facelit Aesthetics and Longevity Clinic", 1143, 1376, "cp-img cp-img--wide cp-img--doc")}<figcaption class="cp-note">Dr. Devi KR, MBBS, MD. <a href="/about-us/">Meet our doctor</a></figcaption></figure>
 </div>
 ${k.whyList([
   ["A doctor checks your scars first", "A doctor examines your skin, finds your scar types and tells you honestly what MNRF can and can't do, before any treatment starts."],
   ["Settings for Indian skin", "Depth and energy are set for your skin type and each area, to keep the risk of dark marks low."],
   ["Vivace MNRF, with a fresh tip every time", "A medical-grade machine with sterile, single-use tips for every patient."],
   ["A clear plan and cost upfront", "You'll know the number of sessions, the gap between them and the total cost before you start."],
   ["Follow-up at every session", "We check your progress, adjust the settings and change the plan if your skin needs something different."],
 ])}
 </div>`),

  shell("", `${head("Safety first", "MNRF Side Effects and Who Should Wait", "MNRF is safe when a trained team does it with the right settings. Here's what's normal and when to wait.")}
 <div class="cp-two">
 <div class="cp-card"><h3 class="font-serif">Common and short-lived</h3>${list(["Redness and warmth for 1 to 3 days", "Tiny grid-pattern dots that fade in a few days", "Mild swelling, more along the jaw or under the eyes", "Dryness or light flaking", "A few small breakouts as skin settles (less common)", "Temporary dark marks on brown skin, mostly after sun exposure"])}</div>
 <div class="cp-card"><h3 class="font-serif">Talk to your doctor first if you</h3>${list(["Are pregnant or breastfeeding", "Have active acne, infection, cold sores or eczema", "Have taken isotretinoin in the last 6 months", "Have a pacemaker or metal implants near the area", "Have a bleeding disorder or take blood thinners", "Tend to form keloids or raised scars"], warn)}</div>
 </div>`),

  shell("faq", `${head("Questions", "MNRF Treatment FAQs", "")}
 <div class="cp-faq" data-faq>
 ${accordion(faqs, false, 6)}
 </div>
 <div class="cp-center"><button type="button" class="cp-showmore" data-faqmore aria-expanded="false">More questions</button></div>`),

  shell("", `${head("Related treatments &amp; reading", "Explore More for Acne Scars", "")}
 ${k.links([["/acne-scar-treatment-in-trivandrum/", "Treatment", "Acne scar treatment in Trivandrum"], ["/vivace-mnrf/", "Technology", "Vivace MNRF machine"], ["/microneedling/", "Treatment", "Microneedling with Dermapen"], ["/co2-fractional-laser/", "Treatment", "CO2 fractional laser"], ["/how-to-fade-acne-scars-on-dark-skin/", "Guide", "Fading acne scars on dark skin"], ["/how-to-get-rid-of-chickenpox-scars-on-face/", "Guide", "Chickenpox scars on the face"]])}`),

  k.cta("Not sure if MNRF is right for your scars?", "Book a consultation. A doctor will check your scar types and skin, and tell you how many sessions you need and what it will cost."),
];

k.writePage(process.argv[2], sections, {
  // Title and description come from the SEO roadmap sheet; keep them as written.
  title: "MNRF Treatment for Acne Scars & Pores | Facelit Trivandrum",
  desc: "MNRF (microneedling radiofrequency) in Trivandrum, Kollam and Guruvayur for acne scars, open pores, fine lines and loose skin. Doctor-led, with clear pricing.",
  image: "https://facelit.in" + HERO,
  faqs,
  reviewed: { date: "2026-12-09" },
  procedure: { name: "MNRF (Microneedling Radiofrequency)", procedureType: "https://schema.org/PercutaneousProcedure", bodyLocation: "Face, neck, jawline, chest, hands, abdomen, thighs",
    howPerformed: "After numbing cream for 30 to 45 minutes, a doctor passes a Vivace MNRF handpiece over the skin. Fine needles enter the skin and release radiofrequency heat at a set depth, which triggers new collagen.",
    preparation: "Doctor consultation; stop retinoids and acids 5 to 7 days before; avoid sun and tanning for 2 weeks; no isotretinoin in the last 6 months.",
    followup: "No make-up for 24 hours, avoid heat and exercise for 48 hours, use sunscreen daily, avoid retinoids and acids for 5 to 7 days. Repeat every 4 to 6 weeks, usually 3 to 4 sessions." },
  crumbs: [["Home", "https://facelit.in/"], ["Skin Treatments", "https://facelit.in/skin-treatments/"], ["MNRF Treatment", "https://facelit.in/mnrf-treatment/"]],
});
