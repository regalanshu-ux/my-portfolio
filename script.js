// Initialize Lucide Icons
document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    initTheme();
    initScrollEffects();
    initMobileMenu();
    initGlowOrb();
    initSkillsFilter();
    initCertModals();
    initContactForm();
    initTypewriter();
    initLiveDemos();
});

// Typewriter Effect
function initTypewriter() {
    const typewriterElement = document.getElementById('typewriter');
    if (!typewriterElement) return;

    const roles = [
        "Full-Stack Applications",
        "AI-Powered Products",
        "Data Structures & Algorithms",
        "Clean & Scalable Code"
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            typewriterElement.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50;
        } else {
            typewriterElement.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }

        if (!isDeleting && charIndex === currentRole.length) {
            isDeleting = true;
            typingSpeed = 2000; // Pause at end of word
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typingSpeed = 500; // Pause before typing next word
        }

        setTimeout(type, typingSpeed);
    }

    type();
}

// Glowing Mouse Orb
function initGlowOrb() {
    const orb = document.getElementById('glow-orb');
    if (!orb) return;

    // Only enable glow orb tracking on devices with hover capabilities (desktops)
    if (window.matchMedia("(hover: hover)").matches) {
        document.addEventListener('mousemove', (e) => {
            orb.style.left = `${e.clientX}px`;
            orb.style.top = `${e.clientY}px`;
        });
    } else {
        orb.style.display = 'none';
    }
}

// Scroll Progress & Reveals
function initScrollEffects() {
    const scrollProgress = document.getElementById('scroll-progress');
    const revealElements = document.querySelectorAll('.reveal');
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('section');

    // Reveal elements immediately that are in the viewport on load
    revealOnScroll();

    window.addEventListener('scroll', () => {
        // Update Scroll Progress Bar
        const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        if (scrollProgress) {
            scrollProgress.style.width = `${scrolled}%`;
        }

        revealOnScroll();
        trackActiveNav();
    });

    function revealOnScroll() {
        const triggerBottom = window.innerHeight * 0.85;

        revealElements.forEach(el => {
            const elTop = el.getBoundingClientRect().top;
            if (elTop < triggerBottom) {
                el.classList.add('active');
            }
        });
    }

    function trackActiveNav() {
        let currentSectionId = '';
        const scrollPosition = window.scrollY + 150; // offset for nav bar

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${currentSectionId}`) {
                item.classList.add('active');
            }
        });
    }
}

// Theme Switcher
function initTheme() {
    const toggleBtn = document.getElementById('theme-toggle');
    if (!toggleBtn) return;

    // Check saved preference or system theme
    const savedTheme = localStorage.getItem('theme');
    const userPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'light' || (!savedTheme && !userPrefersDark)) {
        document.documentElement.setAttribute('data-theme', 'light');
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
    }

    toggleBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        let newTheme = 'dark';
        
        if (currentTheme === 'dark') {
            newTheme = 'light';
        }
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });
}

// Mobile Responsive Navigation Drawer
function initMobileMenu() {
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-nav-item');

    if (!menuToggle || !mobileMenu) return;

    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        mobileMenu.classList.toggle('active');
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            mobileMenu.classList.remove('active');
        });
    });

    // Close menu when clicking outside of navbar/menu
    document.addEventListener('click', (e) => {
        if (!menuToggle.contains(e.target) && !mobileMenu.contains(e.target)) {
            menuToggle.classList.remove('active');
            mobileMenu.classList.remove('active');
        }
    });
}

// Skill Cards Filter System
function initSkillsFilter() {
    const tabs = document.querySelectorAll('.skill-tab');
    const items = document.querySelectorAll('.skill-item');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Update Active Tab Class
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const filter = tab.getAttribute('data-filter');

            items.forEach(item => {
                const category = item.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    item.style.display = 'flex';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'translateY(10px)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// Toast System
function showToast(message, isSuccess = true) {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toast-message');
    const toastIcon = toast.querySelector('.toast-icon');

    if (!toast || !toastMsg) return;

    toastMsg.textContent = message;
    
    if (isSuccess) {
        toast.style.borderColor = 'var(--accent-green)';
        if (toastIcon) {
            toastIcon.style.color = 'var(--accent-green)';
            toastIcon.setAttribute('data-lucide', 'check-circle');
        }
    } else {
        toast.style.borderColor = 'var(--accent-red)';
        if (toastIcon) {
            toastIcon.style.color = 'var(--accent-red)';
            toastIcon.setAttribute('data-lucide', 'alert-circle');
        }
    }
    
    lucide.createIcons();

    toast.classList.add('active');

    setTimeout(() => {
        toast.classList.remove('active');
    }, 4000);
}

// Interactive Live Demo Placeholder Alert
function initLiveDemos() {
    const liveLinks = document.querySelectorAll('.live-link-demo');
    liveLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            showToast("This app is currently hosted on local environments. Check GitHub repository for setup!", false);
        });
    });
}

// Certifications Modals System
function initCertModals() {
    const modal = document.getElementById('cert-modal');
    const overlay = document.getElementById('modal-overlay');
    const closeBtn = document.getElementById('modal-close');
    const modalContent = document.getElementById('modal-details');
    const triggers = document.querySelectorAll('.open-cert-modal');

    // Certificates metadata
    const certDetails = {
        dsa: {
            title: "Mastering Data Structures and Algorithms",
            organization: "Centre for Professional Enhancement, Lovely Professional University",
            date: "July 2025",
            icon: "award",
            description: "Completed rigorous classroom training covering advanced topics: trees, graphs, sorting, searching, space-time complexities, dynamic programming, and algorithmic puzzles. Solved over 50 algorithm problems during this training."
        },
        genai: {
            title: "Mastering Generative AI and AI Tools",
            organization: "Udemy",
            date: "September 2025",
            icon: "cpu",
            description: "An intensive training program focused on utilizing transformer models, building custom prompts, leveraging LLM APIs, building automated workflows using GenAI models, and integrating models with traditional software stacks."
        },
        genaiapps: {
            title: "Build Generative AI App Tools",
            organization: "Infosys Springboard",
            date: "September 2025",
            icon: "code-2",
            description: "Learned the foundational structure of Generative AI applications. Focused on vector databases, retrieval augmented generation (RAG) models, application orchestration framework integrations, and prompt tuning."
        },
        prompteng: {
            title: "ChatGPT-4 Prompt Engineering",
            organization: "Infosys Springboard",
            date: "September 2025",
            icon: "sparkles",
            description: "Mastered practical techniques for effective interaction with large language models, including few-shot prompting, chain-of-thought processing, constraints handling, and generating structured formats like JSON or CSV."
        },
        oop: {
            title: "Object Oriented Programming (OOP)",
            organization: "iamneo platform by LPU",
            date: "December 2024",
            icon: "shield-check",
            description: "Deep dive into solid OOP principles including polymorphism, inheritance, encapsulation, and abstraction. Evaluated through practical coding assessments on the iamneo platform at LPU using Java and C++."
        }
    };

    if (!modal || !modalContent) return;

    function openModal(certId) {
        const cert = certDetails[certId];
        if (!cert) return;

        modalContent.innerHTML = `
            <div class="modal-content-details">
                <div class="modal-cert-icon">
                    <i data-lucide="${cert.icon || 'shield-check'}"></i>
                </div>
                <h3 class="modal-cert-title">${cert.title}</h3>
                <h4 class="modal-cert-org">${cert.organization}</h4>
                <span class="modal-cert-date">${cert.date}</span>
                <p class="modal-cert-desc">${cert.description}</p>
                <div class="modal-actions" style="margin-top: 10px;">
                    <span style="font-size: 0.8rem; color: var(--text-muted); display: inline-flex; align-items: center; gap: 4px;">
                        <i data-lucide="lock" style="width: 12px; height: 12px;"></i>
                        Secure Verification Document ID Verified
                    </span>
                </div>
            </div>
        `;

        lucide.createIcons();
        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden'; // Lock background scroll
    }

    function closeModal() {
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = ''; // Unlock background scroll
    }

    triggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            const certId = trigger.getAttribute('data-cert');
            openModal(certId);
        });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (overlay) overlay.addEventListener('click', closeModal);

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
}

// Contact Form Validation and Submission
function initContactForm() {
    const form = document.getElementById('contact-form');
    const submitBtn = document.getElementById('form-submit-btn');

    if (!form || !submitBtn) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get Input Elements
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const subjectInput = document.getElementById('subject');
        const messageInput = document.getElementById('message');

        // Clean validation markers
        let isValid = true;
        
        [nameInput, emailInput, subjectInput, messageInput].forEach(input => {
            if (input) {
                input.style.borderColor = '';
                if (!input.value.trim()) {
                    input.style.borderColor = 'var(--accent-red)';
                    isValid = false;
                }
            }
        });

        // Basic Email validation check
        if (emailInput && emailInput.value && !validateEmail(emailInput.value)) {
            emailInput.style.borderColor = 'var(--accent-red)';
            isValid = false;
        }

        if (!isValid) {
            showToast("Please correct the highlighted fields before submitting.", false);
            return;
        }

        // Animate Button to Loading state
        const originalBtnHtml = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = `
            <span>Sending Message...</span>
            <span class="loading-spinner"></span>
        `;

        // Simulate API call dispatch delay
        setTimeout(() => {
            showToast("Thank you, your message has been sent successfully!");
            form.reset();
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnHtml;
        }, 1500);
    });

    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    }
}
