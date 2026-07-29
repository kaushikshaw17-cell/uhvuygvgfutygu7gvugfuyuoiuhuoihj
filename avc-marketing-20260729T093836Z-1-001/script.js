/* ==========================================================================
   ASCEND VISUAL CREATIVES (AVC) — PREMIUM MOTION & INTERACTION LOGIC
   No heavy libraries · requestAnimationFrame · GPU-accelerated · 60 FPS
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* ──────────────────────────────────────────────────────────────────────
       1. Minimal & Unique Preloader (Completing Circle Ring & Line)
       ────────────────────────────────────────────────────────────────────── */
    const preloader = document.getElementById('preloader');
    const circleProgress = document.getElementById('preloader-circle');
    const lineProgress = document.getElementById('preloader-line');

    const totalDash = 264; // 2 * PI * r (42)
    const duration = 1200; // 1.2s smooth loading duration
    const startTime = performance.now();

    function updatePreloader(now) {
        const elapsed = now - startTime;
        const rawProgress = Math.min(100, (elapsed / duration) * 100);

        // Smooth cubic ease-out
        const easeProgress = 1 - Math.pow(1 - rawProgress / 100, 3);
        const currentPercent = easeProgress * 100;

        if (circleProgress) {
            const offset = totalDash - (totalDash * (currentPercent / 100));
            circleProgress.style.strokeDashoffset = offset;
        }
        if (lineProgress) {
            lineProgress.style.width = currentPercent + '%';
        }

        if (rawProgress < 100) {
            requestAnimationFrame(updatePreloader);
        } else {
            setTimeout(() => {
                if (preloader) preloader.classList.add('hidden');
                initGSAPAnimations();
                setTimeout(() => {
                    if (typeof ScrollTrigger !== 'undefined') {
                        ScrollTrigger.refresh();
                    }
                }, 100);
            }, 300);
        }
    }

    requestAnimationFrame(updatePreloader);


    /* ──────────────────────────────────────────────────────────────────────
       2. Mobile Navigation Drawer Toggle
       ────────────────────────────────────────────────────────────────────── */
    const mobileToggle = document.getElementById('mobile-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileToggle.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }


    /* ──────────────────────────────────────────────────────────────────────
       3. Glassmorphism Navbar on Scroll
       ────────────────────────────────────────────────────────────────────── */
    const navbar = document.getElementById('navbar');
    let lastScrollY = 0;
    let navTicking = false;

    function updateNavbar() {
        if (window.scrollY > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        navTicking = false;
    }

    window.addEventListener('scroll', () => {
        lastScrollY = window.scrollY;
        if (!navTicking) {
            requestAnimationFrame(updateNavbar);
            navTicking = true;
        }
    }, { passive: true });


    /* ──────────────────────────────────────────────────────────────────────
       4. Magnetic Custom Cursor
       ────────────────────────────────────────────────────────────────────── */
    const cursorDot = document.getElementById('cursor-dot');
    const cursorCircle = document.getElementById('cursor-circle');

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let circleX = mouseX;
    let circleY = mouseY;

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        if (cursorDot) {
            cursorDot.style.left = `${mouseX}px`;
            cursorDot.style.top = `${mouseY}px`;
        }
    });

    function animateCursor() {
        if (cursorCircle) {
            circleX += (mouseX - circleX) * 0.15;
            circleY += (mouseY - circleY) * 0.15;
            cursorCircle.style.left = `${circleX}px`;
            cursorCircle.style.top = `${circleY}px`;
        }
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    const interactables = document.querySelectorAll('a, button, input, textarea, .reel-card, .service-row, .ticker-link');
    interactables.forEach(el => {
        el.addEventListener('mouseenter', () => cursorCircle && cursorCircle.classList.add('active'));
        el.addEventListener('mouseleave', () => cursorCircle && cursorCircle.classList.remove('active'));
    });


    /* ══════════════════════════════════════════════════════════════════════
       5. SCROLL-REACTIVE AMBIENT ORB PARALLAX (Layer 3)
       Lightweight · requestAnimationFrame · GPU translate3d · 60 FPS
       No heavy libraries — pure vanilla JS
       ══════════════════════════════════════════════════════════════════════ */

    const ambientOrbs = [
        { el: document.getElementById('amb-1'), speedY: 0.15,  speedX: -0.06, offsetY: 0, offsetX: 0 },
        { el: document.getElementById('amb-2'), speedY: -0.12, speedX: 0.08,  offsetY: 0, offsetX: 0 },
        { el: document.getElementById('amb-3'), speedY: 0.13,  speedX: -0.04, offsetY: 0, offsetX: 0 },
        { el: document.getElementById('amb-4'), speedY: -0.09, speedX: 0.06,  offsetY: 0, offsetX: 0 },
        { el: document.getElementById('amb-5'), speedY: 0.10,  speedX: -0.05, offsetY: 0, offsetX: 0 },
        { el: document.getElementById('amb-6'), speedY: -0.14, speedX: 0.03,  offsetY: 0, offsetX: 0 },
        { el: document.getElementById('amb-7'), speedY: 0.11,  speedX: 0.07,  offsetY: 0, offsetX: 0 },
    ];

    // Current interpolated values (for smooth dampening)
    let currentScrollY = 0;
    let targetScrollY = 0;
    let orbAnimRunning = true;

    window.addEventListener('scroll', () => {
        targetScrollY = window.scrollY;
    }, { passive: true });

    function animateOrbs() {
        // Smooth exponential interpolation — feels organic, not 1:1 scroll
        currentScrollY += (targetScrollY - currentScrollY) * 0.04;

        for (let i = 0; i < ambientOrbs.length; i++) {
            const orb = ambientOrbs[i];
            if (!orb.el) continue;

            const dy = currentScrollY * orb.speedY;
            const dx = currentScrollY * orb.speedX;

            // GPU-accelerated transform
            orb.el.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
        }

        if (orbAnimRunning) {
            requestAnimationFrame(animateOrbs);
        }
    }
    animateOrbs();


    /* ══════════════════════════════════════════════════════════════════════
       6. GSAP & ScrollTrigger Animations (Layer existing)
       ══════════════════════════════════════════════════════════════════════ */

    function initGSAPAnimations() {
        if (typeof gsap === 'undefined') return;
        gsap.registerPlugin(ScrollTrigger);

        // Hero Entrance
        gsap.from('.hero-tagline', {
            y: 20,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out'
        });

        gsap.from('.hero-logo-img', {
            scale: 0.85,
            opacity: 0,
            duration: 1.4,
            delay: 0.15,
            ease: 'power3.out'
        });

        gsap.from('.hero-headline', {
            y: 40,
            opacity: 0,
            duration: 1,
            delay: 0.4,
            ease: 'power3.out'
        });

        gsap.from('.hero-ctas', {
            y: 30,
            opacity: 0,
            duration: 1,
            delay: 0.6,
            ease: 'power3.out'
        });

        gsap.from('.scroll-indicator', {
            opacity: 0,
            duration: 1,
            delay: 1.2,
            ease: 'power3.out'
        });

        // Stat Cards stagger reveal
        gsap.from('.stat-card', {
            scrollTrigger: {
                trigger: '.stats-grid',
                start: 'top 85%'
            },
            y: 50,
            opacity: 0,
            duration: 0.9,
            stagger: 0.2,
            ease: 'power3.out'
        });

        // Stat Number Count Up
        const statCards = document.querySelectorAll('.stat-card');
        statCards.forEach(card => {
            const numEl = card.querySelector('.stat-number');
            const targetVal = numEl.getAttribute('data-target');

            ScrollTrigger.create({
                trigger: card,
                start: 'top 85%',
                onEnter: () => {
                    gsap.fromTo(numEl,
                        { innerText: 0 },
                        {
                            innerText: targetVal,
                            duration: 2,
                            snap: { innerText: 1 },
                            ease: 'power2.out',
                            onUpdate: function() {
                                if (targetVal === '50')   numEl.innerText = Math.ceil(this.targets()[0].innerText) + '+';
                                if (targetVal === '20')   numEl.innerText = Math.ceil(this.targets()[0].innerText) + 'M+';
                                if (targetVal === '1300') numEl.innerText = Math.ceil(this.targets()[0].innerText) + '+';
                            }
                        }
                    );
                }
            });
        });

        // Work section title reveal
        gsap.from('.work-section .section-tag, .work-section .section-title-mixed, .work-section .section-description, .work-section .drag-link', {
            scrollTrigger: {
                trigger: '.work-section',
                start: 'top 80%'
            },
            y: 30,
            opacity: 0,
            duration: 0.8,
            stagger: 0.12,
            ease: 'power3.out'
        });

        // Reel cards stagger
        gsap.from('.reel-card', {
            scrollTrigger: {
                trigger: '.reels-track',
                start: 'top 90%'
            },
            x: 60,
            opacity: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power3.out'
        });

        // Service Row Stagger Reveal
        gsap.from('.service-row', {
            scrollTrigger: {
                trigger: '.services-list',
                start: 'top 80%'
            },
            y: 40,
            opacity: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power3.out'
        });

        // Contact section reveal
        gsap.from('.contact-left', {
            scrollTrigger: {
                trigger: '.contact-section',
                start: 'top 75%'
            },
            x: -40,
            opacity: 0,
            duration: 1,
            ease: 'power3.out'
        });

        gsap.from('.contact-form', {
            scrollTrigger: {
                trigger: '.contact-section',
                start: 'top 75%'
            },
            x: 40,
            opacity: 0,
            duration: 1,
            delay: 0.2,
            ease: 'power3.out'
        });

        // Brands marquee reveal
        gsap.from('.marquee-container', {
            scrollTrigger: {
                trigger: '.brands-section',
                start: 'top 85%'
            },
            opacity: 0,
            duration: 1.2,
            ease: 'power3.out'
        });
    }


    /* ──────────────────────────────────────────────────────────────────────
       7. Horizontal Reels Track Drag/Scroll Momentum
       ────────────────────────────────────────────────────────────────────── */
    const reelsTrackWrapper = document.querySelector('.reels-track-wrapper');
    let isDown = false;
    let startX;
    let scrollLeft;

    if (reelsTrackWrapper) {
        reelsTrackWrapper.addEventListener('mousedown', (e) => {
            isDown = true;
            startX = e.pageX - reelsTrackWrapper.offsetLeft;
            scrollLeft = reelsTrackWrapper.scrollLeft;
        });

        reelsTrackWrapper.addEventListener('mouseleave', () => isDown = false);
        reelsTrackWrapper.addEventListener('mouseup', () => isDown = false);

        reelsTrackWrapper.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - reelsTrackWrapper.offsetLeft;
            const walk = (x - startX) * 2;
            reelsTrackWrapper.scrollLeft = scrollLeft - walk;
        });
    }


    /* ──────────────────────────────────────────────────────────────────────
       8. Contact Form & Glass Success Modal
       ────────────────────────────────────────────────────────────────────── */
    const contactForm = document.getElementById('contact-form');
    const successModal = document.getElementById('success-modal');
    const closeSuccessBtn = document.getElementById('close-success');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            successModal.classList.add('active');
            contactForm.reset();
        });
    }

    if (closeSuccessBtn) {
        closeSuccessBtn.addEventListener('click', () => {
            successModal.classList.remove('active');
        });
    }

});
