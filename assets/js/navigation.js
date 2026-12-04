/* DASHPixels — header behaviour: sticky shadow, mobile menu, Products dropdown */
(function () {
  "use strict";

  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("primary-nav");
  var dropdowns = document.querySelectorAll(".has-dropdown");
  var mobileQuery = window.matchMedia("(max-width: 1024px)");

  /* Sticky header shadow */
  function onScroll() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Mobile menu */
  function setMenu(open) {
    document.body.classList.toggle("nav-open", open);
    if (toggle) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }
  }
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setMenu(!document.body.classList.contains("nav-open"));
    });
    nav.addEventListener("click", function (e) {
      var link = e.target.closest("a");
      if (link && mobileQuery.matches) setMenu(false);
    });
  }
  mobileQuery.addEventListener("change", function (e) {
    if (!e.matches) setMenu(false);
  });

  /* Dropdown: click/tap + keyboard; hover handled in CSS on desktop */
  function closeAll(except) {
    dropdowns.forEach(function (dd) {
      if (dd === except) return;
      dd.classList.remove("is-open");
      var b = dd.querySelector(".dropdown-toggle");
      if (b) b.setAttribute("aria-expanded", "false");
    });
  }
  dropdowns.forEach(function (dd) {
    var btn = dd.querySelector(".dropdown-toggle");
    if (!btn) return;
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = !dd.classList.contains("is-open");
      closeAll(dd);
      dd.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", String(open));
    });
    dd.addEventListener("focusout", function (e) {
      if (!mobileQuery.matches && !dd.contains(e.relatedTarget)) {
        dd.classList.remove("is-open");
        btn.setAttribute("aria-expanded", "false");
      }
    });
  });
  document.addEventListener("click", function (e) {
    if (!mobileQuery.matches && !e.target.closest(".has-dropdown")) closeAll();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    var openDd = document.querySelector(".has-dropdown.is-open");
    closeAll();
    if (openDd) openDd.querySelector(".dropdown-toggle").focus();
    if (document.body.classList.contains("nav-open")) {
      setMenu(false);
      if (toggle) toggle.focus();
    }
  });
})();
