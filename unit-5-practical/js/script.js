// Unit 5: Creative Interactive Portfolio Script

const menuToggle = document.getElementById("menu-toggle");
const primaryNav = document.getElementById("primary-nav");
const navLinks = Array.from(primaryNav.querySelectorAll("a"));
const sections = Array.from(document.querySelectorAll("main section[id]"));
const contactForm = document.getElementById("contact-form");
const sendBtn = document.getElementById("send-btn");
const formFeedback = document.getElementById("form-feedback");
const yearEl = document.getElementById("year");
const progressBar = document.getElementById("scroll-progress");
const cursorGlow = document.getElementById("cursor-glow");
const roleRotator = document.getElementById("role-rotator");

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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

// Scroll progress bar + active nav spy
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

// Subtle cursor spotlight glow
if (cursorGlow && !prefersReducedMotion) {
  window.addEventListener(
    "pointermove",
    (event) => {
      cursorGlow.style.setProperty("--mx", `${event.clientX}px`);
      cursorGlow.style.setProperty("--my", `${event.clientY}px`);
    },
    { passive: true }
  );
}

// Cycling hero role tagline
if (roleRotator && !prefersReducedMotion) {
  const roles = [
    "CS Undergrad",
    "CSS Margin Survivor",
    "Judo Enthusiast",
    "Lap Swimmer",
    "Sci-Tech Nerd",
    "Movie Marathoner",
  ];
  let roleIndex = 0;

  setInterval(() => {
    roleRotator.classList.add("is-swap");
    setTimeout(() => {
      roleIndex = (roleIndex + 1) % roles.length;
      roleRotator.textContent = roles[roleIndex];
      roleRotator.classList.remove("is-swap");
    }, 220);
  }, 2400);
}

// Subtle 3D tilt on cards
if (!prefersReducedMotion) {
  document.querySelectorAll("[data-tilt]").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(700px) rotateY(${x * 5}deg) rotateX(${y * -5}deg) translateY(-3px)`;
    });

    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });
}

// Confetti burst helper for valid form submit
function launchConfetti(anchorEl) {
  if (prefersReducedMotion || !anchorEl) return;
  const rect = anchorEl.getBoundingClientRect();
  const originX = rect.left + rect.width / 2;
  const originY = rect.top + rect.height / 2;
  const colors = ["#a3e635", "#22d3ee", "#facc15", "#f472b6", "#ffffff"];

  for (let i = 0; i < 22; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    const angle = (Math.PI * 2 * i) / 22 + (Math.random() - 0.5) * 0.35;
    const distance = 60 + Math.random() * 95;
    piece.style.left = `${originX}px`;
    piece.style.top = `${originY}px`;
    piece.style.backgroundColor = colors[i % colors.length];
    piece.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
    piece.style.setProperty("--dy", `${Math.sin(angle) * distance - 45}px`);
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 900);
  }
}

// Contact form validation and celebratory feedback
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
    launchConfetti(sendBtn);
    contactForm.reset();
  });
}

// Scroll-reveal observer
const revealTargets = Array.from(
  document.querySelectorAll(".lore-card, .skill-card, .project-card, .meme-card, .contact-bento")
);

if ("IntersectionObserver" in window && !prefersReducedMotion) {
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
    { threshold: 0.1 }
  );

  revealTargets.forEach((el) => revealObserver.observe(el));
}
