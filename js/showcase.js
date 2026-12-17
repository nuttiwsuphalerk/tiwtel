// Tiwtel — Client Showcase
// เพิ่มลูกค้าใหม่ได้โดยเพิ่มรายการในอาร์เรย์ CLIENTS ด้านล่างเพียงที่เดียว
// ไม่ต้องแก้ดีไซน์หน้าเพจใหม่ทุกครั้ง

const CLIENTS = [
  {
    name: "NAMA Hostel Chiang Mai",
    type: "Hostel",
    highlight: "ที่พักรายแรกที่ใช้ระบบ Tiwtel เต็มรูปแบบ ทั้งเว็บไซต์ ระบบจอง และแจ้งเตือน LINE",
    url: "" // ใส่ลิงก์เว็บไซต์จริงของ NAMA Hostel Chiang Mai ที่นี่
  },
  {
    name: "NAMA Nimman Hostel Chiang Mai",
    type: "Hostel",
    highlight: "สาขาที่ 2 ของ NAMA จัดการราคา ห้องพัก และโปรโมชันจากระบบเดียวกับสาขาแรก",
    url: "" // ใส่ลิงก์เว็บไซต์จริงของ NAMA Nimman Hostel Chiang Mai ที่นี่
  }
  // เพิ่มลูกค้ารายต่อไปโดยเพิ่ม object ในรูปแบบเดียวกันนี้
];

function renderClients() {
  const list = document.getElementById("client-list");
  if (!list) return;
  list.innerHTML = CLIENTS.map((c) => {
    const linkHtml = c.url
      ? `<a href="${c.url}" target="_blank" rel="noopener" style="font-weight:600">ดูเว็บไซต์จริง →</a>`
      : `<span style="font-size:13px;color:var(--ink-muted)">[ใส่ลิงก์เว็บไซต์จริง]</span>`;
    return `
      <div class="card on-surface">
        <div class="picture-slot" style="aspect-ratio:16/9">โลโก้ / ภาพที่พัก</div>
        <span class="badge">${c.type}</span>
        <h3 style="font-size:18px">${c.name}</h3>
        <p>${c.highlight}</p>
        ${linkHtml}
      </div>`;
  }).join("");
}

document.addEventListener("DOMContentLoaded", renderClients);
