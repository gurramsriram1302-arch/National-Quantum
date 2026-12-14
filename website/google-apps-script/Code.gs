/**
 * NSQC 2026 - Google Sheets Backend (Google Apps Script)
 *
 * SETUP (Takes ~2 minutes):
 * 1. Create a new Google Sheet (e.g., "NSQC 2026 Registrations").
 * 2. Open Extensions -> Apps Script.
 * 3. Delete any code in Code.gs and paste this entire file.
 * 4. (Optional) Set SHARED_SECRET below to match GOOGLE_SHEETS_SECRET in .env.local.
 * 5. Click Deploy -> New deployment -> Select type: "Web app".
 *    - Execute as: "Me"
 *    - Who has access: "Anyone"
 * 6. Click Deploy, authorize permissions, and copy the Web App URL (ends with /exec).
 * 7. Paste that URL into GOOGLE_SHEETS_WEBHOOK_URL in .env.local (and Vercel Env Vars).
 */

var SHEET_NAME = "Registrations";
var SHARED_SECRET = ""; // Optional: set a secret string to match GOOGLE_SHEETS_SECRET

var HEADERS = [
  "ID",
  "Registration ID",
  "Full Name",
  "Email",
  "Mobile Number",
  "Institution",
  "Department",
  "Designation",
  "Category",
  "City & State",
  "Areas of Interest",
  "Status",
  "Created At",
  "Updated At",
  "WhatsApp Number"
];

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function getOrCreateSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    var headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange.setFontWeight("bold");
    headerRange.setBackground("#0f172a");
    headerRange.setFontColor("#38bdf8");
    sheet.setFrozenRows(1);
  } else if (!sheet.getRange(1, HEADERS.length).getValue()) {
    sheet.getRange(1, HEADERS.length).setValue(HEADERS[HEADERS.length - 1]);
    var newHeaderCell = sheet.getRange(1, HEADERS.length);
    newHeaderCell.setFontWeight("bold");
    newHeaderCell.setBackground("#0f172a");
    newHeaderCell.setFontColor("#38bdf8");
  }
  return sheet;
}

function rowToObject(row) {
  return {
    id: String(row[0] || ""),
    registrationId: String(row[1] || ""),
    fullName: String(row[2] || ""),
    email: String(row[3] || ""),
    mobileNumber: String(row[4] || ""),
    institution: String(row[5] || ""),
    department: String(row[6] || ""),
    designation: String(row[7] || ""),
    category: String(row[8] || "Other Participants"),
    cityState: String(row[9] || ""),
    areasOfInterest: String(row[10] || ""),
    status: String(row[11] || "Confirmed"),
    createdAt: String(row[12] || ""),
    updatedAt: row[13] ? String(row[13]) : undefined,
    whatsappNumber: row[14] ? String(row[14]) : ""
  };
}

function listRegistrations(sheet) {
  var lastRow = sheet.getLastRow();
  if (lastRow <= 1) return [];
  var values = sheet.getRange(2, 1, lastRow - 1, HEADERS.length).getValues();
  var list = [];
  for (var i = values.length - 1; i >= 0; i--) {
    list.push(rowToObject(values[i]));
  }
  return list;
}

function generateUniqueRegId(existingRows) {
  var used = {};
  for (var i = 0; i < existingRows.length; i++) {
    used[String(existingRows[i][1]).toUpperCase()] = true;
  }
  for (var attempt = 0; attempt < 100; attempt++) {
    var code = Math.floor(1000 + Math.random() * 9000);
    var candidate = "NSQC-2026-" + code;
    if (!used[candidate]) return candidate;
  }
  return "NSQC-2026-" + String(Date.now()).slice(-4);
}

function doGet() {
  return jsonResponse({
    success: true,
    service: "NSQC 2026 Google Sheets Webhook",
    status: "online"
  });
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(15000);

  try {
    var payload = JSON.parse((e && e.postData && e.postData.contents) || "{}");

    if (SHARED_SECRET && payload.secret !== SHARED_SECRET) {
      return jsonResponse({ success: false, error: "Unauthorized webhook request." });
    }

    var sheet = getOrCreateSheet();
    var action = payload.action || "create";

    if (action === "list") {
      return jsonResponse({
        success: true,
        registrations: listRegistrations(sheet)
      });
    }

    if (action === "create") {
      var input = payload.registration || {};
      var email = String(input.email || "").trim().toLowerCase();
      if (!email) {
        return jsonResponse({ success: false, error: "Email is required." });
      }

      var lastRow = sheet.getLastRow();
      var existingRows =
        lastRow > 1 ? sheet.getRange(2, 1, lastRow - 1, HEADERS.length).getValues() : [];

      for (var i = 0; i < existingRows.length; i++) {
        if (String(existingRows[i][3] || "").trim().toLowerCase() === email) {
          var existingRegId = String(existingRows[i][1] || "");
          return jsonResponse({
            success: false,
            alreadyRegistered: true,
            existingRegistrationId: existingRegId,
            error:
              "This email (" +
              email +
              ") is already registered with Registration ID: " +
              existingRegId +
              ". Please contact the organising committee if you require modifications."
          });
        }
      }

      var now = new Date().toISOString();
      var internalId = "reg-" + Date.now() + "-" + Math.random().toString(36).substring(2, 7);
      var regId = generateUniqueRegId(existingRows);

      var newRow = [
        internalId,
        regId,
        String(input.fullName || "").trim(),
        email,
        String(input.mobileNumber || "").trim(),
        String(input.institution || "").trim(),
        String(input.department || "").trim(),
        String(input.designation || "").trim(),
        String(input.category || "Other Participants").trim(),
        String(input.cityState || "").trim(),
        String(input.areasOfInterest || "").trim(),
        "Confirmed",
        now,
        "",
        String(input.whatsappNumber || "").trim()
      ];

      sheet.appendRow(newRow);
      return jsonResponse({
        success: true,
        registration: rowToObject(newRow)
      });
    }

    if (action === "updateStatus") {
      var target = String(payload.idOrRegId || "").trim().toUpperCase();
      var newStatus = String(payload.status || "").trim();
      var totalRows = sheet.getLastRow();
      if (totalRows <= 1 || !target || !newStatus) {
        return jsonResponse({ success: false, error: "Registration not found." });
      }
      var rows = sheet.getRange(2, 1, totalRows - 1, HEADERS.length).getValues();
      for (var r = 0; r < rows.length; r++) {
        if (
          String(rows[r][0]).toUpperCase() === target ||
          String(rows[r][1]).toUpperCase() === target
        ) {
          sheet.getRange(r + 2, 12).setValue(newStatus);
          sheet.getRange(r + 2, 14).setValue(new Date().toISOString());
          return jsonResponse({ success: true });
        }
      }
      return jsonResponse({ success: false, error: "Registration not found." });
    }

    if (action === "delete") {
      var delTarget = String(payload.idOrRegId || "").trim().toUpperCase();
      var maxRows = sheet.getLastRow();
      if (maxRows <= 1 || !delTarget) {
        return jsonResponse({ success: false, error: "Registration not found." });
      }
      var allRows = sheet.getRange(2, 1, maxRows - 1, HEADERS.length).getValues();
      for (var d = 0; d < allRows.length; d++) {
        if (
          String(allRows[d][0]).toUpperCase() === delTarget ||
          String(allRows[d][1]).toUpperCase() === delTarget
        ) {
          sheet.deleteRow(d + 2);
          return jsonResponse({ success: true });
        }
      }
      return jsonResponse({ success: false, error: "Registration not found." });
    }

    return jsonResponse({ success: false, error: "Unknown action: " + action });
  } catch (err) {
    return jsonResponse({ success: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}
