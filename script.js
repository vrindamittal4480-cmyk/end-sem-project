// Mobile Navbar Toggle
const navLinks = document.querySelector(".nav-links");

function toggleMenu() {
    navLinks.classList.toggle("show");
}

// Smooth Scroll Effect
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

// Contact Form Validation
const form = document.querySelector("form");

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.querySelector('input[type="text"]').value.trim();
        const email = document.querySelector('input[type="email"]').value.trim();

        if (name === "" || email === "") {
            alert("Please fill all required fields!");
            return;
        }

        alert("Thank you! Your message has been sent.");
        form.reset();
    });
}

// Order Now Button Alert
const orderButtons = document.querySelectorAll(".order-btn");

orderButtons.forEach(button => {
    button.addEventListener("click", function (e) {
        alert("Your order request has been received!");
    });
});

// Hero Section Text Animation
const heroTitle = document.querySelector(".hero-content h2");

if (heroTitle) {
    const text = heroTitle.textContent;
    heroTitle.textContent = "";

    let i = 0;

    function typeWriter() {
        if (i < text.length) {
            heroTitle.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 80);
        }
    }

    typeWriter();
}
const darkBtn = document.getElementById("darkModeBtn");

if (darkBtn) {
    darkBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");
    });
}