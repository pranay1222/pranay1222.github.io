/* ═══════════════════════════════════════════════════════════
   PORTFOLIO WEBSITE — JAVASCRIPT
   akshtt.me editorial transitions + ReactBits Pro motion
   ═══════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;

    let heroEntranceTriggered = false;
    let triggerHeroEntrance = () => {};

    // ── 1. COUNTER PRELOADER + 6-COLUMN CURTAIN WIPE (akshtt.me) ──
    function initPreloaderAndCurtain() {
        const preloader = document.getElementById('preloader');
        const countEl = document.getElementById('preloaderCount');
        const curtain = document.getElementById('curtainGrid');
        const curtainCols = curtain ? curtain.querySelectorAll('.curtain-col') : [];

        if (!preloader || !curtain || prefersReducedMotion) {
            if (preloader) preloader.remove();
            if (curtain) curtain.remove();
            triggerHeroEntrance();
            return;
        }

        curtainCols.forEach((col, i) => {
            col.style.transitionDelay = `${i * 45}ms`;
        });

        let finished = false;
        const duration = 820;
        const start = performance.now();

        function openCurtain() {
            if (finished) return;
            finished = true;
            if (countEl) countEl.textContent = '100';
            preloader.classList.add('is-done');
            curtain.classList.add('is-open');

            setTimeout(() => {
                triggerHeroEntrance();
            }, 260);

            setTimeout(() => {
                curtain.classList.add('is-hidden');
            }, 1150);
        }

        preloader.addEventListener('click', openCurtain);

        function tick(now) {
            if (finished) return;
            const elapsed = now - start;
            const progress = Math.min(1, elapsed / duration);
            const eased = 1 - Math.pow(1 - progress, 2.2);
            const val = Math.min(100, Math.round(eased * 100));

            if (countEl) {
                countEl.textContent = String(val).padStart(3, '0');
            }

            if (progress < 1) {
                requestAnimationFrame(tick);
            } else {
                setTimeout(openCurtain, 100);
            }
        }

        requestAnimationFrame(tick);
        // Safety fallback so content is never blocked
        setTimeout(openCurtain, 1600);
    }


    // ── 2. TYPING EFFECT ──
    const typingElement = document.getElementById('typing-text');
    const roles = [
        'Backend Software Developer',
        'Java & JDBC Engineer',
        'Node.js & Express Developer',
        'AI API Tool Builder',
        '150+ DSA Problem Solver',
        'B.Tech CSE (AI & ML) Student'
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const TYPING_SPEED = 78;
    const DELETING_SPEED = 38;
    const PAUSE_AFTER_TYPING = 2000;
    const PAUSE_AFTER_DELETING = 380;

    function typeWriter() {
        if (!typingElement) return;
        const currentRole = roles[roleIndex];

        if (!isDeleting) {
            typingElement.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;

            if (charIndex === currentRole.length) {
                isDeleting = true;
                setTimeout(typeWriter, PAUSE_AFTER_TYPING);
                return;
            }
            setTimeout(typeWriter, TYPING_SPEED);
        } else {
            typingElement.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;

            if (charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                setTimeout(typeWriter, PAUSE_AFTER_DELETING);
                return;
            }
            setTimeout(typeWriter, DELETING_SPEED);
        }
    }

    typeWriter();


    // ── 3. SCROLL PROGRESS HAIRLINE ──
    const scrollProgress = document.getElementById('scrollProgress');
    let scrollRaf = false;

    function updateScrollProgress() {
        if (!scrollProgress) return;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
        scrollProgress.style.transform = `scaleX(${ratio})`;
    }


    // ── 4. DOTTED WAVES (Hero Ambient Canvas) ──
    function initDottedWaves() {
        const canvas = document.getElementById('dottedWavesCanvas');
        const heroSection = document.getElementById('home');
        if (!canvas || !heroSection || prefersReducedMotion) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let width = 0;
        let height = 0;
        let dpr = 1;
        let animId = null;
        let isHeroVisible = true;

        const pointer = { x: -9999, y: -9999, active: false };
        const SPACING = 28;
        const BASE_SIZE = 1.8;

        function resize() {
            const rect = heroSection.getBoundingClientRect();
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = rect.width;
            height = rect.height;
            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }

        resize();
        window.addEventListener('resize', resize);

        if (hasFinePointer) {
            heroSection.addEventListener('mousemove', (e) => {
                const rect = heroSection.getBoundingClientRect();
                pointer.x = e.clientX - rect.left;
                pointer.y = e.clientY - rect.top;
                pointer.active = true;
            });

            heroSection.addEventListener('mouseleave', () => {
                pointer.active = false;
            });
        }

        const heroObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                isHeroVisible = entry.isIntersecting;
                if (isHeroVisible && !animId) {
                    animId = requestAnimationFrame(draw);
                }
            });
        }, { threshold: 0.05 });

        heroObserver.observe(heroSection);

        function draw(now) {
            if (!isHeroVisible) {
                animId = null;
                return;
            }

            const t = now * 0.0012;
            ctx.clearRect(0, 0, width, height);

            const cols = Math.ceil(width / SPACING) + 1;
            const rows = Math.ceil(height / SPACING) + 1;
            const offsetX = (width - (cols - 1) * SPACING) / 2;
            const offsetY = (height - (rows - 1) * SPACING) / 2;

            for (let r = 0; r < rows; r++) {
                const baseY = offsetY + r * SPACING;
                for (let c = 0; c < cols; c++) {
                    const baseX = offsetX + c * SPACING;

                    const wave =
                        Math.sin(c * 0.28 + t * 0.9) * 0.5 +
                        Math.cos(r * 0.24 - t * 0.7) * 0.5;
                    const crest = (wave + 1) * 0.5;

                    let rippleBoost = 0;
                    let liftY = Math.sin(c * 0.22 + r * 0.18 + t) * 2.5;

                    if (pointer.active) {
                        const dx = baseX - pointer.x;
                        const dy = baseY - pointer.y;
                        const dist = Math.hypot(dx, dy);
                        if (dist < 170) {
                            const influence = 1 - dist / 170;
                            rippleBoost = influence * 0.55;
                            liftY -= Math.sin(dist * 0.07 - t * 4) * influence * 5;
                        }
                    }

                    const radius = BASE_SIZE + crest * 1.1 + rippleBoost * 1.8;
                    const alpha = Math.min(0.55, 0.08 + crest * 0.16 + rippleBoost * 0.4);

                    ctx.fillStyle = `rgba(116, 220, 56, ${alpha.toFixed(3)})`;
                    ctx.beginPath();
                    ctx.arc(baseX, baseY + liftY, radius, 0, Math.PI * 2);
                    ctx.fill();
                }
            }

            animId = requestAnimationFrame(draw);
        }

        animId = requestAnimationFrame(draw);
    }

    initDottedWaves();


    // ── 5. RANDOMIZED PER-CHAR FLICKER REVEAL (akshtt.me Hero Tagline) ──
    const immediateRandomEls = [];

    function initRandomCharReveal() {
        const els = document.querySelectorAll('[data-random-reveal]');
        if (!els.length || prefersReducedMotion) return;

        function splitChars(el) {
            const text = el.textContent.trim();
            el.textContent = '';
            const chars = [];
            for (const ch of text) {
                const span = document.createElement('span');
                span.className = 'rand-char';
                span.textContent = ch === ' ' ? '\u00A0' : ch;
                span.style.transitionDelay = `${Math.floor(Math.random() * 480)}ms`;
                el.appendChild(span);
                chars.push(span);
            }
            return chars;
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const chars = entry.target._randChars || [];
                    chars.forEach((c) => c.classList.add('is-visible'));
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        els.forEach((el) => {
            el._randChars = splitChars(el);
            if (el.closest('#home')) {
                immediateRandomEls.push(el);
            } else {
                observer.observe(el);
            }
        });
    }

    initRandomCharReveal();


    // ── 6. MASKED WORD / LINE RISE (akshtt.me Headings & Footer) ──
    const immediateMaskEls = [];

    function initMaskedRise() {
        const targets = document.querySelectorAll('[data-masked-rise]');
        if (!targets.length || prefersReducedMotion) return;

        function prepareMasks(el) {
            let idx = 0;
            const wordEls = [];

            function walk(node) {
                const children = Array.from(node.childNodes);
                children.forEach((child) => {
                    if (child.nodeType === Node.TEXT_NODE) {
                        const tokens = child.textContent.split(/(\s+)/);
                        const frag = document.createDocumentFragment();
                        tokens.forEach((token) => {
                            if (!token) return;
                            if (/^\s+$/.test(token)) {
                                frag.appendChild(document.createTextNode(' '));
                            } else {
                                const wrap = document.createElement('span');
                                wrap.className = 'mask-word-wrap';
                                const inner = document.createElement('span');
                                inner.className = 'mask-word';
                                inner.textContent = token;
                                inner.style.transitionDelay = `${idx * 55}ms`;
                                idx++;
                                wrap.appendChild(inner);
                                frag.appendChild(wrap);
                                wordEls.push(inner);
                            }
                        });
                        node.replaceChild(frag, child);
                    } else if (child.nodeType === Node.ELEMENT_NODE) {
                        walk(child);
                    }
                });
            }

            walk(el);
            return wordEls;
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const words = entry.target._maskWords || [];
                    words.forEach((w) => w.classList.add('is-visible'));
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.05, rootMargin: '0px 0px -15px 0px' });

        targets.forEach((el) => {
            el._maskWords = prepareMasks(el);
            if (el.getAttribute('data-masked-rise') === 'immediate') {
                immediateMaskEls.push(el);
            } else {
                observer.observe(el);
            }
        });
    }

    initMaskedRise();

    // Wire hero entrance callback so it fires right as preloader curtain opens
    triggerHeroEntrance = () => {
        if (heroEntranceTriggered) return;
        heroEntranceTriggered = true;
        immediateMaskEls.forEach((el) => {
            (el._maskWords || []).forEach((w) => w.classList.add('is-visible'));
        });
        immediateRandomEls.forEach((el) => {
            (el._randChars || []).forEach((c) => c.classList.add('is-visible'));
        });
    };

    initPreloaderAndCurtain();


    // ── 7. BLUR HIGHLIGHT (About Bio Key Phrases Sweep) ──
    function initBlurHighlight() {
        const bioContainer = document.querySelector('[data-blur-highlight]');
        if (!bioContainer) return;

        if (prefersReducedMotion) {
            bioContainer.classList.add('is-focused');
            bioContainer.querySelectorAll('.blur-hl').forEach((hl) => hl.classList.add('is-lit'));
            return;
        }

        const bioObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                bioContainer.classList.add('is-focused');
                const highlights = bioContainer.querySelectorAll('.blur-hl');
                highlights.forEach((hl, idx) => {
                    setTimeout(() => hl.classList.add('is-lit'), 380 + idx * 170);
                });
                bioObserver.unobserve(bioContainer);
            });
        }, { threshold: 0.25 });

        bioObserver.observe(bioContainer);
    }

    initBlurHighlight();


    // ── 8. DEPTH CARD 3D TILT + FRAME BORDER SPOTLIGHT ──
    function initInteractiveCards() {
        if (!hasFinePointer || prefersReducedMotion) return;

        document.querySelectorAll('[data-frame-border]').forEach((card) => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
                card.style.setProperty('--my', `${e.clientY - rect.top}px`);
            });
        });

        document.querySelectorAll('[data-depth-card]').forEach((card) => {
            const MAX_ROTATION = 5.5;

            card.addEventListener('mouseenter', () => {
                card.classList.add('is-tilting');
            });

            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const nx = (x / rect.width) * 2 - 1;
                const ny = (y / rect.height) * 2 - 1;

                const rx = (-ny * MAX_ROTATION).toFixed(2);
                const ry = (nx * MAX_ROTATION).toFixed(2);

                card.style.setProperty('--mx', `${x}px`);
                card.style.setProperty('--my', `${y}px`);
                card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-5px) scale3d(1.012, 1.012, 1.012)`;
            });

            card.addEventListener('mouseleave', () => {
                card.classList.remove('is-tilting');
                card.style.transform = '';
            });
        });
    }

    initInteractiveCards();


    // ── 9. SUBTLE SCROLL PARALLAX + NAVBAR + SCROLL PROGRESS ──
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    const backToTopBtn = document.getElementById('backToTop');
    const footerBackTop = document.getElementById('footerBackTop');
    const navbar = document.querySelector('.navbar');
    const parallaxEls = document.querySelectorAll('[data-parallax]');

    function updateParallax() {
        if (prefersReducedMotion || window.innerWidth <= 768) return;
        const scrollY = window.scrollY;
        parallaxEls.forEach((el) => {
            const speed = parseFloat(el.getAttribute('data-parallax')) || 0;
            const rect = el.getBoundingClientRect();
            if (rect.bottom > -200 && rect.top < window.innerHeight + 200) {
                const offset = (scrollY * speed).toFixed(1);
                el.style.transform = `translate3d(0, ${offset}px, 0)`;
            }
        });
    }

    function onScroll() {
        if (!scrollRaf) {
            scrollRaf = true;
            requestAnimationFrame(() => {
                scrollRaf = false;
                updateScrollProgress();
                updateParallax();
            });
        }

        const scrollY = window.scrollY;
        const navThreshold = scrollY + 160;

        sections.forEach((section) => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (navThreshold >= sectionTop && navThreshold < sectionTop + sectionHeight) {
                navLinks.forEach((link) => {
                    link.classList.remove('active');
                    if (link.getAttribute('data-section') === sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });

        if (backToTopBtn) {
            backToTopBtn.classList.toggle('visible', scrollY > 500);
        }

        if (navbar) {
            navbar.style.top = scrollY > 100 ? '0.75rem' : '1.25rem';
        }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    updateScrollProgress();

    const scrollTopFn = () => window.scrollTo({ top: 0, behavior: 'smooth' });
    if (backToTopBtn) backToTopBtn.addEventListener('click', scrollTopFn);
    if (footerBackTop) footerBackTop.addEventListener('click', scrollTopFn);


    // ── 10. STAT COUNTER ANIMATION ──
    const statNumbers = document.querySelectorAll('.stat-number');
    let statsAnimated = false;

    function animateCounters() {
        const duration = 1100;
        const startTime = performance.now();

        function step(now) {
            const elapsed = now - startTime;
            const progress = Math.min(1, elapsed / duration);
            const eased = 1 - Math.pow(1 - progress, 3);

            statNumbers.forEach((stat) => {
                const target = parseInt(stat.getAttribute('data-target'), 10);
                stat.textContent = Math.round(target * eased);
            });

            if (progress < 1) {
                requestAnimationFrame(step);
            } else {
                statNumbers.forEach((stat) => {
                    stat.textContent = stat.getAttribute('data-target');
                });
            }
        }

        requestAnimationFrame(step);
    }

    const statsBar = document.querySelector('.stats-bar');
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting && !statsAnimated) {
                statsAnimated = true;
                animateCounters();
            }
        });
    }, { threshold: 0.25 });

    if (statsBar) {
        statsObserver.observe(statsBar);
    }


    // ── 11. SCROLL REVEAL ANIMATIONS ──
    const revealElements = document.querySelectorAll(
        '.skill-category, .project-card, .cert-card, .contact-card, ' +
        '.about-image-wrapper, .about-content, .highlight-item, .stat-card'
    );

    revealElements.forEach((el) => el.classList.add('reveal'));

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

    revealElements.forEach((el) => revealObserver.observe(el));


    // ── 12. PROJECT FILTER ──
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            filterBtns.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            projectCards.forEach((card) => {
                const category = card.getAttribute('data-category');

                if (filter === 'all' || category === filter) {
                    card.classList.remove('hidden');
                    card.classList.add('revealed');
                    card.style.animation = 'fadeInUp 0.4s ease forwards';
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });


    // ── 13. SMOOTH SCROLL FOR NAV LINKS ──
    navLinks.forEach((link) => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });


    // ── 14. CONTACT FORM HANDLER ──
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const firstName = document.getElementById('firstName').value;
            const lastName = document.getElementById('lastName').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;

            const mailtoLink = `mailto:pranaybanait221204@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent('From: ' + firstName + ' ' + lastName + ' (' + email + ')\n\n' + message)}`;
            window.location.href = mailtoLink;

            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;

            submitBtn.innerHTML = '<i class="fas fa-check"></i> Preparing Email...';
            submitBtn.style.background = '#22c55e';
            submitBtn.disabled = true;

            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.style.background = '';
                submitBtn.disabled = false;
                contactForm.reset();
            }, 3000);
        });
    }
});

// ── FADE IN UP ANIMATION (for project filter) ──
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);
