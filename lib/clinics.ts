// Source: the live /locations/* pages (address, phone, hours, map). Guruvayur has no geo: Google gives no coordinates for its listing.
const site = "https://facelit.in";
/** Google Ads landing pages (scripts/ads/shared.mjs): one clinic each, no menu. */
export const AD_PAGE = /^\/(medifacials|glp1)\//;
export const CLINICS = [
  { slug: "trivandrum", name: "Facelit Skin, Hair & Wellness Clinic – Kowdiar, Thiruvananthapuram", phone: "+917356657222",
    street: "C 10, Jawahar Nagar, Kowdiar", city: "Thiruvananthapuram", zip: "695003",
    opens: "09:30", closes: "18:30", geo: [8.5151281, 76.9655446], image: "2026/08/facelit-trivandrum-clinic-scaled-1.webp",
    map: "https://www.google.com/maps/place/Facelit+Skin+Hair+Wellness/@8.5151281,76.9629697,17z/data=!3m1!4b1!4m6!3m5!1s0x3b05bb1e6ffd4c5b:0x3368023bc3828dd0!8m2!3d8.5151281!4d76.9655446" },
  { slug: "karunagappalli", name: "Facelit Skin, Hair & Wellness Clinic – Karunagappally, Kollam", phone: "+917994773222",
    street: "Building No: 1205 I, First Floor, Pada South, GG Plaza, Lalaji Junction", city: "Karunagappalli", zip: "690518",
    opens: "10:00", closes: "18:00", geo: [9.0498558, 76.5363498], image: "2026/08/loc-hero.webp",
    map: "https://www.google.com/maps/place/Facelit+Skin+Hair+%26+Wellness+Karunagappally/@9.0498558,76.5337749,17z/data=!3m1!4b1!4m6!3m5!1s0x3b06031c803b58ed:0x97588ea84d87fe57!8m2!3d9.0498558!4d76.5363498!16s%2Fg%2F11yls211bf" },
  { slug: "guruvayur", name: "Facelit Skin, Hair & Wellness Clinic – Guruvayur, Thrissur", phone: "+919895111059",
    street: "1st Floor, MVK Jahas Arcade, Near Pancharamukku", city: "Guruvayur", zip: "680101",
    opens: "10:00", closes: "19:00", geo: null, image: "2026/08/loc-hero.webp",
    map: "https://www.google.com/maps/place/Facelit+Skin+Hair+%26+Wellness+Clinic+Guruvayur/data=!4m2!3m1!1s0x0:0xc4555ef53eb8077c" },
] as const;

/** Facelit's own profiles, as linked in the site footer. */
const PROFILES = ["https://www.instagram.com/facelitclinics/", "https://www.facebook.com/Facelitclinics/", "https://www.youtube.com/@Facelitclinics", "https://x.com/FacelitClinic"];
const WEEK = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export const clinicSchema = (c: (typeof CLINICS)[number]) => ({
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  "@id": `${site}/locations/${c.slug}/#clinic`,
  name: c.name,
  url: `${site}/locations/${c.slug}/`,
  telephone: c.phone,
  image: `${site}/wp-content/uploads/${c.image}`,
  address: { "@type": "PostalAddress", streetAddress: c.street, addressLocality: c.city, addressRegion: "Kerala", postalCode: c.zip, addressCountry: "IN" },
  ...(c.geo ? { geo: { "@type": "GeoCoordinates", latitude: c.geo[0], longitude: c.geo[1] } } : {}),
  hasMap: c.map,
  openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: WEEK, opens: c.opens, closes: c.closes }],
  sameAs: PROFILES,
});
