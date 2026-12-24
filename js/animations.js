// Tiwtel — shared motion (GSAP + ScrollTrigger, loaded from CDN in each page's <head>)
//
// Replaces the old "fade + slide up on everything" pattern with a few distinct,
// intentional moves instead of one generic reveal reused everywhere:
//   - hero: a slow, cinematic photo settle (scale down + brighten) with a
//     clip-path "curtain" wipe on the headline, not a blurred word-fade
//   - section dividers (.rule): draw in from the left, like an underline
//     being inked — the section's own cue, instead of a tracked-out eyebrow
//   - stat numbers (.stat-number / [data-count-to]): count up from 0
//   - everything else below the fold: a quieter rise, shorter and with less
//     travel than before, so repeated use doesn't read as a single template
(function () {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (typeof gsap === "undefined") return;
  if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  // Split headline/word targets into word spans for a staggered reveal
  document.querySelectorAll("[data-words]").forEach((el) => {
    const text = el.textContent;
    el.setAttribute("aria-label", text);
    el.innerHTML = text
      .split(" ")
      .map((w) => `<span class="word">${w}</span>`)
      .join(" ");
  });

  if (reduced) {
    document.querySelectorAll("[data-reveal], .word, .rule").forEach((el) => {
      el.style.opacity = 1;
      el.style.transform = "none";
      el.style.filter = "none";
    });
    document.querySelectorAll("[data-count-to]").forEach((el) => {
      el.textContent = el.dataset.countPrefix ? el.dataset.countPrefix : "";
      el.textContent += el.dataset.countTo + (el.dataset.countSuffix || "");
    });
    return;
  }

  // ---------- Hero ----------
  const heroBg = document.querySelector("[data-hero] .hero-bg img");
  const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });

  if (heroBg) {
    gsap.set(heroBg, { scale: 1.14, filter: "saturate(0.85) brightness(0.5)" });
    heroTl.to(heroBg, { scale: 1.08, filter: "saturate(0.85) brightness(0.62)", duration: 2.4, ease: "power2.out" }, 0);
  }

  // Curtain-wipe headline: reveal left-to-right via clip-path instead of per-word blur-fade
  document.querySelectorAll('[data-hero] [data-words]').forEach((h) => {
    gsap.set(h, { clipPath: "inset(0 100% 0 0)", opacity: 1 });
    heroTl.to(h, { clipPath: "inset(0 0% 0 0)", duration: 1.1, ease: "power3.inOut" }, 0.15);
  });

  gsap.set("[data-hero] [data-reveal]", { opacity: 0, y: 18 });
  document.querySelectorAll('[data-hero][data-reveal], [data-hero] [data-reveal]').forEach((el, i) => {
    heroTl.to(el, { opacity: 1, y: 0, duration: 0.7 }, 0.5 + i * 0.09);
  });

  // ---------- Section dividers: draw in like ink ----------
  gsap.set(".rule", { scaleX: 0 });
  if (window.ScrollTrigger) {
    document.querySelectorAll(".rule").forEach((el) => {
      gsap.to(el, {
        scaleX: 1,
        duration: 0.6,
        ease: "power2.inOut",
        scrollTrigger: { trigger: el, start: "top 90%" },
      });
    });
  } else {
    gsap.set(".rule", { scaleX: 1 });
  }

  // ---------- Count-up stat numbers ----------
  function runCountUp(el) {
    const to = parseFloat(el.dataset.countTo);
    if (Number.isNaN(to)) return;
    const prefix = el.dataset.countPrefix || "";
    const suffix = el.dataset.countSuffix || "";
    const decimals = el.dataset.countTo.includes(".") ? el.dataset.countTo.split(".")[1].length : 0;
    const obj = { v: 0 };
    gsap.to(obj, {
      v: to,
      duration: 1.4,
      ease: "power2.out",
      onUpdate: () => {
        el.textContent = prefix + obj.v.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ",") + suffix;
      },
    });
  }
  document.querySelectorAll("[data-count-to]").forEach((el) => {
    if (window.ScrollTrigger) {
      ScrollTrigger.create({ trigger: el, start: "top 90%", once: true, onEnter: () => runCountUp(el) });
    } else {
      runCountUp(el);
    }
  });

  // ---------- Below-the-fold reveal — quieter and shorter than the hero's ----------
  if (window.ScrollTrigger) {
    const belowFold = [];
    document.querySelectorAll("[data-reveal]").forEach((el) => {
      if (!el.closest("[data-hero]")) belowFold.push(el);
    });
    belowFold.forEach((el) => {
      gsap.set(el, { opacity: 0, y: 14 });
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 90%" },
      });
    });

    document.querySelectorAll("[data-stagger]").forEach((group) => {
      const items = group.children;
      gsap.set(items, { opacity: 0, y: 16 });
      gsap.to(items, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.07,
        ease: "power2.out",
        scrollTrigger: { trigger: group, start: "top 88%" },
      });
    });

    document.querySelectorAll(":not([data-hero]) [data-words]").forEach((h) => {
      gsap.set(h, { clipPath: "inset(0 100% 0 0)" });
      gsap.to(h, {
        clipPath: "inset(0 0% 0 0)",
        duration: 0.8,
        ease: "power3.inOut",
        scrollTrigger: { trigger: h, start: "top 88%" },
      });
    });
  }

  // ---------- Gentle parallax on photography (cards, hero band) — replaces the
  // old pointer-tilt floating glass card, which doesn't exist in this design ----------
  if (window.ScrollTrigger) {
    document.querySelectorAll(".photo-card img, .hero-band .hero-bg img").forEach((img) => {
      gsap.fromTo(
        img,
        { y: -18 },
        {
          y: 18,
          ease: "none",
          scrollTrigger: {
            trigger: img.closest(".photo-card, .hero-band"),
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    });
  }
})();
