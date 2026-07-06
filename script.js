/* ============================================================
   Jinti Barman — personal academic website
   script.js — lightweight, dependency-free behaviour:
     1. Dark/light theme toggle (persisted in localStorage)
     2. Mobile navigation menu
     3. Active-section highlighting in the nav
     4. Scroll-reveal animations (IntersectionObserver)
     5. Publication filtering and search
     6. Copy-email button with toast
     7. Scroll-to-top button
     8. Contact form (front-end only, composes a mailto link)
   ============================================================ */

(function () {
  "use strict";

  /* ---------- 1. Theme toggle ---------- */
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const stored = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  // Initial theme: stored preference wins, else follow the OS.
  root.setAttribute("data-theme", stored || (prefersDark ? "dark" : "light"));

  themeToggle.addEventListener("click", function () {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  });

  /* ---------- 2. Mobile navigation ---------- */
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");

  navToggle.addEventListener("click", function () {
    const open = navMenu.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(open));
  });

  // Close the menu after choosing a link (mobile).
  navMenu.addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      navMenu.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });

  /* ---------- 3. Active-section highlighting ---------- */
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav__menu a[href^='#']");

  const sectionObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) {
          link.classList.toggle(
            "is-active",
            link.getAttribute("href") === "#" + entry.target.id
          );
        });
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );
  sections.forEach(function (s) { sectionObserver.observe(s); });

  /* ---------- 4. Scroll-reveal ---------- */
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealEls = document.querySelectorAll(".reveal");

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    const revealObserver = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ---------- 5. Publication filtering + search ---------- */
  const chips = document.querySelectorAll(".chip[data-filter]");
  const pubs = document.querySelectorAll("#pubList .pub");
  const pubSearch = document.getElementById("pubSearch");
  const pubEmpty = document.getElementById("pubEmpty");
  let activeFilter = "all";

  function applyPubFilters() {
    const query = pubSearch.value.trim().toLowerCase();
    let visible = 0;

    pubs.forEach(function (pub) {
      const matchesType =
        activeFilter === "all" || pub.dataset.type === activeFilter;
      const matchesQuery =
        query === "" || pub.textContent.toLowerCase().indexOf(query) !== -1;
      const show = matchesType && matchesQuery;
      pub.hidden = !show;
      if (show) visible++;
    });

    pubEmpty.hidden = visible !== 0;
  }

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      chips.forEach(function (c) { c.classList.remove("is-active"); });
      chip.classList.add("is-active");
      activeFilter = chip.dataset.filter;
      applyPubFilters();
    });
  });

  pubSearch.addEventListener("input", applyPubFilters);

  /* ---------- 6. Copy email ---------- */
  const copyBtn = document.getElementById("copyEmail");
  const toast = document.getElementById("toast");
  let toastTimer;

  function showToast(message) {
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.hidden = true; }, 2200);
  }

  copyBtn.addEventListener("click", function () {
    const email = copyBtn.dataset.email;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(
        function () { showToast("Email copied: " + email); },
        function () { window.location.href = "mailto:" + email; }
      );
    } else {
      // Fallback for older browsers: open the mail client instead.
      window.location.href = "mailto:" + email;
    }
  });

  /* ---------- 7. Scroll-to-top ---------- */
  const toTop = document.getElementById("toTop");

  window.addEventListener("scroll", function () {
    toTop.hidden = window.scrollY < 600;
  }, { passive: true });

  toTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });

  /* ---------- 8. Contact form (front-end only) ---------- */
  const form = document.getElementById("contactForm");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("cfName").value.trim();
    const email = document.getElementById("cfEmail").value.trim();
    const message = document.getElementById("cfMessage").value.trim();

    if (!name || !email || !message) {
      showToast("Please fill in all fields.");
      return;
    }

    const subject = encodeURIComponent("Website contact from " + name);
    const body = encodeURIComponent(message + "\n\n— " + name + " (" + email + ")");
    window.location.href =
      "mailto:jinti.barman@physics.uu.se?subject=" + subject + "&body=" + body;
  });

  /* ---------- Footer year ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();
})();
