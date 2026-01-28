// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
}

// Smooth Scrolling for Navigation Links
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

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.skill, .project-card, .timeline-item, .contact-item').forEach(el => {
    observer.observe(el);
});

// Contact Form Handling
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const formData = new FormData(this);
        const data = Object.fromEntries(formData);

        // Simulate form submission (replace with actual backend call)
        console.log('Form submitted:', data);

        // Show success message
        alert('Thank you for your message! I\'ll get back to you soon.');

        // Reset form
        this.reset();
    });
}

// Progress Bar Animation
function animateProgressBars() {
    const progressBars = document.querySelectorAll('.progress');
    progressBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0%';
        setTimeout(() => {
            bar.style.width = width;
        }, 500);
    });
}

// Trigger progress bar animation when skills section is in view
const skillsSection = document.getElementById('skills');
if (skillsSection) {
    const skillsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateProgressBars();
                skillsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    skillsObserver.observe(skillsSection);
}

// Typing Effect for Hero Text
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

// Apply typing effect to hero headings
const heroHeadings = document.querySelectorAll('#hero h1, #about-hero h1, #projects-hero h1, #contact-hero h1');
heroHeadings.forEach(heading => {
    const text = heading.textContent;
    typeWriter(heading, text, 150);
});

// Parallax Effect for Hero Sections
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroSections = document.querySelectorAll('#hero, #about-hero, #projects-hero, #contact-hero');

    heroSections.forEach(section => {
        const rate = scrolled * -0.5;
        section.style.transform = `translateY(${rate}px)`;
    });
});

// Dynamic Year in Footer
const footerYear = document.querySelector('footer p');
if (footerYear) {
    const currentYear = new Date().getFullYear();
    footerYear.innerHTML = footerYear.innerHTML.replace('2024', currentYear);
}

// Project Card Hover Effects
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) rotate(1deg)';
    });

    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) rotate(0deg)';
    });
});

// Skill Progress Animation on Hover
document.querySelectorAll('.skill').forEach(skill => {
    skill.addEventListener('mouseenter', function() {
        const progress = this.querySelector('.progress');
        progress.style.transform = 'scaleX(1.05)';
    });

    skill.addEventListener('mouseleave', function() {
        const progress = this.querySelector('.progress');
        progress.style.transform = 'scaleX(1)';
    });
});

// Form Validation
function validateForm() {
    const inputs = document.querySelectorAll('#contactForm input, #contactForm textarea');
    let isValid = true;

    inputs.forEach(input => {
        if (input.hasAttribute('required') && !input.value.trim()) {
            input.style.borderColor = '#e74c3c';
            isValid = false;
        } else {
            input.style.borderColor = '#27ae60';
        }
    });

    return isValid;
}

if (contactForm) {
    contactForm.addEventListener('input', validateForm);
}

// Theme Toggle (Optional Dark Mode)
function toggleTheme() {
    document.body.classList.toggle('dark-theme');
    localStorage.setItem('theme', document.body.classList.contains('dark-theme') ? 'dark' : 'light');
}

// Load saved theme
if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-theme');
}

// Wire theme toggle button in the header
const themeToggleBtn = document.getElementById('themeToggle');
function updateThemeToggleUI() {
    if (!themeToggleBtn) return;
    if (document.body.classList.contains('dark-theme')) {
        themeToggleBtn.textContent = '☀️';
        themeToggleBtn.setAttribute('aria-label', 'Switch to light theme');
    } else {
        themeToggleBtn.textContent = '🌙';
        themeToggleBtn.setAttribute('aria-label', 'Switch to dark theme');
    }
}

if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', function() {
        toggleTheme();
        updateThemeToggleUI();
    });
}

// Ensure the button reflects the currently loaded theme
updateThemeToggleUI();

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Add loading animation
    document.body.classList.add('loaded');

    // Initialize any other features
    console.log('Portfolio loaded successfully!');
});