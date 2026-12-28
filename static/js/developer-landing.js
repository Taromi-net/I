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

  var reducedMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var revealItems = document.querySelectorAll("[data-mt-reveal]");

  if (!reducedMotion && "IntersectionObserver" in window) {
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
    }, { threshold: 0.12 });

    revealItems.forEach(function (item) {
      observer.observe(item);
    });
  }
})();
