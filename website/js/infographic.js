// Bio-Convergence Israel - Infographic Interactive Features

// Counter animation for stats
function animateCounter(element, target, suffix = '', prefix = '', decimals = 0) {
    const duration = 2000;
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        
        const displayValue = decimals > 0 ? current.toFixed(decimals) : Math.floor(current);
        element.textContent = prefix + displayValue + suffix;
    }, 16);
}

// Observe and trigger animations on scroll
const observerOptions = {
    threshold: 0.3,
    rootMargin: '0px'
};

const animationObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.animated) {
            entry.target.dataset.animated = 'true';
            
            // Trigger specific animations based on element type
            if (entry.target.classList.contains('big-stat')) {
                animateBigStat(entry.target);
            } else if (entry.target.classList.contains('challenge-bar')) {
                animateChallengeBar(entry.target);
            }
            
            // Fade in animation
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

function animateBigStat(statElement) {
    const numberElement = statElement.querySelector('.stat-number');
    const target = parseFloat(numberElement.dataset.target);
    
    if (statElement.classList.contains('primary')) {
        // Market size: $49.8B
        animateCounter(numberElement, target, 'B', '$', 1);
    } else if (statElement.classList.contains('secondary')) {
        // Healthcare spending: 10%
        animateCounter(numberElement, target, '%', '', 0);
    } else if (statElement.classList.contains('tertiary')) {
        // Drug cost: $2.6B
        animateCounter(numberElement, target, 'B', '$', 1);
    }
}

function animateChallengeBar(bar) {
    const width = bar.style.width;
    bar.style.width = '0%';
    setTimeout(() => {
        bar.style.width = width;
    }, 100);
}

// Initialize animations on page load
document.addEventListener('DOMContentLoaded', () => {
    // Set up elements for animation
    const animatedElements = document.querySelectorAll(
        '.big-stat, .orbit-card, .tech-hexagon, .innovator-card, .roadmap-item, .challenge-bar'
    );
    
    animatedElements.forEach(el => {
        if (!el.classList.contains('challenge-bar')) {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        }
        animationObserver.observe(el);
    });
    
    // Animate convergence circles
    const convergenceCircles = document.querySelectorAll('.convergence-circle');
    convergenceCircles.forEach((circle, index) => {
        circle.style.animationDelay = `${index * 0.3}s`;
    });
});

// Smooth scroll for anchor links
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

// Interactive tech hexagons
document.querySelectorAll('.tech-hexagon').forEach(hexagon => {
    hexagon.addEventListener('click', function() {
        const techNum = this.dataset.tech;
        const techNames = {
            '1': 'CMOS Biosensors',
            '2': 'Lab-on-Chip',
            '3': 'Implantable Devices',
            '4': 'Wearable Sensors',
            '5': 'Neuromorphic Computing',
            '6': 'Biocompatible Packaging'
        };
        
        // Could open a modal or navigate to detailed page
        console.log('Selected technology:', techNames[techNum]);
    });
});

// Parallax effect for background
let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;
    const scrollDelta = currentScrollY - lastScrollY;
    
    // Subtle parallax on section backgrounds
    document.querySelectorAll('.infographic-section').forEach((section, index) => {
        const speed = (index % 2 === 0) ? 0.3 : -0.3;
        const yPos = scrollDelta * speed;
        section.style.transform = `translateY(${yPos}px)`;
    });
    
    lastScrollY = currentScrollY;
});

// Network diagram animations
const networkNodes = document.querySelectorAll('.network-node');
networkNodes.forEach((node, index) => {
    node.style.animationDelay = `${index * 0.2}s`;
});

// Orbit items stagger animation
const orbitItems = document.querySelectorAll('.orbit-item');
orbitItems.forEach((item, index) => {
    item.style.opacity = '0';
    item.style.animation = `orbit 20s linear infinite, fadeIn 0.5s ease ${index * 0.15}s forwards`;
});

// Add fadeIn keyframe animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: scale(0.8);
        }
        to {
            opacity: 1;
            transform: scale(1);
        }
    }
`;
document.head.appendChild(style);

// Track user interactions for analytics (placeholder)
function trackInteraction(type, detail) {
    console.log('User interaction:', type, detail);
    // Could send to analytics service
}

// Easter egg: Konami code for debug mode
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        console.log('🎉 Debug mode activated!');
        document.body.style.filter = 'hue-rotate(180deg)';
        setTimeout(() => {
            document.body.style.filter = 'none';
        }, 3000);
    }
});

// Print optimization
window.addEventListener('beforeprint', () => {
    // Pause animations for printing
    document.querySelectorAll('*').forEach(el => {
        el.style.animationPlayState = 'paused';
    });
});

window.addEventListener('afterprint', () => {
    // Resume animations after printing
    document.querySelectorAll('*').forEach(el => {
        el.style.animationPlayState = 'running';
    });
});

// Lazy load optimization for images (when added)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            }
        });
    });
    
    document.querySelectorAll('img.lazy').forEach(img => {
        imageObserver.observe(img);
    });
}

// Export infographic data (for presentations)
function exportData() {
    const data = {
        marketSize: '$49.8B',
        healthcareSpending: '10% of GDP',
        drugCost: '$2.6B',
        israeliStartups: 80,
        rambamProjects: 2000,
        medicalDeviceCompanies: 600,
        governmentInvestment: '₪75M',
        technologies: [
            'CMOS Biosensors',
            'Lab-on-Chip',
            'Implantable Devices',
            'Wearable Sensors',
            'Neuromorphic Computing',
            'Biocompatible Packaging'
        ],
        partners: ['imec', 'Intel', 'Technion', 'Rambam'],
        innovators: [
            'CardiacSense',
            'Vectorious',
            'Sight Diagnostics',
            'Alpha Omega',
            'BrainsGate',
            'Tissue Dynamics'
        ]
    };
    
    console.log('Infographic Data:', data);
    return data;
}

// Make exportData available globally
window.exportInfographicData = exportData;

// Responsive menu for mobile
function checkResponsive() {
    if (window.innerWidth < 768) {
        document.body.classList.add('mobile-view');
    } else {
        document.body.classList.remove('mobile-view');
    }
}

window.addEventListener('resize', checkResponsive);
checkResponsive();

// Console art
console.log('%c╔═══════════════════════════════════════╗', 'color: #0066B3; font-weight: bold;');
console.log('%c║   BIO-CONVERGENCE ISRAEL INFOGRAPHIC ║', 'color: #0066B3; font-weight: bold;');
console.log('%c║   Silicon Meets Biology               ║', 'color: #0066B3; font-weight: bold;');
console.log('%c╚═══════════════════════════════════════╝', 'color: #0066B3; font-weight: bold;');
console.log('%cTip: Type exportInfographicData() to export all data', 'color: #00A3A3;');
