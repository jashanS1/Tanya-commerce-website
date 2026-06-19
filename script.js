/* ============================================
   TANYA COMMERCE INSTITUTE — Premium JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ==================== NAVBAR SCROLL ====================
    const navbar = document.getElementById('navbar');
    const backToTop = document.getElementById('back-to-top');
    let lastScroll = 0;

    const handleScroll = () => {
        const scrollY = window.scrollY;

        // Navbar state
        if (scrollY > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Back to top visibility
        if (scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }

        lastScroll = scrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    // Back to top click
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ==================== MOBILE MENU ====================
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // ==================== ACTIVE NAV LINK ====================
    const sections = document.querySelectorAll('section[id]');

    const updateActiveNav = () => {
        const scrollY = window.scrollY + 150;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    };

    window.addEventListener('scroll', updateActiveNav, { passive: true });

    // ==================== HERO ANIMATIONS ====================
    const heroAnimateElements = document.querySelectorAll('.hero .animate-in');
    setTimeout(() => {
        heroAnimateElements.forEach((el, index) => {
            setTimeout(() => {
                el.classList.add('visible');
            }, index * 150);
        });
    }, 300);

    // ==================== SCROLL ANIMATIONS ====================
    const animateOnScroll = () => {
        const elements = document.querySelectorAll(
            '.course-card, .why-card, .review-card, .process-step, ' +
            '.faq-item, .about-feature, .about-image-wrapper, ' +
            '.contact-info-card, .gallery-item, .section-header, ' +
            '.about-text, .about-visual, .rating-big, .reviews-cta, ' +
            '.contact-form-wrapper, .contact-info-wrapper'
        );

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        elements.forEach((el, index) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = `all 0.6s cubic-bezier(0.22, 1, 0.36, 1) ${(index % 6) * 0.08}s`;
            observer.observe(el);
        });
    };

    animateOnScroll();

    // ==================== COUNTER ANIMATION ====================
    const animateCounters = () => {
        const counters = document.querySelectorAll('.stat-number[data-count]');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const target = parseFloat(el.dataset.count);
                    const duration = 2000;
                    const startTime = performance.now();
                    const isDecimal = target % 1 !== 0;

                    const updateCounter = (currentTime) => {
                        const elapsed = currentTime - startTime;
                        const progress = Math.min(elapsed / duration, 1);
                        const eased = 1 - Math.pow(1 - progress, 3); // Ease-out cubic

                        const current = eased * target;

                        if (isDecimal) {
                            el.textContent = current.toFixed(1);
                        } else {
                            el.textContent = Math.floor(current).toLocaleString() + '+';
                        }

                        if (progress < 1) {
                            requestAnimationFrame(updateCounter);
                        } else {
                            if (isDecimal) {
                                el.textContent = target.toFixed(1);
                            } else {
                                el.textContent = target.toLocaleString() + '+';
                            }
                        }
                    };

                    requestAnimationFrame(updateCounter);
                    observer.unobserve(el);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(counter => observer.observe(counter));
    };

    animateCounters();

    // ==================== FAQ ACCORDION ====================
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');

        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Close all
            faqItems.forEach(faq => {
                faq.classList.remove('active');
                faq.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
            });

            // Open clicked (if it wasn't already open)
            if (!isActive) {
                item.classList.add('active');
                question.setAttribute('aria-expanded', 'true');
            }
        });
    });

    // ==================== CONTACT FORM ====================
    const contactForm = document.getElementById('contact-form');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);

        // Store in localStorage as CMS placeholder
        const enquiries = JSON.parse(localStorage.getItem('tci_enquiries') || '[]');
        enquiries.push({
            ...data,
            timestamp: new Date().toISOString(),
            id: Date.now()
        });
        localStorage.setItem('tci_enquiries', JSON.stringify(enquiries));

        // Show success
        const formWrapper = contactForm.closest('.contact-form-wrapper');
        formWrapper.innerHTML = `
            <div class="form-success">
                <div class="form-success-icon">✅</div>
                <h3>Thank You!</h3>
                <p>Your enquiry has been submitted successfully. We will contact you shortly.</p>
                <br>
                <button class="btn btn-primary" onclick="location.reload()" style="margin: 0 auto;">
                    Send Another Enquiry
                </button>
            </div>
        `;
    });

    // ==================== SMOOTH SCROLL for all anchor links ====================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // ==================== PARALLAX EFFECT (Subtle) ====================
    const heroShapes = document.querySelectorAll('.hero-shape');

    window.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 2;
        const y = (e.clientY / window.innerHeight - 0.5) * 2;

        heroShapes.forEach((shape, i) => {
            const speed = (i + 1) * 8;
            shape.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
        });
    });

    // ==================== CMS ADMIN HELPER (localStorage based) ====================
    window.TCIAdmin = {
        getEnquiries: () => {
            return JSON.parse(localStorage.getItem('tci_enquiries') || '[]');
        },

        clearEnquiries: () => {
            localStorage.removeItem('tci_enquiries');
            console.log('All enquiries cleared.');
        },

        exportEnquiries: () => {
            const data = JSON.parse(localStorage.getItem('tci_enquiries') || '[]');
            const csv = [
                ['Name', 'Phone', 'Email', 'Course', 'Message', 'Timestamp'].join(','),
                ...data.map(d => [
                    `"${d.name || ''}"`,
                    `"${d.phone || ''}"`,
                    `"${d.email || ''}"`,
                    `"${d.course || ''}"`,
                    `"${(d.message || '').replace(/"/g, '""')}"`,
                    `"${d.timestamp || ''}"`
                ].join(','))
            ].join('\n');

            const blob = new Blob([csv], { type: 'text/csv' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `tci_enquiries_${new Date().toISOString().split('T')[0]}.csv`;
            a.click();
            URL.revokeObjectURL(url);
        },

        // Site config (editable CMS placeholder)
        getConfig: () => {
            return JSON.parse(localStorage.getItem('tci_config') || '{}');
        },

        updateConfig: (key, value) => {
            const config = JSON.parse(localStorage.getItem('tci_config') || '{}');
            config[key] = value;
            localStorage.setItem('tci_config', JSON.stringify(config));
            console.log(`Config updated: ${key} = ${value}`);
        }
    };

    console.log(
        '%c🎓 Tanya Commerce Institute — Website Admin\n' +
        '%cUse TCIAdmin.getEnquiries() to view form submissions\n' +
        'Use TCIAdmin.exportEnquiries() to export as CSV\n' +
        'Use TCIAdmin.clearEnquiries() to clear all data',
        'font-size: 16px; font-weight: bold; color: #d97706;',
        'font-size: 12px; color: #63637a;'
    );
});
