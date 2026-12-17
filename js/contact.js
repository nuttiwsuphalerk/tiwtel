// Tiwtel — Contact form
// หมายเหตุ: เว็บไซต์นี้เป็น static site ไม่มีเซิร์ฟเวอร์ backend ของตัวเอง
// ฟอร์มนี้จึงส่งคำขอด้วยการเปิดโปรแกรม/เว็บอีเมลของผู้ใช้ (mailto:) พร้อมข้อมูลกรอกล่วงหน้า
// โดยส่งหาอีเมลจริงที่ nuttiw.suphalerk@gmail.com ผู้ใช้แค่กดส่งในโปรแกรมอีเมลของตัวเองอีกที
// ถ้าต้องการให้ส่งอัตโนมัติแบบไม่ต้องเปิดโปรแกรมอีเมล ต้องต่อกับ backend จริง
// (เช่น Google Sheets Apps Script, Formspree, หรือ CRM ของคุณ) แทนฟังก์ชันนี้

const DEMO_REQUEST_EMAIL = "nuttiw.suphalerk@gmail.com";

function handleSubmit(event) {
  event.preventDefault();
  const form = event.target;
  const status = document.getElementById("form-status");

  const data = {
    name: form.name.value.trim(),
    business: form.business.value.trim(),
    contact: form.contact.value.trim(),
    message: form.message.value.trim()
  };

  if (!data.name || !data.contact) {
    status.textContent = "กรุณากรอกชื่อและช่องทางติดต่อกลับ";
    status.style.color = "#FF8F70";
    return false;
  }

  const subject = `ขอดูเดโม Tiwtel — ${data.business || data.name}`;
  const bodyLines = [
    `ชื่อผู้ติดต่อ: ${data.name}`,
    `ชื่อที่พัก/ธุรกิจ: ${data.business || "-"}`,
    `เบอร์โทร/LINE ID: ${data.contact}`,
    `รายละเอียดเพิ่มเติม: ${data.message || "-"}`
  ];
  const mailto = `mailto:${DEMO_REQUEST_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join("\n"))}`;

  status.textContent = "กำลังเปิดโปรแกรมอีเมลของคุณ พร้อมข้อมูลที่กรอกไว้ — กด “ส่ง” อีกครั้งในอีเมลเพื่อยืนยันคำขอ";
  status.style.color = "#37D8B8";
  window.location.href = mailto;

  form.reset();
  return false;
}

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("demo-form");
  if (form) form.addEventListener("submit", handleSubmit);
});
