// Footer year (only present on contact page)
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

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && body.classList.contains('menu-open')) {
        closeMenu();
    }
});

menuOverlay.addEventListener('click', (e) => {
    if (e.target === menuOverlay || e.target.classList.contains('menu-overlay-bg')) {
        closeMenu();
    }
});

// =====================================================
// Top bar shadow on scroll
// =====================================================
const topbar = document.querySelector('.topbar');
window.addEventListener('scroll', () => {
    topbar.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

// =====================================================
// Active page indicator in menu (based on URL path)
// =====================================================
const path = window.location.pathname.replace(/\/$/, '') || '/';
const menuLinks = document.querySelectorAll('.menu-list a');
menuLinks.forEach(link => {
    const href = link.getAttribute('href').replace(/\/$/, '') || '/';
    const hrefBase = href.replace(/\.html$/, '');
    const pathBase = path.replace(/\.html$/, '');
    if (hrefBase === pathBase || (hrefBase === '/' && pathBase === '/index')) {
        link.classList.add('active');
    }
});

// =====================================================
// Reveal-on-scroll / on-load animations
// =====================================================
const revealTargets = document.querySelectorAll(
    '.page-header, .page-marker, .about-text, .about-stats, .stat-card, ' +
    '.timeline-item, .skill-category, .education-card, .contact-card, ' +
    '.hero-content, .hero-portrait, .page-nav'
);

revealTargets.forEach(el => el.classList.add('reveal'));

const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            io.unobserve(entry.target);
        }
    });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

revealTargets.forEach(el => io.observe(el));

