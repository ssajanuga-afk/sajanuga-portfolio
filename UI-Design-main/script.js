/* =====================================================================
   SAJANUGA SIVAKARAN - 3D DEVELOPER PORTFOLIO
   Vanilla JS: Particles, Typing Effect, 3D Tilt, Modals, Filters, Theme
   ===================================================================== */

// ===== PORTFOLIO CONFIG =====
const CV_AVAILABLE = true;
const CV_FILE_PATH = 'assets/documents/Sajanuga-Sivakaran-CV.pdf';
const CONTACT_EMAIL = 'ssajuga@gmail.com';

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isTouchDevice = window.matchMedia('(hover: none)').matches;

// ===== PROJECT DETAILS DATA (Accurate & Verified) =====
const PROJECT_DATA = {
    buyverse: {
        title: 'BuyVerse.lk',
        subtitle: 'E-Commerce Website • Featured Full Stack Project',
        badge: 'Full Stack Web',
        badgeClass: 'badge-web',
        image: 'assets/placeholders/buyverse-placeholder.png',
        imageAlt: 'BuyVerse.lk e-commerce placeholder preview',
        description:
            'A database-driven e-commerce web application built using PHP, MySQL, HTML, CSS, and JavaScript. Designed to handle core online shopping workflows with structured server-side logic and relational database storage.',
        highlightsTitle: 'Project Focus',
        highlights: [
            'Full-stack architecture powered by PHP and MySQL',
            'Responsive front-end pages built with HTML, CSS, and JavaScript',
            'Structured product browsing and shopping flow logic',
            'Screenshot placeholder displayed until live captures are added'
        ],
        tags: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
        github: 'https://github.com/ssajanuga-afk/BuyVerse-Ecommerce-Website'
    },
    'event-management': {
        title: 'Event Management System',
        subtitle: 'Web Application • Featured Full Stack Project',
        badge: 'Full Stack Web',
        badgeClass: 'badge-web',
        image: 'assets/placeholders/event-mgmt-placeholder.png',
        imageAlt: 'Event Management System placeholder preview',
        description:
            'A full-stack event management web application created with PHP, MySQL, HTML, CSS, and JavaScript to streamline organizing, storing, and displaying event information cleanly through a web interface.',
        highlightsTitle: 'Project Focus',
        highlights: [
            'Server-side event handling with PHP and MySQL database storage',
            'Clean user interface styled with HTML, CSS, and JavaScript',
            'Organized workflows for viewing and managing events',
            'Source code publicly available on GitHub'
        ],
        tags: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
        github: 'https://github.com/ssajanuga-afk/Event-Management-System'
    },
    'smart-shop': {
        title: 'Smart Shop Manager',
        subtitle: 'Android Application • Android Studio',
        badge: 'Android App',
        badgeClass: '',
        image: 'assets/placeholders/smart-shop.png',
        imageAlt: 'Smart Shop Manager Android app placeholder preview',
        description:
            'A feature-rich Android application developed using Java, Android Studio, SQLite, and REST APIs. The application includes staff authentication, secure PIN management, role-based access control, product management, POS operations, sales tracking, and financial reporting.',
        highlightsTitle: 'Key Contributions',
        highlights: [
            'Staff Sign-in',
            'PIN Security',
            'Role-Based Access Control',
            'Staff Account Management',
            'Logout and Account Switching'
        ],
        tags: ['Java', 'Android Studio', 'SQLite', 'REST API'],
        github: 'https://github.com/ssajanuga-afk/smart-shop-menagment'
    },
    'fuel-qr': {
        title: 'Fuel QR Registration System',
        subtitle: 'Academic Project • Full Stack Web & REST API',
        badge: 'Web & Full Stack',
        badgeClass: '',
        image: 'assets/placeholders/fuel-qr-placeholder.png',
        imageAlt: 'Fuel QR Registration System placeholder preview',
        description:
            'An academic web application implementing vehicle registration, REST API operations, and QR code generation using a Node.js, Express.js, MongoDB, and Mongoose backend paired with an HTML5, Bootstrap 5, jQuery, and AJAX front end.',
        highlightsTitle: 'Key Capabilities',
        highlights: [
            'Vehicle registration workflow and front-end form validation',
            'REST API operations powered by Node.js and Express.js',
            'MongoDB and Mongoose data modeling with asynchronous AJAX/jQuery requests',
            'QR code generation for registered vehicles'
        ],
        tags: ['HTML5', 'Bootstrap 5', 'jQuery', 'AJAX', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose'],
        github: 'https://github.com/ssajanuga-afk/Fuel-QR-Registration-System'
    },
    'network-design': {
        title: 'Secure Multi-Site Network Design',
        subtitle: 'Academic Project • Cisco Packet Tracer',
        badge: 'Networking',
        badgeClass: '',
        image: 'assets/placeholders/network-design.png',
        imageAlt: 'Secure Multi-Site Network Design placeholder diagram',
        description:
            'A secure multi-site enterprise network design project built and configured in Cisco Packet Tracer, focusing on VLAN segmentation, dynamic routing, controlled traffic policies, and automated IP addressing.',
        highlightsTitle: 'Configured Components',
        highlights: [
            'VLAN segmentation and inter-VLAN routing',
            'Dynamic routing using OSPF across sites',
            'Access Control Lists (ACLs) and enterprise network security rules',
            'DHCP configuration for automated client addressing'
        ],
        tags: ['Cisco Packet Tracer', 'VLANs', 'Inter-VLAN Routing', 'OSPF', 'DHCP', 'ACLs'],
        github: 'https://github.com/ssajanuga-afk/Cisco-Multi-Site-Network-Design'
    },
    'java-dsa': {
        title: 'Java Data Structures & Algorithms',
        subtitle: 'Academic Project • Core Computer Science',
        badge: 'DSA & Java',
        badgeClass: '',
        image: 'assets/placeholders/java-dsa.png',
        imageAlt: 'Java Data Structures and Algorithms placeholder graphic',
        description:
            'Academic Java implementations demonstrating core data structure concepts, memory organization, and algorithmic operations used in software engineering.',
        highlightsTitle: 'Implemented Structures',
        highlights: [
            'Hash Table',
            'Binary Search Tree (BST)',
            'Heap'
        ],
        tags: ['Java', 'Hash Table', 'Binary Search Tree', 'Heap'],
        github: 'https://github.com/ssajanuga-afk/DSA'
    },
    ubuy: {
        title: 'UBuy – E-Commerce Website UI/UX Prototype',
        subtitle: 'Academic Project • UI/UX Design',
        badge: 'UI/UX',
        badgeClass: '',
        image: 'assets/placeholders/ubuy.png',
        imageAlt: 'UBuy e-commerce UI/UX prototype placeholder preview',
        description:
            'A high-fidelity e-commerce website UI/UX prototype created using Figma Make, emphasizing clear navigation, visual hierarchy, and modern online shopping flows.',
        highlightsTitle: 'Design Highlights',
        highlights: [
            'Created with Figma Make',
            'High-fidelity e-commerce interface screens',
            'Clean component structure and user flow layout'
        ],
        tags: ['Figma', 'Figma Make', 'UI/UX Prototype'],
        github: null
    },
    learnhub: {
        title: 'LearnHub – Learning Platform',
        subtitle: 'Academic Project • Frontend Web Development',
        badge: 'Web & Front-End',
        badgeClass: '',
        image: 'assets/placeholders/learnhub.png',
        imageAlt: 'LearnHub Learning Platform placeholder preview',
        description:
            'A frontend-focused academic project built with HTML, CSS, Bootstrap 5, and JavaScript, featuring a responsive course enrollment page and interactive client-side form handling. Does not include backend or real payment functionality.',
        highlightsTitle: 'Key Components',
        highlights: [
            'Responsive course layout built with Bootstrap 5',
            'Dedicated course enrollment page',
            'Client-side front-end form interaction using JavaScript',
            'Frontend-only academic project (no backend or real payment processing)'
        ],
        tags: ['HTML', 'CSS', 'Bootstrap 5', 'JavaScript'],
        github: 'https://github.com/ssajanuga-afk/LearnHub-Learning-Platform'
    }
};

// ===== TOAST NOTIFICATION SYSTEM =====
function showNotification(message, type = 'info', duration = 3500) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.setAttribute('role', 'status');
    toast.textContent = message;
    container.appendChild(toast);

    window.setTimeout(() => {
        toast.classList.add('toast-out');
        window.setTimeout(() => toast.remove(), 300);
    }, duration);
}

// ===== THEME TOGGLE (Dark Black + Electric Blue default) =====
const themeBtn = document.getElementById('theme-btn');

function setTheme(theme) {
    const isLight = theme === 'light';
    document.body.classList.toggle('light-mode', isLight);
    if (themeBtn) {
        themeBtn.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
        themeBtn.title = isLight ? 'Switch to dark mode' : 'Switch to light mode';
    }
    try {
        localStorage.setItem('theme', isLight ? 'light' : 'dark');
    } catch (_) {
        // Ignore storage errors in restricted contexts
    }
}

let savedTheme = 'dark';
try {
    savedTheme = localStorage.getItem('theme') || 'dark';
} catch (_) {
    savedTheme = 'dark';
}
setTheme(savedTheme);

if (themeBtn) {
    themeBtn.addEventListener('click', () => {
        const nextTheme = document.body.classList.contains('light-mode') ? 'dark' : 'light';
        setTheme(nextTheme);
    });
}

// ===== MOBILE NAVIGATION MENU =====
const hamburgerBtn = document.getElementById('hamburger-btn');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

function closeMobileMenu() {
    if (!navMenu || !hamburgerBtn) return;
    navMenu.classList.remove('active');
    hamburgerBtn.classList.remove('open');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
}

if (hamburgerBtn && navMenu) {
    hamburgerBtn.addEventListener('click', () => {
        const willOpen = !navMenu.classList.contains('active');
        navMenu.classList.toggle('active', willOpen);
        hamburgerBtn.classList.toggle('open', willOpen);
        hamburgerBtn.setAttribute('aria-expanded', String(willOpen));
    });
}

navLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
});

// ===== SCROLL PROGRESS, NAVBAR STATE & ACTIVE LINK SPY =====
const navbar = document.getElementById('navbar');
const scrollProgress = document.getElementById('scroll-progress');
const sections = document.querySelectorAll('main section[id]');

function handleScrollUI() {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;

    if (scrollProgress && docHeight > 0) {
        scrollProgress.style.width = `${Math.min(100, (scrollY / docHeight) * 100)}%`;
    }

    if (navbar) {
        navbar.classList.toggle('scrolled', scrollY > 40);
    }

    let currentId = 'home';
    sections.forEach(sec => {
        const top = sec.offsetTop - 160;
        if (scrollY >= top) {
            currentId = sec.id;
        }
    });

    navLinks.forEach(link => {
        const isActive = link.getAttribute('href') === `#${currentId}`;
        link.classList.toggle('active', isActive);
    });
}

let scrollTicking = false;
window.addEventListener('scroll', () => {
    if (!scrollTicking) {
        window.requestAnimationFrame(() => {
            handleScrollUI();
            scrollTicking = false;
        });
        scrollTicking = true;
    }
}, { passive: true });
handleScrollUI();

// ===== ELECTRIC BLUE PARTICLE CONSTELLATION CANVAS =====
const canvas = document.getElementById('particle-canvas');
const ctx = canvas ? canvas.getContext('2d') : null;
let particles = [];
const pointer = { x: null, y: null, radius: 130 };

class Particle {
    constructor(width, height) {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 2 + 0.8;
        this.vx = (Math.random() - 0.5) * 0.55;
        this.vy = (Math.random() - 0.5) * 0.55;
        this.opacity = Math.random() * 0.55 + 0.25;
        this.color = Math.random() > 0.35 ? '0, 212, 255' : '41, 121, 255';
    }

    update(width, height) {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x > width) this.x = 0;
        if (this.x < 0) this.x = width;
        if (this.y > height) this.y = 0;
        if (this.y < 0) this.y = height;

        if (pointer.x !== null && pointer.y !== null) {
            const dx = this.x - pointer.x;
            const dy = this.y - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist < pointer.radius && dist > 0) {
                const force = (pointer.radius - dist) / pointer.radius;
                this.x += (dx / dist) * force * 1.4;
                this.y += (dy / dist) * force * 1.4;
            }
        }
    }

    draw(context) {
        context.fillStyle = `rgba(${this.color}, ${this.opacity})`;
        context.beginPath();
        context.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        context.fill();
    }
}

function resizeCanvas() {
    if (!canvas) return;
    const hero = document.getElementById('home');
    const width = hero ? hero.clientWidth : window.innerWidth;
    const height = hero ? hero.clientHeight : window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const count = Math.min(85, Math.max(30, Math.floor((width * height) / 14500)));
    particles = [];
    for (let i = 0; i < count; i++) {
        particles.push(new Particle(width, height));
    }
}

function drawParticles() {
    if (!ctx || !canvas) return;
    const isLight = document.body.classList.contains('light-mode');
    const width = canvas.width;
    const height = canvas.height;
    ctx.clearRect(0, 0, width, height);

    const maxDist = 115;
    for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        if (!prefersReducedMotion) p1.update(width, height);
        p1.draw(ctx);

        for (let j = i + 1; j < particles.length; j++) {
            const p2 = particles[j];
            const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
            if (dist < maxDist) {
                const alpha = (1 - dist / maxDist) * (isLight ? 0.14 : 0.22);
                ctx.strokeStyle = isLight
                    ? `rgba(0, 102, 255, ${alpha})`
                    : `rgba(0, 212, 255, ${alpha})`;
                ctx.lineWidth = 0.8;
                ctx.beginPath();
                ctx.moveTo(p1.x, p1.y);
                ctx.lineTo(p2.x, p2.y);
                ctx.stroke();
            }
        }
    }

    if (!prefersReducedMotion) {
        window.requestAnimationFrame(drawParticles);
    }
}

if (canvas && ctx) {
    resizeCanvas();
    drawParticles();

    let resizeTimer;
    window.addEventListener('resize', () => {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(() => {
            resizeCanvas();
            if (prefersReducedMotion) drawParticles();
        }, 180);
    });

    const heroEl = document.getElementById('home');
    if (heroEl && !isTouchDevice) {
        heroEl.addEventListener('mousemove', (e) => {
            const rect = heroEl.getBoundingClientRect();
            pointer.x = e.clientX - rect.left;
            pointer.y = e.clientY - rect.top;
        });
        heroEl.addEventListener('mouseleave', () => {
            pointer.x = null;
            pointer.y = null;
        });
    }
}

// ===== HERO TYPING EFFECT =====
const typingTarget = document.getElementById('typing-text');
const roles = [
    'Web Developer Intern',
    'PHP Full Stack Developer',
    'Software Engineering Student',
    'Android & Web Builder'
];

if (typingTarget && !prefersReducedMotion) {
    let roleIdx = 0;
    let charIdx = roles[0].length;
    let deleting = true;

    function typeLoop() {
        const currentRole = roles[roleIdx];
        if (!deleting) {
            charIdx++;
            typingTarget.textContent = currentRole.slice(0, charIdx);
            if (charIdx === currentRole.length) {
                deleting = true;
                window.setTimeout(typeLoop, 1900);
                return;
            }
            window.setTimeout(typeLoop, 68);
        } else {
            charIdx--;
            typingTarget.textContent = currentRole.slice(0, charIdx);
            if (charIdx === 0) {
                deleting = false;
                roleIdx = (roleIdx + 1) % roles.length;
                window.setTimeout(typeLoop, 320);
                return;
            }
            window.setTimeout(typeLoop, 36);
        }
    }

    window.setTimeout(typeLoop, 1600);
}

// ===== PER-CARD 3D TILT + GLARE EFFECT =====
if (!prefersReducedMotion && !isTouchDevice) {
    document.querySelectorAll('.tilt-card').forEach(card => {
        const maxTilt = parseFloat(card.getAttribute('data-tilt-max')) || 6;

        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const px = (e.clientX - rect.left) / rect.width;
            const py = (e.clientY - rect.top) / rect.height;

            const rotateX = (0.5 - py) * maxTilt * 2;
            const rotateY = (px - 0.5) * maxTilt * 2;

            card.style.setProperty('--mx', `${px * 100}%`);
            card.style.setProperty('--my', `${py * 100}%`);
            card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });
}

// ===== SCROLL-TRIGGERED REVEAL ANIMATIONS =====
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach(el => revealObserver.observe(el));
} else {
    revealEls.forEach(el => el.classList.add('is-visible'));
}

// ===== ANIMATED PROGRESS BARS (SKILLS + GPA) =====
const animatedBars = document.querySelectorAll('.skill-fill, .gpa-bar-fill');
if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const barObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const targetWidth = entry.target.getAttribute('data-width');
                if (targetWidth) {
                    entry.target.style.width = targetWidth;
                }
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.25 });

    animatedBars.forEach(bar => barObserver.observe(bar));
} else {
    animatedBars.forEach(bar => {
        const w = bar.getAttribute('data-width');
        if (w) bar.style.width = w;
    });
}

// ===== ANIMATED COUNTERS (INTEGER + GPA DECIMAL) =====
function animateIntCounter(el, target, suffix = '') {
    const duration = 1000;
    const start = performance.now();

    function step(now) {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = Math.round(eased * target);
        el.textContent = `${value}${suffix}`;
        if (progress < 1) window.requestAnimationFrame(step);
    }

    window.requestAnimationFrame(step);
}

function animateDecimalCounter(el, target) {
    const duration = 1200;
    const start = performance.now();

    function step(now) {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = (eased * target).toFixed(2);
        if (progress < 1) window.requestAnimationFrame(step);
    }

    window.requestAnimationFrame(step);
}

const intCounters = document.querySelectorAll('.stat-number[data-target]');
const gpaCounters = document.querySelectorAll('.stat-gpa[data-target]');

if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const target = parseFloat(el.getAttribute('data-target'));
            if (el.classList.contains('stat-gpa')) {
                animateDecimalCounter(el, target);
            } else {
                const suffix = el.getAttribute('data-suffix') || '';
                animateIntCounter(el, target, suffix);
            }
            observer.unobserve(el);
        });
    }, { threshold: 0.4 });

    intCounters.forEach(el => counterObserver.observe(el));
    gpaCounters.forEach(el => counterObserver.observe(el));
} else {
    intCounters.forEach(el => {
        el.textContent = `${el.getAttribute('data-target')}${el.getAttribute('data-suffix') || ''}`;
    });
    gpaCounters.forEach(el => {
        el.textContent = parseFloat(el.getAttribute('data-target')).toFixed(2);
    });
}

// ===== ACADEMIC PROJECTS FILTERING =====
const filterBtns = document.querySelectorAll('.filter-btn');
const academicCards = document.querySelectorAll('#academic-projects .project-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => {
            b.classList.remove('active');
            b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');

        const filter = btn.getAttribute('data-filter');
        academicCards.forEach(card => {
            const category = card.getAttribute('data-category');
            const show = filter === 'all' || category === filter;
            card.classList.toggle('is-hidden', !show);
            if (show) {
                card.classList.add('is-visible');
            }
        });
    });
});

// ===== BUTTON RIPPLE EFFECT =====
document.querySelectorAll('.btn, .filter-btn').forEach(button => {
    button.addEventListener('click', (e) => {
        if (prefersReducedMotion) return;
        const ripple = document.createElement('span');
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        ripple.style.width = `${size}px`;
        ripple.style.height = `${size}px`;
        ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
        ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
        ripple.classList.add('ripple');
        button.appendChild(ripple);
        window.setTimeout(() => ripple.remove(), 580);
    });
});

// ===== PROJECT DETAIL MODAL =====
const projectModal = document.getElementById('project-modal');
const projectModalClose = document.getElementById('project-modal-close');
const modalImage = document.getElementById('modal-image');
const modalBadge = document.getElementById('modal-badge');
const modalTitle = document.getElementById('modal-title');
const modalSubtitle = document.getElementById('modal-subtitle');
const modalDescription = document.getElementById('modal-description');
const modalHighlightsWrap = document.getElementById('modal-highlights-wrap');
const modalHighlightsTitle = document.getElementById('modal-highlights-title');
const modalHighlights = document.getElementById('modal-highlights');
const modalTags = document.getElementById('modal-tags');
const modalActions = document.getElementById('modal-actions');

function openProjectModal(projectId) {
    const data = PROJECT_DATA[projectId];
    if (!data || !projectModal) return;

    modalImage.src = data.image;
    modalImage.alt = data.imageAlt;
    modalBadge.textContent = data.badge;
    modalBadge.className = `project-badge ${data.badgeClass || ''}`.trim();
    modalTitle.textContent = data.title;
    modalSubtitle.textContent = data.subtitle;
    modalDescription.textContent = data.description;

    if (data.highlights && data.highlights.length > 0) {
        modalHighlightsWrap.hidden = false;
        modalHighlightsTitle.textContent = data.highlightsTitle || 'Highlights';
        modalHighlights.innerHTML = '';
        data.highlights.forEach(item => {
            const li = document.createElement('li');
            li.textContent = item;
            modalHighlights.appendChild(li);
        });
    } else {
        modalHighlightsWrap.hidden = true;
    }

    modalTags.innerHTML = '';
    data.tags.forEach(tag => {
        const span = document.createElement('span');
        span.className = 'tag';
        span.textContent = tag;
        modalTags.appendChild(span);
    });

    modalActions.innerHTML = '';
    if (data.github) {
        const link = document.createElement('a');
        link.href = data.github;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.className = 'btn btn-primary btn-sm';
        link.textContent = 'View on GitHub';
        modalActions.appendChild(link);
    }

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'btn btn-secondary btn-sm';
    closeBtn.textContent = 'Close';
    closeBtn.addEventListener('click', closeAllModals);
    modalActions.appendChild(closeBtn);

    projectModal.hidden = false;
    document.body.classList.add('modal-open');
    projectModalClose.focus();
}

// ===== CV DOWNLOAD MODAL (No Fake CV File) =====
const cvModal = document.getElementById('cv-modal');
const cvModalClose = document.getElementById('cv-modal-close');
const cvModalDone = document.getElementById('cv-modal-done');

function handleCVDownload() {
    if (CV_AVAILABLE) {
        const a = document.createElement('a');
        a.href = CV_FILE_PATH;
        a.download = 'Sajanuga-Sivakaran-CV.pdf';
        document.body.appendChild(a);
        a.click();
        a.remove();
        showNotification('CV download started.', 'success');
        return;
    }

    if (cvModal) {
        cvModal.hidden = false;
        document.body.classList.add('modal-open');
        cvModalClose.focus();
    }
}

function closeAllModals() {
    if (projectModal) projectModal.hidden = true;
    if (cvModal) cvModal.hidden = true;
    document.body.classList.remove('modal-open');
}

document.querySelectorAll('.js-open-project').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        openProjectModal(btn.getAttribute('data-project-id'));
    });
});

document.querySelectorAll('.project-card[data-project-id]').forEach(card => {
    card.addEventListener('click', (e) => {
        if (e.target.closest('a, button')) return;
        openProjectModal(card.getAttribute('data-project-id'));
    });
});

document.querySelectorAll('.js-cv-trigger').forEach(btn => {
    btn.addEventListener('click', handleCVDownload);
});

document.querySelectorAll('.js-cv-download').forEach(link => {
    link.addEventListener('click', () => {
        showNotification('Downloading Sajanuga-Sivakaran-CV.pdf...', 'success');
    });
});

if (projectModalClose) projectModalClose.addEventListener('click', closeAllModals);
if (cvModalClose) cvModalClose.addEventListener('click', closeAllModals);
if (cvModalDone) cvModalDone.addEventListener('click', closeAllModals);

[projectModal, cvModal].forEach(modal => {
    if (!modal) return;
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeAllModals();
    });
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeAllModals();
        closeMobileMenu();
    }
});

// ===== COPY EMAIL BUTTON =====
const copyEmailBtn = document.getElementById('copy-email-btn');
if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
        try {
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(CONTACT_EMAIL);
            } else {
                const temp = document.createElement('textarea');
                temp.value = CONTACT_EMAIL;
                temp.style.position = 'fixed';
                temp.style.opacity = '0';
                document.body.appendChild(temp);
                temp.select();
                document.execCommand('copy');
                temp.remove();
            }
            copyEmailBtn.textContent = 'Copied!';
            showNotification(`Email copied: ${CONTACT_EMAIL}`, 'success');
            window.setTimeout(() => { copyEmailBtn.textContent = 'Copy'; }, 2000);
        } catch (_) {
            showNotification(`Please copy manually: ${CONTACT_EMAIL}`, 'info');
        }
    });
}

// ===== CONTACT FORM VALIDATION & MAILTO HANDOFF =====
const contactForm = document.getElementById('contact-form');

function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();

        if (!name || !email || !subject || !message) {
            showNotification('Please fill in all fields before sending.', 'error');
            return;
        }

        if (!validateEmail(email)) {
            showNotification('Please enter a valid email address.', 'error');
            return;
        }

        const bodyText = `Hi Sajanuga,\n\n${message}\n\n---\nFrom: ${name}\nReply Email: ${email}`;
        const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;

        showNotification('Opening your email client with the prepared message...', 'success', 4000);
        window.location.href = mailtoUrl;
        contactForm.reset();
    });
}

// ===== FOOTER YEAR =====
const yearEl = document.getElementById('current-year');
if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
}

// Expose helper utilities cleanly
window.portfolio = {
    validateEmail,
    showNotification,
    openProjectModal,
    closeAllModals
};
