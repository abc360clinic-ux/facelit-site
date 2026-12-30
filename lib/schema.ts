import { CLINICS, clinicId, clinicSchema, ORG_ID, PROFILES } from "./clinics";
import type { Page } from "./pages";

// Structured data for every page: one @graph holding Facelit (Organization), Dr. Devi KR, the three clinics and the page's
// own entries (from head.jsonld), which point at them by @id instead of repeating them. Only facts already published on
// the site or on the clinics' Google profiles are used. It lives here, not in content/pages, so page builds can't overwrite it.
const site = "https://facelit.in";
type Node = Record<string, unknown>;
const ctx = { "@context": "https://schema.org" };
const DEVI = `${site}/about-us/#dr-devi-kr`;
const ref = (id: string) => ({ "@id": id });

const organization: Node = {
  "@type": "Organization", "@id": ORG_ID, name: "Facelit", alternateName: "Facelit Aesthetic and Longevity Clinic", url: `${site}/`,
  logo: { "@type": "ImageObject", url: `${site}/wp-content/themes/facelit/assets/facelit-logo.svg` },
  founder: ref(DEVI), subOrganization: CLINICS.map((c) => ref(clinicId(c.slug))), sameAs: PROFILES,
};

/** Dr. Devi KR, as described on /about-us/. Registration number is not published, so it is not claimed here. */
const drDevi: Node = {
  "@type": ["Physician", "Person"], "@id": DEVI,
  name: "Dr. Devi KR", honorificPrefix: "Dr.", honorificSuffix: "MBBS, MD",
  jobTitle: "Consultant Physician – Obesity & Aesthetic Expert",
  description: "Founder and director of Facelit Aesthetics and Longevity Clinic, a consultant physician and an expert in obesity and aesthetic medicine.",
  url: `${site}/about-us/`, image: `${site}/wp-content/uploads/2026/07/devi.webp`,
  knowsAbout: ["Medical weight management", "Aesthetic and cosmetic medicine", "Lifestyle medicine"],
  // Physician is also a LocalBusiness, which needs an address and phone: the main clinic
  telephone: CLINICS[0].phone, address: clinicSchema(CLINICS[0]).address,
  worksFor: ref(ORG_ID),
};

// Which clinics offer a treatment, from the treatment lists on the /locations/* pages. Anything not listed here (overview
// pages, weight-loss medicines) names Facelit as the provider, not a branch.
const KOWDIAR_ONLY = ["body-composition-analysis", "cm-slim", "co2-fractional-laser", "nutrition-counselling", "pico-450-laser"];
const ALL_CLINICS = ["anti-aging-treatments", "best-hair-treatments", "botox-treatments", "chemical-peel-treatment", "exosomes-hair-treatments",
  "exosomes-skin-treatment", "gfc-hair-treatment", "glutathione-iv-drip", "hair-prp", "hifu", "hydrafacial-treatments", "hydrating-fillers-treatment",
  "laser-hair-reduction", "medical-weight-management", "microneedling", "mnrf-treatment", "profhilo-treatment", "prp-face-treatment", "qr678-hair-growth"];
const providers = (path: string) => {
  const slug = path.slice(1, -1);
  if (KOWDIAR_ONLY.includes(slug)) return ref(clinicId(CLINICS[0].slug));
  return ALL_CLINICS.includes(slug) ? CLINICS.map((c) => ref(clinicId(c.slug))) : ref(ORG_ID);
};

/** Treatment pages whose content file has no MedicalProcedure of its own. */
const PROCEDURES: Record<string, Node> = {
  "/laser-hair-reduction/": {
    name: "Laser Hair Reduction", alternateName: "Laser Hair Removal (LHR)", procedureType: "https://schema.org/NoninvasiveProcedure",
    bodyLocation: "Face, underarms, legs and other body areas",
    howPerformed: "Concentrated laser light is absorbed by the pigment in the hair. The heat damages the follicle and reduces its ability to grow new hair.",
  },
};

/** Breadcrumbs for pages without their own: path -> [name, parent path]. */
const CRUMBS: Record<string, [string, string?]> = {
  "/about-us/": ["About Us"], "/appointment/": ["Appointment"], "/consultation/": ["Consultation"], "/contact-us/": ["Contact Us"],
  "/privacy-policy/": ["Privacy Policy"], "/ecosystem/": ["Technology"], "/locations/": ["Locations"], "/blog/": ["Blog"],
  "/treatments/": ["Treatments"], "/laser-hair-reduction/": ["Laser Hair Reduction", "/treatments/"],
  "/equipment/": ["Equipment"],
  "/candela-nd-yag-gentlemax-pro/": ["Candela Nd:YAG GentleMax Pro", "/equipment/"], "/cm-slim-hipex-chair/": ["CM Slim & Hipex Chair", "/equipment/"],
  "/co2-erbium-glass-1550nm/": ["CO2 + Erbium Glass 1550nm", "/equipment/"], "/inmode-optimas/": ["InMode Optimas", "/equipment/"],
  "/original-hydrafacial/": ["Original HydraFacial", "/equipment/"], "/picocare450-nd-yag/": ["PicoCare 450 Nd:YAG", "/equipment/"],
  "/ultraformer-iii/": ["Ultraformer III", "/equipment/"], "/vivace-mnrf/": ["Vivace MNRF", "/equipment/"],
  "/treatment-category/anti-aging/": ["Anti-aging", "/treatments/"], "/treatment-category/body/": ["Body", "/treatments/"],
  "/treatment-category/hair/": ["Hair", "/treatments/"], "/treatment-category/skin/": ["Skin", "/treatments/"],
  "/treatment-category/weight-management/": ["Weight Management", "/treatments/"],
};
function breadcrumb(path: string): Node | null {
  const page = path.match(/^\/blog\/page\/(\d+)\/$/);
  const [name, parent] = page ? [`Page ${page[1]}`, "/blog/"] : CRUMBS[path] ?? [];
  if (!name) return null;
  const trail: [string, string][] = [["Home", "/"], ...(parent ? [[CRUMBS[parent][0], parent] as [string, string]] : []), [name, path]];
  return { ...ctx, "@type": "BreadcrumbList", itemListElement: trail.map(([n, p], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: site + p })) };
}

const ENT: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
const text = (h: string) => h.replace(/<[^>]+>/g, "").replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
  .replace(/&(\w+);/g, (m, n) => ENT[n] ?? m).replace(/\s+/g, " ").trim();
/** Older posts end with a plain "FAQs" heading, then question and answer paragraphs. Read from the page, so it always matches. */
function faqFromBody(html: string): Node | null {
  const at = [...html.matchAll(/<h([2-6])[^>]*>\s*FAQ(?:s| Section)?:?\s*<\/h\1>/g)].at(-1);
  if (!at) return null;
  const from = at.index + at[0].length;
  const end = html.indexOf("</article>", from);
  const lines = html.slice(from, end < 0 ? undefined : end).split(/<br\s*\/?>|<\/?(?:p|li|ol|ul|h\d)\b[^>]*>/).map(text).filter(Boolean);
  const qa: { q: string; a: string }[] = [];
  for (const l of lines) {
    if (l.endsWith("?")) qa.push({ q: l.replace(/^\d+\s*[.:)]\s*/, ""), a: "" });
    else if (qa.length) {
      const last = qa[qa.length - 1];
      if (!last.a) last.a = l;
      else if (last.a.endsWith(":") || last.a.includes(": • ")) last.a += ` • ${l}`; // "For example:" plus its bullet list
    }
  }
  const full = qa.filter((x) => x.a);
  return full.length < 2 ? null : { ...ctx, "@type": "FAQPage",
    mainEntity: full.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) };
}

/** A page's own entry, with its copies of Facelit, a clinic or Dr. Devi replaced by references to the shared ones. */
function linked(n: Node): Node {
  const o = { ...n };
  delete o["@context"];
  if ((o.reviewedBy as Node | undefined)?.name === "Dr. Devi KR") o.reviewedBy = ref(DEVI);
  for (const k of ["author", "publisher"]) if ((o[k] as Node | undefined)?.name === "Facelit") o[k] = ref(ORG_ID);
  if (o["@type"] === "ItemList") o.itemListElement = (o.itemListElement as Node[]).map((li) => {
    const item = li.item as Node | undefined;
    return item?.["@type"] === "MedicalClinic" ? { ...li, item: ref(`${item.url}#clinic`) } : li;
  });
  return o;
}

/** The page's JSON-LD document, or null for none. */
export function pageSchema(p: Page): Node | null {
  if (p.head.robots?.includes("noindex")) return null; // ad pages and /thank-you/: not in search
  const own = p.head.jsonld.map((s) => linked(JSON.parse(s) as Node));
  const has = (t: string) => own.some((n) => n["@type"] === t);
  const url = site + p.path;

  const proc = PROCEDURES[p.path];
  if (proc && !has("MedicalProcedure")) own.push({ "@type": "MedicalProcedure", url, description: p.head.description, image: p.head.og.image, ...proc });
  const crumbs = has("BreadcrumbList") ? null : breadcrumb(p.path);
  if (crumbs) own.push(linked(crumbs));
  const faq = has("FAQPage") ? null : faqFromBody(p.bodyHtml);
  if (faq) own.push(linked(faq));

  // The page itself, saying what it is about and who provides it (MedicalProcedure has no provider property)
  const clinic = CLINICS.find((c) => p.path === `/locations/${c.slug}/`);
  const procedure = own.find((n) => n["@type"] === "MedicalProcedure");
  if (clinic || procedure) {
    let page = own.find((n) => n["@type"] === "MedicalWebPage");
    if (!page) own.unshift((page = { "@type": "MedicalWebPage", url, name: p.head.title }));
    page["@id"] = `${url}#webpage`;
    if (clinic) page.mainEntity = ref(clinicId(clinic.slug));
    else if (procedure) {
      procedure["@id"] = `${url}#procedure`;
      Object.assign(page, { mainEntity: ref(`${url}#procedure`), provider: providers(p.path) });
    }
  }

  // The clinic's own page adds its areas and services to the shared entry; name, map and hours always come from CLINICS
  const ownClinic = own.find((n) => n["@type"] === "MedicalClinic");
  const clinics = CLINICS.map((c) => (c === clinic ? { ...ownClinic, ...clinicSchema(c) } : clinicSchema(c)));
  return { ...ctx, "@graph": [organization, drDevi, ...clinics, ...own.filter((n) => n !== ownClinic)] };
}
