// Tiwtel — mobile nav toggle
// ไม่ขึ้นกับ GSAP/CDN ใดๆ ทั้งสิ้น ต้องทำงานได้เสมอแม้สคริปต์อื่นโหลดไม่สำเร็จ
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    var toggle = document.getElementById("nav-toggle");
    var links = document.getElementById("nav-links");
    if (!toggle || !links) return;

    function closeMenu() {
      links.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.textContent = "☰";
    }

    function openMenu() {
      links.classList.add("open");
      toggle.setAttribute("aria-expanded", "true");
      toggle.textContent = "✕";
    }

    toggle.addEventListener("click", function () {
      if (links.classList.contains("open")) closeMenu();
      else openMenu();
    });

    // ปิดเมนูอัตโนมัติเมื่อกดลิงก์ในเมนู (เช่น ไปหน้าอื่น)
    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });
  });
})();
