/**
 * CampusOne School ERP — vanilla JS:
 * - Sticky compact header (past hero; show on scroll down, hide on scroll up)
 * - Mobile nav; hero thumbnails; hero hover zoom (desktop)
 * - Inquiry + newsletter demo handlers
 * - Product carousel + zoom; horizontal strip carousel
 */(function () {
  "use strict";

  function $(id) {
    return document.getElementById(id);
  }

  var yearEl = $("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // --- Mobile navigation ----------------------------------------------------
  var navToggle = $("nav-toggle");
  var navMenu = $("nav-menu");
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      var open = navMenu.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    navMenu.addEventListener("click", function (e) {
      var t = e.target;
      if (t && t.closest && t.closest("a")) {
        navMenu.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // --- Hero gallery (main image + thumbnails) -------------------------------
  var heroMain = $("hero-main-image");
  var thumbWrap = document.querySelector(".hero-gallery__thumbs");
  if (heroMain && thumbWrap) {
    thumbWrap.addEventListener("click", function (e) {
      var btn = e.target && e.target.closest ? e.target.closest(".hero-gallery__thumb") : null;
      if (!btn || btn.tagName !== "BUTTON") return;

      var src = btn.getAttribute("data-src");
      var alt = btn.getAttribute("data-alt") || "";
      if (src) {
        heroMain.src = src;
        heroMain.alt = alt;
        var full = btn.getAttribute("data-full");
        if (full) {
          heroMain.setAttribute("data-full", full);
        }
      }

      var thumbs = thumbWrap.querySelectorAll(".hero-gallery__thumb");
      thumbs.forEach(function (t) {
        var on = t === btn;
        t.classList.toggle("is-active", on);
        t.setAttribute("aria-selected", on ? "true" : "false");
      });
    });
  }

  // --- Hero main image hover zoom (fine pointer / desktop) ------------------
  var heroZoom = $("hero-zoom");
  var heroZoomInner = $("hero-zoom-inner");
  if (heroMain && heroZoom && heroZoomInner) {
    var heroZoomVisible = false;

    function heroClamp(n, min, max) {
      return Math.min(max, Math.max(min, n));
    }

    function heroHideZoom() {
      heroZoomVisible = false;
      heroZoom.classList.remove("is-active");
      heroZoom.setAttribute("aria-hidden", "true");
      heroZoom.hidden = true;
      heroZoomInner.style.backgroundImage = "";
    }

    function heroShowZoom() {
      heroZoomVisible = true;
      heroZoom.hidden = false;
      heroZoom.classList.add("is-active");
      heroZoom.setAttribute("aria-hidden", "false");
    }

    function heroZoomLevel() {
      return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? 140
        : 190;
    }

    function heroPositionZoom(clientX, clientY) {
      var rect = heroMain.getBoundingClientRect();
      var x = heroClamp(clientX - rect.left, 0, rect.width);
      var y = heroClamp(clientY - rect.top, 0, rect.height);
      var xp = (x / rect.width) * 100;
      var yp = (y / rect.height) * 100;
      var fullUrl =
        heroMain.getAttribute("data-full") || heroMain.currentSrc || heroMain.src;
      heroZoomInner.style.backgroundImage = "url('" + fullUrl.replace(/'/g, "%27") + "')";
      heroZoomInner.style.backgroundSize = heroZoomLevel() + "%";
      heroZoomInner.style.backgroundPosition = xp + "% " + yp + "%";
    }

    heroMain.addEventListener("mouseenter", function () {
      if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        heroShowZoom();
        var r = heroMain.getBoundingClientRect();
        heroPositionZoom(r.left + r.width / 2, r.top + r.height / 2);
      }
    });

    heroMain.addEventListener("mousemove", function (e) {
      if (!heroZoomVisible) return;
      heroPositionZoom(e.clientX, e.clientY);
    });

    heroMain.addEventListener("mouseleave", function () {
      heroHideZoom();
    });
  }

  // --- Newsletter (demo) ----------------------------------------------------
  var newsletterForm = $("newsletter-form");
  var newsletterNote = $("newsletter-note");
  if (newsletterForm && newsletterNote) {
    newsletterForm.addEventListener("submit", function (e) {
      e.preventDefault();
      newsletterNote.textContent = "Thanks — connect this form to your email service or API.";
    });
  }

  // --- Quote form (demo: no backend) --------------------------------------
  var quoteForm = $("quote-form");
  var quoteNote = $("quote-form-note");
  if (quoteForm && quoteNote) {
    quoteForm.addEventListener("submit", function (e) {
      e.preventDefault();
      quoteNote.textContent =
        "Thanks — this is a front-end demo. Connect the form action to your endpoint.";
    });
  }

  // --- Sticky scroll header -------------------------------------------------
  var scrollHeader = $("scroll-header");
  var hero = $("hero");

  if (scrollHeader && hero) {
    var lastY = window.scrollY || 0;
    var ticking = false;

    function getFoldThreshold() {
      var rect = hero.getBoundingClientRect();
      return window.scrollY + rect.bottom - 1;
    }

    function updateScrollHeader() {
      ticking = false;
      var y = window.scrollY || 0;
      var threshold = getFoldThreshold();
      var scrollingDown = y > lastY;
      var delta = Math.abs(y - lastY);

      if (delta < 2) {
        lastY = y;
        return;
      }

      if (y < 8) {
        scrollHeader.classList.remove("is-visible");
        scrollHeader.setAttribute("aria-hidden", "true");
        lastY = y;
        return;
      }

      if (y > threshold && scrollingDown) {
        scrollHeader.classList.add("is-visible");
        scrollHeader.setAttribute("aria-hidden", "false");
      } else if (!scrollingDown) {
        scrollHeader.classList.remove("is-visible");
        scrollHeader.setAttribute("aria-hidden", "true");
      }

      lastY = y;
    }

    function onScroll() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateScrollHeader);
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", function () {
      lastY = window.scrollY || 0;
      updateScrollHeader();
    });
    updateScrollHeader();
  }

  // --- Product carousel + zoom ----------------------------------------------
  var root = $("image-carousel");
  var track = $("carousel-track");
  var btnPrev = $("carousel-prev");
  var btnNext = $("carousel-next");
  var dotsHost = $("carousel-dots");
  var zoomPanel = $("carousel-zoom");
  var zoomInner = $("carousel-zoom-inner");

  if (root && track && btnPrev && btnNext && dotsHost && zoomPanel && zoomInner) {
    var slides = Array.prototype.slice.call(track.querySelectorAll(".carousel__slide"));
    var index = 0;
    var pointerStartX = null;
    var zoomVisible = false;

    function clamp(n, min, max) {
      return Math.min(max, Math.max(min, n));
    }

    function hideZoom() {
      zoomVisible = false;
      zoomPanel.classList.remove("is-active");
      zoomPanel.setAttribute("aria-hidden", "true");
      zoomPanel.hidden = true;
      zoomInner.style.backgroundImage = "";
    }

    function showZoom() {
      zoomVisible = true;
      zoomPanel.hidden = false;
      zoomPanel.classList.add("is-active");
      zoomPanel.setAttribute("aria-hidden", "false");
    }

    function prefersReducedMotion() {
      return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }

    function setSlide(i) {
      index = clamp(i, 0, slides.length - 1);
      slides.forEach(function (slide, si) {
        var active = si === index;
        slide.classList.toggle("is-active", active);
        slide.setAttribute("aria-hidden", active ? "false" : "true");
      });

      var dots = dotsHost.querySelectorAll(".carousel__dot");
      dots.forEach(function (dot, di) {
        dot.setAttribute("aria-selected", di === index ? "true" : "false");
        dot.tabIndex = di === index ? 0 : -1;
      });

      hideZoom();
    }

    function buildDots() {
      dotsHost.innerHTML = "";
      slides.forEach(function (_, i) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "carousel__dot";
        b.setAttribute("role", "tab");
        b.setAttribute("aria-label", "Go to slide " + (i + 1));
        b.addEventListener("click", function () {
          setSlide(i);
        });
        dotsHost.appendChild(b);
      });
    }

    function next() {
      setSlide(index + 1 >= slides.length ? 0 : index + 1);
    }

    function prev() {
      setSlide(index - 1 < 0 ? slides.length - 1 : index - 1);
    }

    buildDots();
    setSlide(0);

    btnNext.addEventListener("click", next);
    btnPrev.addEventListener("click", prev);

    track.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        next();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        prev();
      }
    });

    track.addEventListener(
      "touchstart",
      function (e) {
        if (!e.touches || !e.touches[0]) return;
        pointerStartX = e.touches[0].clientX;
      },
      { passive: true }
    );

    track.addEventListener(
      "touchend",
      function (e) {
        if (pointerStartX == null || !e.changedTouches || !e.changedTouches[0]) return;
        var dx = e.changedTouches[0].clientX - pointerStartX;
        pointerStartX = null;
        if (Math.abs(dx) < 40) return;
        if (dx < 0) next();
        else prev();
      },
      { passive: true }
    );

    function bindZoomForSlide(slide) {
      var img = slide.querySelector("img");
      if (!img) return;

      var fullUrl = slide.getAttribute("data-full") || img.currentSrc || img.src;

      function positionZoom(clientX, clientY) {
        var rect = img.getBoundingClientRect();
        var x = clamp(clientX - rect.left, 0, rect.width);
        var y = clamp(clientY - rect.top, 0, rect.height);
        var xp = (x / rect.width) * 100;
        var yp = (y / rect.height) * 100;
        var zoom = prefersReducedMotion() ? 140 : 200;
        zoomInner.style.backgroundImage = "url('" + fullUrl.replace(/'/g, "%27") + "')";
        zoomInner.style.backgroundSize = zoom + "%";
        zoomInner.style.backgroundPosition = xp + "% " + yp + "%";
      }

      slide.addEventListener("mouseenter", function () {
        if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
          showZoom();
          var r = img.getBoundingClientRect();
          positionZoom(r.left + r.width / 2, r.top + r.height / 2);
        }
      });

      slide.addEventListener("mousemove", function (e) {
        if (!zoomVisible) return;
        positionZoom(e.clientX, e.clientY);
      });

      slide.addEventListener("mouseleave", function () {
        hideZoom();
      });
    }

    slides.forEach(bindZoomForSlide);

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) hideZoom();
    });
  }

  // --- Horizontal strip carousel -------------------------------------------
  var stripTrack = $("strip-track");
  var stripPrev = $("strip-prev");
  var stripNext = $("strip-next");
  var stripViewport = stripTrack && stripTrack.parentElement;

  if (stripTrack && stripPrev && stripNext && stripViewport) {
    var stripIndex = 0;

    function stripCells() {
      return stripTrack.querySelectorAll(".strip-carousel__cell");
    }

    function stripGap() {
      var s = window.getComputedStyle(stripTrack);
      var g = s.columnGap || s.gap || "16px";
      return parseFloat(g, 10) || 16;
    }

    function stripStep() {
      var cells = stripCells();
      if (!cells.length) return 0;
      return cells[0].offsetWidth + stripGap();
    }

    function stripMaxIndex() {
      var cells = stripCells();
      var step = stripStep();
      if (!step) return 0;
      var visible = Math.max(1, Math.floor((stripViewport.clientWidth + stripGap()) / step));
      return Math.max(0, cells.length - visible);
    }

    function stripGo(delta) {
      stripIndex = stripClamp(stripIndex + delta, 0, stripMaxIndex());
      stripTrack.style.transform = "translateX(" + -stripIndex * stripStep() + "px)";
    }

    function stripClamp(n, min, max) {
      return Math.min(max, Math.max(min, n));
    }

    stripPrev.addEventListener("click", function () {
      stripGo(-1);
    });
    stripNext.addEventListener("click", function () {
      stripGo(1);
    });

    window.addEventListener(
      "resize",
      function () {
        stripIndex = Math.min(stripIndex, stripMaxIndex());
        stripTrack.style.transform = "translateX(" + -stripIndex * stripStep() + "px)";
      },
      { passive: true }
    );
  }
})();
