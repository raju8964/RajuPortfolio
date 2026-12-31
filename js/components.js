/* ==========================================
   Reusable Components Generator & Dynamic Renderers
   ========================================== */

// Helper to resolve links whether on index.html or services.html
function getLinkPrefix() {
    const path = window.location.pathname;
    return path.endsWith("services.html") ? "index.html" : "";
}

// Load Header Component
function loadHeader() {
    const headerContainer = document.getElementById("header");
    if (!headerContainer) return;

    const prefix = getLinkPrefix();

    headerContainer.innerHTML = `
        <header class="site-header">
            <div class="header-container">
                <a href="${prefix}#home" class="logo">RAJU<span>.ANDROID</span></a>
                <nav class="nav-menu" id="navMenu">
                    <a href="${prefix}#home" class="nav-link">Home</a>
                    <a href="${prefix}#about" class="nav-link">About</a>
                    <a href="${prefix}#experience" class="nav-link">Experience</a>
                    <a href="${prefix}#projects" class="nav-link">Projects</a>
                    <a href="${prefix}#case-studies" class="nav-link">Case Studies</a>
                    <a href="services.html" class="nav-link">Services</a>
                    <a href="${prefix}#contact" class="nav-link">Contact</a>
                </nav>
                <div class="header-actions-desktop">
                    <a href="https://github.com/raju8964" target="_blank" class="header-social-btn" aria-label="GitHub">GitHub</a>
                    <a href="https://drive.google.com/file/d/1r5TA0wpN_i-4z2NoOBwceH4_F2Qdtjz-/view?usp=sharing" target="_blank" class="header-social-btn" title="View Resume">📄 Resume</a>
                    <a href="${prefix}#contact" class="btn-primary" style="padding: 8px 16px; font-size: 0.85rem;">Contact Me</a>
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

    const prefix = getLinkPrefix();

    footerContainer.innerHTML = `
        <footer class="site-footer">
            <div class="footer-container">
                <div class="footer-logo">RAJU<span>.ANDROID</span></div>
                <p class="footer-text">© ${new Date().getFullYear()} Raju Manjhi. Senior Android Engineer (6+ Years), Chandigarh, India. Strong in Kotlin, Java, hardware integration, debugging and root cause analysis.</p>
                <ul class="footer-links">
                    <li><a href="${prefix}#home" class="footer-link">Home</a></li>
                    <li><a href="${prefix}#about" class="footer-link">About</a></li>
                    <li><a href="${prefix}#experience" class="footer-link">Experience</a></li>
                    <li><a href="${prefix}#projects" class="footer-link">Projects</a></li>
                    <li><a href="${prefix}#case-studies" class="footer-link">Case Studies</a></li>
                    <li><a href="services.html" class="footer-link">Services & FAQ</a></li>
                    <li><a href="https://github.com/raju8964" target="_blank" class="footer-link">GitHub</a></li>
                    <li><a href="${prefix}#contact" class="footer-link">Contact</a></li>
                </ul>
            </div>
        </footer>
    `;
}

// Load Experience Timeline Component (Exact CV Match)
function loadExperience() {
    const container = document.getElementById("experience-container");
    if (!container) return;

    const experiences = [
        {
            role: "Android Developer",
            company: "CAPlus Tech Pvt. Ltd.",
            date: "Jul 2025 – Dec 2026",
            description: "HP Sprocket & Kodak Step Print",
            responsibilities: [
                "Added text and colour editing, collage and pre-cut image printing.",
                "Integrated new printer models, Bluetooth printing workflows and error handling.",
                "Fixed printer-switching crashes caused by improper cleanup of old printer instances.",
                "Fixed firmware update failures caused by overlapping printer protocols.",
                "Improved printer discovery and background pairing with multithreading."
            ],
            tags: ["Kotlin", "Java", "Android SDK", "Bluetooth LE", "Hardware Integration", "Coroutines & Flow", "Multithreading"]
        },
        {
            role: "Mobile App Developer",
            company: "CS Soft Solutions",
            date: "Nov 2023 – Apr 2025",
            description: "",
            responsibilities: [
                "Worked on Streamefy for Android TV and Firestick.",
                "OTT apps: video streaming, REST APIs, Firebase real-time sync.",
                "Mentored 6 junior developers and did code reviews.",
                "Worked on CI/CD, debugging and performance."
            ],
            tags: ["Kotlin", "Java", "Android SDK", "Android TV", "Firestick", "OTT / Video Streaming", "Firebase", "REST APIs", "CI/CD", "Mentorship"]
        },
        {
            role: "Android Application Developer",
            company: "33 Infotech",
            date: "Jan 2020 – Nov 2023",
            description: "",
            responsibilities: [
                "Kotlin and Java apps, Firebase, API integration, testing, Play Store release."
            ],
            tags: ["Kotlin", "Java", "Android SDK", "Firebase", "REST APIs", "Unit Testing", "Play Store Release"]
        },
        {
            role: "Internship",
            company: "Clue Corporation",
            date: "Aug 2018 – Apr 2019",
            description: "",
            responsibilities: [
                "Contributed to an online voting system project."
            ],
            tags: ["Android", "Internship", "Voting System"]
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
                        ${exp.description ? `<p class="timeline-desc">${exp.description}</p>` : ''}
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

// Load Project Cards Component (Exact CV Match)
function loadProjects() {
    const projectsGrid = document.getElementById("projects-grid");
    if (!projectsGrid) return;

    const projects = [
        {
            title: "HP Sprocket & Kodak Step Print",
            category: "Professional Work",
            date: "2025 – 2026",
            status: "Production App",
            statusClass: "status-enterprise",
            description: "Printer application covering Print flow, Hardware communication flow, and Firmware updates flow.",
            highlights: [
                "<strong>Print flow:</strong> Added text and colour editing, collage and pre-cut image printing",
                "<strong>Hardware communication flow:</strong> Integrated new printer models, Bluetooth printing workflows and error handling. Improved printer discovery and background pairing with multithreading",
                "<strong>Firmware updates flow:</strong> Fixed firmware update failures caused by overlapping printer protocols"
            ],
            tags: ["Android SDK", "Bluetooth LE", "Hardware Integration", "Coroutines & Flow"],
            linkText: "View on Google Play",
            linkUrl: "https://play.google.com/store/apps/details?id=com.hp.impulse.sprocket&hl=en_IN"
        },
        {
            title: "Streamefy (Mobile, Android TV & Firestick)",
            category: "Professional Work • OTT App",
            date: "Dec 2024 – Feb 2025",
            status: "Launched • Play Store",
            statusClass: "status-launched",
            description: "OTT app with adaptive video quality, resume playback, API and Firebase sync.",
            highlights: [
                "Worked on the Android TV and Firestick version of the app."
            ],
            tags: ["Kotlin", "Android SDK", "Android TV", "Firestick", "OTT / Video Streaming", "REST APIs", "Firebase"],
            linkText: "View on Google Play",
            linkUrl: "https://play.google.com/store/apps/details?id=com.streamefy&hl=en_IN"
        },
        {
            title: "My Talent Hunt",
            category: "Professional Work • Social App",
            date: "May 2020 – Jun 2022",
            status: "Launched • Play Store",
            statusClass: "status-launched",
            description: "Social platform where users join contests by uploading videos.",
            highlights: null,
            tags: ["Kotlin", "Java", "Android SDK", "Firebase", "REST APIs"],
            linkText: "View on Google Play",
            linkUrl: "https://play.google.com/store/apps/details?id=app.mytalenthunt.com&hl=en_IN"
        },
        {
            title: "Yarru: Math & Puzzle Games",
            category: "Independent Project • Live Play Store Game",
            status: "Launched • Play Store",
            statusClass: "status-launched",
            isFeatured: true,
            description: "My own live Play Store game with AdMob and In-App Purchase.",
            highlights: [
                "<strong>Monetization:</strong> Integrated AdMob and In-App Purchase (IAP)",
                "<strong>Product Execution:</strong> Own live Play Store game release"
            ],
            tags: ["Kotlin", "Jetpack Compose", "AdMob", "In-App Purchase", "Google Play"],
            linkText: "View on Google Play",
            linkUrl: "https://play.google.com/store/apps/details?id=com.mathez&hl=en_IN"
        }
    ];

    projectsGrid.innerHTML = projects.map(p => `
        <div class="project-card ${p.isFeatured ? 'project-card-featured' : ''}">
            <div>
                <div class="project-header">
                    <div>
                        <span style="font-size: 0.75rem; color: var(--accent-blue); font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; display: block; margin-bottom: 4px;">${p.category} ${p.date ? '• ' + p.date : ''}</span>
                        <h3 class="project-title">${p.title}</h3>
                    </div>
                    <span class="project-status ${p.statusClass}">${p.status}</span>
                </div>
                <p class="project-desc">${p.description}</p>
                ${p.highlights ? `
                    <ul class="project-highlights">
                        ${p.highlights.map(h => `<li>⚡ ${h}</li>`).join('')}
                    </ul>
                ` : ''}
                ${p.isFeatured ? `
                    <!-- Live Yarru Showcase Banner Image -->
                    <div class="yarru-media-container">
                        <img src="./assets/yarru-banner.webp" alt="Yarru: Math &amp; Puzzle Games Feature Banner" class="yarru-banner-img" onerror="this.style.display='none';" />
                    </div>
                ` : ''}
                <div class="project-tags">
                    ${p.tags.map(tag => `<span class="project-tag">${tag}</span>`).join('')}
                </div>
            </div>
            ${p.linkUrl ? `
                <div class="project-footer">
                    <a href="${p.linkUrl}" target="_blank" class="project-link">${p.linkText} →</a>
                </div>
            ` : ''}
        </div>
    `).join('');
}

// Load Engineering Case Studies Component (Strict CV Match)
function loadCaseStudies() {
    const container = document.getElementById("case-studies-container");
    if (!container) return;

    const caseStudies = [
        {
            title: "1. Multi-Printer Lifecycle Management (HP Sprocket & Kodak Step Print)",
            badge: "Printer Cleanup & Lifecycle",
            impactSummary: "Resolved the printer-switching crashes.",
            problem: "Fixed printer-switching crashes caused by improper cleanup of old printer instances.",
            investigation: "Traced Bluetooth connection lifecycles across background services to find lingering references to old printer instances.",
            rootCause: "Improper cleanup of old printer instances when switching printers.",
            solution: "Implemented explicit resource cleanup lifecycle hooks (closing sockets, unregistering receivers) and atomic connection state resetting before establishing new printer handshakes.",
            result: "Resolved the printer-switching crashes."
        },
        {
            title: "2. Firmware Update Protocol Overlap Prevention",
            badge: "Firmware Protocol Sync",
            impactSummary: "Fixed firmware update failures caused by overlapping printer protocols.",
            problem: "Fixed firmware update failures caused by overlapping printer protocols.",
            investigation: "Analyzed hardware logs during over-the-air firmware transfers.",
            rootCause: "Overlapping printer protocols sharing the hardware communication channel.",
            solution: "Introduced synchronized execution queues suspending background status polling during active firmware transmission.",
            result: "Fixed firmware update failures caused by overlapping printer protocols."
        },
        {
            title: "3. Printer Discovery & Background Pairing",
            badge: "Multithreaded Pairing",
            impactSummary: "Improved printer discovery and background pairing with multithreading.",
            problem: "Printer discovery and background pairing required performance optimization.",
            investigation: "Profiled device scanning and thread scheduling during discovery routines.",
            rootCause: "Synchronous discovery execution on main thread callbacks.",
            solution: "Migrated discovery and pairing routines to dedicated background coroutine dispatchers using multithreading.",
            result: "Improved printer discovery and background pairing with multithreading."
        }
    ];

    container.innerHTML = `
        <div class="case-studies-accordion-list">
            ${caseStudies.map((cs, idx) => `
                <details class="case-accordion-item" ${idx === 0 ? 'open' : ''}>
                    <summary class="case-accordion-summary">
                        <div class="case-summary-content">
                            <div class="case-summary-title-row">
                                <h3 class="case-study-title">${cs.title}</h3>
                                <span class="case-study-badge">${cs.badge}</span>
                            </div>
                            <div class="case-impact-line">
                                <span class="case-impact-icon">🚀 Impact:</span> ${cs.impactSummary}
                            </div>
                        </div>
                        <span class="case-accordion-icon">▼</span>
                    </summary>
                    <div class="case-study-body">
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
                        <div class="case-step case-step-result" style="margin-top: 1.25rem;">
                            <h4>🚀 Result & Impact Details</h4>
                            <p>${cs.result}</p>
                        </div>
                    </div>
                </details>
            `).join('')}
        </div>
    `;
}

// Load Freelance Services & Consulting Component
function loadServices() {
    const container = document.getElementById("services-container");
    if (!container) return;

    const fixedScopeSprints = [
        {
            icon: "🔌",
            title: "BLE / IoT & Hardware Audit",
            tag: "Scope-based / 3-5 days",
            description: "Code review covering printer & BLE pairing stability, firmware lifecycle management, and log review for connected hardware.",
            features: [
                "Bluetooth pairing & reconnection logic audit",
                "Firmware lifecycle & OTA update review",
                "Bluetooth packet & Logcat diagnostic analysis",
                "PR review & architecture recommendations"
            ]
        },
        {
            icon: "📺",
            title: "Android TV & Firestick Apps",
            tag: "Fixed-scope / 3-7 days",
            description: "Feature work and bug fixes for Android TV and Firestick apps.",
            features: [
                "Android TV & Firestick feature development",
                "Remote focus & D-pad navigation fixes",
                "Video playback & streaming performance",
                "Production bug fixes & UI optimization"
            ]
        },
        {
            icon: "🚨",
            title: "Play Store Rescue & Release Fix",
            tag: "Fixed-scope / 3-7 days",
            description: "Triage and remediation for release-blocking crashes, Play Console policy rejections, and Google Play Billing updates.",
            features: [
                "ANR & production crash stack trace triage",
                "Google Play Billing integration & setup",
                "Policy compliance & rejection remediation",
                "Release build sanity check & production setup"
            ]
        },
        {
            icon: "💰",
            title: "AdMob & IAP Monetization Sprint",
            tag: "Fixed-scope / 3-5 days",
            description: "Monetization auditing and implementation cleanup for AdMob ads, in-app purchases, and entitlement verification.",
            features: [
                "AdMob placement & ad integration cleanup",
                "In-App Purchase (IAP) billing verification & error handling",
                "Monetization QA checklist & entitlement validation",
                "Ad loading state & user experience optimization"
            ]
        }
    ];

    const coreServices = [
        {
            icon: "📱",
            title: "Custom Android App Development",
            description: "End-to-end development of high-performance native Android apps using Kotlin, Jetpack Compose, and Clean Architecture.",
            features: [
                "Modern UI with Jetpack Compose",
                "MVVM & Clean Architecture",
                "Data persistence with Room / SQLite",
                "REST API integration"
            ]
        },
        {
            icon: "⚡",
            title: "Performance & Bug Fixing",
            description: "Deep diagnostic audits to resolve memory leaks, UI jank, ANRs, and crashes in existing Android codebases.",
            features: [
                "Profiler & diagnostic analysis",
                "ANR & crash stack trace resolution",
                "Memory footprint reduction",
                "Startup time optimization"
            ]
        },
        {
            icon: "🤝",
            title: "White-Label & Async Engineering",
            description: "Seamless white-label integration for agencies and hardware teams requiring senior Android expertise on demand.",
            features: [
                "Async PR reviews & clean code delivery",
                "Comprehensive technical documentation & video demos",
                "Strict NDA & IP ownership compliance",
                "Direct Slack / GitHub issue collaboration"
            ]
        }
    ];

    container.innerHTML = `
        <!-- Fixed-Scope Consulting Sprints Sub-Section -->
        <div style="margin-bottom: 3.5rem;">
            <div style="margin-bottom: 2rem;">
                <h3 style="font-size: 1.4rem; font-weight: 700; color: var(--text-primary); margin-bottom: 0.5rem; display: flex; align-items: center; gap: 10px;">
                    ⚡ Fixed-Scope Consulting Sprints
                </h3>
                <p style="color: var(--text-secondary); font-size: 0.95rem; max-width: 800px; line-height: 1.6;">
                    Targeted engineering sprints delivered asynchronously. Ideal for urgent fixes, audits, and release blockers.
                </p>
            </div>
            <div class="services-grid">
                ${fixedScopeSprints.map(s => `
                    <div class="service-card">
                        <div>
                            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1.25rem; gap: 10px; flex-wrap: wrap;">
                                <div class="service-icon">${s.icon}</div>
                                <span class="sprint-tag">${s.tag}</span>
                            </div>
                            <h3 class="service-title">${s.title}</h3>
                            <p class="service-desc">${s.description}</p>
                            <ul class="service-features">
                                ${s.features.map(f => `<li>${f}</li>`).join('')}
                            </ul>
                        </div>
                        <a href="#intake" class="btn-secondary" style="width: 100%; text-align: center; margin-top: 1rem;">Book Sprint</a>
                    </div>
                `).join('')}
            </div>
        </div>

        <!-- Core Services Sub-Section -->
        <div>
            <div style="margin-bottom: 2rem;">
                <h3 style="font-size: 1.4rem; font-weight: 700; color: var(--text-primary); margin-bottom: 0.5rem; display: flex; align-items: center; gap: 10px;">
                    🛠️ White-Label & Core Capabilities
                </h3>
                <p style="color: var(--text-secondary); font-size: 0.95rem; max-width: 800px; line-height: 1.6;">
                    End-to-end Android engineering support for long-term engagements, feature development, and team augmentation.
                </p>
            </div>
            <div class="services-grid">
                ${coreServices.map(s => `
                    <div class="service-card">
                        <div>
                            <div class="service-icon">${s.icon}</div>
                            <h3 class="service-title">${s.title}</h3>
                            <p class="service-desc">${s.description}</p>
                            <ul class="service-features">
                                ${s.features.map(f => `<li>${f}</li>`).join('')}
                            </ul>
                        </div>
                        <a href="#intake" class="btn-secondary" style="width: 100%; text-align: center; margin-top: 1rem;">Inquire Now</a>
                    </div>
                `).join('')}
            </div>
        </div>

        <!-- Consulting Disclaimer Note -->
        <div class="consulting-disclaimer">
            <span style="font-size: 1rem;">🔒</span>
            <div>
                <strong>Notice on NDA & Enterprise References:</strong> Enterprise and brand references reflect prior engineering experience. Active freelance and consulting engagements strictly follow NDA and code/IP ownership boundaries.
            </div>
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
                <h3>🤖 AI & MCP Tools</h3>
                <p>
                    Using Cursor, OpenAI Codex, and Model Context Protocol (MCP) integrations to accelerate development, code review, and static analysis.
                </p>
                <div class="project-tags" style="margin-top: 1rem;">
                    <span class="project-tag">Cursor</span>
                    <span class="project-tag">OpenAI Codex</span>
                    <span class="project-tag">MCP</span>
                </div>
            </div>
            <div class="info-card">
                <h3>🚀 Google Play Publishing & Monetization</h3>
                <p>
                    Building, publishing, and monetizing applications on the Google Play Store using AdMob, In-App Purchase (IAP), and Play Console release workflows.
                </p>
                <div class="project-tags" style="margin-top: 1rem;">
                    <span class="project-tag">Google Play Console</span>
                    <span class="project-tag">AdMob</span>
                    <span class="project-tag">In-App Purchase</span>
                    <span class="project-tag">Play Store Release</span>
                </div>
            </div>
        </div>
    `;
}

// Load FAQ Component
function loadFaq() {
    const container = document.getElementById("faq-container");
    if (!container) return;

    const faqs = [
        {
            q: "How does the async-first workflow work, and are live calls available?",
            a: "Project scoping begins asynchronously via written specs, logcat diagnostics, or quick video walkthroughs for fast triage and turnaround. Once scope and technical requirements are aligned, live kickoff or sync calls are available as needed throughout the engagement."
        },
        {
            q: "Do you support freelance consulting and NDA agreements?",
            a: "Yes. All freelance engineering and overflow work strictly respects non-disclosure agreements (NDAs) and intellectual property (IP) boundaries. Code, commit history, and documentation are delivered cleanly under your team's governance."
        },
        {
            q: "Can you handle monetization and Play Store releases?",
            a: "Yes. Technical experience includes AdMob ad integration, Google Play Billing (In-App Purchase), and Play Console release management."
        },
        {
            q: "What access or materials are required to start a Play Store Rescue or Hardware Audit?",
            a: "For Play Store Rescue, access to Play Console user roles, crash stack traces (Crashlytics/ANR logs), or repository access is requested. For BLE/Hardware Audits, sample Logcat traces, GATT specs, or sample hardware units allow for immediate diagnostic reviews."
        },
        {
            q: "What are the typical sprint timelines and engagement formats?",
            a: "Fixed-scope engineering sprints typically run between 3 to 7 days for targeted audits, crash triage, policy fixes, or billing updates. Retainer engagements are also available for multi-week feature builds."
        }
    ];

    container.innerHTML = `
        <div class="faq-grid">
            ${faqs.map(faq => `
                <details class="faq-item">
                    <summary class="faq-question">
                        <span>${faq.q}</span>
                        <span class="faq-icon">▼</span>
                    </summary>
                    <div class="faq-answer">
                        ${faq.a}
                    </div>
                </details>
            `).join('')}
        </div>
    `;
}
