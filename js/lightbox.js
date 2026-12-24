// Click-to-expand image preview, site-wide.
// Any <img> inside <main> becomes clickable; opens a fullscreen overlay
// with a larger version. Closes via X button, Escape key, or backdrop click.
(function () {
  var overlay = null;
  var overlayImg = null;
  var lastFocused = null;

  function buildOverlay() {
    overlay = document.createElement('div');
    overlay.className = 'lightbox-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'ขยายรูปภาพ');

    overlayImg = document.createElement('img');
    overlayImg.className = 'lightbox-img';
    overlay.appendChild(overlayImg);

    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'lightbox-close';
    closeBtn.setAttribute('aria-label', 'ปิด');
    closeBtn.innerHTML = '&times;';
    closeBtn.addEventListener('click', close);
    overlay.appendChild(closeBtn);

    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) close();
    });

    document.body.appendChild(overlay);
  }

  function open(src, alt) {
    if (!overlay) buildOverlay();
    overlayImg.src = src;
    overlayImg.alt = alt || '';
    lastFocused = document.activeElement;
    overlay.classList.add('active');
    document.body.classList.add('lightbox-open');
    overlay.querySelector('.lightbox-close').focus();
  }

  function close() {
    if (!overlay) return;
    overlay.classList.remove('active');
    document.body.classList.remove('lightbox-open');
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && overlay && overlay.classList.contains('active')) close();
  });

  function init() {
    var imgs = document.querySelectorAll('main img');
    imgs.forEach(function (img) {
      img.classList.add('lightbox-trigger');
      img.setAttribute('tabindex', '0');
      img.setAttribute('role', 'button');
      img.setAttribute('aria-label', (img.alt ? img.alt + ' — ' : '') + 'คลิกเพื่อขยาย');
      img.addEventListener('click', function () {
        open(img.currentSrc || img.src, img.alt);
      });
      img.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open(img.currentSrc || img.src, img.alt);
        }
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
