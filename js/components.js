/* ==========================================
   Reusable Components Generator
   ========================================== */

// Load Header Component
function loadHeader() {
    const headerContainer = document.getElementById("header");
    if (!headerContainer) return;

    headerContainer.innerHTML = `
        <header class="site-header">
            <div class="header-container">
                <a href="#home" class="logo">RAJU<span>.ANDROID</span></a>
                <nav class="nav-menu" id="navMenu">
                    <a href="#home" class="nav-link active">Home</a>
                    <a href="#about" class="nav-link">About</a>
                    <a href="#projects" class="nav-link">Projects</a>
                    <a href="#contact" class="nav-link">Contact</a>
                </nav>
                <button class="mobile-toggle" id="mobileToggle" aria-label="Toggle Navigation">
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>
        </header>
    `;

    // Initialize Mobile Menu Toggle logic after insertion
    const mobileToggle = document.getElementById("mobileToggle");
    const navMenu = document.getElementById("navMenu");

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener("click", () => {
            navMenu.classList.toggle("active");
            mobileToggle.classList.toggle("open");
        });

        // Close menu when clicking nav links
        navMenu.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navMenu.classList.remove("active");
                mobileToggle.classList.remove("open");
            });
        });
    }
}

// Load Footer Component
function loadFooter() {
    const footerContainer = document.getElementById("footer");
    if (!footerContainer) return;

    footerContainer.innerHTML = `
        <footer class="site-footer">
            <div class="footer-container">
                <div class="footer-logo">RAJU</div>
                <p class="footer-text">© ${new Date().getFullYear()} Raju. Senior Android Engineer. All rights reserved.</p>
                <ul class="footer-links">
                    <li><a href="#home" class="footer-link">Home</a></li>
                    <li><a href="#about" class="footer-link">About</a></li>
                    <li><a href="#projects" class="footer-link">Projects</a></li>
                    <li><a href="#contact" class="footer-link">Contact</a></li>
                </ul>
            </div>
        </footer>
    `;
}

// Load Project Cards Component
function loadProjects() {
    const projectsGrid = document.getElementById("projects-grid");
    if (!projectsGrid) return;

    const projects = [
        {
            title: "Mathez",
            status: "Launched",
            statusClass: "status-launched",
            description: "An interactive mathematical problem-solving application launched independently, featuring clean architecture and smooth user flows.",
            tags: ["Kotlin", "Jetpack Compose", "MVVM", "Clean Architecture"],
            linkText: "View Project",
            linkUrl: "#contact"
        },
        {
            title: "GPTsathi",
            status: "In Development",
            statusClass: "status-dev",
            description: "An advanced AI-powered assistant application integrating modern language model APIs, coroutines, and reactive flows for seamless chat interactions.",
            tags: ["Kotlin", "Coroutines & Flow", "REST APIs", "AI Integration"],
            linkText: "Learn More",
            linkUrl: "#contact"
        },
        {
            title: "PaperWrite",
            status: "Utility App",
            statusClass: "status-launched",
            description: "A digital note-taking and writing utility designed with high performance, offline storage, and responsive UI layout.",
            tags: ["Java / Kotlin", "Room Database", "UI Optimization", "MVVM"],
            linkText: "View Details",
            linkUrl: "#contact"
        },
        {
            title: "HP, Kodak & Photobooth Apps",
            status: "Enterprise",
            statusClass: "status-enterprise",
            description: "Production-grade enterprise Android applications developed for global brands (HP, Kodak, Photobooth). Focused on hardware integration, Bluetooth peripherals, IoT connectivity, and rigorous production debugging.",
            tags: ["Android SDK", "Bluetooth / IoT", "Hardware Interop", "Performance Tuning"],
            linkText: "Enterprise Experience",
            linkUrl: "#about"
        }
    ];

    projectsGrid.innerHTML = projects.map(p => `
        <div class="project-card">
            <div>
                <div class="project-header">
                    <h3 class="project-title">${p.title}</h3>
                    <span class="project-status ${p.statusClass}">${p.status}</span>
                </div>
                <p class="project-desc">${p.description}</p>
                <div class="project-tags">
                    ${p.tags.map(tag => `<span class="project-tag">${tag}</span>`).join('')}
                </div>
            </div>
            <div class="project-footer">
                <a href="${p.linkUrl}" class="project-link">${p.linkText} →</a>
            </div>
        </div>
    `).join('');
}
