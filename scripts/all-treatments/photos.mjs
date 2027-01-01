// Photos for the remaining treatment and hub pages: confident hero with a caption strip, photo tiles in the plan finder,
// matching concern photos, no before/after pairs, treatment photos on the hub cards, booking banner above the FAQs.
// Works on the finished page JSON, idempotent. Run after any page build, then scripts/compact/apply.mjs.
// Usage: node scripts/all-treatments/photos.mjs [slug ...]
import fs from "fs";
import { fileURLToPath } from "url";
import { cheerio } from "../treatment-kit/lead-form.mjs";
import { finderCss, hairCss, heroCss, heroStrip, pickerCss, pickerJs } from "../treatment-kit/photo-picker.mjs";

const N = "/wp-content/uploads/2026/12/", A = "/wp-content/uploads/2026/08/", J = "/wp-content/uploads/2026/07/", M = "/wp-content/uploads/2026/11/";
/* photo library: [src, alt, w, h, focus] */
const P = {
  lines: [N + "fine-lines-crows-feet-indian-skin.webp", "Fine lines and crow's feet around an Indian woman's eye", 1200, 904],
  wrinkles: [N + "wrinkles-ageing-skin-indian-woman.webp", "Indian woman with forehead lines, smile lines and early sagging", 1200, 904],
  jaw: [N + "sagging-jawline-indian-woman.webp", "Loose skin and a softer jawline on an Indian woman's lower face", 1000, 750],
  neck: [N + "crepey-neck-lines-indian-woman.webp", "Neck lines and loose skin on an Indian woman's neck", 1000, 750],
  frown: [N + "frowning-indian-woman-frown-lines.webp", "Frown lines between an Indian woman's eyebrows", 1000, 750],
  crepey: [N + "crepey-under-eye-skin-fine-lines.webp", "Crepey skin and fine lines under an Indian woman's eye", 900, 675],
  dark: [J + "654-Dark-Circles1.webp", "Dark circles and tired under-eyes on brown skin", 1080, 1080],
  scars: [N + "acne-scars-pitted-indian-man.webp", "Pitted acne scars on an Indian man's cheek", 1200, 904],
  acne: [N + "acne-pimples-marks-indian-skin.webp", "Acne and dark marks on an Indian woman's cheek", 1200, 904],
  pores: [N + "open-pores-blackheads-indian-skin.webp", "Open pores and blackheads on Indian skin", 1200, 904],
  melasma: [N + "melasma-pigmentation-indian-skin.webp", "Melasma patches on an Indian woman's cheeks", 1200, 904],
  dull: [N + "dull-tanned-skin-indian-woman.webp", "Indian woman checking dull, uneven skin in a mirror", 1200, 904],
  freckles: [N + "dark-spots-freckles-indian-woman.webp", "Dark spots and uneven tone on an Indian woman's face", 1200, 904],
  tan: [N + "sun-tan-indian-man-arm-face.webp", "Sun tan line on an Indian man's arm", 1200, 904],
  lips: [N + "dark-lips-pigmentation-indian-woman.webp", "Close-up of an Indian woman's lips and lower face", 1200, 904],
  stretch: [J + "147-9.webp", "Stretch marks on the tummy", 1080, 1080],
  texture: [J + "233-5.webp", "Rough, uneven texture on the cheek", 1080, 1080],
  pcos: [N + "unwanted-facial-hair-upper-lip-chin-woman.webp", "Indian woman with unwanted facial hair", 1200, 904],
  pcosacne: [N + "acne-pimples-marks-indian-skin.webp", "Indian woman with jawline acne, a common sign of PCOS", 1200, 904],
  hairfall: [N + "hair-fall-brush-indian-woman.webp", "Indian woman worried about hair fall, looking at her hairbrush", 1000, 749],
  consult: [N + "dermatologist-consultation-kerala-clinic.webp", "Doctor examining an Indian woman's skin during a consultation", 1200, 800],
  desk: [A + "about-hero.webp", "Doctor talking through a plan with an Indian woman", 1151, 768, "80% center"],
  reception: [A + "contact-hero.webp", "Patient being welcomed at a clinic reception", 1746, 1164, "75% center"],
  young: [N + "smiling-indian-woman-glowing-skin.webp", "Smiling Indian woman with fresh, healthy skin", 1080, 720],
  bxforehead: [N + "botox-for-forehead-lines-indian-woman.webp", "Forehead lines on an Indian woman, a common reason for Botox treatment in Trivandrum", 997, 1000, "center 50%"],
  bxfrown: [N + "botox-for-frown-lines-indian-man.webp", "Deep frown lines between an Indian man's eyebrows, treated with Botox for frown lines", 1000, 991, "center 50%"],
  bxeyes: [N + "botox-for-crows-feet-indian-skin.webp", "Crow's feet beside an Indian woman's eye, treated with Botox for crow's feet", 998, 1000, "center 50%"],
  bxjaw: [N + "jaw-slimming-botox-indian-woman.webp", "Indian woman touching her wide jaw muscle, the area treated with jaw slimming Botox", 992, 1000, "center 50%"],
  bxsweat: [N + "botox-for-excessive-sweating-underarm.webp", "Underarm sweat patch on an Indian man's shirt, a concern for Botox for excessive sweating", 1000, 996, "center 50%"],
  bxprevent: [N + "baby-botox-indian-woman-smooth-skin.webp", "Young Indian woman with a smooth forehead, a typical age for asking about baby Botox", 993, 1000, "center 50%"],
  hxsag: [N + "hifu-for-sagging-cheeks-jowls-indian-woman.webp", "Sagging cheeks and early jowls on an Indian woman, a concern for a HIFU face lift", 1000, 997, "center 50%"],
  hxjaw: [N + "hifu-for-double-chin-jawline-indian-woman.webp", "Side view of a soft jawline and small double chin, a concern for HIFU for double chin", 1000, 995, "center 50%"],
  hxlines: [N + "hifu-skin-tightening-fine-lines-indian-skin.webp", "Fine lines and slightly loose cheek skin, a concern for HIFU skin tightening", 1000, 997, "center 50%"],
  hxbrows: [N + "hifu-brow-lift-tired-eyes-indian-woman.webp", "Tired-looking eyes and heavy upper eyelids on an Indian woman, a concern for a HIFU brow lift", 989, 1000, "center 50%"],
  hxneck: [N + "hifu-neck-tightening-neck-lines-indian-skin.webp", "Neck lines and crepey skin on an Indian woman, a concern for HIFU neck tightening", 991, 1000, "center 50%"],
  hxprevent: [N + "hifu-treatment-firm-skin-indian-woman.webp", "Indian woman with firm, healthy skin, thinking about HIFU to help prevent sagging", 990, 1000, "center 50%"],
  bxcheck: [N + "botox-consultation-doctor-checking-forehead-lines.webp", "Doctor checking an Indian woman's forehead lines before Botox treatment in Trivandrum", 1400, 921, "center 40%"],
  bxstep: [N + "botox-treatment-forehead-injection-indian-woman.webp", "Fine Botox injection near the forehead of a relaxed Indian woman", 1400, 920, "center 40%"],
  hxcheck: [N + "hifu-consultation-doctor-checking-jawline.webp", "Doctor checking an Indian woman's jawline before HIFU treatment in Trivandrum", 1400, 929, "center 40%"],
  hxafter: [N + "hifu-treatment-relaxed-indian-woman-mirror.webp", "Relaxed Indian woman holding a mirror at a skin clinic, illustrating HIFU treatment with no downtime", 1400, 928, "center 40%"],
  hifuhero: [N + "hifu-treatment-in-trivandrum-indian-woman-defined-jawline.webp", "Indian woman with a firm, defined jawline, HIFU treatment in Trivandrum", 1800, 1200, "72% center"],
  botoxhero: [N + "botox-treatment-in-trivandrum-confident-indian-woman.webp", "Confident Indian woman with a smooth, natural forehead, Botox treatment in Trivandrum", 1800, 1200, "62% center"],
  lounge: [N + "calm-confident-indian-woman-smooth-skin.webp", "Calm, confident Indian woman with smooth, natural skin", 1500, 1000, "75% center"],
  portrait: [A + "anti-aging-hero.webp", "Relaxed Indian woman with soft, hydrated skin", 1716, 1144, "75% center"],
  lift: [A + "skin-hero-1.webp", "Indian woman with a defined jawline and healthy, glowing skin", 1726, 1152, "82% center"],
  glossy: [N + "confident-indian-woman-thick-glossy-hair.webp", "Smiling Indian woman with plump, healthy skin and long hair", 1920, 1280],
  hair: [A + "hair-treatments-hero.webp", "Indian woman with glowing skin and long, healthy hair", 2159, 1440, "60% center"],
  couple: [N + "indian-couple-thick-healthy-hair.webp", "Smiling Indian couple with healthy skin and hair", 1920, 1280],
  man: [N + "confident-indian-man-thick-hair.webp", "Confident Indian man with clear, healthy skin", 1920, 1280],
  manhair: [N + "confident-indian-man-thick-hair.webp", "Confident Indian man with thick, healthy hair", 1920, 1280],
  longhair: [N + "confident-indian-woman-thick-glossy-hair.webp", "Smiling Indian woman with long, thick hair", 1920, 1280],
  bride: [N + "indian-bride-glowing-skin.webp", "Smiling bride with glowing skin and mehndi", 960, 720],
  drip: [J + "466-iv-drip-tvm-1.webp", "IV drip bag on a stand", 515, 515],
  family: [N + "indian-mother-daughter-active-at-home.webp", "Active Indian mother playing with her daughter at home", 720, 480],
  health: [N + "indian-mother-daughter-healthy-life.webp", "Happy Indian mother and daughter at home", 720, 480],
  move: [N + "indian-woman-walking-confidently.webp", "Indian woman walking with energy and confidence", 720, 480, "30% center"],
  friends: [N + "indian-women-friends-enjoying-photo.webp", "Indian women smiling together for a photo", 720, 480],
  belly: [N + "belly-fat-weight-concern-indian-woman.webp", "Indian woman measuring her waist", 1200, 904],
  active: [A + "obesity-weight-management-hero.webp", "Active, smiling Indian woman with water and fruit", 1769, 1180, "88% center"],
  start: [N + "indian-woman-starting-weight-plan.webp", "Smiling Indian woman ready to start her weight plan", 1200, 900, "center 20%"],
  tape: [N + "confident-fit-indian-woman-measuring-waist.webp", "Confident, fit Indian woman measuring her waist", 1500, 1000, "75% center"],
  mnrf: [J + "256-r.webp", "Doctor treating acne scars on a woman's cheek with a microneedling radiofrequency handpiece", 1080, 1080],
  blood: [N + "prp-blood-sample-indian-woman.webp", "Small blood sample being taken from an Indian woman's arm for PRP", 1000, 749],
  tubes: [N + "prp-centrifuge-separated-tubes.webp", "Blood tubes separated in a centrifuge to collect the platelets", 1000, 749],
  hairline: [N + "receding-hairline-indian-man.webp", "Receding hairline on an Indian man", 1000, 749],
  part: [N + "widening-hair-part-indian-woman.webp", "Widening hair part on an Indian woman", 1000, 749],
  postpartum: [N + "postpartum-hair-fall-indian-mother.webp", "Indian mother noticing hair fall after pregnancy", 1000, 749],
  dandruff: [N + "dandruff-flaky-scalp-indian.webp", "Dandruff and a flaky scalp in black Indian hair", 1000, 749],
  exoscalp: [N + "exosome-solution-scalp-parting.webp", "Exosome solution being applied along a hair parting", 1000, 749],
  scalp: [N + "scalp-examination-hair-loss-indian-man.webp", "Doctor checking an Indian man's scalp", 1000, 749],
  comb: [N + "healthy-hair-indian-man-combing.webp", "Indian man combing thick, healthy hair", 1000, 749],
  peel: [N + "chemical-peel-treatment-indian-woman.webp", "Chemical peel being brushed onto an Indian woman's cheek", 1500, 1000],
  hydra: [N + "original-hydrafacial-elite-treatment-indian-woman.webp", "HydraFacial treatment on an Indian woman's cheek", 1500, 1000],
  pen: [N + "microneedling-dermapen-4-indian-woman.webp", "Microneedling with a Dermapen 4 on an Indian woman's cheek", 1500, 1000],
  co2: [N + "co2-fractional-laser-treatment-indian-woman.webp", "CO2 fractional laser treatment on an Indian woman wearing eye shields", 1500, 1000],
  pico: [N + "pico-450-laser-treatment-indian-woman.webp", "Pico laser treatment on an Indian woman wearing eye shields", 1500, 1000],
  exoskin: [N + "exosome-skin-treatment-indian-woman.webp", "Exosome serum being applied to an Indian woman's cheek", 1500, 1000],
  cmslim: [M + "cm-slim-machine.webp", "CM Slim body sculpting machine"], hifu: [M + "ultraformer-iii-machine.webp", "Ultraformer III HIFU machine"], laser: [M + "gentlemax-pro-machine.webp", "Candela GentleMax Pro laser hair reduction machine"],
};
const hairTile = { hairfall: "hair-concern-fall", hairline: "hair-concern-hairline", part: "hair-concern-part", postpartum: "hair-concern-postpartum", dandruff: "hair-concern-scalp", exoscalp: "hair-concern-exosome" };
const tile = (k) => `<img src="${N}${hairTile[k] || "ct-" + k.replace("pcosacne", "acne")}.webp" alt="" width="${hairTile[k] ? 220 : 320}" height="${hairTile[k] ? 220 : 320}" loading="lazy" decoding="async">`;

/* treatment cards on the hubs, by the page they link to */
const CARD = {
  "/chemical-peel-treatment/": "peel", "/hydrafacial-treatments/": "hydra", "/microneedling/": "pen", "/co2-fractional-laser/": "co2", "/pico-450-laser/": "pico", "/exosomes-skin-treatment/": "exoskin", "/mnrf-treatment/": "mnrf",
  "/exosomes-hair-treatments/": "exoscalp", "/gfc-hair-treatment/": "part", "/hair-prp/": "manhair", "/qr678-hair-growth/": "longhair",
  "/botox-treatments/": "botoxhero", "/hydrating-fillers-treatment/": "glossy", "/profhilo-treatment/": "portrait", "/hifu/": "hifuhero", "/prp-face-treatment/": "young", "/glutathione-iv-drip/": "drip", "/cm-slim/": "active", "/body-contouring/": "tape",
  "/medical-weight-management/": "desk", "/weight-loss-injections/": "health", "/glp-1-weight-loss/": "friends", "/nutrition-counselling/": "active", "/lifestyle-coaching/": "family", "/body-composition-analysis/": "start",
};

/* per page. hero: [photo, title, sub, points]; finder: chip -> photo; proc: photo per step (null keeps it); ov: overview photos;
   res: two results photos + captions; ban: booking banner [photo, eyebrow, heading, text, button] */
const SKINCHECK = ["consult", "A skin check comes first"];
const PAGES = {
  "botox-treatments": { hero: ["botoxhero", "Look rested, still look like you", "Precise doses given by a doctor", ["10 to 20 minutes", "No downtime", "For men and women"]], finder: { forehead: "bxforehead", frown: "bxfrown", eyes: "bxeyes", jaw: "bxjaw", sweat: "bxsweat", prevent: "bxprevent" }, ov: ["bxforehead", "botoxhero"], proc: ["bxcheck", "bxstep", "botoxhero"], res: [["bxcheck", "We check how your face moves first"], ["botoxhero", "The aim: relaxed, natural skin"]], ban: ["bxprevent", "Lines making you look tired?", "Find Out If Botox Suits You", "A doctor checks how your muscles move, tells you which areas need treatment, and which ones don't.", "Book a Botox consultation"] },
  hifu: { hero: ["hifuhero", "Lift and firm, without surgery", "Ultraformer III focused ultrasound", ["Doctor-led", "No needles", "No surgery"]], finder: { sag: "hxsag", jaw: "hxjaw", lines: "hxlines", brows: "hxbrows", neck: "hxneck", prevent: "hxprevent" }, ov: ["hxjaw", "hifuhero"], proc: ["hxcheck", null, "hxafter"], res: [["hxcheck", "We check your skin firmness first"], ["hifuhero", "The aim: firmer, lifted skin"]], ban: ["hxprevent", "Jawline looking softer?", "Find Out If HIFU Suits You", "HIFU works best on mild to moderate sagging. We check your skin and tell you honestly if it's enough for you.", "Book a HIFU consultation"] },
  "mnrf-treatment": { hero: ["man", "Feel good in your own skin", "Doctor-led care for acne scars and open pores", ["Numbing cream first", "Done with Vivace MNRF", "For face and body"]], finder: { scars: "scars", pores: "pores", laxity: "jaw", lines: "lines", stretch: "stretch" }, concerns: [["scars", " for acne scars", "scars"], ["pores", " for open pores", "pores"], ["jaw", " for loose skin", "laxity"], ["lines", " for fine lines", "lines"], ["stretch", " for stretch marks", "stretch"], ["texture", " for rough texture", ""]], proc: ["consult", null, "man"], res: [["scars", "The concern: pitted scars"], SKINCHECK], ban: ["scars", "Tired of hiding your scars?", "Find Out Which Scars You Have", "Ice pick, boxcar and rolling scars need different plans. A doctor checks yours and explains what will help.", "Book a scar check"] },
  "prp-face-treatment": { hero: ["young", "Fresh, healthy-looking skin", "PRP uses growth factors from your own blood", ["Doctor-led", "From your own blood", "For men and women"]], finder: { dull: "dull", lines: "wrinkles", scars: "scars", pores: "pores", eyes: "dark", tone: "freckles" }, concerns: [["lines", " for fine lines", "lines"], ["scars", " for acne scars", "scars"], ["pores", " for large pores", "pores"], ["dark", " for dark circles", "eyes"], ["freckles", " for uneven tone", "tone"], ["melasma", " for melasma", "tone"]], ov: ["tubes", "young"], proc: ["consult", "blood", "young"], res: [["blood", "A small blood sample"], ["young", "The aim: fresh, healthy skin"]], ban: ["dark", "Skin looking tired?", "Find Out If PRP Suits Your Skin", "We check your skin and health first, then tell you whether PRP is the right choice or something else will do more.", "Book a skin check"] },
  "profhilo-treatment": { hero: ["portrait", "Deep hydration, natural results", "Hyaluronic acid placed by a doctor", ["Doctor-led", "No added volume", "For face, neck and hands"]], finder: { dull: "dull", laxity: "wrinkles", lines: "crepey", neck: "neck", hands: "consult", acne: "scars" }, ov: ["crepey", "portrait"], proc: ["consult", null, "portrait"], res: [SKINCHECK, ["portrait", "The aim: soft, hydrated skin"]], ban: ["neck", "Crepey face or neck?", "Find Out If Profhilo Suits You", "Profhilo helps dry, crepey and slightly loose skin. We check your skin and tell you what it can and can't do.", "Book a Profhilo consultation"] },
  "hydrating-fillers-treatment": { hero: ["glossy", "Soft, fresh and still you", "Hyaluronic acid fillers placed by a doctor", ["Doctor-led", "Natural amounts", "For lips, cheeks and under-eyes"]], finder: { dull: "dull", eyes: "dark", lips: "lips", volume: "wrinkles", jaw: "jaw", lines: "crepey" }, ov: ["dull", "glossy"], proc: ["consult", null, "glossy"], res: [SKINCHECK, ["glossy", "The aim: soft, hydrated skin"]], ban: ["crepey", "Hollow or tired under-eyes?", "Find Out If Fillers Suit You", "A doctor looks at your whole face, not just one line, and suggests the smallest amount that will help.", "Book a filler consultation"] },
  "glutathione-iv-drip": { hero: ["hair", "Glow that looks healthy", "IV drips given after a doctor's health check", ["Doctor-led", "Health check first", "For skin and wellness"]], finder: { tan: "tan", pigment: "freckles", bridal: "bride", energy: "dark", recovery: "drip", ageing: "lines" }, ov: [null, "hair"], proc: ["consult", null, "hair"], res: [["consult", "A health check comes first"], ["hair", "The aim: fresh, healthy skin"]], ban: ["freckles", "Skin looking dull?", "Find Out If a Glutathione Drip Suits You", "We check your health and skin first. If a peel, a facial or sunscreen will do more for you, we'll say so.", "Book a skin check"] },
  "anti-aging-treatments": { hero: ["couple", "Look fresh at every age", "Doctor-led care for lines, sagging and tired eyes", ["Plans for your age", "Natural results", "For men and women"]], finder: { lines: "lines", volume: "wrinkles", sag: "jaw", crepey: "crepey", eyes: "dark", prevent: "young" }, cards: 1, proc: ["consult", "wrinkles", "portrait"], res: [SKINCHECK, ["portrait", "The aim: rested, natural skin"]], ban: ["consult", "Not sure where to start?", "Ask a Doctor What Your Skin Needs", "You may need one treatment or none at all yet. We check your skin and give you a clear, honest plan.", "Book a skin check"] },
  "skin-treatments": { hero: ["lift", "Healthy skin you feel good in", "Doctor-led care for Indian skin", ["Skin check first", "Plans for your skin", "For men and women"]], finder: { acne: "acne", scars: "scars", pigment: "melasma", dull: "dull", pores: "pores", ageing: "lines" }, cards: 1, proc: ["consult", "pen", "lift"], res: [SKINCHECK, ["lift", "The aim: clear, healthy skin"]], ban: ["acne", "Same skin problem coming back?", "Get Your Skin Checked", "Tell us what you've tried. A doctor finds the cause and explains which treatment fits your skin.", "Book a skin check"] },
  "best-hair-treatments": { hero: ["hair", "Hair you feel confident in", "Doctor-led hair loss care", ["Scalp check first", "No surgery", "For men and women"]], finder: { fall: "hairfall", male: "hairline", female: "part", post: "postpartum", scalp: "dandruff", needle: "exoscalp" }, cards: 1, proc: ["scalp", "exoscalp", "comb"], res: [["scalp", "A scalp check comes first"], ["comb", "The aim: thicker, healthier hair"]], ban: ["hairfall", "Seeing more hair fall lately?", "Find Out What's Causing It", "Hair fall has many causes. A doctor checks your scalp and history, then explains what will actually help.", "Book a scalp check"] },
  "body-treatments": { hero: ["active", "Feel good in your body", "Doctor-led body treatments", ["Plans for your body", "No surgery", "For men and women"]], finder: { hair: "laser", fat: "belly", loose: "neck", stretch: "stretch", dark: "consult", glow: "tan" }, concerns: [["pcos", "", "hair"], ["belly", "", "fat"], ["neck", "", "loose"], ["stretch", "", "stretch"], ["", "", "dark"], ["tan", "", "glow"]], cards: 1, proc: ["consult", null, "active"], res: [["belly", "We measure first"], ["active", "The aim: feel strong and confident"]], ban: ["start", "Diet and gym not shifting it?", "Ask What Will Work for Your Body", "Fat, loose skin and stretch marks each need something different. We check first and keep the plan realistic.", "Book a body consultation"] },
  "cm-slim": { hero: ["active", "Stronger, firmer, more toned", "Body sculpting with CM Slim", ["No surgery", "No needles", "For men and women"]], finder: { tummy: "belly", glutes: "cmslim", arms: "active", thighs: "move", postpartum: "family", plateau: "start" }, ov: ["belly", "active"], proc: ["desk", null, "active"], res: [["belly", "We measure first"], ["active", "The aim: a firmer, stronger body"]], ban: ["start", "Stubborn tummy?", "Find Out If CM Slim Suits You", "CM Slim works best close to a healthy weight. We check first, and tell you if a weight plan should come before it.", "Book a body consultation"] },
  "body-contouring": { hero: ["tape", "Shape you feel good about", "Non-surgical body contouring", ["No surgery", "Doctor-led", "For men and women"]], finder: { tummy: "belly", postpartum: "health", skin: "hifu", tone: "tape", weight: "start", chin: "jaw" }, ov: ["belly", "tape"], proc: ["desk", null, "tape"], res: [["belly", "We measure first"], ["tape", "The aim: a firmer shape"]], ban: ["desk", "One area that won't budge?", "Ask What Will Work for You", "We check whether it's fat, muscle or loose skin, because each one needs a different treatment.", "Book a body consultation"] },
  "body-composition-analysis": { hero: ["start", "Know what your weight is made of", "Body composition analysis, explained by our team", ["Fat, muscle and water", "No needles", "Clear report"]], finder: { fat: "belly", muscle: "active", pcos: "pcosacne", metabolic: "desk", track: "tape", stuck: "start" }, ov: ["belly", "tape"], proc: ["desk", "belly", "active"], ban: ["active", "Scale not moving?", "See What's Really Changing", "Your weight can stay the same while fat drops and muscle grows. One report shows which is happening.", "Book a body analysis"] },
  "nutrition-counselling": { hero: ["active", "Eat well, feel better", "Food plans that fit Kerala meals", ["Rice can stay", "Built around your day", "For the whole family"]], finder: { lose: "belly", pcos: "pcosacne", sugar: "desk", skin: "hairfall", energy: "health", muscle: "active" }, ov: ["desk", "active"], proc: ["desk", null, "health"], res: [["desk", "We listen first"], ["health", "The aim: more energy every day"]], ban: ["health", "Confused by diet advice?", "Get a Food Plan That Fits Your Life", "Tell us what you eat and when. We build on the food you already enjoy.", "Book a nutrition session"] },
  "lifestyle-coaching": { hero: ["family", "Energy for the people you love", "Small habits, with someone in your corner", ["Sleep and stress", "Food and movement", "Regular check-ins"]], finder: { time: "health", emotional: "desk", night: "active", stick: "start", sleep: "dark", desk: "move" }, ov: ["desk", "move"], proc: ["desk", null, "family"], res: [["desk", "We listen first"], ["move", "The aim: habits that stay"]], ban: ["move", "Keep starting over?", "Build Habits That Stick", "We start with one or two small changes that suit your day, then add more when you're ready.", "Book a coaching session"] },
  "medical-weight-management": { hero: ["desk", "Find out what's holding you back", "Weight care led by doctors", ["Tests first", "Plan for your health", "Regular reviews"]], finder: { pcos: "pcosacne", sugar: "desk", thyroid: "hairfall", post: "family", plateau: "start", lots: "belly" }, ov: ["belly", "health"], proc: ["desk", null, "health"], ban: ["reception", "Weight keeps coming back?", "Find the Real Reason", "Hormones, medicines, sleep and stress all affect weight. A doctor checks them before suggesting a plan.", "Book a weight consultation"] },
  "obesity-and-weight-management": { hero: ["active", "A healthier weight you can keep", "Doctors, nutrition and coaching together", ["Health check first", "No crash diets", "Regular reviews"]], finder: { lot: "belly", some: "tape", pcos: "pcosacne", sugar: "desk", habits: "move", shape: "active" }, cards: 1, proc: ["desk", null, "health"], res: [["desk", "A health check comes first"], ["health", "The aim: more energy for life"]], ban: ["start", "Ready to start again?", "Start with a Doctor, Not a Diet", "We look at your health, your history and your day, then build a plan you can live with.", "Book a weight consultation"] },
  "weight-loss-injections": { hero: ["health", "More energy for what matters", "Prescribed and reviewed by doctors", ["Health check first", "Dose built up slowly", "Regular reviews"]], finder: { obese: "belly", diabetes: "desk", pcos: "pcosacne", liver: "health", few: "active", regain: "start" }, ov: ["belly", "move"], proc: ["desk", null, "health"], res: [["desk", "A health check comes first"], ["move", "The aim: steady, healthy weight loss"]], ban: ["desk", "Thinking about injections?", "Ask a Doctor First", "They aren't right for everyone. We check your health and medicines, and explain the benefits and side effects.", "Book a weight consultation"] },
  "glp-1-weight-loss": { hero: ["friends", "Feel like yourself in every photo", "GLP-1 treatment, prescribed and reviewed by doctors", ["Health check first", "Dose built up slowly", "Regular reviews"]], ov: ["belly", "friends"], proc: ["desk", null, "active", "move"], ban: ["desk", "Always hungry on a diet?", "Ask If GLP-1 Is Right for You", "A doctor checks your health, medicines and goals before prescribing anything.", "Book a GLP-1 consultation"] },
  semaglutide: { hero: ["desk", "Clear answers from a doctor", "Semaglutide, prescribed and monitored", ["Health check first", "Dose built up slowly", "Regular reviews"]], ban: ["desk", "Still have questions?", "Talk It Through with a Doctor", "Bring your reports and your medicine list. We explain whether semaglutide is safe for you.", "Book a consultation"] },
  "semaglutide-weight-loss": { hero: ["move", "Steady progress you can feel", "Semaglutide programme led by doctors", ["Health check first", "Dose built up slowly", "Regular reviews"]], res: [["desk", "A health check comes first"], ["move", "The aim: steady, healthy weight loss"]], ban: ["family", "Lost it, then gained it back?", "Ask If Semaglutide Suits You", "A doctor checks your health first, then reviews you regularly through the programme.", "Book a consultation"] },
  treatments: { hero: ["couple", "One clinic for skin, hair and weight", "Every plan starts with a doctor", ["Skin, hair and body", "For men and women", "Three clinics in Kerala"]], cards: 1, areas: { "/skin-treatments/": "lift", "/best-hair-treatments/": "hair", "/anti-aging-treatments/": "portrait", "/body-treatments/": "tape", "/obesity-and-weight-management/": "active" }, ban: ["consult", "Not sure which one you need?", "Start with a Doctor's Check", "Tell us what bothers you. We'll suggest the simplest treatment that can help.", "Book a consultation"] },
};

/* alt text with the page's focus keyword, by section: [section, nth picture, alt] */
const ALT = {
  "botox-treatments": [
    ["#overview", 0, "Horizontal forehead lines on an Indian woman that Botox treatment can soften"], ["#overview", 1, "Indian woman with a relaxed, natural look, the aim of Botox treatment"],
    ["#finder [data-r=forehead]", 0, "Forehead lines on an Indian woman, a common reason for Botox treatment in Trivandrum"], ["#finder [data-r=frown]", 0, "Deep frown lines between an Indian man's eyebrows, treated with Botox for frown lines"],
    ["#finder [data-r=eyes]", 0, "Crow's feet beside an Indian woman's eye, treated with Botox for crow's feet"], ["#finder [data-r=jaw]", 0, "Indian woman touching her wide jaw muscle, the area treated with jaw slimming Botox"],
    ["#finder [data-r=sweat]", 0, "Underarm sweat patch on an Indian man's shirt, a concern for Botox for excessive sweating"], ["#finder [data-r=prevent]", 0, "Young Indian woman with a smooth forehead, a typical age for asking about baby Botox"],
    ["#process", 0, "Doctor checking an Indian woman's forehead lines before Botox treatment in Trivandrum"], ["#process", 1, "Fine Botox injection near the forehead of a relaxed Indian woman"], ["#process", 2, "Smiling Indian woman with a relaxed, natural expression, the look Botox treatment aims for"],
    ["#results", 0, "Patient raising her eyebrows while a doctor checks facial movement before Botox"], ["#results", 1, "Smooth, natural-looking forehead, the aim of Botox for wrinkles"], ["#photo-help", 0, "Smiling Indian woman with smooth skin, booking a Botox consultation in Trivandrum"]],
  hifu: [
    [".cp-hero", "all", "Indian woman with a firm, defined jawline, HIFU treatment in Trivandrum"],
    ["#overview", 0, "Side profile of an Indian woman with a softer jawline that HIFU skin tightening can help"], ["#overview", 1, "Indian woman with a lifted jawline, the aim of HIFU treatment"],
    ["#machine", 0, "Ultraformer III machine used for HIFU treatment at Facelit, Trivandrum"],
    ["#finder [data-r=sag]", 0, "Sagging cheeks and early jowls on an Indian woman, a concern for a HIFU face lift"], ["#finder [data-r=jaw]", 0, "Side view of a soft jawline and small double chin, a concern for HIFU for double chin"],
    ["#finder [data-r=lines]", 0, "Fine lines and slightly loose cheek skin, a concern for HIFU skin tightening"], ["#finder [data-r=brows]", 0, "Tired-looking eyes and heavy upper eyelids on an Indian woman, a concern for a HIFU brow lift"],
    ["#finder [data-r=neck]", 0, "Neck lines and crepey skin on an Indian woman, a concern for HIFU neck tightening"], ["#finder [data-r=prevent]", 0, "Indian woman with firm, healthy skin, thinking about HIFU to help prevent sagging"],
    ["#process", 0, "Doctor checking an Indian woman's jawline before HIFU treatment in Trivandrum"], ["#process", 1, "Ultraformer III HIFU machine used during the treatment session"], ["#process", 2, "Relaxed Indian woman holding a mirror at a skin clinic, illustrating HIFU treatment with no downtime"],
    ["#results", 0, "Doctor feeling skin firmness along the jaw to see if HIFU skin tightening is right"], ["#results", 1, "Lifted, firm jawline, the aim of HIFU skin tightening"], ["#photo-help", 0, "Smiling Indian woman booking a HIFU consultation in Trivandrum"]],
};
const warn = [];
function build(slug, c) {
  const file = fileURLToPath(new URL(`../../content/pages/${slug}.json`, import.meta.url));
  const page = JSON.parse(fs.readFileSync(file, "utf8"));
  const s = page.bodyHtml.indexOf("<main"), e = page.bodyHtml.indexOf("</main>") + 7;
  const $ = cheerio.load(page.bodyHtml.slice(s, e), { xml: { xmlMode: false, decodeEntities: false } }, false);
  const need = ($el, what) => { if (!$el.length) throw new Error(`${slug}: not found: ${what}`); return $el; };
  const set = ($img, k, what) => {
    const p = P[k]; if (!p) throw new Error(`${slug}: no photo ${k}`);
    need($img, what).attr({ src: p[0], alt: p[1] });
    if (p[2]) $img.attr({ width: p[2], height: p[3] }); else $img.removeAttr("width").removeAttr("height");
    $img.removeClass("cp-img--contain");
    if (p[4]) $img.attr("style", `object-position:${p[4]}`); else $img.removeAttr("style");
  };

  const [hk, title, sub, points] = c.hero, hp = P[hk], h1 = $("h1").first().text().trim();
  heroStrip($, { src: hp[0], alt: hp[1], w: hp[2], h: hp[3], title, sub, points });

  if (c.finder) {
    const $chips = need($("#finder button[data-c]"), "finder chips");
    $chips.parent().addClass("xf-tiles");
    $chips.each((_, b) => {
      const $b = $(b), k = $b.attr("data-c"), label = $b.text().trim(), ph = c.finder[k];
      if (!ph) throw new Error(`${slug}: no photo for chip ${k}`);
      $b.html(`${tile(ph)}<span>${label}</span>`);
      set($(`#finder [data-r="${k}"] img`), ph, "finder card " + k);
      if (["cmslim", "hifu", "laser"].includes(ph)) $(`#finder [data-r="${k}"] img`).attr("style", "object-fit:contain;background:#fff");
    });
  }
  if (c.concerns) {
    const $pan = $("#concerns [data-panel]"); if ($pan.length !== c.concerns.length) throw new Error(slug + ": concern tabs changed");
    c.concerns.forEach(([k, words, chip], i) => {
      const $p = $pan.eq(i), $img = $p.find("img").first();
      if ($img.length && !$img.is(".cc-pic")) set($img, k, "concern");
      $p.find(".cc-pic").remove();
      if (!$p.find("img").length && k) $p.prepend(`<img class="cp-img cc-pic" src="${P[k][0]}" alt="${P[k][1]}" width="${P[k][2]}" height="${P[k][3]}" loading="lazy" decoding="async">`);
      $p.find(".pk-cta").remove();
      const txt = chip ? $(`#finder button[data-c="${chip}"]`).text().trim() : "Not sure yet";
      const $t = $p.find(".cp-rec,.sk-rec").first(), cta = `<a class="pk-cta" href="/appointment/" data-concern="${txt}">Book a check${words}</a>`;
      if ($t.length) $t.after(cta); else if ($img.length) $p.children().last().append(cta);
    });
  }
  if (c.ov) { const $i = $("#overview img"); c.ov.forEach((k, i) => k && set($i.eq(i), k, "overview " + i)); }
  if (c.proc) {
    const $i = ["#process", "#how", "#journey", "#programme"].map((q) => $(`${q} [data-panel] img`)).find((x) => x.length);
    if (!$i || $i.length < c.proc.length) throw new Error(slug + ": process photos changed");
    c.proc.forEach((k, i) => k && set($i.eq(i), k, "process " + i));
  }
  // the machine photo is tall and small: show all of it instead of a tight crop
  if (slug === "hifu") need($("#process img[src*=ultraformer-iii-machine]"), "machine").attr("style", "object-fit:contain;background:#fff;padding:10px");
  if (c.res) {
    const $f = $("#results .cp-gallery figure"); if ($f.length !== 2) throw new Error(slug + ": results figures changed");
    c.res.forEach(([k, cap], i) => { set($f.eq(i).find("img"), k, "results"); $f.eq(i).find("figcaption").text(cap); });
  }
  if (c.cards) $("#treatments,#services,#all,#concern").find("img").each((_, im) => {
    const $a = $(im).closest("a[href]"), href = $a.attr("href") || $(im).closest("article,li,.cp-card,.cp-tcard,div").find("a[href^='/']").attr("href");
    const k = CARD[href]; if (!k) { if (!/machine/.test($(im).attr("src"))) warn.push(`${slug}: card left as is: ${href} ${$(im).attr("src")}`); return; }
    $(im).attr({ src: `${N}card-${k}.webp`, alt: P[k][1], width: 640, height: 427 }).removeAttr("style").removeClass("cp-img--contain");
    $(im).parent(".tx-th--m").removeClass("tx-th--m");
    $(im).parent(".sk-mimg").removeClass("sk-mimg").addClass("sk-img");
  });
  if (c.areas) $("#areas img").each((_, im) => { const k = c.areas[$(im).closest("a[href]").attr("href") || $(im).parent().find("a[href]").attr("href")]; if (k) set($(im), k, "area"); else warn.push(slug + ": area left"); });
  if (c.areas) $("#areas img").each((_, im) => { const k = Object.values(c.areas).find((x) => P[x][0] === $(im).attr("src")); if (k) $(im).attr({ src: `${N}card-${k}.webp`, width: 640, height: 427 }).removeAttr("style"); });
  /* the doctor in our illustration photos isn't a Facelit doctor */
  $("img").each((_, im) => { const a = $(im).attr("alt") || ""; if (/about-hero|contact-hero/.test($(im).attr("src"))) $(im).attr("alt", a.replace(/Facelit (doctor|nutrition specialist|lifestyle coach)/, "$1").replace(/^./, (x) => x.toUpperCase())); });

  $("#photo-help").remove();
  const [bk, eb, h2, text, btn] = c.ban, b = P[bk];
  need($("#faq"), "FAQ").before(`<section id="photo-help" data-open class="cp-anchor mx-auto max-w-7xl px-5 py-4 sm:px-8 sm:py-5"><div class="hh"><img src="${b[0]}" alt="${b[1]}" width="${b[2]}" height="${b[3]}"${b[4] ? ` style="object-position:${b[4]}"` : ""} loading="lazy" decoding="async"><div><p class="cp-eyebrow">${eb}</p><h2 class="cp-h2 font-serif">${h2}</h2><p>${text}</p><a class="pk-cta" href="/appointment/" data-concern="Not sure yet">${btn}</a></div></div></section>`);

  for (const [sec, i, alt] of ALT[slug] || []) { const $i = need($(sec).find("img"), "alt " + sec); (i === "all" ? $i : need($i.eq(i), sec + i)).attr("alt", alt); }

  $("#pk-css,#pk-js,#hf-css").remove();
  const n = c.finder ? Object.keys(c.finder).length : 6;
  const focus = hp[4] ? `\n.hf .hf-pic{object-position:${hp[4]}!important}` : "";
  need($("main style").first(), "page style").after(`<style id="hf-css">${heroCss}${focus}
@media(min-width:1200px){.cp-hero-d .hf-pic{min-height:0!important}}</style>`);
  const rest = `<style id="pk-css">${pickerCss(3, 6)}${finderCss}${hairCss}
.cc-pic{width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;margin-bottom:1rem}
@media(min-width:900px){.cc-pic{aspect-ratio:3/1;object-position:center 30%}}${n === 5 ? "\n@media(min-width:768px){.xf-tiles{grid-template-columns:repeat(5,minmax(0,1fr))}}" : ""}</style>`;
  if ($("#finder").length) $("#finder").prepend(rest); else $("#photo-help").prepend(rest);
  $("main").append(`<script id="pk-js">${pickerJs}</script>`);
  const body = page.bodyHtml.slice(0, s) + $.html() + page.bodyHtml.slice(e);
  if (body === page.bodyHtml) return console.log("no change", slug);
  page.bodyHtml = body; fs.writeFileSync(file, JSON.stringify(page)); console.log("updated", slug, "|", h1);
}
const only = process.argv.slice(2);
for (const [slug, c] of Object.entries(PAGES)) if (!only.length || only.includes(slug)) build(slug, c);
if (warn.length) console.log([...new Set(warn)].join("\n"));
