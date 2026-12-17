// Tiwtel — Contact form
// หมายเหตุ: ฟอร์มนี้ยังไม่เชื่อมต่อระบบส่งข้อมูลจริง (backend/CRM/LINE)
// ให้เชื่อมกับ endpoint จริงของคุณแทนฟังก์ชัน handleSubmit ด้านล่าง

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
    status.style.color = "#b3261e";
    return false;
  }

  // TODO: ส่ง data ไปยัง endpoint จริง (เช่น Google Sheets Apps Script, LINE Notify, หรือ CRM ของคุณ)
  console.log("Demo request:", data);

  form.reset();
  status.textContent = "ส่งคำขอเรียบร้อย ทีมงานจะติดต่อกลับภายใน 24 ชั่วโมง";
  status.style.color = "#1F5C57";
  return false;
}

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("demo-form");
  if (form) form.addEventListener("submit", handleSubmit);
});
