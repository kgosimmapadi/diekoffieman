/**
 * Die Koffieman - Main JavaScript
 * Handles global interactions, animations, and state persistence.
 */

document.addEventListener('DOMContentLoaded', () => {
    initDarkMode();
    initScrollAnimations();
    initHeaderDynamics();
    initMobileMenu();

    // Page-specific initializations
    if (window.location.pathname.includes('menu.html')) {
        initMenuInteractivity();
    }
});

/**
 * Dark Mode Persistence
 * Saves user preference and syncs with system theme.
 */
function initDarkMode() {
    const html = document.documentElement;
    const themeToggle = document.getElementById('theme-toggle');

    // Check for saved preference or system preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
        html.classList.add('dark');
    } else {
        html.classList.remove('dark');
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            html.classList.toggle('dark');
            const isDark = html.classList.contains('dark');
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
        });
    }
}

/**
 * Scroll-Triggered Animations
 * Uses Intersection Observer to fade in elements.
 */
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Elements to animate
    const animateElements = document.querySelectorAll('section, .feature-card, .menu-item');
    animateElements.forEach(el => {
        el.classList.add('opacity-0', 'translate-y-8', 'transition-all', 'duration-700');
        observer.observe(el);
    });
}

// Global CSS injection for animation active state
const style = document.createElement('style');
style.textContent = `
    .animate-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(style);

/**
 * Header Dynamics
 * Handles header background and size on scroll.
 */
function initHeaderDynamics() {
    const header = document.querySelector('header');
    if (!header) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('shadow-lg', 'py-2');
            header.classList.remove('py-4');
        } else {
            header.classList.remove('shadow-lg', 'py-2');
            header.classList.add('py-4');
        }
    });
}

/**
 * Mobile Menu Logic
 * (Enhanced version of the existing inline scripts)
 */
function initMobileMenu() {
    const menuBtn = document.getElementById('mobile-menu-button');
    const menu = document.getElementById('mobile-menu');
    const closeBtn = document.getElementById('close-menu');

    if (!menuBtn || !menu) return;

    const toggleMenu = (open) => {
        menu.classList.toggle('translate-x-full', !open);
        document.body.style.overflow = open ? 'hidden' : '';
    };

    menuBtn.addEventListener('click', () => toggleMenu(true));
    closeBtn?.addEventListener('click', () => toggleMenu(false));

    menu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => toggleMenu(false));
    });
}

/**
 * Menu Interactivity (menu.html specific)
 */
function initMenuInteractivity() {
    const tabs = document.querySelectorAll('.sticky-tabs a');
    const sections = document.querySelectorAll('div[id]');

    if (!tabs.length || !sections.length) return;

    // Smooth Scroll
    tabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = tab.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                const navHeight = document.querySelector('header').offsetHeight + 80;
                window.scrollTo({
                    top: targetSection.offsetTop - navHeight,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Active Tab Highlighting
    window.addEventListener('scroll', () => {
        let current = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const navHeight = 200;
            if (window.scrollY >= sectionTop - navHeight) {
                current = section.getAttribute('id');
            }
        });

        tabs.forEach(tab => {
            tab.classList.remove('border-primary', 'text-primary');
            tab.classList.add('border-transparent', 'text-[#9c7349]');
            if (tab.getAttribute('href') === `#${current}`) {
                tab.classList.add('border-primary', 'text-primary');
                tab.classList.remove('border-transparent', 'text-[#9c7349]');
            }
        });
    });
}
