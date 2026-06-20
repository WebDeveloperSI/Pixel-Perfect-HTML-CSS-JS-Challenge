/* =========================================================
   Mining.com.au — Vanilla JS
   Handles: ticker duplication, nav dropdowns, search toggle,
   FAQ accordion accessibility, newsletter validation, year.
   ========================================================= */
(function () {
  "use strict";

  /* ---------- Breaking news ticker: duplicate content for seamless loop ---------- */
  const tickerTrack = document.getElementById("tickerTrack");
  if (tickerTrack) {
    tickerTrack.innerHTML += tickerTrack.innerHTML; // duplicate for infinite scroll
  }

  /* ---------- Nav dropdowns (click to toggle, click-outside to close) ---------- */
  const toggles = document.querySelectorAll(".main-nav__toggle");
  toggles.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const id = btn.getAttribute("aria-controls");
      const menu = document.getElementById(id);
      if (!menu) return;
      const open = btn.getAttribute("aria-expanded") === "true";
      // Close others
      toggles.forEach((b) => {
        b.setAttribute("aria-expanded", "false");
        const m = document.getElementById(b.getAttribute("aria-controls"));
        if (m) m.hidden = true;
      });
      btn.setAttribute("aria-expanded", String(!open));
      menu.hidden = open;
    });
  });
  document.addEventListener("click", () => {
    toggles.forEach((b) => {
      b.setAttribute("aria-expanded", "false");
      const m = document.getElementById(b.getAttribute("aria-controls"));
      if (m) m.hidden = true;
    });
  });

  /* ---------- Search toggle ---------- */
  const searchToggle = document.getElementById("searchToggle");
  const searchBar = document.getElementById("searchBar");
  if (searchToggle && searchBar) {
    searchToggle.addEventListener("click", () => {
      const open = !searchBar.hidden;
      searchBar.hidden = open;
      searchToggle.setAttribute("aria-expanded", String(!open));
      if (!open) {
        const input = searchBar.querySelector("input");
        input && input.focus();
      }
    });
  }

  /* ---------- FAQ accordion: ensure single-open behavior (optional) ---------- */
  const faq = document.getElementById("faqAccordion");
  if (faq) {
    const items = faq.querySelectorAll("details");
    items.forEach((d) => {
      d.addEventListener("toggle", () => {
        if (d.open) {
          items.forEach((other) => { if (other !== d) other.open = false; });
        }
      });
    });
  }

  /* ---------- Newsletter forms: inline validation + success message ---------- */
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  document.querySelectorAll("[data-newsletter]").forEach((form) => {
    const msg = form.querySelector(".newsletter__msg");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      const val = (input && input.value || "").trim();
      if (!emailRe.test(val)) {
        if (msg) { msg.textContent = "Please enter a valid email address."; msg.classList.add("is-error"); }
        input && input.focus();
        return;
      }
      if (msg) { msg.textContent = "✓ You're subscribed. Welcome aboard!"; msg.classList.remove("is-error"); }
      input.value = "";
    });
  });

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();