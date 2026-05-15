document.addEventListener('DOMContentLoaded', () => {
    // Set current year in footer
    const yearSpan = document.getElementById('year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // Navbar shrink on scroll
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
            navbar.querySelector('.nav-container').style.padding = '10px 20px';
        } else {
            navbar.classList.remove('scrolled');
            navbar.querySelector('.nav-container').style.padding = '20px';
        }
    });

    // Intersection Observer for scroll reveal animations
    const revealElements = document.querySelectorAll('.section-reveal');
    
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(element => {
        revealOnScroll.observe(element);
    });

    // Ensure hero section is visible on load
    const heroSection = document.querySelector('.hero.section-reveal');
    if (heroSection) {
        setTimeout(() => {
            heroSection.classList.add('active');
        }, 100);
    }
});
