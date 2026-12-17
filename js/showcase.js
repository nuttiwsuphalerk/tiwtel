// Tiwtel — Client Showcase
// เพิ่มลูกค้าใหม่ได้โดยเพิ่มรายการในอาร์เรย์ CLIENTS ด้านล่างเพียงที่เดียว
// ไม่ต้องแก้ดีไซน์หน้าเพจใหม่ทุกครั้ง

const CLIENTS = [
  {
    name: "NAMA Hostel Chiang Mai",
    type: "Hostel",
    highlight: "ที่พักรายแรกที่ใช้ระบบ Tiwtel เต็มรูปแบบ ทั้งเว็บไซต์ ระบบจอง และแจ้งเตือน LINE",
    photo: "assets/clients/nama-chiangmai.jpg",
    url: "https://namahostel.com"
  },
  {
    name: "NAMA Nimman Hostel Chiang Mai",
    type: "Hostel",
    highlight: "สาขาที่ 2 ของ NAMA จัดการราคา ห้องพัก และโปรโมชันจากระบบเดียวกับสาขาแรก",
    photo: "assets/clients/nama-nimman.jpg",
    url: "https://namahostel.com"
  }
  // เพิ่มลูกค้ารายต่อไปโดยเพิ่ม object ในรูปแบบเดียวกันนี้ (วางรูปไว้ใน assets/clients/)
];

function renderClients() {
  const list = document.getElementById("client-list");
  if (!list) return;
  list.innerHTML = CLIENTS.map((c) => {
    const linkHtml = c.url
      ? `<a href="${c.url}" target="_blank" rel="noopener" style="font-weight:600;font-size:14px">${c.url.replace(/^https?:\/\//, "")} →</a>`
      : `<span style="font-size:13px;color:var(--ink-faint)">[ใส่ลิงก์เว็บไซต์จริง]</span>`;
    const photoHtml = c.photo
      ? `<div class="photo-card" style="aspect-ratio:4/3"><img src="${c.photo}" alt="${c.name}" loading="lazy"></div>`
      : `<div class="photo-card" style="aspect-ratio:4/3;display:flex;align-items:center;justify-content:center;color:var(--ink-faint);font-size:13px">โลโก้ / ภาพที่พัก</div>`;
    return `
      <div class="card">
        ${photoHtml}
        <span class="badge">${c.type}</span>
        <h3 style="font-size:18px">${c.name}</h3>
        <p>${c.highlight}</p>
        ${linkHtml}
      </div>`;
  }).join("");

  if (window.gsap) {
    gsap.set(list.children, { opacity: 0, y: 24 });
    gsap.to(list.children, { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: "power2.out", delay: 0.1 });
  }
}

document.addEventListener("DOMContentLoaded", renderClients);
