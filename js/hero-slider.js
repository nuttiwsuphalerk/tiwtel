// Hero visual slider (homepage) — cycles through product screenshots with captions.
// Supports: auto-advance, dot clicks, and touchscreen swipe (no arrow buttons).
(function () {
  var slider = document.getElementById('hero-slider');
  if (!slider) return;

  var frame = slider.querySelector('.hs-frame');
  var slides = Array.prototype.slice.call(slider.querySelectorAll('.hs-slide'));
  var dots = Array.prototype.slice.call(slider.querySelectorAll('.hs-dots button'));
  var captionEl = document.getElementById('hero-slider-caption');

  var captions = [
    'ใบเสร็จพร้อมสถานะชำระเงินชัดเจน สร้างความน่าเชื่อถือให้ลูกค้ากล้าโอนมัดจำก่อน',
    'แจ้งเตือนทันทีผ่าน LINE ทุกครั้งที่มีคนจองหรือโอนเงิน ไม่ต้องนั่งเฝ้าหน้าจอ',
    'หน้า Overview เห็นภาพรวมธุรกิจ ยอดจองและรายได้ ได้ในที่เดียว',
    'หน้า Report เจาะลึกยอดจองและรายได้ ช่วยตัดสินใจเรื่องราคาและโปรโมชั่นได้เร็วขึ้น'
  ];

  var current = 0;
  var timer = null;
  var intervalMs = 4500;

  function goTo(index) {
    var len = slides.length;
    index = ((index % len) + len) % len;
    if (index === current) return;
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = index;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
    if (captionEl) captionEl.textContent = captions[current] || '';
  }

  function next() { goTo(current + 1); }
  function prev() { goTo(current - 1); }

  function start() {
    stop();
    timer = setInterval(next, intervalMs);
  }
  function stop() {
    if (timer) { clearInterval(timer); timer = null; }
  }
  function restart() { start(); }

  dots.forEach(function (dot, i) {
    dot.addEventListener('click', function () { goTo(i); restart(); });
  });

  slider.addEventListener('mouseenter', stop);
  slider.addEventListener('mouseleave', start);

  // Touchscreen swipe navigation
  var touchStartX = null;
  var SWIPE_THRESHOLD = 35;

  frame.addEventListener('touchstart', function (e) {
    touchStartX = e.touches[0].clientX;
    stop();
  }, { passive: true });

  frame.addEventListener('touchend', function (e) {
    if (touchStartX === null) { start(); return; }
    var dx = e.changedTouches[0].clientX - touchStartX;
    if (dx <= -SWIPE_THRESHOLD) next();
    else if (dx >= SWIPE_THRESHOLD) prev();
    touchStartX = null;
    start();
  }, { passive: true });

  if (captionEl) captionEl.textContent = captions[0];
  start();
})();
