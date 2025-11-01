// === NAVBAR SCROLL EFFECT ===
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 50) {
    navbar.style.background = "#111";
    navbar.style.boxShadow = "0 2px 6px rgba(0,0,0,0.3)";
  } else {
    navbar.style.background = "#222";
    navbar.style.boxShadow = "none";
  }
});

// === SMOOTH SCROLL FOR NAV LINKS ===
document.querySelectorAll('.nav-links a[href^="#"]').forEach(link => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// === CONTACT FORM ALERT ===
const contactForm = document.querySelector(".contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", e => {
    e.preventDefault();
    alert("Terima kasih! Pesan Anda telah terkirim.");
    contactForm.reset();
  });
}

// === FADE-IN ANIMATION ON SCROLL ===
const fadeElements = document.querySelectorAll(".product-card, .service-card, .advantages li, .kontak-card");

function fadeInOnScroll() {
  fadeElements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.style.opacity = 1;
      el.style.transform = "translateY(0)";
    }
  });
}

// Set default style (invisible first)
fadeElements.forEach(el => {
  el.style.opacity = 0;
  el.style.transform = "translateY(40px)";
  el.style.transition = "all 0.8s ease";
});

window.addEventListener("scroll", fadeInOnScroll);
window.addEventListener("load", fadeInOnScroll);