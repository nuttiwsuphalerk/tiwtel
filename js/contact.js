// Tiwtel — Contact form
// เว็บไซต์นี้เป็น static site ไม่มีเซิร์ฟเวอร์ backend ของตัวเอง
// ฟอร์มนี้จึงส่งอีเมลจริงผ่าน FormSubmit.co (บริการฟรี ไม่ต้องเขียน backend เอง)
// ปลายทางคือ nuttiw.suphalerk@gmail.com
//
// ใช้ endpoint รูปแบบ https://formsubmit.co/ajax/<email> เพราะเป็น endpoint
// ที่ FormSubmit ทำไว้ให้เรียกผ่าน fetch()/AJAX โดยเฉพาะ (รองรับ CORS, ตอบกลับเป็น JSON)
// ต่างจาก https://formsubmit.co/<email> ตรงๆ ซึ่งออกแบบไว้สำหรับฟอร์ม HTML ล้วน
// (กดส่งแล้วพาไปหน้าอื่น) เท่านั้น เรียกผ่าน fetch ไม่ได้เพราะติด CORS
//
// สำคัญ — ต้องยืนยันอีเมลครั้งแรกก่อน ไม่งั้นจะไม่มีอีเมลเข้าเลย:
// เมื่อมีการส่งฟอร์มจริงครั้งแรก (ต้องทดสอบจากเว็บที่ deploy แล้วเป็น URL จริง
// เช่น GitHub Pages ไม่ใช่เปิดไฟล์ index.html ตรงๆ ในเครื่อง) FormSubmit จะส่ง
// อีเมลหัวข้อ "Please activate your form" ไปที่ nuttiw.suphalerk@gmail.com
// (เช็ค inbox และโฟลเดอร์ spam/junk ด้วย) ต้องกดลิงก์ยืนยันในอีเมลนั้นก่อนครั้งเดียว
// จากนั้นทุกคำขอถัดไปจะส่งเข้าอีเมลอัตโนมัติทันทีตลอดไป
//
// ถ้าต้องการเปลี่ยนไปใช้ backend อื่น (Google Sheets Apps Script, Formspree, CRM ของคุณ)
// แก้ที่ AJAX_ENDPOINT ด้านล่าง และ action ของฟอร์มใน contact.html

const DEMO_REQUEST_EMAIL = "nuttiw.suphalerk@gmail.com";
const AJAX_ENDPOINT = `https://formsubmit.co/ajax/${DEMO_REQUEST_EMAIL}`;

function showThankYouModal() {
  const modal = document.getElementById("thank-you-modal");
  if (!modal) return;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function hideThankYouModal() {
  const modal = document.getElementById("thank-you-modal");
  if (!modal) return;
  modal.hidden = true;
  document.body.style.overflow = "";
}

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
  const originalBtnText = submitBtn ? submitBtn.textContent : "";
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = "กำลังส่งคำขอ...";
  }
  status.textContent = "";

  const formData = new FormData(form);

  fetch(AJAX_ENDPOINT, {
    method: "POST",
    body: formData,
    headers: { Accept: "application/json" }
  })
    .then((res) => {
      if (!res.ok) throw new Error("ส่งไม่สำเร็จ");
      return res.json().catch(() => ({}));
    })
    .then(() => {
      form.reset();
      if (submitBtn) submitBtn.textContent = originalBtnText;
      if (submitBtn) submitBtn.disabled = false;
      showThankYouModal();
    })
    .catch(() => {
      // fetch ใช้ไม่ได้ (เช่น เปิดไฟล์ในเครื่องแบบ file:// หรือเครือข่ายมีปัญหา)
      // fallback: ส่งแบบฟอร์ม HTML ปกติแทน (จะพาออกจากหน้านี้ไปหน้ายืนยันของ FormSubmit)
      // ปุ่มคงข้อความ "กำลังส่งคำขอ..." ไว้ตลอด เพราะหน้าเว็บกำลังจะเปลี่ยนไปอยู่แล้ว
      form.submit();
    });

  return false;
}

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("demo-form");
  if (form) form.addEventListener("submit", handleSubmit);

  const closeBtn = document.getElementById("thank-you-close");
  const okBtn = document.getElementById("thank-you-ok");
  const modal = document.getElementById("thank-you-modal");
  if (closeBtn) closeBtn.addEventListener("click", hideThankYouModal);
  if (okBtn) okBtn.addEventListener("click", hideThankYouModal);
  if (modal) {
    modal.addEventListener("click", function (e) {
      if (e.target === modal) hideThankYouModal();
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") hideThankYouModal();
  });
});
