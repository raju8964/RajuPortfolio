/* ==========================================
   Main Application Script
   ========================================== */

document.addEventListener("DOMContentLoaded", () => {
    // Load Modular Components
    loadHeader();
    loadExperience();
    loadProjects();
    loadCaseStudies();
    loadServices();
    loadAiMonetization();
    loadFooter();

    // Scroll Spy for Active Navigation Links
    const sections = document.querySelectorAll("section[id], div[id]");
    const navLinks = document.querySelectorAll(".nav-link");

    window.addEventListener("scroll", () => {
        let scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute("id");

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove("active");
                    if (link.getAttribute("href") === `#${sectionId}`) {
                        link.classList.add("active");
                    }
                });
            }
        });
    });

    console.log("Raju Portfolio Initialized Successfully - Senior Android Engineer");
});
