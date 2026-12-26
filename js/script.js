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
    loadFaq();
    loadFooter();

    // Setup Copy Checklist for Contact Section
    setupCopyChecklist();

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

function setupCopyChecklist() {
    const copyBtn = document.getElementById("copyChecklistBtn");
    const checklistText = document.getElementById("asyncChecklistText");
    if (copyBtn && checklistText) {
        copyBtn.addEventListener("click", () => {
            const textToCopy = checklistText.innerText;
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(textToCopy).then(() => {
                    showCopiedFeedback(copyBtn);
                }).catch(() => {
                    fallbackCopyText(textToCopy, copyBtn);
                });
            } else {
                fallbackCopyText(textToCopy, copyBtn);
            }
        });
    }
}

function showCopiedFeedback(btn) {
    const originalText = btn.innerHTML;
    btn.innerHTML = "✓ Copied Checklist!";
    btn.style.borderColor = "var(--accent-cyan)";
    btn.style.color = "var(--accent-cyan)";
    setTimeout(() => {
        btn.innerHTML = originalText;
        btn.style.borderColor = "";
        btn.style.color = "";
    }, 2500);
}

function fallbackCopyText(text, btn) {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.style.position = "fixed";
    textArea.style.left = "-9999px";
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    try {
        document.execCommand('copy');
        showCopiedFeedback(btn);
    } catch (err) {
        console.error('Fallback copy failed', err);
    }
    document.body.removeChild(textArea);
}
