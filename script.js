/*
 * ============================================================
 * WebGercep — Application Logic
 * ============================================================
 * Pencipta     : Tim WebGercep
 * Tahun Cipta  : 2026
 * © 2026 WebGercep — Hak Cipta Dilindungi.
 *
 * Vanilla JavaScript (tanpa framework/library eksternal).
 * Mencakup: SPA navigation, FAQ accordion, scroll progress,
 * animated counter, intersection-observer reveals, portfolio
 * filter, hamburger menu mobile, cursor follower bertema kilat.
 *
 * Dilindungi UU No. 28 Tahun 2014 tentang Hak Cipta.
 * ============================================================
 */

(function () {
    'use strict';

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ===== SPA Navigation ===== */
    window.nav = function (sectionId) {
        const sections = document.querySelectorAll('section');
        const buttons = document.querySelectorAll('.nav-links button');

        sections.forEach(sec => {
            if (sec.classList.contains('active')) sec.style.opacity = '0';
        });

        setTimeout(() => {
            sections.forEach(sec => sec.classList.remove('active'));

            const target = document.getElementById(sectionId);
            if (!target) return;
            target.classList.add('active');
            void target.offsetWidth;
            target.style.opacity = '1';

            observeReveals();
            triggerCounters(target);
        }, prefersReducedMotion ? 0 : 280);

        buttons.forEach(btn => btn.classList.remove('active'));
        const activeBtn = document.getElementById('btn-' + sectionId);
        if (activeBtn) activeBtn.classList.add('active');

        closeMobileMenu();
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    };

    /* ===== FAQ Accordion ===== */
    window.toggleFaq = function (el) {
        const item = el.parentElement;
        item.classList.toggle('active');
        const span = el.querySelector('.faq-icon');
        if (span) span.textContent = item.classList.contains('active') ? '−' : '+';
    };

    /* ===== Reveal on scroll (Intersection Observer) ===== */
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    function observeReveals() {
        const active = document.querySelector('section.active');
        if (!active) return;
        active.querySelectorAll('.reveal').forEach(el => {
            el.classList.remove('visible');
            revealObserver.observe(el);
        });
    }

    /* ===== Animated Number Counter ===== */
    function animateCounter(el) {
        if (el.dataset.animated === '1') return;
        const target = parseFloat(el.dataset.target);
        if (isNaN(target)) return;
        el.dataset.animated = '1';

        const prefix = el.dataset.prefix || '';
        const suffix = el.dataset.suffix || '';
        const duration = prefersReducedMotion ? 0 : 1600;

        if (duration === 0) {
            el.textContent = prefix + target + suffix;
            return;
        }

        const startTime = performance.now();

        function tick(now) {
            const progress = Math.min((now - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = target * eased;
            const display = target % 1 === 0 ? Math.floor(current) : current.toFixed(1);
            el.textContent = prefix + display + suffix;
            if (progress < 1) requestAnimationFrame(tick);
            else el.textContent = prefix + target + suffix;
        }
        requestAnimationFrame(tick);
    }

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.4 });

    function triggerCounters(scope) {
        const root = scope || document;
        root.querySelectorAll('.counter').forEach(el => {
            el.dataset.animated = '';
            counterObserver.observe(el);
        });
    }

    /* ===== Scroll Progress Bar ===== */
    const scrollBar = document.getElementById('scrollProgress');
    const mainNav = document.getElementById('mainNav');

    function updateScroll() {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        if (scrollBar) scrollBar.style.width = pct + '%';
        if (mainNav) mainNav.classList.toggle('scrolled', scrollTop > 20);
    }
    window.addEventListener('scroll', updateScroll, { passive: true });

    /* ===== Hamburger Menu (Mobile) ===== */
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    function closeMobileMenu() {
        if (!hamburger || !navLinks) return;
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        navLinks.classList.remove('open');
    }
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            const open = hamburger.classList.toggle('open');
            hamburger.setAttribute('aria-expanded', String(open));
            navLinks.classList.toggle('open', open);
        });
    }

    /* ===== Portfolio Filter ===== */
    const filterTabs = document.querySelectorAll('.filter-tab');
    const portfolioCards = document.querySelectorAll('.portfolio-card');

    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const filter = tab.dataset.filter;
            portfolioCards.forEach(card => {
                const cat = card.dataset.category;
                const show = filter === 'all' || cat === filter || cat === 'all';
                card.classList.toggle('hidden', !show);
                if (show) {
                    card.classList.remove('filtering');
                    void card.offsetWidth;
                    card.classList.add('filtering');
                }
            });
        });
    });

    /* ===== Cursor Follower (lightning bolt) ===== */
    const cursorBolt = document.getElementById('cursorBolt');
    if (cursorBolt && !prefersReducedMotion && window.matchMedia('(hover: hover)').matches) {
        let mouseX = 0, mouseY = 0;
        let boltX = 0, boltY = 0;
        let visible = false;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            if (!visible) {
                cursorBolt.classList.add('visible');
                visible = true;
            }
        });
        document.addEventListener('mouseleave', () => {
            cursorBolt.classList.remove('visible');
            visible = false;
        });

        document.querySelectorAll('a, button, .card, .filter-tab, .faq-q').forEach(el => {
            el.addEventListener('mouseenter', () => cursorBolt.classList.add('hover'));
            el.addEventListener('mouseleave', () => cursorBolt.classList.remove('hover'));
        });

        function followLoop() {
            boltX += (mouseX - boltX) * 0.18;
            boltY += (mouseY - boltY) * 0.18;
            cursorBolt.style.transform = `translate(${boltX}px, ${boltY}px) translate(-50%, -50%)`;
            requestAnimationFrame(followLoop);
        }
        requestAnimationFrame(followLoop);
    }

    /* ===== DOM Ready Setup ===== */
    document.addEventListener('DOMContentLoaded', () => {
        const activeSection = document.querySelector('section.active');
        if (activeSection) activeSection.style.opacity = '1';

        const revealSelectors = [
            '.hero-badge', '.hero-left h1', '.hero-left p', '.hero-btns',
            '.hero-mini-stats', '.hero-right',
            '.card', '.feature', '.stat-item',
            '.section-head', '.banner-cta', '.faq-item',
            '.catatan', '.filter-tabs',
            '.testi-featured', '.testi-small'
        ];
        document.querySelectorAll(revealSelectors.join(',')).forEach(el => {
            el.classList.add('reveal');
        });

        observeReveals();
        triggerCounters(activeSection);
        updateScroll();
    });
})();
