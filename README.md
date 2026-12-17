# Tiwtel — Official Website

เว็บไซต์ทางการของแบรนด์ Tiwtel (Hospitality Website Platform) — เว็บไซต์เทมเพลตสำหรับธุรกิจที่พัก พร้อมระบบจองและจัดการหลังบ้านครบวงจร
ธีม: liquid glass UI บนพื้นหลังเข้ม พร้อม scroll animation (GSAP + ScrollTrigger)

## โครงสร้างไฟล์

```
index.html              หน้าแรก (Home)
features.html           จุดเด่น / Why Tiwtel
property-types.html     ประเภทที่พักที่รองรับ
showcase.html           ผลงานลูกค้า (Client Showcase)
pricing.html            แพ็กเกจราคา
contact.html            ติดต่อ / ขอดูเดโม
css/style.css           ดีไซน์โทเค็น (liquid glass) และสไตล์หลักของทั้งเว็บ
js/animations.js        scroll reveal, word-split headline, floating/tilt card (GSAP)
js/showcase.js          รายชื่อลูกค้าใน Client Showcase (เพิ่มลูกค้าใหม่ที่นี่)
js/contact.js           การจัดการฟอร์มติดต่อ (ยังไม่เชื่อมต่อ backend จริง)
assets/tiwtel-navbar.png     โลโก้สำหรับแถบนำทาง
assets/tiwtel-horizontal.png โลโก้แนวนอนสำหรับ footer
assets/tiwtel-app-icon.png   ไอคอนแอป / apple-touch-icon
assets/favicon.ico, favicon.png  favicon
assets/clients/              รูปจริงของลูกค้าที่ใช้ในหน้า Showcase
```

เป็น static HTML/CSS/JS ล้วน ไม่ต้อง build — เปิด `index.html` ในเบราว์เซอร์ หรือ deploy ขึ้น static hosting ใดก็ได้ (เช่น GitHub Pages, Vercel, Netlify) GSAP โหลดจาก cdnjs

## สิ่งที่ยังต้องเติมก่อนใช้งานจริง

- เชื่อมฟอร์มติดต่อ (`js/contact.js`) เข้ากับระบบรับคำขอจริง เช่น Google Sheets Apps Script หรือ LINE Notify
- ตัวเลขราคาในหน้า Pricing เป็นตัวอย่าง ปรับตามต้นทุน/กลยุทธ์จริงก่อนเผยแพร่
- เพิ่มรูปจริงเพิ่มเติม (เช่น ภาพบรรยากาศที่พัก) หากต้องการมากกว่ารูปป้ายลูกค้าที่มีอยู่

## ดีไซน์

- ธีม liquid glass: พื้นหลังเข้ม `#090b0a` + กลุ่มแสง aurora เคลื่อนไหว + พาเนลกระจกฝ้า (`backdrop-filter: blur`)
- สีเน้น: ทอง `#F5B94A`, เขียวมิ้นท์ `#37D8B8`, ม่วง `#9C7CF4` (ดูโทเค็นทั้งหมดใน `css/style.css`)
- ฟอนต์: Kanit (หัวข้อ) / Sarabun (เนื้อหา) — โหลดจาก Google Fonts
- โทนเนื้อหา: กระชับ ตรงประเด็น ไม่ใช้คำลงท้าย ค่ะ/ครับ

## ติดต่อ (ในเว็บไซต์)

- LINE ID: `@192vktjl`
- อีเมล: `nuttiw.suphalerk@gmail.com`
- ลูกค้าอ้างอิง (NAMA): `https://namahostel.com`
