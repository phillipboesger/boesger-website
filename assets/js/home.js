/* Home motion extras. The page is complete without this file. */
(function () {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;

  // Loops stop while their section is out of view
  var pause = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      e.target.classList.toggle("is-offscreen", !e.isIntersecting);
    });
  });
  document.querySelectorAll(".hm-hero, .hm-tools").forEach(function (el) { pause.observe(el); });

  // Scroll reveal, only for what is below the fold right now
  var reveal = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      reveal.unobserve(e.target);
      e.target.classList.add("hm-in");
      // Hand the element back to its own hover styles
      setTimeout(function () {
        e.target.classList.remove("hm-wait", "hm-in");
        e.target.style.removeProperty("--delay");
      }, 1000);
    });
  }, { rootMargin: "0px 0px -6% 0px" });
  document.querySelectorAll(".hm-heading, .hm-tool, .hm-extra, .hm-shipped, .hm-divided > div, .hm-card").forEach(function (el) {
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    var row = Array.prototype.indexOf.call(el.parentNode.children, el);
    el.style.setProperty("--delay", (row % 3) * 0.09 + "s");
    el.classList.add("hm-wait");
    reveal.observe(el);
  });

  // Slight pointer parallax on the portrait and its ring
  var hero = document.querySelector(".hm-hero");
  var portrait = document.querySelector(".hm-portrait");
  if (!hero || !portrait || !window.matchMedia("(pointer: fine)").matches) return;
  var x = 0, y = 0, queued = false;
  function paint() {
    queued = false;
    portrait.style.setProperty("--px", x.toFixed(3));
    portrait.style.setProperty("--py", y.toFixed(3));
  }
  function move(nx, ny) {
    x = nx;
    y = ny;
    if (!queued) {
      queued = true;
      requestAnimationFrame(paint);
    }
  }
  hero.addEventListener("pointermove", function (e) {
    var r = hero.getBoundingClientRect();
    move((e.clientX - r.left) / r.width * 2 - 1, (e.clientY - r.top) / r.height * 2 - 1);
  });
  hero.addEventListener("pointerleave", function () { move(0, 0); });
})();
