// ===============================
// MOBILE NAVIGATION TOGGLE
// ===============================

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
}

// Close menu when link clicked (mobile UX improvement)
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});


// ===============================
// STICKY NAV SCROLL EFFECT
// ===============================

const navbar = document.querySelector(".nav");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.style.background = "rgba(10, 15, 30, 0.95)";
    navbar.style.backdropFilter = "blur(10px)";
  } else {
    navbar.style.background = "transparent";
  }
});


// ===============================
// LIVE SEARCH FILTER FOR CARDS
// ===============================

const searchInputs = document.querySelectorAll('input[placeholder="Search"]');
const cards = document.querySelectorAll(".card");

searchInputs.forEach(input => {
  input.addEventListener("input", (e) => {
    const searchValue = e.target.value.toLowerCase();

    cards.forEach(card => {
      const text = card.innerText.toLowerCase();

      if (text.includes(searchValue)) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});


// ===============================
// SMOOTH SCROLL (for anchor links)
// ===============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));

    if (target) {
      target.scrollIntoView({
        behavior: "smooth"
      });
    }
  });
});
