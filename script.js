const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".nav-links");
const dropdown = document.querySelector(".dropdown");
const servicesBtn = document.getElementById("servicesBtn");

// Mobile menu open / close
menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    const icon = menuBtn.querySelector("i");

    if (navLinks.classList.contains("active")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");
    } else {
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
    }
});

// Services dropdown open / close on click
servicesBtn.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();

    dropdown.classList.toggle("active");
});

// Dropdown ke andar click karne par close nahi hoga
dropdown.addEventListener("click", (event) => {
    event.stopPropagation();
});

// Page ke bahar click karoge toh dropdown close hoga
document.addEventListener("click", () => {
    dropdown.classList.remove("active");
});

// Mobile mein normal nav link click karne par menu close hoga
const normalLinks = document.querySelectorAll(
    ".nav-links > li:not(.dropdown) a"
);

normalLinks.forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");

        const icon = menuBtn.querySelector("i");
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
    });
});

// Screen desktop size par jaaye toh mobile menu reset
window.addEventListener("resize", () => {
    if (window.innerWidth > 650) {
        navLinks.classList.remove("active");

        const icon = menuBtn.querySelector("i");
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
    }
});