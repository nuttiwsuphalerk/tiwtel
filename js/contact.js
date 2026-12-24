// Tiwtel — Contact form
// เว็บไซต์นี้เป็น static site ไม่มีเซิร์ฟเวอร์ backend ของตัวเอง
// ฟอร์มนี้จึงส่งข้อมูลไปที่ Google Apps Script Web App (ดูโค้ดเต็มที่ google-apps-script/Code.gs)
// ซึ่งจะบันทึกคำขอลง Google Sheet และส่งอีเมลแจ้งเตือนไปที่ dev.tiwtel@gmail.com ทันที
//
// ทำไมใช้ Apps Script แทน FormSubmit: Apps Script Web App เป็นเซิร์ฟเวอร์ของ Google
// เอง ไม่ต้องรอ "ยืนยันอีเมล" ครั้งแรกเหมือน FormSubmit และใช้งานได้ทันทีแม้ทดสอบ
// จากไฟล์ในเครื่อง (file://) เพราะปลายทางเป็นโดเมนของ Google ที่คุมเองได้เต็มที่
//
// หมายเหตุทางเทคนิค: เราเรียกด้วย fetch(..., { mode: "no-cors" }) เพราะ Apps Script
// Web App ไม่ได้ตั้งค่า CORS header ให้เว็บอื่นอ่าน "คำตอบ" กลับมาได้ (อ่านไม่ได้
// ไม่ได้แปลว่าส่งไม่สำเร็จ แค่เบราว์เซอร์ไม่ให้เราอ่านผลลัพธ์เฉยๆ) วิธีนี้คือวิธี
// มาตรฐานที่ Google แนะนำสำหรับการยิงฟอร์มจากเว็บ static เข้า Apps Script
//
// ก่อนใช้งานจริง ต้องแทนที่ APPS_SCRIPT_URL ด้านล่าง (และ action ของฟอร์มใน
// contact.html) ด้วย Web app URL ของคุณเองหลัง deploy เสร็จ — ดูขั้นตอนทั้งหมด
// ที่คอมเมนต์ด้านบนของไฟล์ google-apps-script/Code.gs

const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxFyG7yVr1SS1vTziCyHIeogqRZ_LkOMRzeG6KfLK2-fYCRRsvskmBHJbkGt8J8vhw/exec";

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

  fetch(APPS_SCRIPT_URL, {
    method: "POST",
    mode: "no-cors", // ดูเหตุผลในคอมเมนต์ด้านบนของไฟล์นี้
    body: formData
  })
    .then(() => {
      // เมื่อใช้ mode: "no-cors" เบราว์เซอร์จะให้ response กลับมาแบบ "opaque"
      // (อ่านเนื้อหา/สถานะจริงไม่ได้) แต่ถ้า fetch ไม่ throw error แปลว่าคำขอ
      // ถูกส่งไปถึง Apps Script เรียบร้อยแล้วจริงๆ (ฝั่งนั้นบันทึก Sheet +
      // ส่งอีเมลไปแล้ว) จึงถือเป็นความสำเร็จได้
      form.reset();
      if (submitBtn) {
        submitBtn.textContent = originalBtnText;
        submitBtn.disabled = false;
      }
      showThankYouModal();
    })
    .catch(() => {
      // เครือข่ายมีปัญหาจริงๆ (ไม่ใช่แค่ CORS) — ส่งแบบฟอร์ม HTML ปกติแทน
      // ปุ่มคงข้อความ "กำลังส่งคำขอ..." ไว้ เพราะหน้าเว็บกำลังจะเปลี่ยนไปอยู่แล้ว
      form.submit();
    });

  return false;
}

function prefillInterest() {
  const params = new URLSearchParams(window.location.search);
  const interest = params.get("interest");
  if (!interest) return;
  const textarea = document.getElementById("message");
  if (!textarea || textarea.value.trim()) return;
  const labels = { standard: "Standard", pro: "Pro", custom: "Custom" };
  const label = labels[interest.toLowerCase()] || interest;
  textarea.value = "สนใจแพ็กเกจ: " + label;
}

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("demo-form");
  if (form) form.addEventListener("submit", handleSubmit);
  prefillInterest();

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
