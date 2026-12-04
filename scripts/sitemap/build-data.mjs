// Builds content/sitemap-data.json: which WordPress sitemap file each page belongs to, and its <lastmod>.
// Rerun after redesigning or adding a page: node scripts/sitemap/build-data.mjs
//
// Groups and order come from content/wp-sitemap-capture.json (the live WordPress sitemaps, saved before the move).
// lastmod: pages whose text is still the WordPress text keep WordPress's date; redesigned (treatment kit / blog
// template) or new pages get the date of the last commit that changed their content file.
import { readFileSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "../..");
const read = (f) => readFileSync(path.join(root, f), "utf8");
const capture = JSON.parse(read("content/wp-sitemap-capture.json"));
const paths = JSON.parse(read("content/index.json"));
const key = (p) => (p === "/" ? "home" : p.replace(/^\/|\/$/g, "").replaceAll("/", "__"));
const toPath = (loc) => decodeURIComponent(new URL(loc).pathname);
const REDESIGNED = /class="[^"]*\b(cp-|bx-)/; // markers the redesign kit and blog template add

const wpLastmod = new Map();
const groups = capture.sitemaps.map((s) => ({
  name: s.file.replace(/^wp-sitemap-/, "").replace(/\.xml$/, ""), // e.g. "posts-post-1"
  paths: s.urls.map((u) => {
    const p = toPath(u.loc);
    if (u.lastmod) wpLastmod.set(p, u.lastmod);
    return p;
  }),
}));

const gitDate = (file) => {
  try { return execFileSync("git", ["log", "-1", "--format=%aI", "--", file], { cwd: root, encoding: "utf8" }).trim(); }
  catch { return ""; }
};

const lastmod = {};
let wp = 0, git = 0;
for (const p of paths) {
  const file = `content/pages/${key(p)}.json`;
  let body = "";
  try { body = JSON.parse(read(file)).bodyHtml ?? ""; } catch { continue; }
  const redesigned = REDESIGNED.test(body);
  if (!redesigned && wpLastmod.has(p)) { lastmod[p] = wpLastmod.get(p); wp++; continue; }
  if (redesigned || !groups.some((g) => g.paths.includes(p))) {
    const d = gitDate(file);
    if (d) { lastmod[p] = new Date(d).toISOString().replace(/\.\d{3}Z$/, "+00:00"); git++; }
  }
}

writeFileSync(path.join(root, "content/sitemap-data.json"), JSON.stringify({ groups, lastmod }, null, 1) + "\n");
console.log(`sitemap-data.json: ${groups.length} WordPress sitemaps, lastmod from WordPress ${wp}, from git ${git}`);
