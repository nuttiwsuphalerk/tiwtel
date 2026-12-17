# Tiwtel — Official Website

เว็บไซต์ทางการของแบรนด์ Tiwtel (Hospitality Website Platform) — เว็บไซต์เทมเพลตสำหรับธุรกิจที่พัก พร้อมระบบจองและจัดการหลังบ้านครบวงจร

## โครงสร้างไฟล์

```
index.html            หน้าแรก (Home)
features.html         จุดเด่น / Why Tiwtel
property-types.html   ประเภทที่พักที่รองรับ
showcase.html         ผลงานลูกค้า (Client Showcase)
pricing.html          แพ็กเกจราคา
contact.html          ติดต่อ / ขอดูเดโม
css/style.css         ดีไซน์โทเค็นและสไตล์หลักของทั้งเว็บ
js/showcase.js        รายชื่อลูกค้าใน Client Showcase (เพิ่มลูกค้าใหม่ที่นี่)
js/contact.js         การจัดการฟอร์มติดต่อ (ยังไม่เชื่อมต่อ backend จริง)
assets/tiwtel-logo.png โลโก้แบรนด์
```

เป็น static HTML/CSS/JS ล้วน ไม่ต้อง build — เปิด `index.html` ในเบราว์เซอร์ หรือ deploy ขึ้น static hosting ใดก็ได้ (เช่น GitHub Pages, Vercel, Netlify)

## สิ่งที่ยังต้องเติมก่อนใช้งานจริง

- อีเมลติดต่อจริง (แทนที่ `[ใส่อีเมลติดต่อ]` ทุกจุด)
- ลิงก์เว็บไซต์จริงของลูกค้าใน `js/showcase.js`
- รูปภาพจริงแทนที่ picture-slot ทั้งหมด (ภาพฮีโร่, โลโก้/ภาพที่พักลูกค้า)
- เชื่อมฟอร์มติดต่อ (`js/contact.js`) เข้ากับระบบรับคำขอจริง เช่น Google Sheets Apps Script หรือ LINE Notify
- ตัวเลขราคาในหน้า Pricing เป็นตัวอย่าง ปรับตามต้นทุน/กลยุทธ์จริงก่อนเผยแพร่

## ดีไซน์

- สี: เขียวเข้ม `#1F5C57` + ทอง `#E3A732` บนพื้นครีม `#FAF6EF` (ดูโทเค็นทั้งหมดใน `css/style.css`)
- ฟอนต์: Kanit (หัวข้อ) / Sarabun (เนื้อหา) — โหลดจาก Google Fonts
- โทนเนื้อหา: กระชับ ตรงประเด็น ไม่ใช้คำลงท้าย ค่ะ/ครับ
