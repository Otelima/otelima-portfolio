// Footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// =====================================================
// Universal hamburger menu (works on all screen sizes)
// =====================================================
const menuToggle = document.getElementById('menuToggle');
const menuOverlay = document.getElementById('menuOverlay');
const body = document.body;

function openMenu() {
    body.classList.add('menu-open');
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Close menu');
    menuOverlay.setAttribute('aria-hidden', 'false');
}

function closeMenu() {
    body.classList.remove('menu-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open menu');
    menuOverlay.setAttribute('aria-hidden', 'true');
}

function toggleMenu() {
    body.classList.contains('menu-open') ? closeMenu() : openMenu();
}

menuToggle.addEventListener('click', toggleMenu);

// Close menu when a link is clicked
menuOverlay.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', () => {
        closeMenu();
    });
});

// Close on Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && body.classList.contains('menu-open')) {
        closeMenu();
    }
});

// Close on outside click (clicking the backdrop)
menuOverlay.addEventListener('click', (e) => {
    if (e.target === menuOverlay || e.target.classList.contains('menu-overlay-bg')) {
        closeMenu();
    }
});

// =====================================================
// Top bar shadow on scroll
// =====================================================
const topbar = document.querySelector('.topbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const y = window.scrollY;
    topbar.classList.toggle('scrolled', y > 20);
    lastScroll = y;
}, { passive: true });

// =====================================================
// Reveal-on-scroll animations
// =====================================================
const revealTargets = document.querySelectorAll(
    '.page-header, .page-marker, .about-text, .about-stats, .stat-card, ' +
    '.timeline-item, .skill-category, .education-card, .contact-card, ' +
    '.hero-content, .hero-portrait'
);

revealTargets.forEach(el => el.classList.add('reveal'));

const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            io.unobserve(entry.target);
        }
    });
}, { threshold: 0.12, rootMargin: '0px 0px -80px 0px' });

revealTargets.forEach(el => io.observe(el));

// =====================================================
// Active section in menu (subtle indicator)
// =====================================================
const sections = document.querySelectorAll('main .page');
const menuLinks = document.querySelectorAll('.menu-list a');

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.id;
            menuLinks.forEach(link => {
                link.classList.toggle('active', link.getAttribute('href') === '#' + id);
            });
        }
    });
}, { threshold: 0.4, rootMargin: '-80px 0px -40% 0px' });

sections.forEach(s => sectionObserver.observe(s));
