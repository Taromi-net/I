(function () {
  "use strict";

  var menuButton = document.getElementById("mtMenuButton");
  var navWrap = document.getElementById("mtNavWrap");
  var languageSelect = document.getElementById("mtLanguageSelect");

  if (menuButton && navWrap) {
    menuButton.addEventListener("click", function () {
      var open = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!open));
      menuButton.setAttribute("aria-label", open ? menuButton.dataset.labelOpen : menuButton.dataset.labelClose);
      navWrap.classList.toggle("mt-open", !open);
    });

    navWrap.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navWrap.classList.remove("mt-open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", menuButton.dataset.labelOpen);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && navWrap.classList.contains("mt-open")) {
        navWrap.classList.remove("mt-open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.focus();
      }
    });
  }

  if (languageSelect) {
    languageSelect.addEventListener("change", function () {
      var target = languageSelect.value;
      if (target) {
        window.location.assign(target);
      }
    });
  }

  // Reveal content as it enters the viewport. The original about-section
  // elements already carry this attribute; add it to the remaining page content.
  var revealSelectors = [
    "#about .mt-about-detail",
    "#expertise h2",
    "#expertise .sk",
    "#expertise .mt-skill-card",
    "#projects h2",
    "#projects .project-card",
    "#projects .mt-project-card",
    "#contact .contact-band-logo",
    "#contact .contact-band-body",
    "#contact .contact-band-cta",
    "#contact .mt-contact-panel",
    "#contact .contact-link",
    "#contact .mt-contact-link",
    ".mt-footer",
    ".seo-language-nav a"
  ];

  revealSelectors.forEach(function (selector) {
    document.querySelectorAll(selector).forEach(function (item) {
      item.setAttribute("data-mt-reveal", "");
    });
  });

  // Small, capped delays create a calm stagger across cards and link groups.
  var staggerGroups = [
    "#about .mt-about-details",
    "#expertise .sk-grid",
    "#expertise .mt-skill-grid",
    "#projects .project-grid",
    "#projects .mt-project-grid",
    "#contact .contact-links",
    "#contact .mt-contact-links",
    ".seo-language-nav"
  ];

  staggerGroups.forEach(function (selector) {
    document.querySelectorAll(selector).forEach(function (group) {
      Array.prototype.forEach.call(group.children, function (item, index) {
        item.style.setProperty("--mt-reveal-delay", Math.min(index * 85, 255) + "ms");
      });
    });
  });

  var reducedMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var revealItems = document.querySelectorAll("[data-mt-reveal]");

  // Content remains visible by default if motion is reduced or the browser
  // does not support IntersectionObserver.
  if (!reducedMotion && "IntersectionObserver" in window && revealItems.length) {
    revealItems.forEach(function (item) {
      item.classList.add("mt-ready");
    });

    var observer = new IntersectionObserver(function (entries, currentObserver) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("mt-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });

    revealItems.forEach(function (item) {
      observer.observe(item);
    });
  }
})();
