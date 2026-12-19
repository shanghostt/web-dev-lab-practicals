// Unit 5: Personal Portfolio Interactive Script

const menuToggle = document.getElementById("menu-toggle");
const primaryNav = document.getElementById("primary-nav");
const navLinks = Array.from(primaryNav.querySelectorAll("a"));
const sections = Array.from(document.querySelectorAll("main section[id]"));
const contactForm = document.getElementById("contact-form");
const formFeedback = document.getElementById("form-feedback");
const yearEl = document.getElementById("year");

// Keep footer year current
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

// Mobile navigation toggle
if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      primaryNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Highlight active navigation link while scrolling
function updateActiveNavLink() {
  const scrollPosition = window.scrollY + 120;
  let currentId = sections[0] ? sections[0].id : "";

  sections.forEach((section) => {
    if (section.offsetTop <= scrollPosition) {
      currentId = section.id;
    }
  });

  navLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${currentId}`;
    link.classList.toggle("is-active", isActive);
  });
}

window.addEventListener("scroll", updateActiveNavLink, { passive: true });
updateActiveNavLink();

// Contact form validation and feedback
if (contactForm && formFeedback) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("contact-name").value.trim();
    const email = document.getElementById("contact-email").value.trim();
    const message = document.getElementById("contact-message").value.trim();

    formFeedback.classList.remove("is-success", "is-error");

    if (name.length < 2) {
      formFeedback.textContent = "Please enter your name (at least 2 characters).";
      formFeedback.classList.add("is-error");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      formFeedback.textContent = "Please enter a valid email address.";
      formFeedback.classList.add("is-error");
      return;
    }

    if (message.length < 10) {
      formFeedback.textContent = "Please write a short message (at least 10 characters).";
      formFeedback.classList.add("is-error");
      return;
    }

    formFeedback.textContent = `W message received, ${name}! Logged in this demo portfolio — zero ghosting here.`;
    formFeedback.classList.add("is-success");
    contactForm.reset();
  });
}

// Smooth scroll-reveal animation (with safe fallback)
const revealTargets = Array.from(
  document.querySelectorAll(".skill-card, .project-card, .meme-card, .contact-bento")
);

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  revealTargets.forEach((el) => el.classList.add("reveal-item"));

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealTargets.forEach((el) => revealObserver.observe(el));
}
