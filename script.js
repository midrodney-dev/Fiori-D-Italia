document.addEventListener('DOMContentLoaded', () => {
    // --- Preloader ---
    const loader = document.querySelector('.loader-wrapper');
    window.addEventListener('load', () => {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
            animateHero();
        }, 800);
    });

    // --- Hero Animation ---
    function animateHero() {
        const heroItems = document.querySelectorAll('.hero-content > *');
        heroItems.forEach((item, index) => {
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
            }, 200 * index);
        });
    }

    // --- Navbar Scroll Effect ---
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- Scroll Reveal Animation ---
    const revealItems = document.querySelectorAll('[data-reveal]');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.2
    });

    revealItems.forEach(item => {
        revealObserver.observe(item);
    });

    // --- Smooth Scrolling for Navigation ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // --- Form Submission Simulation ---
    const resForm = document.getElementById('res-form');
    if (resForm) {
        resForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = resForm.querySelector('button');
            const originalText = btn.innerHTML;

            btn.innerHTML = 'Sending...';
            btn.style.opacity = '0.7';

            setTimeout(() => {
                btn.innerHTML = 'Table Reserved! ✓';
                btn.style.background = '#28a745';
                resForm.reset();

                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.style.background = '';
                    btn.style.opacity = '1';
                }, 3000);
            }, 1500);
        });
    }

    // --- Parallax Effect for About Image ---
    window.addEventListener('scroll', () => {
        const img = document.querySelector('.parallax-img');
        if (img) {
            const scrollVal = window.scrollY;
            const offset = img.parentElement.offsetTop;
            if (scrollVal > offset - window.innerHeight) {
                img.style.transform = `translateY(${(scrollVal - offset) * 0.1}px)`;
            }
        }
    });
});
