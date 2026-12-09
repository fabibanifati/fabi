"use strict";

const FORM_ENDPOINT = "https://formspree.io/f/xjyrkqqg";

const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");

function closeMenu() {
  if (!menuToggle || !siteNav) return;
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open menu");
  siteNav.classList.remove("is-open");
}

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const open = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!open));
    menuToggle.setAttribute("aria-label", open ? "Open menu" : "Close menu");
    siteNav.classList.toggle("is-open", !open);
  });
  siteNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}


const form = document.querySelector("#contact-form");
const status = document.querySelector("#form-status");

if (form && status) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    if (String(data.get("_gotcha") || "").trim()) return;

    const button = form.querySelector("[type='submit']");
    button.disabled = true;
    status.textContent = "Sending your request…";
    status.dataset.state = "sending";

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" }
      });
      if (!response.ok) throw new Error("Form provider request failed.");
      form.reset();
      status.textContent = "Thanks. Your request has been sent.";
      status.dataset.state = "success";
    } catch {
      status.textContent = "We couldn’t send your request. Please try again later or check the form setup.";
      status.dataset.state = "error";
    } finally {
      button.disabled = false;
    }
  });
}
