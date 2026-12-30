// Source: the live /locations/* pages and the three Google Business Profiles, checked 30 Dec 2026. `name`, `geo` and `map` are
// exactly what each Google profile shows; the profiles are the reference, so change them there first, then here.
const site = "https://facelit.in";
/** Google Ads landing pages (scripts/ads/shared.mjs): one clinic each, no menu. */
export const AD_PAGE = /^\/(medifacials|glp1)\//;
export const CLINICS = [
  { slug: "trivandrum", name: "Facelit Aesthetic and Longevity Clinic Trivandrum", phone: "+917356657222",
    street: "C 10, Jawahar Nagar, Kowdiar", city: "Thiruvananthapuram", zip: "695003",
    opens: "09:30", closes: "18:30", geo: [8.5151281, 76.9655446], image: "2026/08/facelit-trivandrum-clinic-scaled-1.webp",
    map: "https://www.google.com/maps?cid=3704213149218672080" },
  { slug: "karunagappalli", name: "Facelit Aesthetic and Longevity Clinic Karunagappally", phone: "+917994773222",
    street: "Building No: 1205 I, First Floor, Pada South, GG Plaza, Lalaji Junction", city: "Karunagappalli", zip: "690518",
    opens: "10:00", closes: "18:00", geo: [9.0498558, 76.5363498], image: "2026/08/loc-hero.webp",
    map: "https://www.google.com/maps?cid=10905623351184064087" },
  { slug: "guruvayur", name: "Facelit Aesthetic and Longevity Clinic Guruvayur", phone: "+919895111059",
    street: "1st Floor, MVK Jahas Arcade, Near Pancharamukku", city: "Guruvayur", zip: "680101",
    opens: "10:00", closes: "19:00", geo: [10.5834494, 76.0398008], image: "2026/08/loc-hero.webp",
    map: "https://www.google.com/maps?cid=14147318211866527612" },
] as const;

/** Facelit's own profiles, as linked in the site footer. */
export const PROFILES = ["https://www.instagram.com/facelitclinics/", "https://www.facebook.com/Facelitclinics/", "https://www.youtube.com/@Facelitclinics", "https://x.com/FacelitClinic"];
export const ORG_ID = `${site}/#organization`;
export const clinicId = (slug: string) => `${site}/locations/${slug}/#clinic`;
const WEEK = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export const clinicSchema = (c: (typeof CLINICS)[number]) => ({
  "@type": "MedicalClinic",
  "@id": clinicId(c.slug),
  name: c.name,
  url: `${site}/locations/${c.slug}/`,
  parentOrganization: { "@id": ORG_ID },
  telephone: c.phone,
  image: `${site}/wp-content/uploads/${c.image}`,
  address: { "@type": "PostalAddress", streetAddress: c.street, addressLocality: c.city, addressRegion: "Kerala", postalCode: c.zip, addressCountry: "IN" },
  geo: { "@type": "GeoCoordinates", latitude: c.geo[0], longitude: c.geo[1] },
  hasMap: c.map,
  sameAs: [c.map],
  openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: WEEK, opens: c.opens, closes: c.closes }],
});
