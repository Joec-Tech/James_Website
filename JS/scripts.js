const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });
}

const typingText = document.getElementById("typingText");

const roles = [
  "MEAL Professional",
  "Evaluation and Research Lead",
  "Data Systems Specialist",
  "Programme Analytics Specialist",
  "Public Policy Analyst"
];

let roleIndex = 0;
let characterIndex = 0;
let isDeleting = false;

function typeEffect() {
  if (!typingText) return;

  const currentRole = roles[roleIndex];

  if (isDeleting) {
    typingText.textContent = currentRole.substring(0, characterIndex - 1);
    characterIndex--;
  } else {
    typingText.textContent = currentRole.substring(0, characterIndex + 1);
    characterIndex++;
  }

  if (!isDeleting && characterIndex === currentRole.length) {
    setTimeout(() => {
      isDeleting = true;
    }, 1200);
  }

  if (isDeleting && characterIndex === 0) {
    isDeleting = false;
    roleIndex++;

    if (roleIndex >= roles.length) {
      roleIndex = 0;
    }
  }

  const speed = isDeleting ? 50 : 90;
  setTimeout(typeEffect, speed);
}

typeEffect();

function filterProjects(category) {
  const projects = document.querySelectorAll(".project");
  const buttons = document.querySelectorAll(".filter-buttons button");

  projects.forEach(project => {
    if (category === "all") {
      project.classList.remove("hidden");
    } else if (project.classList.contains(category)) {
      project.classList.remove("hidden");
    } else {
      project.classList.add("hidden");
    }
  });

  buttons.forEach(button => button.classList.remove("active"));

  if (window.event && window.event.target) {
    window.event.target.classList.add("active");
  }
}

const revealElements = document.querySelectorAll(".section, .card, .timeline-item");

revealElements.forEach(element => {
  element.classList.add("reveal");
});

function revealOnScroll() {
  const windowHeight = window.innerHeight;

  revealElements.forEach(element => {
    const elementTop = element.getBoundingClientRect().top;
    const revealPoint = 100;

    if (elementTop < windowHeight - revealPoint) {
      element.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}

const allLinks = document.querySelectorAll(".nav-links a");

allLinks.forEach(link => {
  link.addEventListener("click", () => {
    if (navLinks) {
      navLinks.classList.remove("show");
    }
  });
});

const logoImage = document.querySelector(".brand-logo");
const logoFallback = document.querySelector(".logo-fallback");

if (logoImage && logoFallback) {
  logoImage.addEventListener("error", () => {
    logoImage.style.display = "none";
    logoFallback.style.display = "inline-flex";
  });
}