// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Add scroll effect to header
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll <= 0) {
        header.style.boxShadow = 'none';
    } else {
        header.style.boxShadow = '0 2px 16px rgba(0, 0, 0, 0.1)';
    }

    lastScroll = currentScroll;
});

// Add active state to navigation on scroll
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav a[href^="#"]');

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Typing effect for ODY title
document.addEventListener('DOMContentLoaded', function() {
    // First, type the main gradient text
    const typedMain = new Typed('.typed-text-ody', {
        strings: ['Tout ce dont votre commerce a besoin,'],
        typeSpeed: 40,
        showCursor: false,
        onComplete: (self) => {
            // After main text is complete, type the subtitle
            const typedSubtitle = new Typed('.typed-subtitle-ody', {
                strings: ['en un seul outil'],
                typeSpeed: 40,
                showCursor: true,
                cursorChar: '_',
                loop: false
            });
        }
    });
});

// Blur Text Animation
document.addEventListener('DOMContentLoaded', function() {
    const blurTextElements = document.querySelectorAll('.blur-text-animated');

    blurTextElements.forEach(element => {
        const text = element.getAttribute('data-text');
        const words = text.split(' ');
        element.innerHTML = '';

        words.forEach((word, index) => {
            const span = document.createElement('span');
            span.classList.add('word');
            span.textContent = word;
            span.style.animationDelay = `${index * 0.2}s`;
            element.appendChild(span);
        });
    });

    // Trigger animation when element comes into view
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    blurTextElements.forEach(element => {
        observer.observe(element);
    });
});

// Scroll Stack Effect for Stats Cards
window.addEventListener('scroll', () => {
    // Disable on mobile
    if (window.innerWidth <= 768) return;

    const statItems = document.querySelectorAll('.ody-stat-item');
    const banner = document.querySelector('.ody-stats-banner');

    if (!banner) return;

    const bannerRect = banner.getBoundingClientRect();
    const scrollProgress = Math.max(0, Math.min(1, (window.innerHeight - bannerRect.top) / window.innerHeight));

    statItems.forEach((item, index) => {
        const itemRect = item.getBoundingClientRect();
        const isStuck = itemRect.top <= 120 + (index * 10);

        if (isStuck) {
            const scale = 1 - (index * 0.02);
            const opacity = 1 - (index * 0.1);
            item.style.transform = `scale(${scale})`;
            item.style.opacity = opacity;
        } else {
            item.style.transform = 'scale(1)';
            item.style.opacity = '1';
        }
    });
});

// Fade-in-up animation on scroll
const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll('.fade-in-up').forEach(el => {
    fadeObserver.observe(el);
});
