// Theme toggle
const root = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");

if (themeToggle) {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme) {
    root.setAttribute("data-theme", savedTheme);
  }
  themeToggle.textContent = root.getAttribute("data-theme") === "light" ? "🌙" : "☀️";

  themeToggle.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
    themeToggle.textContent = next === "light" ? "🌙" : "☀️";
  });
}

// Mobile menu toggle
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Scroll reveal animation
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// Greeting avatar interactive messages
const avatarGreeting = document.getElementById("avatar-greeting");
const greetingText = document.getElementById("greeting-text");
const greetings = [
  "Hi there! Welcome",
  "Thanks for visiting!",
  "Let's build with Python & SQL!",
  "Nice to meet you!"
];

if (avatarGreeting && greetingText) {
  let greetingIndex = 0;

  const triggerGreeting = () => {
    greetingIndex = (greetingIndex + 1) % greetings.length;
    greetingText.textContent = greetings[greetingIndex];
    avatarGreeting.classList.add("is-waving");
    window.setTimeout(() => {
      avatarGreeting.classList.remove("is-waving");
    }, 1200);
  };

  avatarGreeting.addEventListener("click", triggerGreeting);
  avatarGreeting.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      triggerGreeting();
    }
  });
}

// Project filter
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;
    projectCards.forEach((card) => {
      const match = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden", !match);
    });
  });
});

// Contact form feedback
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = contactForm.name.value.trim();
    const email = contactForm.email.value.trim();
    const message = contactForm.message.value.trim();

    if (!name || !email || !message) {
      formStatus.textContent = "Please fill in all fields before sending.";
      formStatus.className = "form-status error";
      return;
    }

    formStatus.textContent = `Thanks, ${name}! Your message is ready — feel free to email anilkakinada96@gmail.com directly as well.`;
    formStatus.className = "form-status success";
    contactForm.reset();
  });
}

// Footer year
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}