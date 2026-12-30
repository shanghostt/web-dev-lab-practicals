// Unit 5: Portfolio Script (Navigation, Scroll Progress, Contact Validation)

const menuToggle = document.getElementById("menu-toggle");
const primaryNav = document.getElementById("primary-nav");
const navLinks = primaryNav ? Array.from(primaryNav.querySelectorAll("a")) : [];
const sections = Array.from(document.querySelectorAll("main section[id]"));
const contactForm = document.getElementById("contact-form");
const formFeedback = document.getElementById("form-feedback");
const yearEl = document.getElementById("year");
const progressBar = document.getElementById("scroll-progress");

// Dynamic footer year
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

// Scroll progress bar + active nav link highlight
function handleScroll() {
  const scrollTop = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  if (progressBar && maxScroll > 0) {
    progressBar.style.width = `${Math.min(100, (scrollTop / maxScroll) * 100)}%`;
  }

  const probe = scrollTop + 140;
  let currentId = sections[0] ? sections[0].id : "";
  sections.forEach((section) => {
    if (section.offsetTop <= probe) {
      currentId = section.id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle("is-active", link.getAttribute("href") === `#${currentId}`);
  });
}

window.addEventListener("scroll", handleScroll, { passive: true });
handleScroll();

// Contact form validation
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

    formFeedback.textContent = `Thank you, ${name}. Your message has been validated in this demo form.`;
    formFeedback.classList.add("is-success");
    contactForm.reset();
  });
}
