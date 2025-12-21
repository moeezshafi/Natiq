// ============================================
// Navigation Scroll Effect
// ============================================
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
});

// ============================================
// Smooth Scroll for Navigation Links
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// Intersection Observer for Scroll Animations
// ============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

// Observe all sections and cards
document.querySelectorAll('.feature-card, .step-card, .benefit-item, .stat-item').forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
});

// ============================================
// Testimonials Slider
// ============================================
class TestimonialSlider {
    constructor() {
        this.currentSlide = 0;
        this.slides = document.querySelectorAll('.testimonial-card');
        this.prevBtn = document.querySelector('.slider-btn.prev');
        this.nextBtn = document.querySelector('.slider-btn.next');
        this.autoPlayInterval = null;

        this.init();
    }

    init() {
        if (this.slides.length === 0) return;

        this.showSlide(this.currentSlide);

        if (this.prevBtn) {
            this.prevBtn.addEventListener('click', () => this.prevSlide());
        }

        if (this.nextBtn) {
            this.nextBtn.addEventListener('click', () => this.nextSlide());
        }

        // Auto play
        this.startAutoPlay();

        // Pause on hover
        const slider = document.querySelector('.testimonials-slider');
        if (slider) {
            slider.addEventListener('mouseenter', () => this.stopAutoPlay());
            slider.addEventListener('mouseleave', () => this.startAutoPlay());
        }

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') this.prevSlide();
            if (e.key === 'ArrowRight') this.nextSlide();
        });
    }

    showSlide(index) {
        this.slides.forEach((slide, i) => {
            slide.classList.remove('active');
            if (i === index) {
                setTimeout(() => {
                    slide.classList.add('active');
                }, 100);
            }
        });
    }

    nextSlide() {
        this.currentSlide = (this.currentSlide + 1) % this.slides.length;
        this.showSlide(this.currentSlide);
    }

    prevSlide() {
        this.currentSlide = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
        this.showSlide(this.currentSlide);
    }

    startAutoPlay() {
        this.autoPlayInterval = setInterval(() => this.nextSlide(), 5000);
    }

    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
        }
    }
}

// Initialize slider
new TestimonialSlider();

// ============================================
// FAQ Accordion
// ============================================
class FAQAccordion {
    constructor() {
        this.faqItems = document.querySelectorAll('.faq-item');
        this.init();
    }

    init() {
        this.faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');

            question.addEventListener('click', () => {
                const isActive = item.classList.contains('active');

                // Close all items
                this.faqItems.forEach(faq => {
                    faq.classList.remove('active');
                });

                // Open clicked item if it wasn't active
                if (!isActive) {
                    item.classList.add('active');
                }
            });
        });
    }
}

// Initialize FAQ
new FAQAccordion();

// ============================================
// Parallax Effect for Dashboard Mockup
// ============================================
const dashboardMockup = document.querySelector('.dashboard-mockup');

if (dashboardMockup) {
    window.addEventListener('mousemove', (e) => {
        const x = (window.innerWidth / 2 - e.clientX) / 50;
        const y = (window.innerHeight / 2 - e.clientY) / 50;

        dashboardMockup.style.transform = `rotateX(${y}deg) rotateY(${x}deg) translateY(-10px)`;
    });

    window.addEventListener('mouseleave', () => {
        dashboardMockup.style.transform = 'rotateX(5deg) rotateY(0deg)';
    });
}

// ============================================
// Floating Shapes Animation Enhancement
// ============================================
const shapes = document.querySelectorAll('.shape');

shapes.forEach((shape, index) => {
    // Random movement
    setInterval(() => {
        const randomX = Math.random() * 100 - 50;
        const randomY = Math.random() * 100 - 50;
        const randomScale = 0.8 + Math.random() * 0.4;

        shape.style.transition = 'transform 3s ease-in-out';
    }, 3000 + index * 1000);
});

// ============================================
// Number Counter Animation
// ============================================
class CounterAnimation {
    constructor(element, target, duration = 2000) {
        this.element = element;
        this.target = target;
        this.duration = duration;
        this.hasAnimated = false;
    }

    animate() {
        if (this.hasAnimated) return;
        this.hasAnimated = true;

        const start = 0;
        const increment = this.target / (this.duration / 16);
        let current = start;

        const timer = setInterval(() => {
            current += increment;
            if (current >= this.target) {
                this.element.textContent = this.formatNumber(this.target);
                clearInterval(timer);
            } else {
                this.element.textContent = this.formatNumber(Math.floor(current));
            }
        }, 16);
    }

    formatNumber(num) {
        if (this.target >= 1000000) {
            return (num / 1000000).toFixed(0) + 'M+';
        } else if (this.target >= 1000) {
            return (num / 1000).toFixed(0) + 'K+';
        }
        return num.toString();
    }
}

// Animate stats when they come into view
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumber = entry.target.querySelector('.stat-number');
            if (statNumber) {
                const text = statNumber.textContent;
                let target = 0;

                // Parse the target number
                if (text.includes('M+')) {
                    target = parseInt(text) * 1000000;
                } else if (text.includes('K+')) {
                    target = parseInt(text) * 1000;
                } else if (text.includes('%')) {
                    target = parseInt(text);
                } else if (text.includes('x')) {
                    target = parseInt(text);
                    statNumber.dataset.suffix = 'x';
                }

                if (target > 0) {
                    const counter = new CounterAnimation(statNumber, target);
                    counter.animate();
                }
            }
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-item, .process-stat').forEach(stat => {
    statsObserver.observe(stat);
});

// ============================================
// Feature Card 3D Tilt Effect
// ============================================
class TiltEffect {
    constructor(element) {
        this.element = element;
        this.init();
    }

    init() {
        this.element.addEventListener('mousemove', (e) => {
            const rect = this.element.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;

            this.element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
        });

        this.element.addEventListener('mouseleave', () => {
            this.element.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
        });
    }
}

// Apply tilt effect to feature cards
document.querySelectorAll('.feature-card').forEach(card => {
    new TiltEffect(card);
});

// ============================================
// Progress Ring Animation
// ============================================
const progressRings = document.querySelectorAll('.progress-ring circle:last-child');

const ringObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const circle = entry.target;
            const dashoffset = circle.getAttribute('stroke-dashoffset');

            circle.style.strokeDashoffset = circle.getAttribute('stroke-dasharray');

            setTimeout(() => {
                circle.style.transition = 'stroke-dashoffset 2s ease-in-out';
                circle.style.strokeDashoffset = dashoffset;
            }, 300);

            ringObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

progressRings.forEach(ring => {
    ringObserver.observe(ring);
});

// ============================================
// Cursor Trail Effect
// ============================================
class CursorTrail {
    constructor() {
        this.particles = [];
        this.maxParticles = 20;
        this.init();
    }

    init() {
        document.addEventListener('mousemove', (e) => {
            this.createParticle(e.clientX, e.clientY);
        });

        this.animate();
    }

    createParticle(x, y) {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.width = '4px';
        particle.style.height = '4px';
        particle.style.borderRadius = '50%';
        particle.style.background = 'linear-gradient(135deg, #6366F1, #8B5CF6)';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '9999';
        particle.style.opacity = '0.6';

        document.body.appendChild(particle);

        this.particles.push({
            element: particle,
            life: 1
        });

        if (this.particles.length > this.maxParticles) {
            const old = this.particles.shift();
            old.element.remove();
        }
    }

    animate() {
        this.particles.forEach((particle, index) => {
            particle.life -= 0.02;
            particle.element.style.opacity = particle.life;
            particle.element.style.transform = `scale(${particle.life})`;

            if (particle.life <= 0) {
                particle.element.remove();
                this.particles.splice(index, 1);
            }
        });

        requestAnimationFrame(() => this.animate());
    }
}

// Uncomment to enable cursor trail (can be heavy on performance)
// new CursorTrail();

// ============================================
// Scroll Progress Indicator
// ============================================
const createScrollProgress = () => {
    const progressBar = document.createElement('div');
    progressBar.style.position = 'fixed';
    progressBar.style.top = '0';
    progressBar.style.left = '0';
    progressBar.style.height = '4px';
    progressBar.style.background = 'linear-gradient(90deg, #6366F1, #8B5CF6, #EC4899)';
    progressBar.style.zIndex = '10000';
    progressBar.style.transformOrigin = 'left';
    progressBar.style.transform = 'scaleX(0)';
    progressBar.style.transition = 'transform 0.1s ease';

    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = (window.pageYOffset / windowHeight);
        progressBar.style.transform = `scaleX(${scrolled})`;
    });
};

createScrollProgress();

// ============================================
// Card Hover Glow Effect
// ============================================
document.querySelectorAll('.glass-card, .step-card, .benefit-item').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.setProperty('--mouse-x', x + 'px');
        card.style.setProperty('--mouse-y', y + 'px');
    });
});

// ============================================
// Lazy Loading for Performance
// ============================================
const lazyLoadObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const element = entry.target;

            // Add loaded class for animations
            element.classList.add('loaded');

            lazyLoadObserver.unobserve(element);
        }
    });
});

document.querySelectorAll('section').forEach(section => {
    lazyLoadObserver.observe(section);
});

// ============================================
// Integration Logo Animations
// ============================================
const integrationLogos = document.querySelectorAll('.integration-icon');

integrationLogos.forEach((logo, index) => {
    logo.style.animationDelay = `${index * 0.1}s`;

    logo.addEventListener('mouseenter', () => {
        // Add rotation animation on hover
        logo.style.animation = 'none';
        setTimeout(() => {
            logo.style.animation = '';
        }, 10);
    });
});

// ============================================
// Button Ripple Effect
// ============================================
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');

        this.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    });
});

// ============================================
// Performance Monitoring
// ============================================
if (window.performance) {
    window.addEventListener('load', () => {
        const loadTime = window.performance.timing.domContentLoadedEventEnd - window.performance.timing.navigationStart;
        console.log(`Page loaded in ${loadTime}ms`);
    });
}

// ============================================
// Smooth Reveal on Load
// ============================================
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// ============================================
// Mobile Menu Toggle (if needed)
// ============================================
const createMobileMenu = () => {
    const nav = document.querySelector('.navbar');
    const navLinks = document.querySelector('.nav-links');

    if (window.innerWidth <= 968) {
        const menuToggle = document.createElement('button');
        menuToggle.classList.add('mobile-menu-toggle');
        menuToggle.innerHTML = `
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <line x1="3" y1="12" x2="21" y2="12" stroke-width="2"/>
                <line x1="3" y1="6" x2="21" y2="6" stroke-width="2"/>
                <line x1="3" y1="18" x2="21" y2="18" stroke-width="2"/>
            </svg>
        `;

        menuToggle.style.cssText = `
            background: none;
            border: none;
            color: white;
            cursor: pointer;
            display: none;
        `;

        if (window.innerWidth <= 968) {
            menuToggle.style.display = 'block';
        }

        const navContent = nav.querySelector('.nav-content');
        navContent.appendChild(menuToggle);

        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }
};

// Initialize mobile menu
createMobileMenu();

// ============================================
// Console Art
// ============================================
console.log('%c SaVo - Saudi Voice ', 'background: linear-gradient(135deg, #6366F1, #8B5CF6); color: white; font-size: 20px; padding: 10px; border-radius: 5px;');
console.log('%c Powered by AI | Built with ❤️ in Saudi Arabia ', 'color: #8B5CF6; font-size: 12px;');

// ============================================
// Export for potential use
// ============================================
window.SaVo = {
    version: '3.0',
    initialized: true,
    features: {
        testimonialSlider: TestimonialSlider,
        faqAccordion: FAQAccordion,
        tiltEffect: TiltEffect,
        counterAnimation: CounterAnimation
    }
};
