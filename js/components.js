/* ==========================================
   Reusable Components Generator & Dynamic Renderers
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
                    <a href="#experience" class="nav-link">Experience</a>
                    <a href="#projects" class="nav-link">Projects</a>
                    <a href="#case-studies" class="nav-link">Case Studies</a>
                    <a href="#services" class="nav-link">Services</a>
                    <a href="#contact" class="nav-link">Contact</a>
                </nav>
                <div class="header-actions-desktop">
                    <a href="https://github.com/raju8964" target="_blank" class="header-social-btn" aria-label="GitHub">GitHub</a>
                    <a href="#contact" class="btn-primary" style="padding: 8px 16px; font-size: 0.85rem;">Hire Me</a>
                </div>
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
                <div class="footer-logo">RAJU<span>.ANDROID</span></div>
                <p class="footer-text">© ${new Date().getFullYear()} Raju. Senior Android Engineer (6+ Years). Specializing in Kotlin, Jetpack Compose, Clean Architecture & IoT.</p>
                <ul class="footer-links">
                    <li><a href="#home" class="footer-link">Home</a></li>
                    <li><a href="#about" class="footer-link">About</a></li>
                    <li><a href="#experience" class="footer-link">Experience</a></li>
                    <li><a href="#projects" class="footer-link">Projects</a></li>
                    <li><a href="#case-studies" class="footer-link">Case Studies</a></li>
                    <li><a href="https://github.com/raju8964" target="_blank" class="footer-link">GitHub</a></li>
                    <li><a href="#contact" class="footer-link">Contact</a></li>
                </ul>
            </div>
        </footer>
    `;
}

// Load Experience Timeline Component
function loadExperience() {
    const container = document.getElementById("experience-container");
    if (!container) return;

    const experiences = [
        {
            role: "Senior Android Engineer",
            company: "Enterprise Mobile Solutions (HP, Kodak & Photobooth Projects)",
            date: "2021 — Present",
            description: "Leading development, architectural modernization, and hardware integration for mission-critical enterprise applications deployed across global devices.",
            responsibilities: [
                "Architected and maintained robust Android applications for HP, Kodak, and Photobooth systems, ensuring sub-second response times and 99.9% crash-free stability.",
                "Engineered reliable Bluetooth LE and Classic communication layers for peripheral hardware device discovery, pairing, and real-time command dispatch.",
                "Investigated complex production issues, tracing deep root causes in native bindings, memory leaks, and overlapping protocol queues.",
                "Mentored junior engineers, established Clean Architecture and MVVM standards, and optimized performance profiles across diverse form factors."
            ],
            tags: ["Kotlin", "Jetpack Compose", "MVVM", "Clean Architecture", "Bluetooth LE/Classic", "IoT", "Coroutines & Flow"]
        },
        {
            role: "Android Developer",
            company: "Mobile Software & Product Engineering",
            date: "2018 — 2021",
            description: "Designed, developed, and published scalable Android applications with custom UI flows, local databases, and RESTful API integrations.",
            responsibilities: [
                "Developed end-to-end features using Kotlin and Java adhering to material design guidelines and lifecycle best practices.",
                "Integrated Firebase services (Auth, Firestore, Cloud Messaging) and robust RESTful backends.",
                "Implemented local caching with Room database and optimized UI layouts for seamless responsiveness across mobile and tablet screens.",
                "Conducted rigorous unit testing, debugging, and performance profiling to eliminate jank and reduce APK footprint."
            ],
            tags: ["Kotlin", "Java", "Android SDK", "Room Database", "Firebase", "REST APIs", "Hilt/Dagger"]
        }
    ];

    container.innerHTML = `
        <div class="experience-timeline">
            ${experiences.map(exp => `
                <div class="timeline-item">
                    <div class="timeline-dot"></div>
                    <div class="timeline-content">
                        <div class="timeline-header">
                            <div>
                                <h3 class="timeline-role">${exp.role}</h3>
                                <div class="timeline-company">${exp.company}</div>
                            </div>
                            <span class="timeline-date">${exp.date}</span>
                        </div>
                        <p class="timeline-desc">${exp.description}</p>
                        <ul class="timeline-responsibilities">
                            ${exp.responsibilities.map(r => `<li>${r}</li>`).join('')}
                        </ul>
                        <div class="timeline-tags">
                            ${exp.tags.map(t => `<span class="timeline-tag">${t}</span>`).join('')}
                        </div>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

// Load Project Cards Component
function loadProjects() {
    const projectsGrid = document.getElementById("projects-grid");
    if (!projectsGrid) return;

    const projects = [
        {
            title: "Streamify",
            status: "Launched • Play Store",
            statusClass: "status-launched",
            description: "A media streaming and playback application launched on the Google Play Store, featuring smooth UI navigation, media handling, and responsive state management.",
            tags: ["Kotlin", "Jetpack Compose", "Media Player", "Google Play"],
            linkText: "View on Google Play",
            linkUrl: "https://play.google.com/store/apps/details?id=com.streamefy&hl=en_IN"
        },
        {
            title: "Puzzle World (Mathez)",
            status: "Launched • Play Store",
            statusClass: "status-launched",
            description: "An interactive puzzle and mathematical problem-solving game launched on the Google Play Store, built with Clean Architecture, Jetpack Compose, and smooth state handling.",
            tags: ["Kotlin", "Jetpack Compose", "Clean Architecture", "Google Play"],
            linkText: "View on Google Play",
            linkUrl: "https://play.google.com/store/apps/details?id=com.mathez&hl=en_IN"
        },
        {
            title: "HP Sprocket",
            status: "Enterprise • Play Store",
            statusClass: "status-launched",
            description: "Official HP Sprocket mobile application for instant photo printing, Bluetooth hardware connectivity, peripheral device pairing, and custom photo editing workflows.",
            tags: ["Android SDK", "Bluetooth LE", "Hardware Integration", "HP Enterprise"],
            linkText: "View on Google Play",
            linkUrl: "https://play.google.com/store/apps/details?id=com.hp.impulse.sprocket&hl=en_IN"
        },
        {
            title: "MyTalent Hunt",
            status: "Launched • Play Store",
            statusClass: "status-launched",
            description: "A talent discovery and showcase platform successfully published on the Google Play Store, built with robust Android architecture, responsive UI, and seamless user flows.",
            tags: ["Kotlin", "Jetpack Compose", "MVVM", "Google Play"],
            linkText: "View on Google Play",
            linkUrl: "https://play.google.com/store/apps/details?id=app.mytalenthunt.com&hl=en_IN"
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
                <a href="${p.linkUrl}" target="_blank" class="project-link">${p.linkText} →</a>
            </div>
        </div>
    `).join('');
}

// Load Engineering Case Studies Component
function loadCaseStudies() {
    const container = document.getElementById("case-studies-container");
    if (!container) return;

    const caseStudies = [
        {
            title: "1. Printer Switching & Stale Reference Resolution",
            badge: "Enterprise Architecture & Memory Management",
            problem: "Users switching between multiple Bluetooth printers in rapid succession experienced intermittent print failures, command routing to stale hardware sockets, and memory leaks.",
            investigation: "Traced Bluetooth connection lifecycles across view models and background services. Heap dumps revealed lingering references to old BluetoothSocket and peripheral GATT client instances that were never explicitly disconnected or cleared.",
            rootCause: "Lack of centralized connection state management; previous socket instances remained active in memory and retained active output stream references even after UI navigation away from the printer setup screen.",
            solution: "Designed a Singleton Bluetooth Manager wrapping a Coroutine-scoped state machine. Implemented strict resource cleanup lifecycle hooks (close() on BluetoothSocket, unregisterReceiver for discovery) and atomic state resetting before establishing new peripheral handshakes.",
            result: "Eliminated 100% of stale socket routing errors, reduced memory footprint by 35% during multi-printer sessions, and achieved rock-solid connection reliability."
        },
        {
            title: "2. Firmware Update Protocol Overlap Prevention",
            badge: "Concurrency & Hardware Protocols",
            problem: "During over-the-air (OTA) firmware updates on IoT peripherals, concurrent status polling and command packets clashed with flashing data blocks, leading to dropped frames and bricked update states.",
            investigation: "Analyzed packet logs and coroutine dispatcher traces. Discovered race conditions where periodic background status queries were dispatched on Dispatchers.IO simultaneously with heavy chunked binary write streams.",
            rootCause: "Unsynchronized execution queues between background monitoring workers and active firmware transfer coroutines sharing the same Bluetooth GATT characteristic channel without mutual exclusion.",
            solution: "Introduced a coroutine Mutex-backed serial command dispatcher (Channel and Actor pattern) with priority queueing. Suspended all non-critical heartbeat polls and status queries automatically during active firmware transmission phases.",
            result: "Flawless OTA firmware updates with zero protocol collisions, successfully deployed across thousands of production enterprise devices."
        },
        {
            title: "3. Parallelized Bluetooth Discovery & Resource Release",
            badge: "Performance Optimization & UI Responsiveness",
            problem: "Initial Bluetooth peripheral discovery scan took up to 12 seconds, freezing UI thread responsiveness and causing ANRs on lower-end tablet hardware.",
            investigation: "Profiled CPU and thread activity using Android Studio Profiler. Discovered synchronous BluetoothAdapter.startDiscovery() calls blocking the main thread alongside exhaustive, unindexed service UUID matching loops.",
            rootCause: "Heavy blocking discovery routines executed on main-thread callbacks, combined with redundant object allocations during continuous broadcast receiver iterations.",
            solution: "Migrated discovery to dedicated background coroutine dispatchers using Flow-based reactive scanning filters. Implemented intelligent caching of known paired devices and early cancellation of active discovery scans upon first successful match.",
            result: "Reduced discovery time from 12 seconds to under 2.5 seconds, completely eliminated UI jank/ANRs, and improved battery efficiency during scanning."
        }
    ];

    container.innerHTML = `
        <div class="case-studies-grid">
            ${caseStudies.map(cs => `
                <div class="case-study-card">
                    <div class="case-study-header">
                        <h3 class="case-study-title">${cs.title}</h3>
                        <span class="case-study-badge">${cs.badge}</span>
                    </div>
                    <div class="case-steps">
                        <div class="case-step">
                            <h4>🔍 Problem</h4>
                            <p>${cs.problem}</p>
                        </div>
                        <div class="case-step">
                            <h4>🔬 Investigation</h4>
                            <p>${cs.investigation}</p>
                        </div>
                        <div class="case-step">
                            <h4>⚙️ Root Cause</h4>
                            <p>${cs.rootCause}</p>
                        </div>
                        <div class="case-step">
                            <h4>💡 Solution</h4>
                            <p>${cs.solution}</p>
                        </div>
                    </div>
                    <div class="case-step case-step-result" style="margin-top: 1.5rem;">
                        <h4>🚀 Result & Impact</h4>
                        <p>${cs.result}</p>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

// Load Freelance Services Component
function loadServices() {
    const container = document.getElementById("services-container");
    if (!container) return;

    const services = [
        {
            icon: "📱",
            title: "Custom Android App Development",
            description: "End-to-end development of high-performance native Android apps using Kotlin, Jetpack Compose, and Clean Architecture.",
            features: ["Modern UI with Jetpack Compose", "MVVM & Clean Architecture", "Robust offline-first data persistence", "REST API & GraphQL integration"]
        },
        {
            icon: "⚡",
            title: "Performance & Bug Fixing",
            description: "Deep diagnostic audits to resolve memory leaks, UI jank, ANRs, and crashes in existing Android codebases.",
            features: ["Profiler & LeakCanary analysis", "ANR & crash stack trace resolution", "Memory footprint reduction", "Startup time optimization"]
        },
        {
            icon: "🔌",
            title: "Bluetooth & IoT Integration",
            description: "Specialized hardware integration connecting Android apps to external BLE/Classic peripherals, printers, and IoT devices.",
            features: ["Custom GATT server/client setup", "Firmware update (OTA) integration", "Peripheral discovery optimization", "Stable connection recovery logic"]
        }
    ];

    container.innerHTML = `
        <div class="services-grid">
            ${services.map(s => `
                <div class="service-card">
                    <div>
                        <div class="service-icon">${s.icon}</div>
                        <h3 class="service-title">${s.title}</h3>
                        <p class="service-desc">${s.description}</p>
                        <ul class="service-features">
                            ${s.features.map(f => `<li>${f}</li>`).join('')}
                        </ul>
                    </div>
                    <a href="#contact" class="btn-secondary" style="width: 100%; text-align: center; margin-top: 1rem;">Inquire Now</a>
                </div>
            `).join('')}
        </div>
    `;
}

// Load AI, MCP & Monetization Component
function loadAiMonetization() {
    const container = document.getElementById("aimonetization-container");
    if (!container) return;

    container.innerHTML = `
        <div class="dual-grid">
            <div class="info-card">
                <h3>🤖 AI & Model Context Protocol (MCP)</h3>
                <p>
                    Leveraging advanced AI-assisted development workflows and custom Model Context Protocol (MCP) integrations to accelerate architectural design, automate boilerplate code generation, and perform rigorous static analysis.
                </p>
                <p>
                    Experienced in integrating large language models (LLMs) and local AI capabilities into mobile applications, ensuring secure prompt handling, efficient token management, and responsive asynchronous UX.
                </p>
                <div class="project-tags" style="margin-top: 1rem;">
                    <span class="project-tag">AI Prompt Engineering</span>
                    <span class="project-tag">MCP Workflows</span>
                    <span class="project-tag">LLM API Integration</span>
                    <span class="project-tag">Asynchronous Streams</span>
                </div>
            </div>
            <div class="info-card">
                <h3>🚀 Monetization & Google Play Publishing</h3>
                <p>
                    Proven expertise in preparing, testing, and successfully publishing production-grade applications on the Google Play Console.
                </p>
                <p>
                    Skilled in setting up ProGuard/R8 code obfuscation, App Bundle (AAB) optimization, Firebase Crashlytics telemetry, in-app purchases, and compliance with Google Play Store policies and privacy standards.
                </p>
                <div class="project-tags" style="margin-top: 1rem;">
                    <span class="project-tag">Google Play Console</span>
                    <span class="project-tag">R8 / ProGuard</span>
                    <span class="project-tag">Firebase Crashlytics</span>
                    <span class="project-tag">AAB Optimization</span>
                </div>
            </div>
        </div>
    `;
}
