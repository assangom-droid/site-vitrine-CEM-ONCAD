/* ============================================
   CEM ONCAD - JAVASCRIPT PRINCIPAL
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

    // ==================== HEADER SCROLL ====================
    const header = document.getElementById('header');
    if (header) {
        window.addEventListener('scroll', function () {
            header.classList.toggle('scrolled', window.scrollY > 50);
        });
    }

    // ==================== MOBILE MENU ====================
    const menuToggle = document.getElementById('menuToggle');
    const navbar = document.getElementById('navbar');

    if (menuToggle && navbar) {
        menuToggle.addEventListener('click', function () {
            menuToggle.classList.toggle('active');
            navbar.classList.toggle('active');
        });
        navbar.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                menuToggle.classList.remove('active');
                navbar.classList.remove('active');
            });
        });
        document.addEventListener('click', function (e) {
            if (!navbar.contains(e.target) && !menuToggle.contains(e.target)) {
                menuToggle.classList.remove('active');
                navbar.classList.remove('active');
            }
        });
    }

    // ==================== BACK TO TOP ====================
    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
        window.addEventListener('scroll', function () {
            backToTop.classList.toggle('visible', window.scrollY > 300);
        });
        backToTop.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ==================== COMPTEUR ANIMÉ ====================
    const counters = document.querySelectorAll('.counter');
    let countersAnimated = false;

    function animateCounters() {
        counters.forEach(function (counter) {
            const card = counter.closest('.chiffre-card');
            const target = parseInt(card.getAttribute('data-count'));
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;
            function updateCounter() {
                current += step;
                if (current < target) {
                    counter.textContent = Math.floor(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target;
                }
            }
            updateCounter();
        });
    }

    if (counters.length > 0) {
        const chiffresSection = document.getElementById('chiffres');
        if (chiffresSection) {
            new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting && !countersAnimated) {
                        countersAnimated = true;
                        animateCounters();
                    }
                });
            }, { threshold: 0.3 }).observe(chiffresSection);
        }
    }

    // ==================== FAQ ACCORDION ====================
    document.querySelectorAll('.faq-item').forEach(function (item) {
        item.querySelector('.faq-question').addEventListener('click', function () {
            const isActive = item.classList.contains('active');
            document.querySelectorAll('.faq-item').forEach(f => f.classList.remove('active'));
            if (!isActive) item.classList.add('active');
        });
    });

    // ==================== FORMULAIRE DE CONTACT ====================
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const nom = document.getElementById('nom').value.trim();
            const email = document.getElementById('email').value.trim();
            const objet = document.getElementById('objet').value;
            const message = document.getElementById('message').value.trim();
            if (!nom || !email || !objet || !message) {
                alert('Veuillez remplir tous les champs obligatoires.');
                return;
            }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                alert('Veuillez entrer une adresse email valide.');
                return;
            }
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Envoi en cours...';
            submitBtn.disabled = true;
            setTimeout(function () {
                contactForm.style.display = 'none';
                if (formSuccess) formSuccess.style.display = 'block';
            }, 2000);
        });
    }

    // ==================== ANIMATIONS AU SCROLL ====================
    const animatedElements = document.querySelectorAll(
        '.actu-card, .acces-card, .chiffre-card, .mvv-card, .niveau-card, ' +
        '.club-card, .team-card, .reglement-card, .contact-info-card, ' +
        '.emploi-card, .matiere-item, .gallery-item, .org-card, .faq-item, ' +
        '.step, .download-card'
    );

    if (animatedElements.length > 0) {
        const scrollObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry, index) {
                if (entry.isIntersecting) {
                    setTimeout(function () {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, index * 80);
                    scrollObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

        animatedElements.forEach(function (el) {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            scrollObserver.observe(el);
        });
    }

    // ==================== SMOOTH SCROLL ====================
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const headerHeight = header ? header.offsetHeight : 80;
                    window.scrollTo({ top: target.offsetTop - headerHeight - 20, behavior: 'smooth' });
                }
            }
        });
    });

    // ==================== ACTIVE NAV LINK ====================
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(function (link) {
        link.classList.remove('active');
        if (link.getAttribute('href') === currentPage) link.classList.add('active');
    });

    console.log('%c🎓 CEM ONCAD - Site Web Vitrine', 'color: #1a5276; font-size: 18px; font-weight: bold;');
    console.log('%c🤖 Assistant Claude Sonnet 4 intégré', 'color: #7c3aed; font-size: 14px;');
});
