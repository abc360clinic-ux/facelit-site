// Applies the compact mobile layout (scripts/treatment-kit/compact.mjs) to every kit page.
// Usage: node scripts/compact/apply.mjs [page.json ...]   (no args = all kit pages). Idempotent.
// Rerun after any scripts/<page>/build.mjs that doesn't go through kit writePage().
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { compactBody } from "../treatment-kit/compact.mjs";

const dir = fileURLToPath(new URL("../../content/pages/", import.meta.url));
const files = process.argv.slice(2).length ? process.argv.slice(2) : fs.readdirSync(dir).map((f) => path.join(dir, f));
let n = 0;
for (const f of files) {
  const page = JSON.parse(fs.readFileSync(f, "utf8"));
  if (!/<main class="cp[ "]/.test(page.bodyHtml)) continue; // kit pages only (not /locations/, /ecosystem/)
  const out = compactBody(page.bodyHtml, page.path);
  if (out !== page.bodyHtml) { page.bodyHtml = out; fs.writeFileSync(f, JSON.stringify(page)); n++; console.log("compacted", path.basename(f)); }
}
console.log(n, "page(s) changed");
