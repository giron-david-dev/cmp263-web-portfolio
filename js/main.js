"use strict";

const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("#main-nav");
const mobileBreakpoint = window.matchMedia("(max-width: 760px)");

function setMenuState(open, returnFocus = false) {
  if (!toggle || !nav) return;
  nav.classList.toggle("is-open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.innerHTML = open
    ? '<span class="menu-label">Close</span> <span class="menu-icon" aria-hidden="true">×</span>'
    : '<span class="menu-icon" aria-hidden="true">☰</span> <span class="menu-label">Menu</span>';

  if (!open && returnFocus && mobileBreakpoint.matches) {
    toggle.focus();
  }
}

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    setMenuState(!isOpen);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setMenuState(false, true);
    }
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      if (toggle.getAttribute("aria-expanded") === "true") {
        setMenuState(false);
      }
    });
  });

  mobileBreakpoint.addEventListener("change", (event) => {
    if (!event.matches && toggle.getAttribute("aria-expanded") === "true") {
      setMenuState(false);
    }
  });
}
