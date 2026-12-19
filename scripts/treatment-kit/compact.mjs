// Compact layout for kit pages (ad landing pages, Dec 2026):
//  - refreshes the inlined kit CSS/JS inside <main>
//  - adds an enquiry form right under the hero (posts through site.js [data-booking-form] to /api/booking/)
//  - on phones, folds supporting sections into tap-to-open rows; selling/interactive sections stay open
// All content stays in the HTML (indexable). Idempotent: safe to run again after any build.
import fs from "fs";
import * as cheerio from "cheerio";

const css = () => fs.readFileSync(new URL("./cp.css", import.meta.url), "utf8");
const js = () => fs.readFileSync(new URL("./cp.js", import.meta.url), "utf8");
const CSS_SIG = ".cp{--cp-forest", JS_SIG = "Tabs: all panels are in the HTML";

/** Sections that sell or let people interact stay open; everything else folds. */
export const KEEP_OPEN = new Set(["concerns", "concern", "match", "face-map", "body-map", "stages", "decades", "problem",
  "treatments", "peels", "plans", "all", "finder", "options", "eligible", "units", "calculator", "bmi", "check", "score",
  "report", "results", "faq"]);

const plus = `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M10 4v12M4 10h12"/></svg>`;
const CLINICS = [["Trivandrum", "Trivandrum"], ["Karunagappalli", "Karunagappally"], ["Guruvayur", "Guruvayur"]];

/** Treatment name sent with the lead, taken from the H1 ("Chemical Peel in Trivandrum" -> "Chemical Peel"). */
const treatmentName = (h1, path) =>
  path === "/treatments/" ? "General enquiry" : h1.split(":")[0].replace(/\s+in\s+(Trivandrum|Kerala)\s*$/i, "").trim() || "General enquiry";

export const enquiry = (treatment) => `
 <section id="enquire" class="cp-enq-wrap mx-auto max-w-7xl px-5 py-4 sm:px-8 sm:py-5">
 <div class="cp-enq">
 <div class="cp-enq-h"><p class="cp-enq-eb">Quick enquiry</p><p class="cp-enq-t font-serif">Request a call back</p><p class="cp-enq-s">Leave your name and number, pick a clinic, and our team will call you to answer your questions and book a time.</p></div>
 <form class="cp-enq-f" action="#" method="post" data-booking-form data-booking-variant="appointment" data-booking-source="treatment-page">
 <input type="hidden" name="treatment" value="${treatment.replace(/"/g, "&quot;")}">
 <div class="cp-enq-row">
 <label><span class="sr-only">Your name</span><input name="name" type="text" autocomplete="name" required aria-required="true" placeholder="Your name"></label>
 <label><span class="sr-only">Phone number</span><input name="phone" type="tel" inputmode="tel" autocomplete="tel" required aria-required="true" minlength="7" placeholder="Phone number"></label>
 </div>
 <fieldset class="cp-enq-loc"><legend class="sr-only">Preferred clinic</legend>${CLINICS.map(([v, t], i) => `<label><input type="radio" name="location" value="${v}"${i ? "" : " required"}><span>${t}</span></label>`).join("")}</fieldset>
 <button type="submit" class="cp-enq-btn">Request a call back</button>
 <p class="cp-enq-n">This doesn't confirm an appointment. We'll call you on this number.</p>
 </form>
 </div>
 </section>`;

/** Compact one page's <main> HTML. path is the page URL path (e.g. "/chemical-peel-treatment/"). */
export function compactMain(main, path = "") {
  const $ = cheerio.load(main, { xml: { xmlMode: false, decodeEntities: false } }, false);
  const $main = $("main.cp").first();
  if (!$main.length) return main;

  // 1. Refresh inlined kit CSS/JS
  $main.children("style").each((_, el) => { if ($(el).html().includes(CSS_SIG)) $(el).text(css()); });
  $main.children("script").each((_, el) => { if ($(el).html().includes(JS_SIG)) $(el).text(js()); });

  // 2. Hero hooks + enquiry form under it
  const $hero = $main.children("section").filter((_, s) => $(s).find("h1").length > 0).first();
  if ($hero.length) {
    $hero.addClass("cp-hero");
    $hero.find("h1").first().parent().addClass("cp-hero-in");
    const t = treatmentName($hero.find("h1").first().text(), path);
    if (!$main.find("#enquire").length) $hero.after(enquiry(t));
    else $main.find('#enquire input[name="treatment"]').attr("value", t.replace(/"/g, "&quot;"));
  }

  // 3. Fold supporting sections (phones only). Nothing moves: the h2 stays where it is. Build-time classes let
  //    mobile CSS hide everything except the heading path until the section is opened (cp.js toggles .cp-open).
  //    .cp-fk = box and every ancestor of the heading inside it; .cp-fh = the eyebrow and h2 themselves.
  $main.children("section.cp-anchor").each((_, s) => {
    const $s = $(s), id = $s.attr("id") || "";
    if (KEEP_OPEN.has(id) || $s.hasClass("cp-folded") || $s.find("[data-finder],[data-peels]").length) return;
    const $h2 = $s.find("h2").length ? $s.find("h2").first() : $s.find("h3").first(); // machine/formula blocks lead with an h3
    if (!$h2.length) return;
    const $box = $h2.closest(".cp-shell").length ? $h2.closest(".cp-shell") : $s.children("div").first();
    const $prev = $h2.prev("p");
    if ($prev.length && /cp-eyebrow|uppercase/.test($prev.attr("class") || "")) $prev.addClass("cp-fh");
    $h2.addClass("cp-fh");
    $h2.parentsUntil($box).addClass("cp-fk");
    const label = $h2.text().replace(/\s+/g, " ").trim().replace(/"/g, "&quot;");
    $box.addClass("cp-fk cp-fold-box").prepend(`<button type="button" class="cp-fold-btn" aria-expanded="false" aria-label="Show: ${label}">${plus}</button>`);
    $s.addClass("cp-folded");
  });

  return $.html();
}

/** Apply compactMain to a whole page bodyHtml string. */
export function compactBody(bodyHtml, path) {
  const s = bodyHtml.indexOf("<main"), e = bodyHtml.indexOf("</main>") + 7;
  if (s < 0 || e < 7) return bodyHtml;
  return bodyHtml.slice(0, s) + compactMain(bodyHtml.slice(s, e), path) + bodyHtml.slice(e);
}
