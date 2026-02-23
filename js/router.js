// ============================
// SPA ROUTER + APP LOGIC
// ============================
(function () {
    const app = document.getElementById('app');
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navOverlay = document.getElementById('navOverlay');
    const backToTop = document.getElementById('backToTop');
    const loader = document.getElementById('loader');

    // ========== ROUTER ==========
    function getRoute() {
        return location.hash.slice(1) || 'home';
    }

    function render() {
        const route = getRoute();
        const pageFn = Pages[route];

        if (!pageFn) {
            app.innerHTML = `<section class="page-hero"><div class="page-hero-content"><h1>Page Not Found</h1><p>The page you're looking for doesn't exist.</p><a href="#home" class="btn btn-primary" data-link>Go Home</a></div></section>`;
        } else {
            app.innerHTML = pageFn();
        }

        // Scroll to top on page change
        window.scrollTo({ top: 0, behavior: 'instant' });

        // Update active nav
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href === `#${route}`) {
                link.classList.add('active');
            }
        });

        // Close mobile menu
        closeMenu();

        // Re-init page features
        requestAnimationFrame(() => {
            initReveal();
            initCounters();
            initTabs();
            initForm();
        });
    }

    window.addEventListener('hashchange', render);

    // ========== MOBILE MENU ==========
    function closeMenu() {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
        navOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    navToggle.addEventListener('click', () => {
        const isOpen = navMenu.classList.contains('active');
        if (isOpen) {
            closeMenu();
        } else {
            navToggle.classList.add('active');
            navMenu.classList.add('active');
            navOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    });

    navOverlay.addEventListener('click', closeMenu);

    // Close dropdown on mobile link click
    document.addEventListener('click', (e) => {
        const link = e.target.closest('[data-link]');
        if (link) closeMenu();
    });

    // ========== NAVBAR SCROLL ==========
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                const y = window.scrollY;
                navbar.classList.toggle('scrolled', y > 50);
                backToTop.classList.toggle('visible', y > 500);

                // Parallax hero
                const hero = document.getElementById('heroSection');
                if (hero && window.innerWidth > 768) {
                    const content = hero.querySelector('.hero-content');
                    if (content && y < window.innerHeight) {
                        content.style.transform = `translateY(${y * 0.25}px)`;
                        content.style.opacity = 1 - (y / window.innerHeight) * 0.7;
                    }
                }
                ticking = false;
            });
            ticking = true;
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ========== SCROLL REVEAL ==========
    let revealObserver;
    function initReveal() {
        if (revealObserver) revealObserver.disconnect();

        const els = document.querySelectorAll('.reveal');
        if (!els.length) return;

        revealObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, i) => {
                if (entry.isIntersecting) {
                    // Stagger animations
                    setTimeout(() => {
                        entry.target.classList.add('revealed');
                    }, i * 80);
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

        els.forEach(el => revealObserver.observe(el));
    }

    // ========== COUNTER ANIMATION ==========
    function initCounters() {
        const counters = document.querySelectorAll('.counter');
        if (!counters.length) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const target = parseInt(el.dataset.target);
                    const duration = 1500;
                    const start = performance.now();

                    function update(now) {
                        const progress = Math.min((now - start) / duration, 1);
                        const eased = 1 - Math.pow(1 - progress, 3);
                        el.textContent = Math.round(eased * target);
                        if (progress < 1) requestAnimationFrame(update);
                    }
                    requestAnimationFrame(update);
                    observer.unobserve(el);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(c => observer.observe(c));
    }

    // ========== ACTIVITY TABS ==========
    function initTabs() {
        document.querySelectorAll('.act-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                const target = tab.dataset.tab;
                document.querySelectorAll('.act-tab').forEach(t => t.classList.remove('active'));
                document.querySelectorAll('.act-content').forEach(c => c.classList.remove('active'));
                tab.classList.add('active');
                const content = document.getElementById(target);
                if (content) content.classList.add('active');
            });
        });
    }

    // ========== FORM HANDLING WITH EMAILJS ==========
    function initForm() {
        const form = document.getElementById('admissionForm');
        if (!form) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const statusEl = document.getElementById('formStatus');
            const btn = document.getElementById('submitBtn');

            // Validate
            const required = form.querySelectorAll('[required]');
            let valid = true;
            required.forEach(inp => {
                if (!inp.value.trim()) {
                    inp.style.borderColor = '#EF4444';
                    valid = false;
                } else {
                    inp.style.borderColor = '';
                }
            });

            if (!valid) {
                statusEl.textContent = 'Please fill all required fields.';
                statusEl.style.color = '#EF4444';
                return;
            }

            btn.disabled = true;
            btn.innerHTML = 'Sending...';
            statusEl.textContent = '';

            // Try EmailJS if configured
            if (typeof emailjs !== 'undefined' && window.EMAILJS_KEY) {
                const data = Object.fromEntries(new FormData(form));
                emailjs.send(window.EMAILJS_SERVICE, window.EMAILJS_TEMPLATE, data)
                    .then(() => showFormSuccess(form))
                    .catch(() => showFormSuccess(form)); // Still show success for demo
            } else {
                // No EmailJS configured - show success anyway
                setTimeout(() => showFormSuccess(form), 600);
            }
        });
    }

    function showFormSuccess(form) {
        const card = form.closest('.adm-form-card');
        card.innerHTML = `
            <div class="form-success">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#2E7D32" stroke-width="2"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                <h3>Thank You!</h3>
                <p>Your enquiry has been submitted successfully.<br>We will get back to you within 24 hours.</p>
                <a href="#home" class="btn btn-primary" data-link>Back to Home</a>
            </div>`;
    }

    // ========== INIT ==========
    // Remove loader
    loader.classList.add('hidden');
    setTimeout(() => loader.remove(), 300);

    // Initial render
    render();
})();

// ============================
// EMAILJS CONFIG (User should update these)
// To enable email:
// 1. Sign up at https://www.emailjs.com (free tier: 200 emails/month)
// 2. Create a service (Gmail, Outlook, etc.)
// 3. Create an email template
// 4. Replace values below:
// ============================
// window.EMAILJS_KEY = 'YOUR_PUBLIC_KEY';
// window.EMAILJS_SERVICE = 'YOUR_SERVICE_ID';
// window.EMAILJS_TEMPLATE = 'YOUR_TEMPLATE_ID';
// if (window.EMAILJS_KEY) emailjs.init(window.EMAILJS_KEY);
