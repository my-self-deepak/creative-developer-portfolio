
/* =========================================
   1. PORTFOLIO DATA
========================================= */

const projects = [
    {
        id: 1,
        title: "Stock Tracker",
        category: "javascript",
        description:
            "A real-time stock tracking application that displays stock prices, symbols and market information through dynamic JavaScript functionality.",
        technologies: ["HTML", "CSS", "JavaScript"],
        github: "https://github.com/my-self-deepak/stock-tracker",
        demo: "https://stock-tracker-8bkp.netlify.app/",
        icon: "📈"
    },
    {
        id: 2,
        title: "Monthly Committee Management",
        category: "javascript",
        description:
            "A committee management platform with member management, bidding functionality, payment tracking and administrative controls.",
        technologies: ["HTML", "CSS", "JavaScript"],
        github: "https://github.com/my-self-deepak/committee-management",
        demo: "#",
        icon: "💰"
    },
    {
        id: 3,
        title: "StockPulse",
        category: "javascript",
        description:
            "A stock market analysis project designed to present financial information and help users understand market movements.",
        technologies: ["JavaScript", "API", "CSS"],
        github: "https://github.com/my-self-deepak/stockpulse",
        demo: "#",
        icon: "📊"
    },
    {
        id: 4,
        title: "Creative Portfolio",
        category: "html",
        description:
            "A responsive personal portfolio website featuring modern UI, animations and interactive components.",
        technologies: ["HTML", "CSS", "JavaScript"],
        github: "https://github.com/my-self-deepak/portfolio",
        demo: "#",
        icon: "🎨"
    }
];


/* =========================================
   2. DOM ELEMENTS
========================================= */

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const themeToggle = document.querySelector(".theme-toggle");

const typingText = document.querySelector(".typing-text");

const projectsContainer = document.querySelector(".projects-container");
const filterButtons = document.querySelectorAll(".filter-btn");

const backToTop = document.querySelector(".back-to-top");

const contactForm = document.querySelector("#contact-form");


/* =========================================
   3. MOBILE NAVIGATION
========================================= */

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        navLinks.classList.toggle("active");

        menuToggle.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

    });


    // Close menu after clicking a navigation link

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

            menuToggle.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}


/* =========================================
   4. DARK / LIGHT THEME
========================================= */

if (themeToggle) {

    const savedTheme = localStorage.getItem("portfolio-theme");

    if (savedTheme) {
        document.body.classList.toggle(
            "light-theme",
            savedTheme === "light"
        );
    }

    updateThemeIcon();

    themeToggle.addEventListener("click", () => {

        document.body.classList.toggle("light-theme");

        const currentTheme =
            document.body.classList.contains("light-theme")
                ? "light"
                : "dark";

        localStorage.setItem("portfolio-theme", currentTheme);

        updateThemeIcon();

    });

}


function updateThemeIcon() {

    if (!themeToggle) return;

    const isLight =
        document.body.classList.contains("light-theme");

    themeToggle.textContent = isLight ? "☀️" : "🌙";

    themeToggle.setAttribute(
        "aria-label",
        isLight ? "Switch to dark theme" : "Switch to light theme"
    );

}


/* =========================================
   5. TYPING ANIMATION
========================================= */

const roles = [
    "Frontend Developer",
    "JavaScript Developer",
    "Web Developer",
    "Creative Problem Solver"
];

let roleIndex = 0;
let characterIndex = 0;
let deleting = false;


function typeAnimation() {

    if (!typingText) return;

    const currentRole = roles[roleIndex];

    if (!deleting) {

        typingText.textContent =
            currentRole.substring(0, characterIndex + 1);

        characterIndex++;

        if (characterIndex === currentRole.length) {

            deleting = true;

            setTimeout(typeAnimation, 1500);

            return;
        }

    } else {

        typingText.textContent =
            currentRole.substring(0, characterIndex - 1);

        characterIndex--;

        if (characterIndex === 0) {

            deleting = false;

            roleIndex = (roleIndex + 1) % roles.length;

        }

    }

    setTimeout(typeAnimation, deleting ? 50 : 100);

}

typeAnimation();


/* =========================================
   6. DYNAMIC PROJECT RENDERING
========================================= */

function displayProjects(category = "all") {

    if (!projectsContainer) return;

    const filteredProjects = projects.filter(project => {

        return category === "all" ||
               project.category === category;

    });


    projectsContainer.innerHTML = filteredProjects.map(project => {

        return `
            <article class="project-card">

                <div class="project-icon">
                    ${project.icon}
                </div>

                <div class="project-info">

                    <span class="project-category">
                        ${project.category}
                    </span>

                    <h3>${project.title}</h3>

                    <p>${project.description}</p>

                    <div class="project-tech">

                        ${project.technologies.map(tech => `
                            <span>${tech}</span>
                        `).join("")}

                    </div>

                    <div class="project-links">

                        <a href="${project.github}"
                           target="_blank"
                           rel="noopener noreferrer">
                            GitHub ↗
                        </a>

                        <a href="${project.demo}"
                           target="_blank"
                           rel="noopener noreferrer">
                            Live Demo ↗
                        </a>

                    </div>

                </div>

            </article>
        `;

    }).join("");

}


// Display all projects initially

displayProjects();


/* =========================================
   7. PROJECT FILTERING
========================================= */

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Remove active class from all buttons

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Activate selected button

        button.classList.add("active");

        // Get selected category

        const category = button.dataset.filter;

        // Display filtered projects

        displayProjects(category);

    });

});


/* =========================================
   8. SCROLL REVEAL ANIMATION
========================================= */

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
    (entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.15
    }
);


revealElements.forEach(element => {

    revealObserver.observe(element);

});


/* =========================================
   9. ANIMATED STATISTICS
========================================= */

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver(
    (entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                const counter = entry.target;

                const target = Number(counter.dataset.target);

                const duration = 1500;

                const startTime = performance.now();


                function updateCounter(currentTime) {

                    const elapsed = currentTime - startTime;

                    const progress = Math.min(
                        elapsed / duration,
                        1
                    );

                    const currentValue = Math.floor(
                        progress * target
                    );

                    counter.textContent = currentValue;

                    if (progress < 1) {

                        requestAnimationFrame(updateCounter);

                    } else {

                        counter.textContent = target;

                    }

                }

                requestAnimationFrame(updateCounter);

                observer.unobserve(counter);

            }

        });

    },
    {
        threshold: 0.5
    }
);


counters.forEach(counter => {

    counterObserver.observe(counter);

});


/* =========================================
   10. CONTACT FORM VALIDATION
========================================= */

if (contactForm) {

    contactForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const name = document.querySelector("#name")?.value.trim();

        const email = document.querySelector("#email")?.value.trim();

        const message = document.querySelector("#message")?.value.trim();

        const formMessage =
            document.querySelector(".form-message");


        if (!name || !email || !message) {

            showFormMessage(
                "Please fill in all fields.",
                "error"
            );

            return;

        }


        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


        if (!emailPattern.test(email)) {

            showFormMessage(
                "Please enter a valid email address.",
                "error"
            );

            return;

        }


        // Frontend validation only.
        // A backend or form service is needed to send messages.

        showFormMessage(
            "Form validated successfully! Connect a backend to send your message.",
            "success"
        );

        contactForm.reset();

    });

}


function showFormMessage(message, type) {

    const formMessage =
        document.querySelector(".form-message");

    if (!formMessage) return;

    formMessage.textContent = message;

    formMessage.className = `form-message ${type}`;

}


/* =========================================
   11. BACK TO TOP BUTTON
========================================= */

if (backToTop) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 400) {

            backToTop.classList.add("show");

        } else {

            backToTop.classList.remove("show");

        }

    });


    backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


/* =========================================
   12. ACTIVE NAVIGATION ON SCROLL
========================================= */

const sections = document.querySelectorAll("section[id]");

const navigationLinks =
    document.querySelectorAll(".nav-links a");


window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {

            currentSection = section.getAttribute("id");

        }

    });


    navigationLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") === `#${currentSection}`
        ) {

            link.classList.add("active");

        }

    });

});


/* =========================================
   13. CURRENT YEAR
========================================= */

const yearElement = document.querySelector("#current-year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


/* =========================================
   14. FOOTER CONSOLE MESSAGE
========================================= */

console.log(
    "%c Welcome to my portfolio! ",
    "background: #8b5cf6; color: white; font-size: 16px; padding: 10px;"
);

console.log("Built with HTML, CSS and JavaScript.");
