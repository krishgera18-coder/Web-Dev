// 1. Dark/light mode toggle
const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark-mode");
    themeToggle.textContent = isDark ? "Switch to Light Mode" : "Switch to Dark Mode";
    themeToggle.setAttribute("aria-pressed", String(isDark));
});

// 2. Contact form email validation
const contactForm = document.getElementById("contact-form");
const emailInput = document.getElementById("email");
const emailError = document.getElementById("email-error");
const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const email = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
        emailError.textContent = "Please enter your email address.";
        formStatus.textContent = "";
        emailInput.focus();
    } else if (!emailPattern.test(email)) {
        emailError.textContent = "Please enter a valid email address.";
        formStatus.textContent = "";
        emailInput.focus();
    } else {
        emailError.textContent = "";
        formStatus.textContent = "Email looks valid. This demo form does not send messages.";
    }
});

emailInput.addEventListener("input", () => {
    emailError.textContent = "";
    formStatus.textContent = "";
});

// 3. Back-to-top button
const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", () => {
    backToTop.classList.toggle("visible", window.scrollY > 300);
});

backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});