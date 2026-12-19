// Shared by /api/booking, /api/whatsapp-go, /api/call-go. Saves each lead to the clinic's Google Sheet and emails it through Resend.
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const FIELDS = ["formType", "name", "email", "phone", "location", "treatment", "timing", "message", "gender", "regarding",
  "heardAbout", "medicalHistory", "existingConditions", "pastSurgeries", "priorTreatment", "adverseReaction", "source", "pageUrl"] as const;
export type Lead = Partial<Record<(typeof FIELDS)[number] | "website", string>>;

export const readLead = (src: Record<string, unknown>): Lead =>
  Object.fromEntries([...FIELDS, "website"].map((k) => [k, String(src[k] ?? "").trim().slice(0, 2000)]));

export function validate(l: Lead): string {
  const email = !l.email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(l.email);
  if (l.formType === "consultation") return !l.name || (l.phone ?? "").length < 7 ? "Please fill in name and phone." : email ? "" : "Please enter a valid email.";
  if (!l.name || (l.phone ?? "").length < 7 || !l.treatment || !l.location) return "Please fill in name, phone, treatment, and location.";
  return email ? "" : "Please enter a valid email.";
}

/**
 * Saves the lead as a row in the clinic's Google Sheet and emails it, in parallel.
 * Returns a lead id; throws only if it was neither saved nor emailed. Honeypot hits are dropped silently.
 */
export async function sendLead(l: Lead, via = "form"): Promise<string> {
  const id = crypto.randomUUID();
  if (l.website) return id; // honeypot filled -> pretend success, send nothing
  // Local preview (npm run dev) has no Resend/Sheet keys: log the lead instead of failing, so the flow can be tested.
  if (process.env.NODE_ENV !== "production" && !process.env.RESEND_API_KEY && !process.env.LEADS_SHEET_URL) {
    console.log(`[lead · dev, not sent] ${via} ${id}`, l);
    return id;
  }
  const results = await Promise.allSettled([saveToSheet(l, id, via), emailLead(l, via)]);
  const failed = results.filter((r): r is PromiseRejectedResult => r.status === "rejected");
  failed.forEach((r) => console.error(r.reason));
  if (failed.length === results.length) throw new Error("Lead was neither saved to the sheet nor emailed");
  return id;
}

/** POSTs the lead to the Apps Script web app in scripts/leads-sheet/Code.gs, which appends a row. */
async function saveToSheet(l: Lead, id: string, via: string): Promise<void> {
  const url = process.env.LEADS_SHEET_URL, secret = process.env.LEADS_SHEET_SECRET;
  if (!url || !secret) throw new Error("LEADS_SHEET_URL / LEADS_SHEET_SECRET not set");
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ secret, id, via, lead: Object.fromEntries(FIELDS.map((k) => [k, l[k] ?? ""])) }),
    signal: AbortSignal.timeout(15000),
  });
  const out = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
  if (!res.ok || !out?.ok) throw new Error(`Leads sheet ${res.status}: ${out?.error ?? "no JSON reply"}`);
}

async function emailLead(l: Lead, via: string): Promise<void> {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new Error("RESEND_API_KEY not set");
  const rows = FIELDS.filter((k) => l[k]).map((k) => `<tr><td><b>${k}</b></td><td>${esc(l[k]!)}</td></tr>`).join("");
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.LEAD_FROM ?? "Facelit Leads <onboarding@resend.dev>",
      to: (process.env.LEAD_TO ?? "abc360clinic@gmail.com").split(","),
      reply_to: l.email || undefined,
      // source = the form ID (e.g. lead-chemical-peel-treatment), so every lead can be traced to its page
      subject: `New lead (${via}${l.source && l.source !== "website" ? ` · ${l.source}` : ""}): ${l.name} – ${l.treatment || l.formType || "enquiry"}${l.location ? ` – ${l.location}` : ""}`,
      html: `<table cellpadding="6">${rows}</table>`,
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
}
