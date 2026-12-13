(function () {
  var cfg = window.SITE_CONFIG || {};

  // Apply server IP
  if (cfg.serverIp) {
    document.querySelectorAll(".copy-ip").forEach(function (b) {
      b.dataset.ip = cfg.serverIp;
      var ip = b.querySelector(".ip");
      if (ip) ip.textContent = cfg.serverIp;
    });
  }

  // Copy IP button
  document.querySelectorAll(".copy-ip").forEach(function (b) {
    var label = b.querySelector(".copy-label");
    b.addEventListener("click", function () {
      var done = function () {
        if (!label) return;
        label.textContent = "Copied!";
        setTimeout(function () { label.textContent = "Copy IP"; }, 1600);
      };
      if (navigator.clipboard) {
        navigator.clipboard.writeText(b.dataset.ip).then(done, done);
      } else {
        done();
      }
    });
  });

  // Mobile menu
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
  }

  // Guide contents: highlight the section you're reading
  var tocLinks = Array.prototype.slice.call(document.querySelectorAll(".guide-toc a[href^='#']"));
  if (tocLinks.length) {
    var sections = tocLinks.map(function (a) { return document.querySelector(a.getAttribute("href")); });
    var setActive = function () {
      // A section counts as "current" once its top passes a third of the way down the screen
      var line = (parseInt(getComputedStyle(document.documentElement).getPropertyValue("--header-h"), 10) || 84) + window.innerHeight * 0.3;
      var current = 0;
      sections.forEach(function (s, i) { if (s && s.getBoundingClientRect().top <= line) current = i; });
      // At the very bottom, the last section counts even if its heading never reaches the line
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) current = sections.length - 1;
      tocLinks.forEach(function (a, i) {
        if (i === current) a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      });
    };
    window.addEventListener("scroll", setActive, { passive: true });
    window.addEventListener("resize", setActive);
    setActive();
  }

  // Footer year
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
