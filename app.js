/* ChordVault site interactions */
(function () {
  "use strict";

  // Mobile nav toggle
  var toggle = document.querySelector(".nav-toggle");
  var links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    links.addEventListener("click", function (e) {
      if (e.target.tagName === "A") links.classList.remove("open");
    });
  }

  // Sticky nav shadow
  var nav = document.querySelector(".nav");
  if (nav) {
    var onScroll = function () {
      nav.classList.toggle("scrolled", window.scrollY > 8);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // Reveal on scroll
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  // Screenshot carousel arrows
  var carousel = document.querySelector(".carousel");
  if (carousel) {
    var scrollByCard = function (dir) {
      var card = carousel.querySelector(".shot");
      var step = card ? card.getBoundingClientRect().width + 22 : 300;
      carousel.scrollBy({ left: dir * step, behavior: "smooth" });
    };
    var prev = document.querySelector(".car-btn.prev");
    var next = document.querySelector(".car-btn.next");
    if (prev) prev.addEventListener("click", function () { scrollByCard(-1); });
    if (next) next.addEventListener("click", function () { scrollByCard(1); });
  }

  // Changelog search
  var search = document.querySelector(".log-search");
  if (search) {
    var releases = Array.prototype.slice.call(document.querySelectorAll(".release"));
    var empty = document.querySelector(".no-results");
    search.addEventListener("input", function () {
      var q = search.value.trim().toLowerCase();
      var visible = 0;
      releases.forEach(function (rel) {
        var hit = rel.textContent.toLowerCase().indexOf(q) !== -1;
        rel.style.display = hit ? "" : "none";
        if (hit) visible++;
      });
      if (empty) empty.classList.toggle("show", visible === 0);
    });
  }

  // Footer year
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
