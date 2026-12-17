// Tiwtel — Contact form
// เว็บไซต์นี้เป็น static site ไม่มีเซิร์ฟเวอร์ backend ของตัวเอง
// ฟอร์มนี้จึงส่งอีเมลจริงผ่าน FormSubmit.co (บริการฟรี ไม่ต้องเขียน backend เอง)
// ปลายทางคือ nuttiw.suphalerk@gmail.com (ตั้งไว้ที่ attribute action ของฟอร์มใน contact.html)
//
// สำคัญ: การส่งครั้งแรกจริงๆ (จากฟอร์มบนเว็บที่ deploy แล้ว ไม่ใช่เปิดไฟล์ตรงๆ ในเครื่อง)
// FormSubmit จะส่งอีเมลยืนยันตัวตนไปที่ nuttiw.suphalerk@gmail.com หนึ่งครั้ง
// ต้องกดลิงก์ยืนยันในอีเมลนั้นก่อน จากนั้นทุกคำขอถัดไปจะส่งเข้าอีเมลอัตโนมัติทันที ไม่ต้องทำซ้ำอีก
//
// ถ้าต้องการเปลี่ยนไปใช้ backend อื่น (Google Sheets Apps Script, Formspree, CRM ของคุณ)
// แก้ที่ endpoint ใน fetch() ด้านล่าง และ action ของฟอร์มใน contact.html

function handleSubmit(event) {
  event.preventDefault();
  const form = event.target;
  const status = document.getElementById("form-status");

  const name = form.name.value.trim();
  const contact = form.contact.value.trim();

  if (!name || !contact) {
    status.textContent = "กรุณากรอกชื่อและช่องทางติดต่อกลับ";
    status.style.color = "#FF8F70";
    return false;
  }

  const submitBtn = form.querySelector('button[type="submit"]');
  if (submitBtn) submitBtn.disabled = true;
  status.textContent = "กำลังส่งคำขอ...";
  status.style.color = "var(--ink-muted)";

  const formData = new FormData(form);

  fetch(form.action, {
    method: "POST",
    body: formData,
    headers: { Accept: "application/json" }
  })
    .then((res) => {
      if (!res.ok) throw new Error("ส่งไม่สำเร็จ");
      form.reset();
      status.textContent = "ส่งคำขอเรียบร้อย ทีมงานจะติดต่อกลับภายใน 24 ชั่วโมง";
      status.style.color = "#37D8B8";
    })
    .catch(() => {
      // เครือข่ายมีปัญหา หรือฟอร์มยังไม่ได้ยืนยันอีเมลครั้งแรก — ส่งแบบฟอร์มปกติแทน (เปิดหน้าใหม่)
      status.textContent = "กำลังส่งคำขอ...";
      status.style.color = "var(--ink-muted)";
      form.submit();
    })
    .finally(() => {
      if (submitBtn) submitBtn.disabled = false;
    });

  return false;
}

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("demo-form");
  if (form) form.addEventListener("submit", handleSubmit);
});
