(function () {
  function whenSplideReady(cb, attempts = 0) {
    if (window.Splide) return cb();
    if (attempts > 60) return; // ~3s at 50ms
    setTimeout(function () {
      whenSplideReady(cb, attempts + 1);
    }, 50);
  }

  function initSection(sectionEl) {
    if (!sectionEl) return;

    const sectionId = sectionEl.getAttribute("data-section-id");
    const splideEl = sectionEl.querySelector("#Splide-" + sectionId);
    if (!splideEl) return;

    // Prevent double init
    if (splideEl.getAttribute("data-splide-mounted") === "true") return;

    whenSplideReady(function () {
      // Mark mounted before mount to avoid race conditions
      splideEl.setAttribute("data-splide-mounted", "true");

      const splide = new window.Splide(splideEl, {
        type: "loop",
        perPage: 1,
        perMove: 1,
        arrows: false,      // we use our own next button
        pagination: true,
        drag: true,
        speed: 450,
        updateOnMove: true
      });

      splide.mount();

      const nextBtn = sectionEl.querySelector(".ch-splide__next");
      if (nextBtn) {
        nextBtn.addEventListener("click", function () {
          splide.go(">");
        });
      }
    });
  }

  function initAll() {
    document.querySelectorAll(".ch-hero[data-section-id]").forEach(initSection);
  }

  // Initial load
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAll);
  } else {
    initAll();
  }

  // Theme editor support
  document.addEventListener("shopify:section:load", function (event) {
    initSection(event.target);
  });
})();
