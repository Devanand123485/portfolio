// Custom Cursor
const cursorBlob = document.querySelector('.cursor-blob');
let mouseX = 0;
let mouseY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Smooth cursor follow
    setTimeout(() => {
        if (cursorBlob) {
            cursorBlob.style.left = mouseX + 'px';
            cursorBlob.style.top = mouseY + 'px';
        }
    }, 50);
});

// Cursor shape change on hover
const hoverElements = document.querySelectorAll('a, button, .project-card, .skill-category, .highlight-card, .cert-card');
hoverElements.forEach(elem => {
    elem.addEventListener('mouseenter', () => {
        if (cursorBlob) cursorBlob.style.transform = 'translate(-50%, -50%) scale(2)';
    });
    elem.addEventListener('mouseleave', () => {
        if (cursorBlob) cursorBlob.style.transform = 'translate(-50%, -50%) scale(1)';
    });
});

// Mobile menu toggle
const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');

if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = menuBtn.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close mobile menu on click links
    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = menuBtn.querySelector('i');
            if (icon) {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    });
}

// Scroll Reveal Animation
const revealElements = document.querySelectorAll('.reveal');

const revealOnScroll = () => {
    const minRevealPoint = 100;
    const windowHeight = window.innerHeight;
    
    revealElements.forEach(elem => {
        const top = elem.getBoundingClientRect().top;
        if (top < windowHeight - minRevealPoint) {
            elem.classList.add('active');
        }
    });
};

window.addEventListener('scroll', revealOnScroll);
// Trigger once on load
revealOnScroll();

// Active nav link update on scroll
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === current) {
            link.classList.add('active');
            link.style.color = 'var(--accent-primary)';
        } else {
            link.style.color = 'var(--text-secondary)';
        }
    });
});
