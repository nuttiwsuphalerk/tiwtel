# Tiwtel — Official Website

เว็บไซต์ทางการของแบรนด์ Tiwtel (Hospitality Website Platform) — เว็บไซต์เทมเพลตสำหรับธุรกิจที่พัก พร้อมระบบจองและจัดการหลังบ้านครบวงจร
ธีม: อัตลักษณ์โบติกที่พักระดับพรีเมียม (ทอง + เขียวมรกต บนพื้นเอสเพรสโซ) พร้อม scroll animation (GSAP + ScrollTrigger)

## โครงสร้างไฟล์

```
index.html              หน้าแรก (Home)
features.html           จุดเด่น / Why Tiwtel
property-types.html     ประเภทที่พักที่รองรับ
showcase.html           ผลงานลูกค้า (Client Showcase)
pricing.html            แพ็กเกจราคา
contact.html            ติดต่อ / ขอดูเดโม
css/style.css           ดีไซน์โทเค็น (ทอง + เขียวมรกต) และสไตล์หลักของทั้งเว็บ
js/animations.js        scroll reveal, word-split headline, floating/tilt card (GSAP)
js/showcase.js          รายชื่อลูกค้าใน Client Showcase (เพิ่มลูกค้าใหม่ที่นี่)
js/contact.js           การจัดการฟอร์มติดต่อ (ส่งเข้า Google Apps Script — ดูด้านล่าง)
google-apps-script/Code.gs   โค้ด backend (Google Apps Script) รับคำขอเดโม บันทึก Sheet + ส่งอีเมล
assets/tiwtel-navbar.png     โลโก้สำหรับแถบนำทาง
assets/tiwtel-horizontal.png โลโก้แนวนอนสำหรับ footer
assets/tiwtel-app-icon.png   ไอคอนแอป / apple-touch-icon
assets/favicon.ico, favicon.png  favicon
assets/clients/              รูปจริงของลูกค้าที่ใช้ในหน้า Showcase
```

เป็น static HTML/CSS/JS ล้วน ไม่ต้อง build — เปิด `index.html` ในเบราว์เซอร์ หรือ deploy ขึ้น static hosting ใดก็ได้ (เช่น GitHub Pages, Vercel, Netlify) GSAP โหลดจาก cdnjs

## ฟอร์ม "ขอดูเดโม" (ตั้งค่าแล้ว)

ฟอร์มในหน้า `contact.html` ส่งข้อมูลไปที่ Google Apps Script Web App ที่ deploy ไว้แล้ว (ดูโค้ดเต็มที่ `google-apps-script/Code.gs`) ทุกคำขอเดโมจะถูกบันทึกเป็นแถวใน Google Sheet (แท็บ "Demo Requests") และส่งอีเมลแจ้งเตือนไปที่ `dev.tiwtel@gmail.com` ทันที ไม่ต้องรอ "ยืนยันอีเมล" แบบบริการฟอร์มภายนอกอื่นๆ

ถ้าต้อง deploy เวอร์ชันใหม่ของ Apps Script ในอนาคต (แก้โค้ด `Code.gs` แล้วต้อง Deploy ใหม่) จะได้ URL ใหม่ — ต้องนำไปแทนที่ URL เดิมทั้ง 2 จุด: ตัวแปร `APPS_SCRIPT_URL` ใน `js/contact.js` และ `action="..."` ของ `<form id="demo-form">` ใน `contact.html`

## สิ่งที่ยังต้องเติมก่อนใช้งานจริง

- เปิด GitHub Pages (หรือ hosting อื่น) ให้เว็บมี URL จริงที่เข้าถึงได้
- ตัวเลขราคาในหน้า Pricing เป็นตัวอย่าง ปรับตามต้นทุน/กลยุทธ์จริงก่อนเผยแพร่
- เพิ่มรูปจริงเพิ่มเติม (เช่น ภาพบรรยากาศที่พัก) หากต้องการมากกว่ารูปป้ายลูกค้าที่มีอยู่

## ดีไซน์

- ธีม: พื้นหลังเอสเพรสโซอุ่น `#1b1511` สลับกับโซนกระดาษสีลินิน `#f1e8da`, เน้นภาพ hero เป็นสกรีนช็อตจริงของระบบแอดมิน (ไม่ใช่ภาพบรรยากาศที่พัก เพราะสิ่งที่ขายคือตัวระบบ) ลอยอยู่บนไล่สีทองอ่อนๆ + grain เบาๆ — ไม่ใช้ `backdrop-filter: blur` ยกเว้น nav bar จุดเดียว (เพื่อความลื่นไหลบนมือถือ)
- สีเน้น: ทองโบราณ/ทองเหลืองหม่น (antique gold) `#b68d42` เป็นสีหลัก คู่กับเขียวมรกตเข้ม (deep emerald) `#4a7360` เป็นสีรอง — โทนหรูแบบที่พักระดับ 5 ดาว (ดูโทเค็นทั้งหมดใน `css/style.css`)
- ฟอนต์: Kanit (หัวข้อ) / Sarabun (เนื้อหา) — โหลดจาก Google Fonts
- แอนิเมชัน (`js/animations.js`): headline แบบม่านเปิด (clip-path), เส้นคั่น `.rule` ลากเข้ามาเมื่อเลื่อนถึง, ตัวเลขสถิตินับขึ้น (`[data-count-to]`), ภาพมี parallax เบาๆ — เลี่ยงรูปแบบ fade+slide-up แบบเดียวกันทุกส่วนที่เคยใช้
- โทนเนื้อหา: กระชับ ตรงประเด็น ไม่ใช้คำลงท้าย ค่ะ/ครับ

## ติดต่อ (ในเว็บไซต์)

- LINE ID: `@192vktjl`
- อีเมล: `dev.tiwtel@gmail.com`
- ลูกค้าอ้างอิง (NAMA): `https://namahostel.com`
