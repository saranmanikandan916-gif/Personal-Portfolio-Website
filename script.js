
// Dark and Light Mode
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", function() {

    if (document.documentElement.dataset.theme === "dark") {
        document.documentElement.dataset.theme = "light";
        themeToggle.textContent = "🌙";
    } else {
        document.documentElement.dataset.theme = "dark";
        themeToggle.textContent = "☀️";
    }

});

// Mobile Navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function() {

    navLinks.classList.toggle("open");

});
