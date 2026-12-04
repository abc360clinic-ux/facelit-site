/**
 * Facelit website leads -> Google Sheet.
 *
 * Paste this into the sheet's Extensions > Apps Script editor, set SECRET, then
 * Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone).
 * Put the web app URL in Vercel as LEADS_SHEET_URL and the same SECRET as LEADS_SHEET_SECRET.
 * The website (lib/lead.ts) POSTs every form, WhatsApp and call lead here; each becomes one row.
 */
const SECRET = "PASTE-THE-SAME-SECRET-YOU-PUT-IN-VERCEL";
const SHEET_NAME = "Leads";
const COLUMNS = [
  ["formType", "Form"], ["name", "Name"], ["phone", "Phone"], ["email", "Email"], ["treatment", "Treatment"],
  ["location", "Location"], ["timing", "Preferred time"], ["message", "Message"], ["gender", "Gender"],
  ["regarding", "Regarding"], ["heardAbout", "Heard about us"], ["medicalHistory", "Medical history"],
  ["existingConditions", "Existing conditions"], ["pastSurgeries", "Past surgeries"],
  ["priorTreatment", "Prior treatment"], ["adverseReaction", "Adverse reaction"], ["source", "Source"], ["pageUrl", "Page"],
];

function doPost(e) {
  let body;
  try { body = JSON.parse(e.postData.contents); } catch (err) { return reply({ ok: false, error: "bad json" }); }
  if (!SECRET || SECRET.indexOf("PASTE-") === 0 || body.secret !== SECRET) return reply({ ok: false, error: "unauthorized" });
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) { // a new spreadsheet: use its empty first tab, renamed "Leads"
      const first = ss.getSheets()[0];
      sheet = first.getLastRow() === 0 ? first.setName(SHEET_NAME) : ss.insertSheet(SHEET_NAME);
    }
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(["Received (IST)", "Lead ID", "Via"].concat(COLUMNS.map(function (c) { return c[1]; })));
      sheet.setFrozenRows(1);
    }
    const lead = body.lead || {};
    const when = Utilities.formatDate(new Date(), "Asia/Kolkata", "yyyy-MM-dd HH:mm:ss");
    sheet.appendRow([when, cell(body.id), cell(body.via)].concat(COLUMNS.map(function (c) { return cell(lead[c[0]]); })));
    return reply({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

// Lets you open the web app URL in a browser to check it is deployed; writes nothing.
function doGet() {
  return reply({ ok: true, service: "facelit-leads" });
}

// Text starting with = + - @ would be run as a formula; keep it as plain text (phone numbers like +91... too).
function cell(v) {
  v = v == null ? "" : String(v);
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
