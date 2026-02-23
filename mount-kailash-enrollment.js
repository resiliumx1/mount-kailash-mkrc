// ============================================
// MOUNT KAILASH SCHOOL - ENROLLMENT PAGE
// ============================================

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // ============================================
    // THEME TOGGLE (Light/Dark Mode with Auto Time-Based)
    // ============================================
    const themeToggleEnrollment = document.getElementById('themeToggleEnrollment');
    const htmlElement = document.documentElement;

    // Function to get theme based on time of day
    function getAutoThemeByTime() {
        const hour = new Date().getHours();
        // Day time: 6am (6) to 6pm (18) = light mode
        // Night time: 6pm (18) to 6am (6) = dark mode
        return (hour >= 6 && hour < 18) ? 'light' : 'dark';
    }

    // Check for saved theme preference
    // If user has manually set a theme, use it
    // Otherwise, auto-detect based on time of day
    const manualTheme = localStorage.getItem('themeManual');
    let themeToUse;
    
    if (manualTheme) {
        // User has manually set a preference
        themeToUse = manualTheme;
        console.log(`🎨 Using manual theme preference: ${themeToUse} (enrollment)`);
    } else {
        // Auto-detect based on time of day
        themeToUse = getAutoThemeByTime();
        console.log(`🌅 Auto-detected theme based on time: ${themeToUse} (${new Date().getHours()}:00, enrollment)`);
    }
    
    htmlElement.setAttribute('data-theme', themeToUse);

    // Update theme icon based on current theme
    function updateEnrollmentThemeIcon() {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const themeIcons = document.querySelectorAll('.theme-icon');
        themeIcons.forEach(icon => {
            icon.textContent = currentTheme === 'dark' ? '☀️' : '🌙';
        });
    }

    updateEnrollmentThemeIcon();

    // Theme toggle functionality
    if (themeToggleEnrollment) {
        themeToggleEnrollment.addEventListener('click', () => {
            const currentTheme = htmlElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            
            console.log(`🎨 Theme toggle clicked. Current: ${currentTheme}, New: ${newTheme} (enrollment)`);
            
            // Add transitioning class for animation
            themeToggleEnrollment.classList.add('transitioning');
            
            // Update theme
            htmlElement.setAttribute('data-theme', newTheme);
            
            // Save as MANUAL preference (overrides auto time-based)
            localStorage.setItem('themeManual', newTheme);
            
            // Update icon
            const themeIcons = document.querySelectorAll('.theme-icon');
            themeIcons.forEach(icon => {
                icon.textContent = newTheme === 'dark' ? '☀️' : '🌙';
            });
            
            // Remove transitioning class after animation
            setTimeout(() => {
                themeToggleEnrollment.classList.remove('transitioning');
            }, 500);
            
            // Track theme change for analytics
            if (typeof gtag !== 'undefined') {
                gtag('event', 'theme_toggle', {
                    'event_category': 'engagement',
                    'event_label': newTheme,
                    'page': 'enrollment',
                    'method': 'manual'
                });
            }
            
            console.log(`✅ Theme switched to: ${newTheme} (enrollment page)`);
        });
    } else {
        console.error('❌ Theme toggle button not found!');
    }
});

// Payment Plan Selection
const paymentOptions = document.querySelectorAll('.payment-option');
const totalAmountElement = document.getElementById('totalAmount');
const discountAmountElement = document.getElementById('discountAmount');

const paymentPlans = {
    full: {
        total: '$7,400',
        discount: '-$900',
        description: 'Pay in Full'
    },
    two: {
        total: '$8,000',
        discount: '-$300',
        description: '2 Payments'
    },
    three: {
        total: '$8,300',
        discount: '$0',
        description: '3 Payments'
    },
    four: {
        total: '$8,300',
        discount: '$0',
        description: '4 Payments'
    }
};

paymentOptions.forEach(option => {
    option.addEventListener('click', function() {
        // Remove selected class from all options
        paymentOptions.forEach(opt => opt.classList.remove('selected'));
        
        // Add selected class to clicked option
        this.classList.add('selected');
        
        // Update the radio button
        const radio = this.querySelector('input[type="radio"]');
        radio.checked = true;
        
        // Update the order summary
        const plan = this.dataset.plan;
        updateOrderSummary(plan);
        
        // Track selection
        console.log(`Payment plan selected: ${paymentPlans[plan].description}`);
    });
    
    // Also handle radio button clicks
    const radio = option.querySelector('input[type="radio"]');
    radio.addEventListener('change', function() {
        if (this.checked) {
            paymentOptions.forEach(opt => opt.classList.remove('selected'));
            option.classList.add('selected');
            updateOrderSummary(option.dataset.plan);
        }
    });
});

function updateOrderSummary(plan) {
    const planData = paymentPlans[plan];
    totalAmountElement.textContent = planData.total;
    discountAmountElement.textContent = planData.discount;
    
    // Add visual feedback
    totalAmountElement.style.transform = 'scale(1.05)';
    setTimeout(() => {
        totalAmountElement.style.transform = 'scale(1)';
    }, 200);
}

// Enroll Button Handler
const enrollButton = document.getElementById('enrollButton');

enrollButton.addEventListener('click', function() {
    // Get selected payment plan
    const selectedOption = document.querySelector('.payment-option.selected');
    const selectedPlan = selectedOption.dataset.plan;
    const planData = paymentPlans[selectedPlan];
    
    // Disable button to prevent double-clicks
    this.disabled = true;
    this.textContent = 'PROCESSING...';
    
    // In production, integrate with payment processor (Stripe, PayPal, etc.)
    console.log('Enrolling with plan:', planData.description);
    console.log('Total:', planData.total);
    
    // Simulate processing
    setTimeout(() => {
        // Redirect to payment processor or confirmation page
        alert(`Proceeding to checkout with ${planData.description} plan.\n\nTotal: ${planData.total}\n\nIn production, this would redirect to your payment processor.`);
        
        this.disabled = false;
        this.textContent = 'COMPLETE ENROLLMENT';
        
        // TODO: Integrate with actual payment processor
        // Example: Stripe Checkout
        // stripe.redirectToCheckout({ sessionId: 'session_id_here' });
    }, 1500);
});

// Sticky Order Summary (already handled by CSS, but can add scroll effects)
const orderSummary = document.getElementById('orderSummary');

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const summaryTop = orderSummary.getBoundingClientRect().top;
    
    // Add subtle shadow when sticky
    if (summaryTop <= 24) {
        orderSummary.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.2)';
    } else {
        orderSummary.style.boxShadow = 'none';
    }
});

// Form Validation (if adding user info form)
function validateForm(formData) {
    const errors = [];
    
    if (!formData.name || formData.name.trim() === '') {
        errors.push('Name is required');
    }
    
    if (!formData.email || !isValidEmail(formData.email)) {
        errors.push('Valid email is required');
    }
    
    return errors;
}

function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Analytics Tracking
function trackEnrollmentStep(step) {
    console.log(`Enrollment step: ${step}`);
    // Add Google Analytics or other tracking
    // Example: gtag('event', 'enrollment_step', { step: step });
}

// Track page view
trackEnrollmentStep('page_viewed');

// Track payment plan changes
paymentOptions.forEach(option => {
    option.addEventListener('click', function() {
        trackEnrollmentStep(`plan_selected_${this.dataset.plan}`);
    });
});

// Exit Intent (optional - show offer when user tries to leave)
let exitIntentShown = false;

document.addEventListener('mouseleave', function(e) {
    if (e.clientY <= 0 && !exitIntentShown) {
        exitIntentShown = true;
        // Show exit intent modal
        console.log('Exit intent detected - consider showing special offer');
        // TODO: Implement modal with special offer or reminder
    }
});

// Auto-save selection to localStorage
function saveSelection() {
    const selected = document.querySelector('.payment-option.selected');
    if (selected) {
        localStorage.setItem('selectedPaymentPlan', selected.dataset.plan);
    }
}

function loadSelection() {
    const savedPlan = localStorage.getItem('selectedPaymentPlan');
    if (savedPlan) {
        const option = document.querySelector(`[data-plan="${savedPlan}"]`);
        if (option) {
            option.click();
        }
    }
}

// Load saved selection on page load
window.addEventListener('load', loadSelection);

// Save selection on change
paymentOptions.forEach(option => {
    option.addEventListener('click', saveSelection);
});

// WhatsApp Support Link Enhancement
const supportLinks = document.querySelectorAll('.support-link a');
supportLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        trackEnrollmentStep('support_chat_clicked');
    });
});

// Trust Badge Interactions
const trustBadges = document.querySelectorAll('.trust-badges span');
trustBadges.forEach(badge => {
    badge.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
    });
    
    badge.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
});

// Countdown Timer (if implementing urgency)
function startCountdown(targetDate) {
    const countdownElement = document.createElement('div');
    countdownElement.className = 'countdown-timer';
    countdownElement.style.cssText = `
        text-align: center;
        font-family: var(--font-ui);
        font-size: 14px;
        text-transform: uppercase;
        letter-spacing: 0.1em;
        color: var(--terracotta);
        padding: 12px;
        background: rgba(160, 82, 45, 0.1);
        margin-bottom: 16px;
    `;
    
    function updateCountdown() {
        const now = new Date().getTime();
        const distance = targetDate - now;
        
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        
        if (distance > 0) {
            countdownElement.innerHTML = `⏰ Enrollment closes in: ${days}d ${hours}h ${minutes}m`;
        } else {
            countdownElement.innerHTML = '⏰ Enrollment deadline passed';
        }
    }
    
    // Insert countdown before order summary
    orderSummary.insertBefore(countdownElement, orderSummary.firstChild);
    updateCountdown();
    setInterval(updateCountdown, 60000); // Update every minute
}

// Example: Start countdown to March 1, 2026
// const enrollmentDeadline = new Date('2026-02-15T23:59:59').getTime();
// startCountdown(enrollmentDeadline);

// Security Badge Hover Effect
const secureBadge = document.querySelector('.secure-badge');
if (securebadge) {
    secureBadge.addEventListener('mouseenter', function() {
        this.style.color = 'var(--ochre)';
    });
    
    secureBadge.addEventListener('mouseleave', function() {
        this.style.color = '';
    });
}

console.log('Mount Kailash School - Enrollment page loaded successfully');

// ============================================
// AUTHENTICATION SYSTEM (Enrollment Page)
// ============================================

// Check if user is already logged in on page load
document.addEventListener('DOMContentLoaded', () => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
        try {
            const user = JSON.parse(savedUser);
            updateEnrollmentUIForLoggedInUser(user);
        } catch (e) {
            console.error('Error parsing saved user data:', e);
            localStorage.removeItem('user');
        }
    }
    
    // Update theme icon
    const currentTheme = htmlElement.getAttribute('data-theme');
    document.querySelectorAll('.theme-icon').forEach(icon => {
        icon.textContent = currentTheme === 'dark' ? '☀️' : '🌙';
    });
});

// Update UI for logged-in user (enrollment page specific)
function updateEnrollmentUIForLoggedInUser(user) {
    const authButtons = document.getElementById('authButtonsEnrollment');
    const userMenu = document.getElementById('userMenuEnrollment');
    const userName = document.getElementById('userNameEnrollment');
    const userAvatar = document.getElementById('userAvatarEnrollment');
    
    if (authButtons) authButtons.style.display = 'none';
    if (userMenu) userMenu.style.display = 'flex';
    if (userName) userName.textContent = user.name;
    if (userAvatar) userAvatar.src = user.avatar;
}

// Import authentication functions from main app.js
// These functions are defined in app.js and available globally
// - openLoginModal()
// - openRegisterModal()
// - handleLogin()
// - handleRegister()
// - handleCredentialResponse()
// - handleLogout()
// - toggleUserDropdown()

console.log('🔐 Authentication system active on enrollment page');
