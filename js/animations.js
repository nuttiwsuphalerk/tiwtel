// Tiwtel — shared motion (GSAP + ScrollTrigger, loaded from CDN in each page's <head>)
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
    document.querySelectorAll("[data-reveal], .word").forEach((el) => {
      el.style.opacity = 1;
      el.style.transform = "none";
      el.style.filter = "none";
    });
    return;
  }

  // Hero (above-the-fold) elements: reveal immediately on load, staggered
  gsap.set("[data-reveal]", { opacity: 0, y: 26 });
  gsap.set(".word", { opacity: 0, y: 14, filter: "blur(8px)" });

  const heroTl = gsap.timeline({ defaults: { ease: "power2.out" } });
  document.querySelectorAll('[data-hero] [data-words] .word').forEach((w, i) => {
    heroTl.to(w, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.7 }, 0.1 + i * 0.045);
  });
  document.querySelectorAll('[data-hero][data-reveal], [data-hero] [data-reveal]').forEach((el, i) => {
    heroTl.to(el, { opacity: 1, y: 0, duration: 0.8 }, 0.25 + i * 0.1);
  });

  // Everything below the fold: reveal as it scrolls into view
  if (window.ScrollTrigger) {
    document.querySelectorAll(":not([data-hero]) > [data-reveal], :not([data-hero]) [data-reveal]:not([data-hero] *)").forEach(() => {});

    const belowFold = [];
    document.querySelectorAll("[data-reveal]").forEach((el) => {
      if (!el.closest("[data-hero]")) belowFold.push(el);
    });
    belowFold.forEach((el) => {
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 88%" },
      });
    });

    document.querySelectorAll("[data-stagger]").forEach((group) => {
      const items = group.children;
      gsap.set(items, { opacity: 0, y: 24 });
      gsap.to(items, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: { trigger: group, start: "top 85%" },
      });
    });

    document.querySelectorAll(":not([data-hero]) [data-words]").forEach((h) => {
      const words = h.querySelectorAll(".word");
      gsap.to(words, {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 0.6,
        stagger: 0.05,
        ease: "power2.out",
        scrollTrigger: { trigger: h, start: "top 88%" },
      });
    });
  }

  // Floating + pointer-tilt booking card
  const card = document.querySelector(".booking-card");
  if (card) {
    gsap.to(card, {
      y: -10,
      rotation: 0.6,
      duration: 3.2,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
    });
    const quickX = gsap.quickTo(card, "rotationY", { duration: 0.8, ease: "power2.out" });
    const quickY = gsap.quickTo(card, "rotationX", { duration: 0.8, ease: "power2.out" });
    card.style.transformPerspective = "1200px";
    window.addEventListener("pointermove", (e) => {
      quickX((e.clientX / window.innerWidth - 0.5) * 2 * 10);
      quickY(-(e.clientY / window.innerHeight - 0.5) * 2 * 6);
    });
  }

  // Aurora blobs: slow continuous rotation of the whole field for extra life
  const aurora = document.querySelector(".aurora");
  if (aurora) {
    gsap.to(aurora, { rotation: 360, duration: 140, ease: "none", repeat: -1, transformOrigin: "50% 50%" });
  }
})();
