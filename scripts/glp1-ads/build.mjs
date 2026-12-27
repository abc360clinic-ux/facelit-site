// Google Ads landing pages: /glp1/<clinic>/ for the three clinics. Same shell, base styles and form script as the
// medifacials pages; copy follows the clinic's GLP-1 ad page. Run: node scripts/glp1-ads/build.mjs
import { readFileSync } from "node:fs";
import { writePages } from "../ads/shared.mjs";
import { body } from "./template.mjs";

const read = (f) => readFileSync(new URL(f, import.meta.url), "utf8");
writePages({
  dir: "glp1", css: read("../medifacials/page.css") + read("page.css"), js: read("../medifacials/page.js") + read("page.js"), body,
  base: "GLP-1 weight loss", button: "Book Consultation",
  title: (c) => `GLP-1 Weight Loss Treatment in ${c.city} | Facelit Aesthetic & Longevity Clinic`,
  description: (c) => `Doctor-supervised GLP-1 therapy at Facelit, ${c.area}, ${c.city}: blood tests, a nutrition plan built around Kerala food and regular follow-ups.`,
  image: "/wp-content/uploads/2026/12/glp1-hero-doctor-led-weight-loss.webp",
});
