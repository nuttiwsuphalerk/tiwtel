/**
 * Tiwtel — Demo Request backend (Google Apps Script)
 *
 * รับคำขอเดโมจากฟอร์มในหน้า contact.html แล้ว:
 *   1) บันทึกเป็นแถวใหม่ใน Google Sheet นี้ (แท็บ "Demo Requests")
 *   2) ส่งอีเมลแจ้งเตือนไปที่ TO_EMAIL ทันที
 *
 * วิธีติดตั้ง (ทำครั้งเดียว):
 *   1. สร้าง Google Sheet ใหม่ (สมุดงานเปล่าก็ได้) ที่ sheets.google.com
 *   2. เมนู Extensions > Apps Script
 *   3. ลบโค้ดเริ่มต้นในไฟล์ Code.gs ทั้งหมด แล้ววางโค้ดทั้งไฟล์นี้แทน
 *   4. กด Deploy > New deployment
 *      - เลือกประเภท (ไอคอนเฟือง) เป็น "Web app"
 *      - Execute as: Me
 *      - Who has access: Anyone
 *      - กด Deploy แล้วอนุญาตสิทธิ์ (Authorize access) ตามที่ Google ขอ
 *   5. คัดลอก "Web app URL" ที่ได้ (ลงท้ายด้วย /exec)
 *   6. นำ URL นั้นไปวางแทนที่ APPS_SCRIPT_URL ใน js/contact.js
 *      และแทนที่ action="..." ของฟอร์มใน contact.html
 *   7. ทุกครั้งที่แก้โค้ดไฟล์นี้ ต้อง Deploy > Manage deployments > แก้ไข (ไอคอนดินสอ)
 *      > เวอร์ชัน: New version > Deploy อีกครั้ง เพื่อให้การแก้ไขมีผลจริง
 */

var TO_EMAIL = "nuttiw.suphalerk@gmail.com";
var SHEET_NAME = "Demo Requests";

function doPost(e) {
  try {
    var data = (e && e.parameter) || {};

    var name = data.name || "";
    var business = data.business || "";
    var propertyType = data.property_type || "";
    var contact = data.contact || "";
    var message = data.message || "";
    var timestamp = new Date();

    appendToSheet(timestamp, name, business, propertyType, contact, message);
    sendNotificationEmail(name, business, propertyType, contact, message);

    return jsonResponse({ success: true });
  } catch (err) {
    return jsonResponse({ success: false, error: String(err) });
  }
}

function appendToSheet(timestamp, name, business, propertyType, contact, message) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow([
      "วันที่/เวลา",
      "ชื่อผู้ติดต่อ",
      "ชื่อที่พัก/ธุรกิจ",
      "ประเภทที่พัก",
      "เบอร์โทร/LINE ID",
      "รายละเอียดเพิ่มเติม"
    ]);
    sheet.setFrozenRows(1);
    // คอลัมน์ "เบอร์โทร/LINE ID" (E) ตั้งเป็น Plain text ไว้ล่วงหน้าทั้งคอลัมน์
    // กัน Google Sheets ตีความเบอร์โทรเป็นตัวเลขแล้วตัดเลข 0 นำหน้าทิ้ง
    sheet.getRange("E2:E").setNumberFormat("@");
  }
  // เขียนทุกคอลัมน์ยกเว้นเบอร์โทรก่อน เว้นช่องเบอร์โทรว่างไว้
  sheet.appendRow([timestamp, name, business, propertyType, "", message]);

  // ตั้งฟอร์แมตเป็น Plain text ก่อน แล้วค่อยใส่ค่าเบอร์โทร/LINE ID ทีหลัง
  // (ถ้าใส่ค่าพร้อมกับ appendRow เลย Sheets จะตีความ "0900000000" เป็นเลข 900000000 ทันที)
  var lastRow = sheet.getLastRow();
  var contactCell = sheet.getRange(lastRow, 5);
  contactCell.setNumberFormat("@");
  contactCell.setValue(contact);
}

function sendNotificationEmail(name, business, propertyType, contact, message) {
  var subject = "คำขอเดโม Tiwtel ใหม่ — " + (business || name || "ไม่ระบุชื่อ");
  var body = [
    "มีคำขอดูเดโม Tiwtel ใหม่เข้ามาจากเว็บไซต์:",
    "",
    "ชื่อผู้ติดต่อ: " + name,
    "ชื่อที่พัก/ธุรกิจ: " + (business || "-"),
    "ประเภทที่พัก: " + (propertyType || "-"),
    "เบอร์โทร/LINE ID: " + contact,
    "รายละเอียดเพิ่มเติม: " + (message || "-")
  ].join("\n");
  MailApp.sendEmail(TO_EMAIL, subject, body);
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

/** ใช้ทดสอบจาก Apps Script editor เอง (เมนู Run > testDoPost) โดยไม่ต้องยิงจากเว็บ */
function testDoPost() {
  var fakeEvent = {
    parameter: {
      name: "ทดสอบระบบ",
      business: "Test Hostel",
      property_type: "โฮสเทล (Hostel)",
      contact: "0812345678",
      message: "นี่คือข้อความทดสอบ"
    }
  };
  var result = doPost(fakeEvent);
  Logger.log(result.getContent());
}
