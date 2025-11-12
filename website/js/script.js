// Bio-Convergence Israel Website - Interactive Features

// Smooth scrolling for navigation links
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

// Header scroll effect
let lastScroll = 0;
const header = document.querySelector('.site-header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
    } else {
        header.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
    }
    
    lastScroll = currentScroll;
});

// Animate elements on scroll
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

// Observe all cards and sections
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll(
        '.tech-card, .ecosystem-card, .partner-card, .opportunity-card, .company-card, .market-item, .timeline-item'
    );
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Counter animation for stats
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        
        // Format numbers appropriately
        if (target >= 1000000000) {
            element.textContent = '$' + (current / 1000000000).toFixed(1) + 'B';
        } else if (target >= 1000000) {
            element.textContent = '$' + (current / 1000000).toFixed(1) + 'M';
        } else if (target >= 1000) {
            element.textContent = Math.floor(current).toLocaleString();
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// Trigger counter animation when hero section is visible
const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.animated) {
            entry.target.dataset.animated = 'true';
            
            // Animate hero stats
            const stats = entry.target.querySelectorAll('.stat-number');
            if (stats.length > 0) {
                // Market value: $49.8B
                if (stats[0]) {
                    animateCounter(stats[0], 49800000000);
                }
                // Startups: 80+
                if (stats[1]) {
                    let count = 0;
                    const interval = setInterval(() => {
                        count++;
                        stats[1].textContent = count + '+';
                        if (count >= 80) clearInterval(interval);
                    }, 25);
                }
                // Investment: NIS 75M
                if (stats[2]) {
                    stats[2].textContent = 'NIS 75M';
                }
            }
        }
    });
}, { threshold: 0.5 });

document.addEventListener('DOMContentLoaded', () => {
    const hero = document.querySelector('.hero');
    if (hero) {
        heroObserver.observe(hero);
    }
});

// Mobile menu toggle (for future mobile optimization)
function createMobileMenu() {
    const nav = document.querySelector('.main-nav');
    const menuButton = document.createElement('button');
    menuButton.className = 'mobile-menu-toggle';
    menuButton.innerHTML = '☰';
    menuButton.setAttribute('aria-label', 'Toggle menu');
    
    menuButton.addEventListener('click', () => {
        nav.classList.toggle('active');
        menuButton.classList.toggle('active');
    });
    
    if (window.innerWidth <= 768) {
        const header = document.querySelector('.header-content');
        header.insertBefore(menuButton, nav);
    }
}

// Highlight active navigation item
function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.main-nav a');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= (sectionTop - 100)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', updateActiveNav);

// Lazy load images (if images are added later)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img.lazy').forEach(img => {
        imageObserver.observe(img);
    });
}

// Add tooltip functionality for technical terms
document.addEventListener('DOMContentLoaded', () => {
    const technicalTerms = {
        'ASIC': 'Application-Specific Integrated Circuit',
        'CMOS': 'Complementary Metal-Oxide-Semiconductor',
        'MEMS': 'Micro-Electro-Mechanical Systems',
        'BCI': 'Brain-Computer Interface',
        'FDA': 'Food and Drug Administration',
        'CE': 'Conformité Européenne',
        'IIA': 'Israel Innovation Authority'
    };
    
    // This can be expanded to create hover tooltips for technical terms
    // Implementation can be added if needed
});

// Print functionality
function printReport() {
    window.print();
}

// Export to PDF functionality (requires additional library)
function exportToPDF() {
    // This would require html2pdf.js or similar library
    console.log('PDF export functionality can be added with html2pdf.js');
}

// Contact form handling (if form is added)
function handleContactForm(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    
    // Here you would typically send to a backend
    console.log('Form submission:', Object.fromEntries(formData));
    
    // Show success message
    alert('Thank you for your interest. We will contact you soon.');
}

// Share functionality
function shareReport() {
    if (navigator.share) {
        navigator.share({
            title: 'Bio-Convergence in Israel',
            text: 'Silicon Technologies Meet Biology - Strategic Report',
            url: window.location.href
        }).catch(err => console.log('Error sharing:', err));
    } else {
        // Fallback: copy link to clipboard
        navigator.clipboard.writeText(window.location.href);
        alert('Link copied to clipboard!');
    }
}

// Performance optimization: Debounce scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debouncing to scroll handler
window.addEventListener('scroll', debounce(updateActiveNav, 100));

// Console welcome message
console.log('%cBio-Convergence Israel', 'color: #0066B3; font-size: 20px; font-weight: bold;');
console.log('%cSilicon Technologies Meet Biology', 'color: #666; font-size: 14px;');
console.log('For partnership inquiries: research@rmc.gov.il');
