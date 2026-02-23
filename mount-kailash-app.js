// ============================================
// MOUNT KAILASH SCHOOL - MAIN PAGE INTERACTIONS
// ============================================

// Sticky Header on Scroll
const stickyHeader = document.getElementById('stickyHeader');
let lastScrollPosition = 0;

window.addEventListener('scroll', () => {
    const currentScrollPosition = window.pageYOffset;
    
    // Show sticky header after scrolling past hero (approx 100vh)
    if (currentScrollPosition > window.innerHeight * 0.8) {
        stickyHeader.classList.add('visible');
    } else {
        stickyHeader.classList.remove('visible');
    }
    
    lastScrollPosition = currentScrollPosition;
});

// Smooth Scroll for Anchor Links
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

// Intersection Observer for Fade-in Animations
const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Apply fade-in to sections
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(section);
});

// FAQ Accordion Enhancement
document.querySelectorAll('.faq-item').forEach(item => {
    const summary = item.querySelector('.faq-question');
    summary.addEventListener('click', () => {
        // Close other open FAQs (optional)
        document.querySelectorAll('.faq-item').forEach(otherItem => {
            if (otherItem !== item && otherItem.hasAttribute('open')) {
                otherItem.removeAttribute('open');
            }
        });
    });
});

// Mentor Card Hover Effects (additional to CSS)
document.querySelectorAll('.mentor-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.boxShadow = '0 16px 32px rgba(26, 24, 22, 0.2)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.boxShadow = 'none';
    });
});

// CTA Button Analytics Tracking (placeholder)
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function() {
        const buttonText = this.textContent.trim();
        console.log(`Button clicked: ${buttonText}`);
        // Add Google Analytics or other tracking here
        // Example: gtag('event', 'click', { button_name: buttonText });
    });
});

// Parallax Effect for Hero Video (if implemented)
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroMedia = document.querySelector('.hero-media');
    
    if (heroMedia && scrolled < window.innerHeight) {
        heroMedia.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Page Load Animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease-in';
        document.body.style.opacity = '1';
    }, 100);
});

// Lazy Loading for Images (when real images are added)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Download Brochure Button Handler
document.querySelectorAll('.btn-cta-secondary').forEach(button => {
    if (button.textContent.includes('Brochure')) {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            // Implement lead capture modal or direct download
            alert('Brochure download coming soon! Please contact support@mountkailashslu.com');
            // TODO: Integrate with email capture form
        });
    }
});

// Social Proof Real-time Notifications (optional enhancement)
function showSocialProofNotification() {
    const names = ['Sarah', 'Marcus', 'Amara', 'David', 'Elena', 'James'];
    const locations = ['Toronto', 'London', 'Kingston', 'Miami', 'Paris', 'Sydney'];
    
    const notification = document.createElement('div');
    notification.className = 'social-proof-notification';
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 20px;
        background: var(--espresso);
        color: var(--raw-linen);
        padding: 16px 24px;
        border-radius: 0;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        z-index: 1000;
        opacity: 0;
        transform: translateY(20px);
        transition: all 0.3s ease-out;
        font-size: 14px;
        border-left: 3px solid var(--ochre);
    `;
    
    const randomName = names[Math.floor(Math.random() * names.length)];
    const randomLocation = locations[Math.floor(Math.random() * locations.length)];
    
    notification.innerHTML = `<strong>${randomName}</strong> from ${randomLocation} just enrolled`;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateY(0)';
    }, 100);
    
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateY(20px)';
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

// Show social proof every 15-30 seconds
// setInterval(showSocialProofNotification, Math.random() * 15000 + 15000);

console.log('Mount Kailash School - Website loaded successfully');
