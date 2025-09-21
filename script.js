// Cookie consent functionality
function acceptCookies() {
    document.getElementById('cookie-modal').style.display = 'none';
    localStorage.setItem('cookiesAccepted', 'true');
}

function declineCookies() {
    document.getElementById('cookie-modal').style.display = 'none';
    localStorage.setItem('cookiesAccepted', 'false');
}

// Check if cookies were already accepted
if (localStorage.getItem('cookiesAccepted')) {
    document.getElementById('cookie-modal').style.display = 'none';
}

// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for anchor links
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Contact form handling
    const contactForm = document.querySelector('.contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Get form data
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);

            // Basic validation
            if (!data.name || !data.email || !data.interest) {
                alert('Prosím vyplňte všechna povinná pole.');
                return;
            }

            if (!data.gdpr) {
                alert('Prosím potvrďte souhlas se zpracováním osobních údajů.');
                return;
            }

            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(data.email)) {
                alert('Prosím zadejte platnou e-mailovou adresu.');
                return;
            }

            // Simulate form submission
            const submitButton = this.querySelector('.submit-button');
            const originalText = submitButton.textContent;

            submitButton.textContent = 'Odesílám...';
            submitButton.disabled = true;

            // Simulate API call
            setTimeout(() => {
                alert('Děkujeme za vaši poptávku! Ozveme se vám do 24 hodin.');
                this.reset();
                submitButton.textContent = originalText;
                submitButton.disabled = false;
            }, 2000);
        });
    }

    // Mobile menu functionality (if needed in future)
    function initMobileMenu() {
        const header = document.querySelector('.header');
        let lastScrollY = window.scrollY;

        window.addEventListener('scroll', () => {
            const currentScrollY = window.scrollY;

            if (currentScrollY > lastScrollY && currentScrollY > 100) {
                header.style.transform = 'translateY(-100%)';
            } else {
                header.style.transform = 'translateY(0)';
            }

            lastScrollY = currentScrollY;
        });
    }

    // Add scroll animations
    function initScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        // Observe elements for animation
        const animatedElements = document.querySelectorAll('.product-card, .step, .contact-form');
        animatedElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });
    }

    // Initialize animations
    initScrollAnimations();

    // Add hover effects for interactive elements
    function initInteractiveEffects() {
        // Product cards hover effect
        const productCards = document.querySelectorAll('.product-card');
        productCards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-10px) scale(1.02)';
            });

            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
            });
        });

        // Process steps hover effect
        const steps = document.querySelectorAll('.step');
        steps.forEach(step => {
            step.addEventListener('mouseenter', function() {
                const stepNumber = this.querySelector('.step-number');
                stepNumber.style.transform = 'scale(1.1)';
                stepNumber.style.background = '#1a3f6b';
            });

            step.addEventListener('mouseleave', function() {
                const stepNumber = this.querySelector('.step-number');
                stepNumber.style.transform = 'scale(1)';
                stepNumber.style.background = '#2B5797';
            });
        });
    }

    initInteractiveEffects();

    // Phone number click tracking (analytics placeholder)
    const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
    phoneLinks.forEach(link => {
        link.addEventListener('click', function() {
            // Here you could add analytics tracking
            console.log('Phone number clicked:', this.href);
        });
    });

    // CTA button click tracking
    const ctaButtons = document.querySelectorAll('.cta-button');
    ctaButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Here you could add analytics tracking
            console.log('CTA button clicked:', this.textContent);
        });
    });
});

// Utility function for form validation
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Utility function for phone validation
function validatePhone(phone) {
    const re = /^(\+420)?[0-9]{9}$/;
    return re.test(phone.replace(/\s/g, ''));
}