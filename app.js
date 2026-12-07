/* MD Zobaer Hasan — Portfolio v2
   Mobile nav, sticky-header state, scroll reveal (staggered),
   active nav highlighting, project filters, FAQ accordion,
   contact form (mailto), footer year.
   All DOM queries are guarded so a missing element never throws. */
(function () {
  "use strict";

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ---------- Sticky header state ---------- */
  var header = document.getElementById("siteHeader");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("scrolled", window.scrollY > 24);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Mobile nav toggle ---------- */
  var navToggle = document.getElementById("navToggle");
  var navLinks = document.getElementById("navLinks");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      var open = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    navLinks.addEventListener("click", function (event) {
      var target = event.target;
      if (target && target.closest && target.closest("a")) {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length) {
    if ("IntersectionObserver" in window) {
      var revealObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: "0px 0px -6% 0px" }
      );
      revealEls.forEach(function (el) {
        revealObserver.observe(el);
      });
    } else {
      revealEls.forEach(function (el) {
        el.classList.add("visible");
      });
    }
  }

  /* ---------- Active nav highlighting ---------- */
  var navLinkList = document.querySelectorAll(".nav-link");
  var sections = [];
  navLinkList.forEach(function (link) {
    var href = link.getAttribute("href");
    if (href && href.charAt(0) === "#") {
      var section = document.querySelector(href);
      if (section) sections.push({ link: link, section: section });
    }
  });

  function setActiveLink(id) {
    sections.forEach(function (item) {
      item.link.classList.toggle("active", item.section.id === id);
    });
  }

  if (sections.length && "IntersectionObserver" in window) {
    var activeObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) setActiveLink(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach(function (item) {
      activeObserver.observe(item.section);
    });
  }

  /* ---------- Project category filters ---------- */
  var filterBtns = document.querySelectorAll(".filter-btn");
  var projectCards = document.querySelectorAll(".project-card[data-category]");
  if (filterBtns.length && projectCards.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var filter = btn.getAttribute("data-filter") || "all";
        filterBtns.forEach(function (b) {
          var isActive = b === btn;
          b.classList.toggle("active", isActive);
          b.setAttribute("aria-pressed", isActive ? "true" : "false");
        });
        projectCards.forEach(function (card) {
          var show = filter === "all" || card.getAttribute("data-category") === filter;
          card.hidden = !show;
          if (show) {
            /* cards revealed by filtering should not stay transparent */
            card.classList.add("visible");
          }
        });
      });
    });
  }

  /* ---------- FAQ accordion ---------- */
  var faqItems = document.querySelectorAll(".faq-item");
  if (faqItems.length) {
    faqItems.forEach(function (item) {
      var btn = item.querySelector(".faq-q");
      var panel = item.querySelector(".faq-a");
      if (!btn || !panel) return;
      btn.addEventListener("click", function () {
        var isOpen = item.classList.contains("open");
        /* close all others */
        faqItems.forEach(function (other) {
          if (other !== item) {
            other.classList.remove("open");
            var otherBtn = other.querySelector(".faq-q");
            var otherPanel = other.querySelector(".faq-a");
            if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
            if (otherPanel) otherPanel.style.maxHeight = null;
          }
        });
        if (isOpen) {
          item.classList.remove("open");
          btn.setAttribute("aria-expanded", "false");
          panel.style.maxHeight = null;
        } else {
          item.classList.add("open");
          btn.setAttribute("aria-expanded", "true");
          panel.style.maxHeight = panel.scrollHeight + "px";
        }
      });
    });
  }

  /* ---------- Contact form → mailto ---------- */
  var form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var nameEl = document.getElementById("cfName");
      var subjectEl = document.getElementById("cfSubject");
      var messageEl = document.getElementById("cfMessage");
      var name = nameEl ? nameEl.value.trim() : "";
      var subject = subjectEl ? subjectEl.value.trim() : "";
      var message = messageEl ? messageEl.value.trim() : "";
      var body = message + (name ? "\n\n— " + name : "");
      var mailto =
        "mailto:zobaerhasan431@gmail.com" +
        "?subject=" + encodeURIComponent(subject || "Portfolio contact") +
        "&body=" + encodeURIComponent(body);
      window.location.href = mailto;
    });
  }
})();
