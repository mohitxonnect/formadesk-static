(() => {
  "use strict";

  const menuToggle = document.querySelector(".menu-toggle");
  const siteNav = document.querySelector("#site-nav");
  const progressBar = document.querySelector("#scroll-progress");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function closeMenu() {
    if (!menuToggle || !siteNav) return;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    siteNav.classList.remove("is-open");
  }

  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
      siteNav.classList.toggle("is-open", !isOpen);
    });

    siteNav.addEventListener("click", (event) => {
      if (event.target.closest("a")) closeMenu();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });

    document.addEventListener("click", (event) => {
      if (!siteNav.contains(event.target) && !menuToggle.contains(event.target)) closeMenu();
    });
  }

  const faqButtons = [...document.querySelectorAll(".faq-question")];
  faqButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const willOpen = button.getAttribute("aria-expanded") !== "true";
      faqButtons.forEach((item) => {
        const isOpen = item === button && willOpen;
        item.setAttribute("aria-expanded", String(isOpen));
        document.querySelector(`#${item.getAttribute("aria-controls")}`).hidden = !isOpen;
      });
    });
  });

  const revealItems = [...document.querySelectorAll("[data-reveal]")];
  if (reducedMotion.matches || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  } else {
    document.documentElement.classList.add("reveal-ready");
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -36px 0px" });
    revealItems.forEach((item) => revealObserver.observe(item));
  }

  function updateScrollProgress() {
    if (!progressBar) return;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 0;
    progressBar.style.transform = `scaleX(${progress})`;
  }

  window.addEventListener("scroll", updateScrollProgress, { passive: true });
  window.addEventListener("resize", updateScrollProgress);
  updateScrollProgress();

  const form = document.querySelector("#reservation-form");
  const email = document.querySelector("#reservation-email");
  const emailError = document.querySelector("#email-error");
  const toast = document.querySelector("#reservation-toast");
  const toastMessage = document.querySelector("#toast-message");
  const toastClose = document.querySelector(".toast-close");
  let toastTimer;

  function dismissToast() {
    toast.hidden = true;
    window.clearTimeout(toastTimer);
  }

  function showToast(message) {
    toastMessage.textContent = message;
    toast.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(dismissToast, 5500);
  }

  if (form && email && emailError && toast) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const valid = email.value.trim() && email.validity.valid;
      if (!valid) {
        emailError.textContent = email.value.trim()
          ? "Enter a valid email address to join the list."
          : "Add your email address to join the list.";
        emailError.hidden = false;
        email.setAttribute("aria-invalid", "true");
        email.focus();
        return;
      }

      emailError.hidden = true;
      emailError.textContent = "";
      email.removeAttribute("aria-invalid");
      showToast("You’re on the list. We’ll be in touch with FormaDesk updates.");
      form.reset();
    });

    email.addEventListener("input", () => {
      if (email.validity.valid) {
        emailError.hidden = true;
        emailError.textContent = "";
        email.removeAttribute("aria-invalid");
      }
    });
  }

  if (toastClose) toastClose.addEventListener("click", dismissToast);
})();
