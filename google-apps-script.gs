// Google Apps Script: saves each YABATECH sign-up into a Google Sheet.
// Paste this whole file into Extensions > Apps Script in your Google Sheet.
function doPost(e) {
  var d = JSON.parse(e.postData.contents);
  if (!/^F\/(ND|HD|HND)\/\d{2}\/\d{6,8}$/.test(d.matric || "")) {
    return ContentService.createTextOutput("rejected");
  }
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName("Signups") || ss.insertSheet("Signups");
  if (sh.getLastRow() === 0) {
    sh.appendRow(["Time", "Name", "Email", "Matric", "Department", "Level"]);
  }
  sh.appendRow([new Date(), d.name, d.email, d.matric, d.dept, d.level]);
  // Optional: email yourself on every sign-up (free Gmail allows about 100 emails a day).
  // To turn it on, remove the two slashes at the start of the next line:
  // MailApp.sendEmail(Session.getEffectiveUser().getEmail(), "New YABATECH sign-up", d.name + " | " + d.matric + " | " + d.dept + " " + d.level);
  return ContentService.createTextOutput("ok");
}
