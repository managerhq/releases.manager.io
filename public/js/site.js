// Mobile menu and "In this release" highlighting. No dependencies.
(function () {
  "use strict";

  document.querySelectorAll("[data-toggle]").forEach(function (button) {
    button.addEventListener("click", function () {
      var target = document.getElementById(button.getAttribute("data-toggle"));
      if (target) target.hidden = !target.hidden;
    });
  });

  // The language menu closes when the reader clicks elsewhere.
  var menu = document.getElementById("language-menu");
  if (menu) document.addEventListener("click", function (event) { if (!menu.contains(event.target)) menu.removeAttribute("open"); });

  // Marks the heading being read in the list on the right.
  var toc = document.getElementById("toc");
  if (!toc || !("IntersectionObserver" in window)) return;
  var links = {};
  toc.querySelectorAll("a").forEach(function (a) { links[decodeURIComponent(a.hash.slice(1))] = a; });
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      Object.keys(links).forEach(function (id) { links[id].classList.toggle("active", id === entry.target.id); });
    });
  }, { rootMargin: "-80px 0px -70% 0px" });
  Object.keys(links).forEach(function (id) {
    var heading = document.getElementById(id);
    if (heading) observer.observe(heading);
  });
})();
