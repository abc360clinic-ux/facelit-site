// Sitemaps, kept the same as the WordPress site's: /wp-sitemap.xml (an index) plus one file per WordPress content
// type (/wp-sitemap-posts-post-1.xml, ...), same URLs and <lastmod> dates. /sitemap.xml (app/sitemap.ts, named in
// robots.txt) lists every page too. Data: content/sitemap-data.json, built by scripts/sitemap/build-data.mjs.
import data from "../content/sitemap-data.json";
import { loadPage, paths } from "./pages";

const SITE = "https://facelit.in";
const lastmods = data.lastmod as Record<string, string>;
const xmlEscape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
// lower-case %xx, as in the canonical tags and WordPress's sitemaps (/top-10-...-skin-%e2%9c%a8/)
export const absoluteUrl = (p: string) => SITE + encodeURI(p).replace(/%[0-9A-F]{2}/g, (m) => m.toLowerCase());
export const lastmodFor = (p: string): string | undefined => lastmods[p];

/** Pages Google should index: everything except pagination (/page/2/) and pages marked noindex (e.g. /thank-you/). */
export const sitemapPaths = (): string[] =>
  paths.filter((p) => !/\/page\/\d+\/$/.test(p) && !/noindex/.test(loadPage(p).head.robots ?? ""));

/** The WordPress sitemap files, in WordPress's order. A page WordPress didn't list goes in posts-page-1. */
export function wpSitemapGroups(): { name: string; paths: string[] }[] {
  const live = new Set(sitemapPaths());
  const placed = new Set<string>();
  const groups = data.groups.map((g) => {
    const ps = g.paths.filter((p) => live.has(p) && !placed.has(p));
    ps.forEach((p) => placed.add(p));
    return { name: g.name, paths: ps };
  });
  const extra = [...live].filter((p) => !placed.has(p));
  const pages = groups.find((g) => g.name === "posts-page-1");
  if (pages) pages.paths.push(...extra);
  return groups;
}

const xml = (body: string) =>
  new Response(`<?xml version="1.0" encoding="UTF-8"?>\n${body}\n`, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });

export function wpSitemapIndex(): Response {
  const items = wpSitemapGroups()
    .filter((g) => g.paths.length)
    .map((g) => `<sitemap><loc>${SITE}/wp-sitemap-${g.name}.xml</loc></sitemap>`)
    .join("\n");
  return xml(`<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items}\n</sitemapindex>`);
}

export function wpSitemap(name: string): Response {
  const group = wpSitemapGroups().find((g) => g.name === name);
  if (!group || !group.paths.length) return new Response("Not found", { status: 404 });
  const items = group.paths
    .map((p) => {
      const lm = lastmodFor(p);
      return `<url><loc>${xmlEscape(absoluteUrl(p))}</loc>${lm ? `<lastmod>${lm}</lastmod>` : ""}</url>`;
    })
    .join("\n");
  return xml(`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items}\n</urlset>`);
}
