// Hero visual slider (homepage) — cycles through product screenshots with captions.
// Supports: auto-advance, dot clicks, prev/next arrows, swipe/drag, and keyboard arrows.
(function () {
  var slider = document.getElementById('hero-slider');
  if (!slider) return;

  var frame = slider.querySelector('.hs-frame');
  var slides = Array.prototype.slice.call(slider.querySelectorAll('.hs-slide'));
  var dots = Array.prototype.slice.call(slider.querySelectorAll('.hs-dots button'));
  var captionEl = document.getElementById('hero-slider-caption');
  var prevBtn = document.getElementById('hero-slider-prev');
  var nextBtn = document.getElementById('hero-slider-next');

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

  if (nextBtn) nextBtn.addEventListener('click', function () { next(); restart(); });
  if (prevBtn) prevBtn.addEventListener('click', function () { prev(); restart(); });

  slider.addEventListener('mouseenter', stop);
  slider.addEventListener('mouseleave', start);

  // Keyboard navigation
  slider.setAttribute('tabindex', '0');
  slider.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { next(); restart(); }
    else if (e.key === 'ArrowLeft') { prev(); restart(); }
  });

  // Swipe / drag navigation
  var dragStartX = null;
  var dragging = false;
  var SWIPE_THRESHOLD = 35;

  function dragStart(x) {
    dragStartX = x;
    dragging = true;
    stop();
  }
  function dragEnd(x) {
    if (!dragging) return;
    dragging = false;
    if (dragStartX === null || x === null) { start(); return; }
    var dx = x - dragStartX;
    if (dx <= -SWIPE_THRESHOLD) next();
    else if (dx >= SWIPE_THRESHOLD) prev();
    dragStartX = null;
    start();
  }

  frame.addEventListener('touchstart', function (e) {
    dragStart(e.touches[0].clientX);
  }, { passive: true });
  frame.addEventListener('touchend', function (e) {
    dragEnd(e.changedTouches[0].clientX);
  }, { passive: true });

  frame.addEventListener('pointerdown', function (e) {
    if (e.pointerType === 'touch') return; // handled by touch events above
    dragStart(e.clientX);
  });
  frame.addEventListener('pointerup', function (e) {
    if (e.pointerType === 'touch') return;
    dragEnd(e.clientX);
  });
  frame.addEventListener('pointerleave', function () {
    if (dragging) { dragging = false; dragStartX = null; start(); }
  });

  if (captionEl) captionEl.textContent = captions[0];
  start();
})();
