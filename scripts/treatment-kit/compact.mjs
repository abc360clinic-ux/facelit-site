// Compact layout for kit pages (ad landing pages, Dec 2026):
//  - refreshes the inlined kit CSS/JS inside <main>
//  - adds the bottom lead form below the FAQs (lead-form.mjs; unique form ID per page)
//  - on phones, folds supporting sections into tap-to-open rows; selling/interactive sections stay open
// All content stays in the HTML (indexable). Idempotent: safe to run again after any build.
import fs from "fs";
import * as cheerio from "cheerio";
import { placeLeadForm, kitConcerns } from "./lead-form.mjs";

const css = () => fs.readFileSync(new URL("./cp.css", import.meta.url), "utf8");
const js = () => fs.readFileSync(new URL("./cp.js", import.meta.url), "utf8");
const CSS_SIG = ".cp{--cp-forest", JS_SIG = "Tabs: all panels are in the HTML";

/** Sections that sell or let people interact stay open; everything else folds. */
export const KEEP_OPEN = new Set(["concerns", "concern", "match", "face-map", "body-map", "stages", "decades", "problem",
  "treatments", "peels", "plans", "all", "finder", "options", "eligible", "units", "calculator", "bmi", "check", "score",
  "report", "results", "faq", "clinic-info", "local-care", "kowdiar-machines", "kowdiar-doctor", "getting-here", "our-doctors"]);

const plus = `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M10 4v12M4 10h12"/></svg>`;
/** Treatment name sent with the lead, taken from the H1 ("Chemical Peel in Trivandrum" -> "Chemical Peel"). */
export const treatmentName = (h1, path) =>
  path === "/treatments/" || path.startsWith("/locations/") ? "General enquiry" : h1.split(":")[0].replace(/\s+in\s+(Trivandrum|Kerala)\s*$/i, "").trim() || "General enquiry";

/** Compact one page's <main> HTML. path is the page URL path (e.g. "/chemical-peel-treatment/"). */
export function compactMain(main, path = "") {
  const $ = cheerio.load(main, { xml: { xmlMode: false, decodeEntities: false } }, false);
  const $main = $("main.cp").first();
  if (!$main.length) return main;

  // 1. Refresh inlined kit CSS/JS
  $main.children("style").each((_, el) => { if ($(el).html().includes(CSS_SIG)) $(el).text(css()); });
  $main.children("script").each((_, el) => { if ($(el).html().includes(JS_SIG)) $(el).text(js()); });

  // 2. Hero hooks
  const $hero = $main.children("section").filter((_, s) => $(s).find("h1").length > 0).first();
  if ($hero.length) {
    $hero.addClass("cp-hero");
    $hero.find("h1").first().parent().addClass("cp-hero-in");
  }
  // Lead form at the bottom, directly below the FAQs (user, 2026-12-19); falls back to before the closing CTA
  if ($hero.length) {
    const $faq = $main.children("section#faq");
    const $after = $faq.length ? $faq : $main.children("section").last().prev();
    placeLeadForm($, $main, $after, { path, treatment: treatmentName($hero.find("h1").first().text(), path), concerns: kitConcerns($) });
  }

  // 3. Fold supporting sections (phones only). Nothing moves: the h2 stays where it is. Build-time classes let
  //    mobile CSS hide everything except the heading path until the section is opened (cp.js toggles .cp-open).
  //    .cp-fk = box and every ancestor of the heading inside it; .cp-fh = the eyebrow and h2 themselves.
  $main.children("section.cp-anchor").each((_, s) => {
    const $s = $(s), id = $s.attr("id") || "";
    if (KEEP_OPEN.has(id) || $s.is("[data-open]") || $s.hasClass("cp-folded") || $s.find("[data-finder],[data-peels]").length) return;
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
