/* hypnosetherapie.nu — conceptdemo interacties */
(function () {
  "use strict";

  /* ---------- dark / light theme ---------- */
  var themeToggle = document.getElementById("theme-toggle");
  var root = document.documentElement;

  function setTheme(theme) {
    root.setAttribute("data-theme", theme);
    try { localStorage.setItem("hypno-theme", theme); } catch (e) {}
  }

  var stored = null;
  try { stored = localStorage.getItem("hypno-theme"); } catch (e) {}
  if (stored !== "dark" && stored !== "light") {
    stored = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  setTheme(stored);

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      setTheme(next);
    });
  }

  /* ---------- mobiel nav ---------- */
  var navToggle = document.querySelector(".nav-toggle");
  var navList = document.getElementById("nav-list");

  if (navToggle && navList) {
    navToggle.addEventListener("click", function () {
      var open = navList.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
      navToggle.setAttribute("aria-label", open ? "Menu sluiten" : "Menu openen");
    });
    navList.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        navList.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- scroll reveal ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduced || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry, i) {
        if (entry.isIntersecting) {
          var el = entry.target;
          setTimeout(function () { el.classList.add("is-visible"); }, (i % 4) * 90);
          io.unobserve(el);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* ---------- FAQ: één tegelijk open ---------- */
  var faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach(function (item) {
    item.addEventListener("toggle", function () {
      if (item.open) {
        faqItems.forEach(function (other) {
          if (other !== item) other.open = false;
        });
      }
    });
  });

  /* ---------- actieve nav-sectie highlight ---------- */
  var sections = document.querySelectorAll("main section[id]");
  var navLinks = document.querySelectorAll(".nav-list a[href^='#']");

  if ("IntersectionObserver" in window && sections.length && navLinks.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var id = entry.target.getAttribute("id");
          navLinks.forEach(function (link) {
            var href = link.getAttribute("href");
            link.classList.toggle("active", href === "#" + id);
          });
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    sections.forEach(function (s) { spy.observe(s); });
  }
})();

/* ---------- lightbox: foto's vergroten + deelbaar ---------- */
(function () {
  "use strict";

  var imgs = Array.prototype.slice.call(document.querySelectorAll("main img"));
  if (!imgs.length) return;

  var ZOOM_ICON = '<span class="img-zoom" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3M11 8v6M8 11h6"/></svg></span>';

  // elke foto in een klikbare knop + figure krijgt id voor deelbare link
  imgs.forEach(function (img, i) {
    var fig = img.closest("figure");
    if (fig && !fig.id) fig.id = "foto-" + (i + 1);
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "img-btn";
    btn.setAttribute("aria-label", "Afbeelding vergroten: " + (img.alt || "foto " + (i + 1)));
    img.parentNode.insertBefore(btn, img);
    btn.appendChild(img);
    btn.insertAdjacentHTML("beforeend", ZOOM_ICON);
  });

  // lightbox markup
  var lb = document.createElement("div");
  lb.className = "lightbox";
  lb.id = "lightbox";
  lb.setAttribute("role", "dialog");
  lb.setAttribute("aria-modal", "true");
  lb.setAttribute("aria-label", "Vergrote afbeelding");
  lb.innerHTML =
    '<p class="lb-counter" id="lb-counter"></p>' +
    '<button type="button" class="lb-btn lb-close" id="lb-close" aria-label="Sluiten"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
    '<button type="button" class="lb-btn lb-prev" id="lb-prev" aria-label="Vorige foto"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button>' +
    '<figure class="lb-figure"><img class="lb-img" id="lb-img" alt=""><figcaption class="lb-caption" id="lb-caption"></figcaption></figure>' +
    '<button type="button" class="lb-btn lb-next" id="lb-next" aria-label="Volgende foto"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg></button>' +
    '<button type="button" class="lb-btn lb-share" id="lb-share"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="12" r="2.6"/><circle cx="17" cy="5.5" r="2.6"/><circle cx="17" cy="18.5" r="2.6"/><path d="M8.3 10.8l6.4-4M8.3 13.2l6.4 4"/></svg><span>Delen</span></button>';
  document.body.appendChild(lb);

  var toast = document.createElement("div");
  toast.className = "toast";
  toast.id = "toast";
  toast.setAttribute("role", "status");
  document.body.appendChild(toast);

  var lbImg = document.getElementById("lb-img");
  var lbCap = document.getElementById("lb-caption");
  var lbCount = document.getElementById("lb-counter");
  var current = 0;
  var shareUrl = "";

  function update() {
    var img = imgs[current];
    lbImg.src = img.currentSrc || img.src;
    lbImg.alt = img.alt || "";
    lbCap.textContent = img.alt || "";
    lbCount.textContent = (current + 1) + " / " + imgs.length;
    var fig = img.closest("figure");
    shareUrl = location.href.split("#")[0] + "#" + (fig && fig.id ? fig.id : "");
  }
  function open(i) {
    current = i;
    update();
    lb.classList.add("open");
    document.body.style.overflow = "hidden";
    document.getElementById("lb-close").focus();
  }
  function close() {
    lb.classList.remove("open");
    document.body.style.overflow = "";
  }
  function step(d) {
    current = (current + d + imgs.length) % imgs.length;
    update();
  }

  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(function () { toast.classList.remove("show"); }, 2600);
  }

  function share() {
    var img = imgs[current];
    var text = img.alt || "Foto van hypnosetherapie.nu";
    if (navigator.share) {
      var data = { title: document.title, text: text, url: shareUrl };
      if (navigator.canShare && img.src) {
        fetch(img.src)
          .then(function (r) { return r.blob(); })
          .then(function (blob) {
            try {
              var file = new File([blob], img.src.split("/").pop() || "foto.jpg", { type: blob.type });
              if (navigator.canShare({ files: [file] })) {
                navigator.share({ files: [file], title: document.title, text: text, url: shareUrl }).catch(function () { navigator.share(data).catch(function () {}); });
                return;
              }
            } catch (e) { /* val door naar URL-delen */ }
            navigator.share(data).catch(function () {});
          })
          .catch(function () { navigator.share(data).catch(function () {}); });
      } else {
        navigator.share(data).catch(function () {});
      }
    } else if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(shareUrl).then(
        function () { showToast("Link gekopieerd — plak om te delen"); },
        function () { showToast(shareUrl); }
      );
    } else {
      showToast(shareUrl);
    }
  }

  imgs.forEach(function (img, i) {
    img.parentNode.addEventListener("click", function () { open(i); });
  });
  document.getElementById("lb-close").addEventListener("click", close);
  document.getElementById("lb-prev").addEventListener("click", function () { step(-1); });
  document.getElementById("lb-next").addEventListener("click", function () { step(1); });
  document.getElementById("lb-share").addEventListener("click", share);
  lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
  document.addEventListener("keydown", function (e) {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft") step(-1);
    else if (e.key === "ArrowRight") step(1);
  });
})();

/* ---------- afbeeldingen via data-URI (werkt ook als platte-tekst push) ---------- */
(function () {
  "use strict";
  if (!window.HYPNO_IMAGES) return;
  document.querySelectorAll("main img").forEach(function (img) {
    var key = img.getAttribute("src");
    if (key && window.HYPNO_IMAGES[key]) img.src = window.HYPNO_IMAGES[key];
  });
})();
