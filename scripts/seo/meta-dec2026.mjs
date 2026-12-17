#!/usr/bin/env node
// Applies the Dec 2026 "Meta audit" titles and meta descriptions to content/pages/*.json.
// Source: content/meta-dec2026.json ({ "/path/": { title, desc } }), built from the
// "Facelit SEO audit + keyword tracker (Dec 2026)" sheet, Meta audit tab:
//   title = "Ranking title (13 Dec)" where "Change now?" is Yes; live title where it says Hold.
//   desc  = "New meta description" where "Change description?" is Yes; live description otherwise.
// Pages the sheet does not list (GLP-1 pages, blog and category pagination) were written to the
// same rules and added to the sheet.
//
// Sets head.title/description plus og.* and tw.*, and swaps the old title/description inside
// JSON-LD (MedicalWebPage name, MedicalProcedure description). Idempotent.
// Run it LAST: kit build scripts and scripts/seo/apply.mjs both write titles of their own.
//
//   node scripts/seo/meta-dec2026.mjs            # edit content/pages in place
//   node scripts/seo/meta-dec2026.mjs --check    # list pages that differ, change nothing
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const meta = JSON.parse(fs.readFileSync(path.join(root, "content/meta-dec2026.json"), "utf8"));
const dir = path.join(root, "content/pages");
const check = process.argv.includes("--check");

/** Returns the page with meta applied, or null if nothing changes. */
export function applyMeta(page, m) {
  const h = page.head;
  const oldT = h.title || "", oldD = h.description || "";
  const before = JSON.stringify(h);
  h.title = m.title;
  h.description = m.desc;
  for (const k of ["og", "tw"]) {
    if (!h[k]) continue;
    h[k].title = m.title;
    h[k].description = m.desc;
  }
  if (Array.isArray(h.jsonld)) {
    h.jsonld = h.jsonld.map((s) => {
      let o;
      try { o = JSON.parse(s); } catch { return s; }
      let hit = false;
      const walk = (x) => {
        if (Array.isArray(x)) return x.map(walk);
        if (x && typeof x === "object") { for (const k of Object.keys(x)) x[k] = walk(x[k]); return x; }
        if (typeof x === "string" && oldT && x === oldT && oldT !== m.title) { hit = true; return m.title; }
        if (typeof x === "string" && oldD && x === oldD && oldD !== m.desc) { hit = true; return m.desc; }
        return x;
      };
      walk(o);
      return hit ? JSON.stringify(o) : s;
    });
  }
  return JSON.stringify(h) === before ? null : page;
}

if (fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  let changed = 0, seen = 0;
  for (const f of fs.readdirSync(dir)) {
    if (!f.endsWith(".json")) continue;
    const file = path.join(dir, f);
    const page = JSON.parse(fs.readFileSync(file, "utf8"));
    const m = meta[page.path];
    if (!m) continue;
    seen++;
    if (applyMeta(page, m)) {
      changed++;
      if (check) console.log("differs:", page.path);
      else fs.writeFileSync(file, JSON.stringify(page));
    }
  }
  const missing = Object.keys(meta).length - seen;
  console.log(`${check ? "would change" : "changed"} ${changed} of ${seen} pages${missing ? `; ${missing} paths in meta-dec2026.json have no page` : ""}`);
}
