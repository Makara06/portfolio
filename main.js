const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const navItems = navLinks.querySelectorAll("a");

navToggle.addEventListener("click", () => {
  navLinks.classList.toggle("is-open");
});

// Hide mobile menu & switch active state on click
navItems.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("is-open");

    navItems.forEach((item) => item.classList.remove("active"));
    link.classList.add("active");
  });
});

