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
                    <a href="#faq" class="nav-link">FAQ</a>
                    <a href="#contact" class="nav-link">Contact</a>
                </nav>
                <div class="header-actions-desktop">
                    <a href="https://github.com/raju8964" target="_blank" class="header-social-btn" aria-label="GitHub">GitHub</a>
                    <a href="https://drive.google.com/file/d/1r5TA0wpN_i-4z2NoOBwceH4_F2Qdtjz-/view?usp=sharing" target="_blank" class="header-social-btn" title="View Resume">📄 Resume</a>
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
                <p class="footer-text">© ${new Date().getFullYear()} Raju Manjhi. Senior Android Engineer (6+ Years). Specializing in Kotlin, Jetpack Compose, Clean Architecture & IoT Hardware Integration.</p>
                <ul class="footer-links">
                    <li><a href="#home" class="footer-link">Home</a></li>
                    <li><a href="#about" class="footer-link">About</a></li>
                    <li><a href="#experience" class="footer-link">Experience</a></li>
                    <li><a href="#projects" class="footer-link">Projects</a></li>
                    <li><a href="#case-studies" class="footer-link">Case Studies</a></li>
                    <li><a href="#faq" class="footer-link">FAQ</a></li>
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
            company: "Enterprise Mobile Solutions (HP Sprocket, Kodak & Photobooth Projects)",
            date: "2021 — Present",
            description: "Contributing to architectural design, complex hardware integration, root-cause debugging, and performance optimization for mission-critical enterprise applications.",
            responsibilities: [
                "Contributed to production applications including HP Sprocket, Kodak, and Photobooth systems, ensuring high performance, low latency, and robust hardware reliability.",
                "Multi-printer lifecycle management: Investigated and fixed printer switching crashes caused by improper cleanup and lingering references of previous printer instances.",
                "Firmware update reliability: Investigated and resolved critical issues involving overlapping printer communication protocols during OTA firmware transfers.",
                "Printer discovery optimization: Improved Bluetooth printer discovery and background pairing by optimizing concurrent searches and thread/resource management.",
                "Mentored engineering peers, established robust MVVM and Clean Architecture patterns, and conducted profiling to eliminate ANRs and memory leaks."
            ],
            tags: ["Kotlin", "Jetpack Compose", "MVVM", "Clean Architecture", "Bluetooth LE / Classic", "IoT", "Coroutines & Flow"]
        },
        {
            role: "Android Developer",
            company: "Mobile Software & Product Engineering (Streamify & MyTalent Hunt)",
            date: "2018 — 2021",
            description: "Designed, developed, and published scalable production applications with custom UI flows, local persistence, and RESTful APIs.",
            responsibilities: [
                "Contributed to the development and publishing of Streamify and MyTalent Hunt on the Google Play Store.",
                "Implemented end-to-end features using Kotlin and Java adhering to material design guidelines and lifecycle best practices.",
                "Integrated Firebase services (Auth, Firestore, Cloud Messaging) and robust RESTful backends.",
                "Optimized local caching with Room database and ensured seamless responsiveness across mobile and tablet form factors."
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
            title: "Yarru: Math & Puzzle Games",
            category: "Independent Project • Live App Showcase",
            status: "Launched • Play Store",
            statusClass: "status-launched",
            isFeatured: true,
            description: "End-to-end solo Android release built, published, monetized, and promoted—demonstrating full-cycle product execution from architecture to Play Console release.",
            highlights: [
                "<strong>Architecture & Performance:</strong> Clean Kotlin/Android implementation, smooth gameplay loop",
                "<strong>Monetization:</strong> AdMob integration & In-App Purchase (IAP) / Billing flow",
                "<strong>Release & Growth:</strong> Google Play Console publishing + Meta Ads (App Promotion) campaign setup"
            ],
            tags: ["Kotlin", "Jetpack Compose", "AdMob", "Google Play Billing", "Meta Ads"],
            linkText: "View on Google Play",
            // TODO: Replace with your live Play Store URL if changed from https://play.google.com/store/apps/details?id=com.mathez&hl=en_IN
            linkUrl: "https://play.google.com/store/apps/details?id=com.mathez&hl=en_IN"
        },
        {
            title: "Streamify",
            category: "Professional Work",
            status: "Launched • Play Store",
            statusClass: "status-launched",
            description: "A media streaming and playback application launched on the Google Play Store. Contributed to robust media handling, responsive state management, and seamless UI navigation.",
            tags: ["Kotlin", "Jetpack Compose", "Media Player", "Google Play"],
            linkText: "View on Google Play",
            linkUrl: "https://play.google.com/store/apps/details?id=com.streamefy&hl=en_IN"
        },
        {
            title: "HP Sprocket",
            category: "Professional Work",
            status: "Enterprise • Play Store",
            statusClass: "status-enterprise",
            description: "Official HP Sprocket mobile application for instant photo printing. Contributed to Bluetooth hardware connectivity, peripheral device pairing, and multi-printer lifecycle stability.",
            tags: ["Android SDK", "Bluetooth LE", "Hardware Integration", "HP Enterprise"],
            linkText: "View on Google Play",
            linkUrl: "https://play.google.com/store/apps/details?id=com.hp.impulse.sprocket&hl=en_IN"
        },
        {
            title: "MyTalent Hunt",
            category: "Professional Work",
            status: "Launched • Play Store",
            statusClass: "status-launched",
            description: "A talent discovery and showcase platform successfully published on the Google Play Store. Contributed to feature implementation, REST API integration, and responsive mobile architecture.",
            tags: ["Kotlin", "Jetpack Compose", "MVVM", "Google Play"],
            linkText: "View on Google Play",
            linkUrl: "https://play.google.com/store/apps/details?id=app.mytalenthunt.com&hl=en_IN"
        }
    ];

    projectsGrid.innerHTML = projects.map(p => `
        <div class="project-card ${p.isFeatured ? 'project-card-featured' : ''}">
            <div>
                <div class="project-header">
                    <div>
                        <span style="font-size: 0.75rem; color: var(--accent-blue); font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; display: block; margin-bottom: 4px;">${p.category}</span>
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
            <div class="project-footer">
                <!-- TODO: Replace linkUrl if needed (current: ${p.linkUrl}) -->
                <a href="${p.linkUrl}" target="_blank" class="project-link">${p.linkText} →</a>
            </div>
        </div>
    `).join('');
}

// Load Engineering Case Studies Component (Collapsible Accordions for One-Line Reader UX)
function loadCaseStudies() {
    const container = document.getElementById("case-studies-container");
    if (!container) return;

    const caseStudies = [
        {
            title: "1. Multi-Printer Lifecycle Management",
            badge: "Enterprise Architecture & Memory",
            impactSummary: "Eliminated 100% of stale socket routing errors and reduced memory footprint by 35% during rapid multi-printer switching.",
            problem: "Users switching between multiple Bluetooth printers in rapid succession experienced intermittent print failures, command routing to stale hardware sockets, and memory leaks.",
            investigation: "Traced Bluetooth connection lifecycles across view models and background services. Heap dumps revealed lingering references to old BluetoothSocket and peripheral GATT client instances that were never explicitly disconnected or cleared.",
            rootCause: "Lack of centralized connection state management; previous socket instances remained active in memory and retained active output stream references even after UI navigation away from the printer setup screen.",
            solution: "Designed a Singleton Bluetooth Manager wrapping a Coroutine-scoped state machine. Implemented strict resource cleanup lifecycle hooks (close() on BluetoothSocket, unregisterReceiver for discovery) and atomic state resetting before establishing new peripheral handshakes.",
            result: "Eliminated 100% of stale socket routing errors, reduced memory footprint by 35% during multi-printer sessions, and achieved rock-solid connection reliability."
        },
        {
            title: "2. Firmware Update Protocol Overlap Prevention",
            badge: "Concurrency & Hardware Protocols",
            impactSummary: "Achieved 100% reliable OTA firmware transfers across thousands of enterprise devices by preventing packet collisions.",
            problem: "During over-the-air (OTA) firmware updates on IoT peripherals, concurrent status polling and command packets clashed with flashing data blocks, leading to dropped frames and bricked update states.",
            investigation: "Analyzed packet logs and coroutine dispatcher traces. Discovered race conditions where periodic background status queries were dispatched on Dispatchers.IO simultaneously with heavy chunked binary write streams.",
            rootCause: "Unsynchronized execution queues between background monitoring workers and active firmware transfer coroutines sharing the same Bluetooth GATT characteristic channel without mutual exclusion.",
            solution: "Introduced a coroutine Mutex-backed serial command dispatcher (Channel and Actor pattern) with priority queueing. Suspended all non-critical heartbeat polls and status queries automatically during active firmware transmission phases.",
            result: "Flawless OTA firmware updates with zero protocol collisions, successfully deployed across thousands of production enterprise devices."
        },
        {
            title: "3. Printer Discovery & Background Pairing Optimization",
            badge: "Performance & Thread Management",
            impactSummary: "Reduced peripheral discovery time from 12s to under 2.5s and eliminated 100% of main-thread UI jank/ANRs.",
            problem: "Initial Bluetooth peripheral discovery scan took up to 12 seconds, freezing UI thread responsiveness and causing ANRs on lower-end tablet hardware.",
            investigation: "Profiled CPU and thread activity using Android Studio Profiler. Discovered synchronous BluetoothAdapter.startDiscovery() calls blocking the main thread alongside exhaustive, unindexed service UUID matching loops.",
            rootCause: "Heavy blocking discovery routines executed on main-thread callbacks, combined with redundant object allocations during continuous broadcast receiver iterations.",
            solution: "Migrated discovery to dedicated background coroutine dispatchers using Flow-based reactive scanning filters. Implemented intelligent caching of known paired devices and early cancellation of active discovery scans upon first successful match.",
            result: "Reduced discovery time from 12 seconds to under 2.5 seconds, completely eliminated UI jank/ANRs, and improved battery efficiency during scanning."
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
            title: "BLE / IoT & Hardware Reliability Audit",
            tag: "Scope-based / 3-5 days",
            description: "Async diagnostic and code review covering pairing stability, firmware lifecycle management, and log review for connected hardware.",
            features: [
                "Bluetooth pairing & reconnection logic audit",
                "Firmware lifecycle & OTA update review",
                "Bluetooth packet & Logcat diagnostic analysis",
                "Async PR review & architecture recommendations"
            ]
        },
        {
            icon: "🚨",
            title: "Play Store Rescue & Release Fix",
            tag: "Fixed-scope / 3-7 days",
            description: "Rapid triage and remediation for release-blocking crashes, Play Console policy rejections, and Google Play Billing updates.",
            features: [
                "ANR & critical production crash stack trace triage",
                "Google Play Billing SDK version migration & verification",
                "Policy compliance & rejection remediation",
                "ProGuard/R8 obfuscation & release build sanity check"
            ]
        },
        {
            icon: "💰",
            title: "AdMob & IAP Monetization Sprint",
            tag: "Fixed-scope / 3-5 days",
            description: "Monetization auditing and implementation cleanup for ad mediation, in-app purchases, and entitlement verification.",
            features: [
                "AdMob placement & mediation waterfall cleanup",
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
                "Robust offline-first data persistence",
                "REST API & GraphQL integration"
            ]
        },
        {
            icon: "⚡",
            title: "Performance & Bug Fixing",
            description: "Deep diagnostic audits to resolve memory leaks, UI jank, ANRs, and crashes in existing Android codebases.",
            features: [
                "Profiler & LeakCanary analysis",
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
                    Targeted, rapid-turnaround engineering sprints delivered asynchronously with zero meeting overhead. Ideal for urgent fixes, audits, and release blockers.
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
                        <a href="#contact" class="btn-secondary" style="width: 100%; text-align: center; margin-top: 1rem;">Book Sprint</a>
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
                        <a href="#contact" class="btn-secondary" style="width: 100%; text-align: center; margin-top: 1rem;">Inquire Now</a>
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
                <h3>🤖 AI, Model Context Protocol (MCP) & LLMs</h3>
                <p>
                    Leveraging advanced AI-assisted engineering workflows and Model Context Protocol (MCP) integrations to accelerate system design, automate boilerplate generation, and perform rigorous static code analysis.
                </p>
                <p>
                    Experienced in integrating large language models and on-device AI capabilities into mobile applications, ensuring secure prompt handling, efficient token management, and responsive asynchronous streams.
                </p>
                <div class="project-tags" style="margin-top: 1rem;">
                    <span class="project-tag">AI Prompt Engineering</span>
                    <span class="project-tag">MCP Workflows</span>
                    <span class="project-tag">LLM API Integration</span>
                    <span class="project-tag">Asynchronous Streams</span>
                </div>
            </div>
            <div class="info-card">
                <h3>🚀 Google Play Publishing & Optimization</h3>
                <p>
                    Proven expertise in preparing, testing, and successfully publishing production-grade applications on the Google Play Console.
                </p>
                <p>
                    Skilled in setting up ProGuard/R8 code obfuscation, App Bundle (AAB) optimization, Firebase Crashlytics telemetry, in-app purchases, and strict compliance with Google Play Store policies.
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

// Load FAQ Component
function loadFaq() {
    const container = document.getElementById("faq-container");
    if (!container) return;

    const faqs = [
        {
            q: "How does the async-first workflow work, and are live calls available?",
            a: "Project scoping begins asynchronously via written specs, logcat diagnostics, or quick video walkthroughs (e.g., Loom) for fast triage and turnaround. Once scope and technical requirements are aligned, live kickoff or sync calls are available as needed throughout the engagement."
        },
        {
            q: "Do you support white-label consulting and NDA agreements for agencies?",
            a: "Yes. All white-label engineering and agency overflow work strictly respects non-disclosure agreements (NDAs) and intellectual property (IP) boundaries. Code, commit history, and documentation are delivered cleanly under your team's branding and governance."
        },
        {
            q: "Can you handle monetization and app growth beyond core Android code?",
            a: "Absolutely. Consulting capabilities extend beyond native Kotlin architecture to include AdMob mediation cleanup, Google Play Billing (IAP) integration, and Meta Ads (App Promotion) campaign readiness—demonstrated in full-cycle production releases like Yarru: Math & Puzzle Games."
        },
        {
            q: "What access or materials are required to start a Play Store Rescue or BLE Audit?",
            a: "For Play Store Rescue, access to Play Console user roles, crash stack traces (Crashlytics/ANR logs), or repository access is requested. For BLE/IoT Audits, sample Logcat traces, peripheral GATT specs, or sample hardware units allow for immediate diagnostic reviews."
        },
        {
            q: "What are the typical sprint timelines and engagement formats?",
            a: "Fixed-scope engineering sprints typically run between 3 to 7 days for targeted audits, crash triage, policy fixes, or billing updates. Retainer and team-augmentation engagements are also available for multi-week feature builds and architectural oversight."
        }
    ];

    container.innerHTML = `
        <div class="faq-grid">
            ${faqs.map((faq, index) => `
                <details class="faq-item" ${index === 0 ? 'open' : ''}>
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
