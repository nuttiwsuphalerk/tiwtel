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
js/contact.js           การจัดการฟอร์มติดต่อ (ส่งเข้า Google Apps Script — ดูด้านล่าง)
google-apps-script/Code.gs   โค้ด backend (Google Apps Script) รับคำขอเดโม บันทึก Sheet + ส่งอีเมล
assets/tiwtel-navbar.png     โลโก้สำหรับแถบนำทาง
assets/tiwtel-horizontal.png โลโก้แนวนอนสำหรับ footer
assets/tiwtel-app-icon.png   ไอคอนแอป / apple-touch-icon
assets/favicon.ico, favicon.png  favicon
assets/clients/              รูปจริงของลูกค้าที่ใช้ในหน้า Showcase
```

เป็น static HTML/CSS/JS ล้วน ไม่ต้อง build — เปิด `index.html` ในเบราว์เซอร์ หรือ deploy ขึ้น static hosting ใดก็ได้ (เช่น GitHub Pages, Vercel, Netlify) GSAP โหลดจาก cdnjs

## ⚠️ ต้องตั้งค่าก่อนฟอร์ม "ขอดูเดโม" จะส่งอีเมลได้จริง

ฟอร์มในหน้า `contact.html` ส่งข้อมูลไปที่ Google Apps Script Web App ซึ่งต้อง deploy เองหนึ่งครั้ง (ใช้บัญชี Google ของคุณ ผมสร้างแทนให้ไม่ได้เพราะต้องผูกกับ Google Sheet/Gmail ของคุณเอง):

1. เปิด [sheets.google.com](https://sheets.google.com) สร้าง Sheet ใหม่ 1 แผ่น
2. เมนู **Extensions > Apps Script** แล้ววางโค้ดทั้งหมดจากไฟล์ `google-apps-script/Code.gs` ในนี้แทนโค้ดเริ่มต้น
3. **Deploy > New deployment** → ประเภท **Web app** → Execute as: **Me** → Who has access: **Anyone** → Deploy → อนุญาตสิทธิ์ตามที่ Google ขอ
4. คัดลอก **Web app URL** ที่ได้ (ลงท้ายด้วย `/exec`)
5. นำ URL นั้นไปแทนที่ `REPLACE_WITH_YOUR_DEPLOYMENT_ID` ทั้ง 2 จุด:
   - `APPS_SCRIPT_URL` ใน `js/contact.js`
   - `action="..."` ของ `<form id="demo-form">` ใน `contact.html`
6. Commit/push แล้ว deploy เว็บใหม่

หลังตั้งค่าเสร็จ ทุกคำขอเดโมจะถูกบันทึกเป็นแถวใน Google Sheet ของคุณ (แท็บ "Demo Requests") และส่งอีเมลแจ้งเตือนไปที่ `nuttiw.suphalerk@gmail.com` ทันที ไม่ต้องรอ "ยืนยันอีเมล" แบบบริการฟอร์มภายนอกอื่นๆ

## สิ่งที่ยังต้องเติมก่อนใช้งานจริง

- ⚠️ ตั้งค่า Google Apps Script ตามขั้นตอนด้านบน (ฟอร์มยังส่งอีเมลไม่ได้จนกว่าจะทำขั้นตอนนี้)
- เปิด GitHub Pages (หรือ hosting อื่น) ให้เว็บมี URL จริงที่เข้าถึงได้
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
