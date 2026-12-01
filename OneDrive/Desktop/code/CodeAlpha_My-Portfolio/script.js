
// 1. TYPING ANIMATION
const roles = [
    "Computer Science Student",
    "Web Developer",
    "Python Programmer",
    "Aspiring AI Developer"
];

const roleElement = document.querySelector(".hero h2 span");

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
    const currentRole = roles[roleIndex];

    roleElement.textContent = currentRole.substring(0, charIndex);

    if (!deleting) {
        charIndex++;

        if (charIndex > currentRole.length) {
            deleting = true;
            setTimeout(typeEffect, 1200);
            return;
        }
    } else {
        charIndex--;

        if (charIndex < 0) {
            deleting = false;
            charIndex = 0;
            roleIndex = (roleIndex + 1) % roles.length;
        }
    }

    setTimeout(typeEffect, deleting ? 50 : 100);
}

typeEffect();


// 2. SCROLL REVEAL ANIMATION
const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.15
});

sections.forEach(section => {
    section.classList.add("hidden");
    observer.observe(section);
});


// 3. ACTIVE NAVIGATION LINK
const navLinks = document.querySelectorAll(".nav-links a");
const trackedSections = document.querySelectorAll("section[id]");

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.forEach(item => item.classList.remove("active"));
        link.classList.add("active");
    });
});

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navLinks.forEach(link => {
                link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
            });
        }
    });
}, {
    rootMargin: "-35% 0px -55% 0px"
});

trackedSections.forEach(section => sectionObserver.observe(section));


// 4. CURRENT YEAR IN FOOTER
const footer = document.querySelector("footer p");

if (footer) {
    footer.innerHTML =
        `© ${new Date().getFullYear()} Priyanka Biradar | Personal Portfolio`;
}


// 5. SUBTLE HERO POINTER EFFECT
const heroVisual = document.querySelector(".code-window");

if (heroVisual && window.matchMedia("(pointer: fine)").matches) {
    heroVisual.addEventListener("pointermove", (event) => {
        const rect = heroVisual.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;

        heroVisual.style.animation = "none";
        heroVisual.style.transform =
            `perspective(900px) rotateY(${x * 5 - 2}deg) rotateX(${y * -5 + 1}deg) translateY(-3px)`;
    });

    heroVisual.addEventListener("pointerleave", () => {
        heroVisual.style.transform = "";
        heroVisual.style.animation = "";
    });
}

// 6. CONSOLE MESSAGE
console.log("Welcome to Priyanka's Portfolio!");
console.log("Portfolio JavaScript loaded successfully.");
