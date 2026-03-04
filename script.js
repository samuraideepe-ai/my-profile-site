// Typing Animation
const roles = ['이커머스 판매업', '쿠팡 판매자', '온라인 사업가'];
let currentRoleIndex = 0;
let currentCharIndex = 0;
let isDeleting = false;

function typeRole() {
    const typingText = document.getElementById('typing-text');
    const currentRole = roles[currentRoleIndex];

    if (isDeleting) {
        currentCharIndex--;
    } else {
        currentCharIndex++;
    }

    typingText.textContent = currentRole.substring(0, currentCharIndex);

    let typeSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && currentCharIndex === currentRole.length) {
        typeSpeed = 2000; // Pause at the end
        isDeleting = true;
    } else if (isDeleting && currentCharIndex === 0) {
        isDeleting = false;
        currentRoleIndex = (currentRoleIndex + 1) % roles.length;
        typeSpeed = 500; // Pause before next role
    }

    setTimeout(typeRole, typeSpeed);
}

// Start typing animation when page loads
typeRole();

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all fade-in elements
document.querySelectorAll('.fade-in').forEach(element => {
    observer.observe(element);
});

// Observe project cards
document.querySelectorAll('.project-card').forEach(card => {
    card.classList.add('fade-in');
    observer.observe(card);
});

// Observe skill cards
document.querySelectorAll('.skill-card').forEach(card => {
    card.classList.add('fade-in');
    observer.observe(card);
});

// Observe stat cards with staggered animation
document.querySelectorAll('.stat-card').forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transitionDelay = `${index * 0.1}s`;
    card.style.transition = 'all 0.6s ease-out';

    // Trigger animation after a short delay
    setTimeout(() => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
    }, 100);
});

// Navigation Highlight based on scroll position
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section');

function updateNavHighlight() {
    let currentSection = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= sectionTop - 200) {
            currentSection = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

// Update nav highlight on scroll
window.addEventListener('scroll', updateNavHighlight);
updateNavHighlight(); // Initial call

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('show');
});

// Close mobile menu when a link is clicked
document.querySelectorAll('#mobile-menu a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('show');
    });
});

// Smooth scroll offset for fixed navbar
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Navbar blur effect on scroll
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('shadow-lg');
    } else {
        navbar.classList.remove('shadow-lg');
    }
});

// Form submission handler
const form = document.querySelector('form');
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const nameInput = form.querySelector('input[type="text"]');
        const emailInput = form.querySelector('input[type="email"]');
        const messageInput = form.querySelector('textarea');

        if (nameInput.value && emailInput.value && messageInput.value) {
            // Create mailto link
            const subject = `포트폴리오 문의 - ${nameInput.value}`;
            const body = `
발신자: ${nameInput.value}
이메일: ${emailInput.value}

메시지:
${messageInput.value}
            `;

            const mailtoLink = `mailto:samuraideepe@naver.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            window.location.href = mailtoLink;
        } else {
            alert('모든 필드를 입력해주세요.');
        }
    });
}

// Page load animation
window.addEventListener('load', () => {
    // Initial fade in for hero section
    const heroSection = document.querySelector('#home');
    if (heroSection) {
        heroSection.style.opacity = '1';
    }
});
