// Adds GLP-1 Weight Loss, Semaglutide and Semaglutide Weight Loss to the "Obesity and weight management" column
// of the Treatments mega menu (the header is part of every page's bodyHtml). Alphabetical, like the rest of the column.
// Idempotent. Usage (from facelit-site/): node scripts/menu/add-glp1-menu.mjs file.json [file.json ...]
import fs from "fs";

const item = (href, label, tpl) => tpl.replace(/href="[^"]+"/, `href="${href}"`).replace(/>\s*[^<]+?\s*<\/a>/, (m) => m.replace(/[^\s<>][^<]*?(?=\s*<\/a>)/, label));

export function addMenu(html) {
  if (html.includes('href="/glp-1-weight-loss/" class="block py-2')) return html;
  const li = (slug) => new RegExp(`(\\s*<li>\\s*<a href="/${slug}/" class="block py-2[^"]*"[^>]*>[\\s\\S]*?</a>\\s*</li>)`);
  const bc = html.match(li("body-contouring")), nc = html.match(li("nutrition-counselling"));
  if (!bc || !nc) return html;
  const tpl = bc[1];
  html = html.replace(bc[1], bc[1] + item("/glp-1-weight-loss/", "GLP-1 Weight Loss", tpl));
  html = html.replace(nc[1], nc[1] + item("/semaglutide/", "Semaglutide", tpl) + item("/semaglutide-weight-loss/", "Semaglutide Weight Loss", tpl));
  return html;
}

if (process.argv[1].endsWith("add-glp1-menu.mjs")) {
  let changed = 0, skipped = [];
  for (const f of process.argv.slice(2)) {
    const p = JSON.parse(fs.readFileSync(f, "utf8"));
    const out = addMenu(p.bodyHtml);
    if (out !== p.bodyHtml) { p.bodyHtml = out; fs.writeFileSync(f, JSON.stringify(p)); changed++; }
    else if (!p.bodyHtml.includes('href="/glp-1-weight-loss/" class="block py-2')) skipped.push(f);
  }
  console.log(`menu added: ${changed}, no menu found: ${skipped.length}`, skipped.slice(0, 10).join(" "));
}
