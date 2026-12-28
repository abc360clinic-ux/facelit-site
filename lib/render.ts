import { AD_PAGE, CLINICS, clinicSchema } from "./clinics";
import { addClinicWhatsApp, clinicNumbers, contactDock } from "./contact-dock";
import type { Page } from "./pages";

const ADS_GTM = "GTM-52QZW95V"; // container auto-created for the new Google Ads account (AW-18637258474)
const GTM = "GTM-M8L82NNR", GA4 = "G-B8EYSGPS41", PIXEL = "1931994780803861";
// Google Ads conversion + Meta Lead, fired on /thank-you/ after a form is sent (carried over from the live WP thank-you page)
const ADS_CONVERSION = "AW-16547983973/ryVECOvHod8cEOXk2NI9";
// Counts a conversion only when a form was really sent (site.js leaves the lead in sessionStorage), and only once per
// lead, so refreshes and direct visits to /thank-you/ don't inflate Ads/Meta numbers. The lead id dedupes on both sides.
const conversionJs = `(function(){var L=null,S=window.sessionStorage;try{L=JSON.parse(S.getItem("facelit_lead")||"null")}catch(e){}
if(!L){try{var i=S.getItem("facelit_lead_id");if(i)L={id:i}}catch(e){}}
if(!L||!L.id||L.counted)return;L.counted=1;try{S.setItem("facelit_lead",JSON.stringify(L));S.removeItem("facelit_lead_id")}catch(e){}
var p={form_id:L.src||"",treatment:L.t||"",clinic_location:L.loc||""};
gtag('event','conversion',{'send_to':'${ADS_CONVERSION}','transaction_id':L.id});
gtag('event','generate_lead',p);
fbq('track','Lead',{content_name:p.treatment,content_category:p.form_id},{eventID:L.id});
(window.dataLayer=window.dataLayer||[]).push(Object.assign({event:"facelit_lead",lead_id:L.id},p));})();`;
// Microsoft Clarity (heatmaps + session recordings), live domain only so previews and localhost don't pollute the data.
// Privacy: booking forms and the thank-you page carry data-clarity-mask. Clarity still records the address of a clicked
// link, and our WhatsApp links hold the visitor's name/phone in ?text=, so "drop" blanks that parameter.
const CLARITY = "ps4ffzqy4m";
const clarityJs = `if(/(^|\\.)facelit\\.in$/.test(location.hostname))(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){if(arguments[0]==="start"&&arguments[1])arguments[1].drop=["text"];(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window,document,"clarity","script","${CLARITY}");`;
const THEME = "/wp-content/themes/facelit/assets";
const mailer = { bookingUrl: "/api/booking/", whatsappGoUrl: "/api/whatsapp-go/", callGoUrl: "/api/call-go/", thankYouUrl: "/thank-you/", clinicNumbers };
// ad landing pages carry only their own clinic's number
const mailerFor = (path: string) => (AD_PAGE.test(path)
  ? { ...mailer, clinicNumbers: Object.fromEntries(Object.entries(clinicNumbers).filter(([k]) => path.includes(k.toLowerCase().slice(0, 9)))) } : mailer);
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const meta = (attr: string, k: string, v?: string | null) => (v ? `<meta ${attr}="${k}" content="${esc(v)}">` : "");

// Honeypot: hidden field bots fill and humans never see; /api/* drops the lead silently if it is set.
const honeypot = '<input type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;opacity:0;height:0;width:0">';

/** Page body plus everything the site adds to it: lead-form guards, clinic numbers, Call/WhatsApp dock, site.js. */
const siteBody = (p: Page) => `${addClinicWhatsApp(p.bodyHtml).replace(/<form([^>]*data-booking-form[^>]*>)/g, `<form data-clarity-mask="true"$1${honeypot}`).replace('<main id="ty"', '<main data-clarity-mask="true" id="ty"')}
<script>var facelitMailer=${JSON.stringify(mailerFor(p.path))};</script>
${contactDock(p.path)}
<script src="${THEME}/js/site.js"></script>`;

/** Full HTML document: no React runtime, so zero hydration cost (this is what keeps Lighthouse mobile >= 90). */
export function renderPage(p: Page): string {
  const { head: h } = p;
  const clinic = CLINICS.find((c) => p.path === `/locations/${c.slug}/`);
  const ld = [...h.jsonld.map((s) => JSON.parse(s)), ...(clinic ? [clinicSchema(clinic)] : p.path === "/" ? CLINICS.map(clinicSchema) : [])];
  // LCP: preload the first eager hero image / video poster inside <main>
  const main = p.bodyHtml.slice(Math.max(0, p.bodyHtml.indexOf("<main")));
  const lcp = main.match(/<video[^>]*\sposter="([^"]+)"/)?.[1] ?? main.match(/<img(?![^>]*loading="lazy")[^>]*\ssrc="([^"]+\.webp)"/)?.[1];
  return `<!DOCTYPE html>
<html lang="en-US" class="h-full antialiased">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(h.title)}</title>
${meta("name", "description", h.description)}
${meta("name", "robots", h.robots)}
${h.canonical ? `<link rel="canonical" href="${esc(h.canonical)}">` : ""}
${Object.entries(h.og).map(([k, v]) => meta("property", `og:${k}`, v)).join("\n")}
${Object.entries(h.tw).map(([k, v]) => meta("name", `twitter:${k}`, v)).join("\n")}
${ld.map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, "\\u003c")}</script>`).join("\n")}
${p.standaloneCss ? `<style>${p.standaloneCss}</style>` : `<link rel="stylesheet" href="${THEME}/css/main.css">`}
${lcp ? `<link rel="preload" as="image" href="${esc(lcp)}" fetchpriority="high">` : ""}
<link rel="icon" href="/wp-content/uploads/2026/07/cropped-facelit-icon-32x32.webp" sizes="32x32">
<link rel="icon" href="/wp-content/uploads/2026/07/cropped-facelit-icon-192x192.webp" sizes="192x192">
<link rel="apple-touch-icon" href="/wp-content/uploads/2026/07/cropped-facelit-icon-180x180.webp">
<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM}');</script>
<!-- GA4 + Meta Pixel carried over from the live WP site (not in the brief); drop if GTM already fires them -->
<script async src="https://www.googletagmanager.com/gtag/js?id=${GA4}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA4}');</script>
<!-- Google Ads account tag, as provided by Google Ads (Set up a Google tag > Install manually) -->
<script async src="https://www.googletagmanager.com/gtm.js?id=${ADS_GTM}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());</script>
<script>!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${PIXEL}');fbq('track','PageView');</script>
<script>${clarityJs}</script>
</head>
<body${p.standaloneCss ? "" : ' class="relative min-h-full bg-cream-deep text-ink antialiased"'}>
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${GTM}" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
<noscript><img height="1" width="1" style="display:none" src="https://www.facebook.com/tr?id=${PIXEL}&ev=PageView&noscript=1" alt=""></noscript>
${p.standaloneCss ? p.bodyHtml : siteBody(p)}
${p.path === "/thank-you/" ? `<script>${conversionJs}</script>` : ""}
</body>
</html>`;
}
