
// 🔥 MOBILE MENU TOGGLE
const toggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    nav.classList.toggle("active");
  });
}

// 🔥 CLOSE MENU WHEN CLICKING A LINK (Mobile)
const navLinks = document.querySelectorAll("#nav a");

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    if (nav.classList.contains("active")) {
      nav.classList.remove("active");
    }
  });
});

// 🔥 ACTIVE LINK HIGHLIGHT (Optional)
const currentPage = window.location.pathname.split("/").pop();

navLinks.forEach(link => {
  if (link.getAttribute("href") === currentPage) {
    link.classList.add("active");
  }
});