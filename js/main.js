/**
 * My Petz Vet — Main JavaScript
 * Premium Veterinary Clinic — Interaction & Animations
 */

document.addEventListener('DOMContentLoaded', () => {

    /* ----------------------------------------------------------------
       HAMBURGER MENU
    ---------------------------------------------------------------- */
    const hamburger   = document.getElementById('hamburger');
    const navLinks    = document.getElementById('navLinks');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('open');
            navLinks.classList.toggle('open');
        });

        // Close menu when a link is clicked
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('open');
                navLinks.classList.remove('open');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.navbar')) {
                hamburger.classList.remove('open');
                navLinks.classList.remove('open');
            }
        });
    }

    /* ----------------------------------------------------------------
       HEADER SCROLL EFFECT
    ---------------------------------------------------------------- */
    const header    = document.getElementById('header');
    const scrollTop = document.getElementById('scrollTop');
    const waFloat   = document.getElementById('waFloat');

    function handleScroll() {
        const scrollY = window.scrollY;

        if (header) {
            header.classList.toggle('scrolled', scrollY > 60);
        }

        if (scrollTop) {
            scrollTop.classList.toggle('visible', scrollY > 500);
        }

        // Show WhatsApp float after hero
        if (waFloat) {
            waFloat.style.opacity = scrollY > 200 ? '1' : '0';
            waFloat.style.transform = scrollY > 200 ? 'scale(1)' : 'scale(0.8)';
        }
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // initial run

    if (scrollTop) {
        scrollTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    /* ----------------------------------------------------------------
       SMOOTH SCROLL FOR NAV LINKS
    ---------------------------------------------------------------- */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#' || !href.startsWith('#')) return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const headerH = header ? header.offsetHeight : 0;
                const topbarH = document.querySelector('.topbar') ? document.querySelector('.topbar').offsetHeight : 0;
                const offset  = headerH + topbarH;
                window.scrollTo({
                    top: target.getBoundingClientRect().top + window.scrollY - offset,
                    behavior: 'smooth'
                });
            }
        });
    });

    /* ----------------------------------------------------------------
       ACTIVE NAV LINK ON SCROLL
    ---------------------------------------------------------------- */
    const sections = document.querySelectorAll('section[id], div[id]');
    const navAs    = document.querySelectorAll('.nav-links a');

    function updateActiveNav() {
        const scrollPos = window.scrollY + (header ? header.offsetHeight : 0) + 80;
        let current = '';

        sections.forEach(section => {
            if (section.offsetTop <= scrollPos) {
                current = section.getAttribute('id') || '';
            }
        });

        navAs.forEach(a => {
            a.classList.remove('active');
            if (a.getAttribute('href') === `#${current}`) {
                a.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', updateActiveNav, { passive: true });
    updateActiveNav();

    /* ----------------------------------------------------------------
       INTERSECTION OBSERVER — FADE UP ON SCROLL
    ---------------------------------------------------------------- */
    const fadeEls = document.querySelectorAll(
        '.service-card, .testimonial-card, .about-feature, .contact-info-card, .stat-box, .gallery-item, .extra-item, .about-img-main, .about-img-float, .form-card'
    );

    fadeEls.forEach(el => el.classList.add('fade-up'));

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

    fadeEls.forEach(el => observer.observe(el));

    /* ----------------------------------------------------------------
       PHONE MASK
    ---------------------------------------------------------------- */
    const phoneInputs = document.querySelectorAll('input[type="tel"]');
    phoneInputs.forEach(input => {
        input.addEventListener('input', function () {
            let v = this.value.replace(/\D/g, '').substring(0, 11);
            if (v.length > 6) {
                v = `(${v.slice(0,2)}) ${v.slice(2,7)}-${v.slice(7)}`;
            } else if (v.length > 2) {
                v = `(${v.slice(0,2)}) ${v.slice(2)}`;
            }
            this.value = v;
        });
    });

    /* ----------------------------------------------------------------
       EMAIL VALIDATION
    ---------------------------------------------------------------- */
    document.querySelectorAll('input[type="email"]').forEach(input => {
        input.addEventListener('blur', function () {
            const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.value);
            this.style.borderColor = this.value && !valid ? '#f43f5e' : '';
        });
    });

    /* ----------------------------------------------------------------
       SET MINIMUM DATE ON DATE INPUTS
    ---------------------------------------------------------------- */
    document.querySelectorAll('input[type="date"]').forEach(input => {
        const today = new Date().toISOString().split('T')[0];
        input.setAttribute('min', today);
    });

    /* ----------------------------------------------------------------
       APPOINTMENT FORM SUBMIT
    ---------------------------------------------------------------- */
    const apptForm = document.getElementById('appointmentForm');
    if (apptForm) {
        apptForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const data = {
                name:    document.getElementById('ownerName').value,
                phone:   document.getElementById('phone').value,
                email:   document.getElementById('email').value,
                pet:     document.getElementById('petName').value,
                species: document.getElementById('petSpecies').value,
                service: document.getElementById('serviceType').value,
                date:    document.getElementById('date').value,
                message: document.getElementById('message').value,
            };

            if (!data.name || !data.phone || !data.pet || !data.species || !data.service || !data.date) {
                showToast('Preencha todos os campos obrigatórios (*).', 'error');
                return;
            }

            const btn = apptForm.querySelector('.btn-submit');
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
            btn.disabled = true;

            // Simulate backend delay
            setTimeout(() => {
                apptForm.reset();
                btn.innerHTML = '<i class="fas fa-check-circle"></i> Agendamento Enviado!';
                btn.style.background = 'var(--emerald)';
                showToast(`✅ Obrigado, ${data.name}! Entraremos em contato em breve para confirmar seu horário.`, 'success');

                setTimeout(() => {
                    btn.innerHTML = '<i class="fas fa-calendar-check"></i> Confirmar Agendamento';
                    btn.style.background = '';
                    btn.disabled = false;
                }, 4000);
            }, 1500);
        });
    }

    /* ----------------------------------------------------------------
       TOAST NOTIFICATIONS
    ---------------------------------------------------------------- */
    function showToast(message, type = 'success') {
        // Remove any existing toast
        document.querySelectorAll('.petz-toast').forEach(t => t.remove());

        const toast = document.createElement('div');
        toast.className = 'petz-toast';
        toast.innerHTML = message;
        toast.style.cssText = `
            position: fixed;
            bottom: 100px;
            left: 50%;
            transform: translateX(-50%) translateY(20px);
            background: ${type === 'success' ? '#10b981' : '#f43f5e'};
            color: white;
            padding: 1rem 1.75rem;
            border-radius: 12px;
            font-family: 'Plus Jakarta Sans', sans-serif;
            font-size: 0.925rem;
            font-weight: 600;
            max-width: 500px;
            text-align: center;
            box-shadow: 0 10px 30px rgba(0,0,0,0.2);
            z-index: 9999;
            opacity: 0;
            transition: all 0.4s ease;
            line-height: 1.5;
        `;
        document.body.appendChild(toast);

        requestAnimationFrame(() => {
            toast.style.opacity = '1';
            toast.style.transform = 'translateX(-50%) translateY(0)';
        });

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(-50%) translateY(-20px)';
            setTimeout(() => toast.remove(), 500);
        }, 5000);
    }

    /* ----------------------------------------------------------------
       GALLERY LIGHTBOX (simple)
    ---------------------------------------------------------------- */
    document.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            if (!img) return;

            const overlay = document.createElement('div');
            overlay.style.cssText = `
                position: fixed; inset: 0; z-index: 9999;
                background: rgba(0,0,0,0.92);
                display: flex; align-items: center; justify-content: center;
                cursor: pointer;
                animation: fadeIn 0.3s ease;
            `;

            const image = document.createElement('img');
            image.src = img.src;
            image.alt = img.alt;
            image.style.cssText = `
                max-width: 90vw; max-height: 85vh;
                border-radius: 12px;
                box-shadow: 0 25px 80px rgba(0,0,0,0.5);
                animation: scaleIn 0.3s ease;
            `;

            const style = document.createElement('style');
            style.textContent = `
                @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
                @keyframes scaleIn { from { transform: scale(0.9); } to { transform: scale(1); } }
            `;
            document.head.appendChild(style);

            const close = document.createElement('button');
            close.innerHTML = '<i class="fas fa-times"></i>';
            close.style.cssText = `
                position: fixed; top: 1.5rem; right: 1.5rem;
                background: rgba(255,255,255,0.15);
                border: none; color: white; font-size: 1.5rem;
                width: 48px; height: 48px; border-radius: 50%;
                cursor: pointer; display: flex; align-items: center; justify-content: center;
                transition: background 0.2s;
            `;
            close.addEventListener('mouseover', () => { close.style.background = 'rgba(255,255,255,0.3)'; });
            close.addEventListener('mouseout', () => { close.style.background = 'rgba(255,255,255,0.15)'; });

            overlay.appendChild(image);
            overlay.appendChild(close);
            document.body.appendChild(overlay);
            document.body.style.overflow = 'hidden';

            const closeOverlay = () => {
                overlay.style.opacity = '0';
                overlay.style.transition = 'opacity 0.3s ease';
                setTimeout(() => {
                    overlay.remove();
                    document.body.style.overflow = '';
                }, 300);
            };

            close.addEventListener('click', closeOverlay);
            overlay.addEventListener('click', (e) => { if (e.target === overlay) closeOverlay(); });
            document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeOverlay(); }, { once: true });
        });
    });

    /* ----------------------------------------------------------------
       COUNTER ANIMATION (Hero stats)
    ---------------------------------------------------------------- */
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        // Counts are already rendered; just add a subtle entrance
    }

}); // end DOMContentLoaded
