
// Scroll reveal animations
const sections = document.querySelectorAll(
    ".section, .skill-card, .project-card, .stat"
);

if ("IntersectionObserver" in window &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.1 }
    );

    sections.forEach((section) => {
        section.classList.add("reveal");
        observer.observe(section);
    });
}


// Active navigation highlighting
const pageSections = document.querySelectorAll("main section");
const navLinks = document.querySelectorAll(".nav-links a");


// Back-to-top button
const backToTop = document.createElement("button");

backToTop.className = "back-to-top";
backToTop.innerHTML = "&#8593;";
backToTop.setAttribute("aria-label", "Back to top");

document.body.appendChild(backToTop);

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches ? "instant" : "smooth"
    });
});


// Scroll progress indicator
const progressBar = document.createElement("div");

progressBar.className = "scroll-progress";
progressBar.setAttribute("aria-hidden", "true");

document.body.appendChild(progressBar);


// Handle scrolling
function updateScroll() {

    const scrollPosition = window.scrollY;
    const documentHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const progress = documentHeight > 0
        ? (scrollPosition / documentHeight) * 100
        : 0;

    progressBar.style.width = `${progress}%`;

    backToTop.classList.toggle(
        "show",
        scrollPosition > 400
    );

    let currentSection = "home";

    pageSections.forEach((section) => {
        if (scrollPosition >= section.offsetTop - 150) {
            currentSection = section.id;
        }
    });

    if (documentHeight > 0 &&
        scrollPosition >= documentHeight - 5) {
        currentSection = pageSections[
            pageSections.length - 1
        ].id;
    }

    navLinks.forEach((link) => {
        const active =
            link.getAttribute("href") === `#${currentSection}`;

        link.classList.toggle("active", active);

        if (active) {
            link.setAttribute("aria-current", "location");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}

window.addEventListener("scroll", updateScroll, {
    passive: true
});

window.addEventListener("resize", updateScroll);

updateScroll();


// Automatic copyright year
const footer = document.querySelector("footer p");

if (footer) {
    footer.textContent =
        `© ${new Date().getFullYear()} Tarigopula Manikanteswara Reddy. Built with HTML, CSS and JavaScript.`;
}
