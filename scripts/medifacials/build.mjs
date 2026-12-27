// Google Ads landing pages: /medifacials/<clinic>/ for the three clinics. Copy and treatments follow the clinic's
// medifacials ad page; header, footer, lead form handling (site.js), call/WhatsApp dock, photos, reviews and Google
// ratings are facelit.in's own. noindex: they would compete with the treatment and location pages in search.
// Run: node scripts/medifacials/build.mjs   (self-contained; the kit/compact/meta scripts don't touch these pages)
import { readFileSync } from "node:fs";
import { writePages } from "../ads/shared.mjs";
import { body } from "./template.mjs";

const read = (f) => readFileSync(new URL(f, import.meta.url), "utf8");
writePages({
  dir: "medifacials", css: read("page.css"), js: read("page.js"), body, base: "MediFacials", button: "Talk to an Expert",
  title: (c) => `Medifacials in ${c.city} | Facelit Aesthetic & Longevity Clinic`,
  description: (c) => `Doctor-led medifacials, HydraFacial and customized skin treatments at Facelit, ${c.area}, ${c.city}, Kerala.`,
  image: "/wp-content/uploads/2026/12/medifacial-hero-glowing-skin.webp",
});
