// ============================================
// MOUNT KAILASH SCHOOL - ENHANCED INTERACTIONS
// ============================================

// ============================================
// THEME TOGGLE (Light/Dark Mode with Auto Time-Based)
// ============================================
const themeToggle = document.getElementById('themeToggle');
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
if (!htmlElement.hasAttribute('data-theme')) {
    const manualTheme = localStorage.getItem('themeManual');
    let themeToUse;
    
    if (manualTheme) {
        // User has manually set a preference
        themeToUse = manualTheme;
        console.log(`🎨 Using manual theme preference: ${themeToUse}`);
    } else {
        // Auto-detect based on time of day
        themeToUse = getAutoThemeByTime();
        console.log(`🌅 Auto-detected theme based on time: ${themeToUse} (${new Date().getHours()}:00)`);
    }
    
    htmlElement.setAttribute('data-theme', themeToUse);
}

// Update theme icon based on current theme
function updateThemeIcon() {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const themeIcon = document.querySelector('.theme-icon');
    if (themeIcon) {
        themeIcon.textContent = currentTheme === 'dark' ? '☀️' : '🌙';
    }
}

updateThemeIcon();

// Theme toggle functionality
if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        // Add transitioning class for animation
        themeToggle.classList.add('transitioning');
        
        // Update theme
        htmlElement.setAttribute('data-theme', newTheme);
        
        // Save as MANUAL preference (overrides auto time-based)
        localStorage.setItem('themeManual', newTheme);
        
        console.log(`🎨 Theme manually switched to: ${newTheme}`);
        
        // Update icon
        const themeIcon = document.querySelector('.theme-icon');
        if (themeIcon) {
            themeIcon.textContent = newTheme === 'dark' ? '☀️' : '🌙';
        }
        
        // Remove transitioning class after animation
        setTimeout(() => {
            themeToggle.classList.remove('transitioning');
        }, 500);
        
        // Track theme change for analytics
        if (typeof gtag !== 'undefined') {
            gtag('event', 'theme_toggle', {
                'event_category': 'engagement',
                'event_label': newTheme,
                'method': 'manual'
            });
        }
        
        console.log(`🎨 Theme switched to: ${newTheme}`);
    });
}

// Sticky Header on Scroll
const stickyHeader = document.getElementById('stickyHeader');
let lastScrollPosition = 0;

window.addEventListener('scroll', () => {
    const currentScrollPosition = window.pageYOffset;
    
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
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
};

const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            
            // Special effect for mentors section - reveal botanical borders
            if (entry.target.classList.contains('mentors')) {
                entry.target.classList.add('borders-visible');
            }
            
            fadeObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

// Apply fade-in to sections
document.querySelectorAll('section:not(.hero)').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
    fadeObserver.observe(section);
});

// Full Bio Database
const instructorBios = {
    kailash: {
        name: "Rt. Honourable Priest Kailash Leonce",
        title: "Founder & Grand Master Herbal Physician",
        bio: `<p>Rt Honourable Priest Kailash is a renowned global wellness thought leader and lifestyle influencer. As a Grand Master Herbal Physician, farmer, chef, social media influencer, and ethical entrepreneur, his expertise spans multiple countries, showcasing his commitment to holistic healing and sustainable living.</p>
        
        <p>For the past twenty-five years, he has devoted his life to helping people heal and live in harmony with nature. Through his establishment, Great Physician International, he has produced a line of herbal products that have delivered lifesaving results to countless users.</p>
        
        <p>Priest Kailash's approach combines ancient wisdom with modern understanding, creating transformative healing experiences for students and clients worldwide. His teachings emphasize the sacred relationship between humans and plants, and the importance of ethical, sustainable practices in herbal medicine.</p>
        
        <p><strong>Areas of Expertise:</strong> Herbal Medicine, Holistic Healing, Sustainable Agriculture, Wellness Leadership, Plant-Based Nutrition</p>`
    },
    ronda: {
        name: "Goddess Ronda Itopia Archer",
        title: "Co-Founder & Managing Director",
        bio: `<p>Goddess Ronda Itopia Archer is the cofounder and managing director of the Great Physician International and the Mount Kailash Rejuvenation Centre, revolutionizing healthcare through natural healing and herbal medicine.</p>
        
        <p>She has transformed the Great Physician International from a small operation into a global manufacturer of organic herbal products. In 2019, her visionary leadership established the Mount Kailash Herbal School of Esoteric Knowledge, providing structured education in herbal medicine.</p>
        
        <p>Goddess Ronda is a pioneer of the Ubuntu Movement, promoting holistic healing practices across the African diaspora and beyond. Her work emphasizes community wellness, cultural preservation, and the democratization of herbal knowledge.</p>
        
        <p><strong>Leadership Roles:</strong> Managing Director, Educational Program Development, Ubuntu Movement Founder, International Business Strategy</p>`
    },
    archer: {
        name: "Dr. Marcel Archer-Thomas",
        title: "Doctor of Education",
        bio: `<p>Dr. Archer-Thomas was born in the beautiful land of many waters; Guyana. However, she currently lives in Antigua. She has dedicated over 30 years to the field of education where she has served in several capacities to include chairman of the Advisory Board to the Minister of Education.</p>
        
        <p>As a Lecturer at the University of the West Indies Open Campus, Course Coordinator and Facilitator at the University of the West Indies Antigua, Principal and Literacy Specialist, Dr. Archer-Thomas brings unparalleled academic rigor to the Mount Kailash curriculum.</p>
        
        <p>Her expertise in educational program development ensures that students receive world-class instruction that meets international standards while honoring traditional knowledge systems.</p>
        
        <p><strong>Qualifications:</strong> Doctor of Education, University of the West Indies • 30+ Years Educational Leadership • Academic Program Development</p>`
    },
    rose: {
        name: "Ras Dr. Wayne A. Rose (Ras Wayne)",
        title: "PhD African Diaspora History",
        bio: `<p>A native of Kingston, Jamaica and Baltimore, Maryland, holds a Ph.D. in African Diaspora History with specializations in African American and Early American History from Morgan State University. He also has an Undergraduate degree in Africana Studies and a Master of Arts in History from the University of Maryland Baltimore County (UMBC).</p>
        
        <p>His dissertation is titled "Your Majesty's Obedient Servant: A Case Study of W.E.B. Du Bois and Pan Africanism within the Context of Ethiopianism." He is a co-convener of the School of Sacrament Ras Tafari University (SOSACRU) and a former Fellow at Johns Hopkins University Center for Social Concerns.</p>
        
        <p>Dr. Rose is a Lecturer at Morgan State University and a Graduate Adjunct Professor of History at Jackson State University, teaching American History, African Diaspora History, and Afro-Caribbean spirituality. His work connects traditional African healing practices with contemporary herbal medicine.</p>
        
        <p><strong>Academic Positions:</strong> Johns Hopkins University Fellow • Morgan State University Lecturer • Jackson State University Professor • Cultural Expert in Afro-Caribbean Spirituality</p>`
    },
    isaac: {
        name: "Honourable Priest T.O.N. Isaac",
        title: "Certified Archaeoastronomer & Author",
        bio: `<p>Honorable Priest T.O.N. Isaac is a native of Antigua and Barbuda. He has lectured at several universities and is a thought leader and certified archaeoastronomer.</p>
        
        <p>Honorable Priest T.O.N. Isaac has served as a subject matter expert on numerous media platforms throughout the West Indies, sharing his deep knowledge of esoteric wisdom, ancient astronomy, and traditional healing practices.</p>
        
        <p>His unique perspective bridges ancient astronomical knowledge with herbal medicine, teaching students how celestial cycles influence plant potency and healing properties.</p>
        
        <p><strong>Expertise:</strong> Archaeoastronomy, Esoteric Knowledge, Traditional Wisdom Systems, Media Commentary, Academic Lecturing</p>`
    },
    price: {
        name: "Dr. Bobby Price (Dr Holistic)",
        title: "Doctor of Pharmacy",
        bio: `<p>Dr Holistic is a certified plant-based nutritionist, exercise physiologist, and Doctor of Pharmacy with extensive clinical and regulatory experience. He transitioned to natural healing and herbal medicine after discovering the benefits of a plant-based lifestyle.</p>
        
        <p>Having studied with herbalists, shamans, and spiritual gurus globally, Dr. Price now uses plant-based foods, herbal medicine, and holistic techniques to help others. He leads a comprehensive course on Pharmacology at the Mount Kailash Herbal School of Esoteric Knowledge.</p>
        
        <p>His unique background in conventional pharmacy combined with extensive herbal training allows him to teach the critical interactions between pharmaceutical and herbal medicines, ensuring student safety and clinical excellence.</p>
        
        <p><strong>Qualifications:</strong> Doctor of Pharmacy • Certified Plant-Based Nutritionist • Exercise Physiologist • Clinical & Regulatory Experience • Global Herbal Studies</p>`
    },
    emmanuel: {
        name: "Ing. Verne Edward Emmanuel",
        title: "MEng MPM MAPESL Peng PMP",
        bio: `<p>Verne Emmanuel is a Chemical Engineer with advanced practical and technical knowledge, driven by a passion for continuous improvement using clean technology and best practices.</p>
        
        <p>He has a proven track record in developing efficient water, wastewater, and quality management systems in the process industry and successfully implementing environmental management initiatives in sustainability projects.</p>
        
        <p>At Mount Kailash, Ing. Emmanuel teaches sustainable practices in herb cultivation, quality control in herbal product manufacturing, and environmental stewardship in botanical resource management.</p>
        
        <p><strong>Credentials:</strong> Master of Engineering • Project Management Professional (PMP) • Chemical Engineer • Environmental Management Specialist • Clean Technology Expert</p>`
    },
    norbert: {
        name: "Dylan Norbert-Inglis",
        title: "Legal Consultant & Policy Advisor",
        bio: `<p>Dylan Norbert-Inglis was born and raised in Saint Lucia. He completed his studies at Saint Mary's College and Sir Arthur Lewis Community College before enrolling at the University of the West Indies (Cave Hill Campus), where he obtained a Bachelor of Law Degree.</p>
        
        <p>He then pursued his Legal Education Certificate at the Hugh Wooding Law School in Trinidad and Tobago, graduating with distinction, which led to his call to the Saint Lucian Bar in October 2011.</p>
        
        <p>In the Mount Kailash program, Dylan provides essential guidance on herbal medicine regulations, business licensing, professional liability, and navigating the legal landscape of practicing herbal medicine internationally.</p>
        
        <p><strong>Legal Expertise:</strong> Bachelor of Law (UWI) • Hugh Wooding Law School (Distinction) • Saint Lucian Bar Member • Healthcare Regulation • Business Law</p>`
    },
    augustine: {
        name: "Karl M. Augustine",
        title: "Forest Engineer",
        bio: `<p>Karl M. Augustine was born in the Dominican Republic and currently lives in Saint Lucia. Karl has dedicated the last fifteen years of his career to Sustainable Land Management and the Green Economy.</p>
        
        <p>He is also a skilled farmer and educator, bringing practical expertise in Caribbean botanical cultivation, forest management, and sustainable agriculture practices to the Mount Kailash curriculum.</p>
        
        <p>Students learn directly from Karl about sustainable harvesting techniques, forest cultivation, plant identification in natural habitats, and ethical wildcrafting practices that preserve botanical resources for future generations.</p>
        
        <p><strong>Expertise:</strong> Forest Engineering • 15+ Years Sustainable Land Management • Caribbean Botanical Cultivation • Green Economy Practices • Sustainable Agriculture Education</p>`
    },
    king: {
        name: "Dr. Stephen King, OBE",
        title: "Distinguished Pathologist",
        bio: `<p>Dr. Stephen King is a distinguished pathologist and recipient of the Order of the British Empire (OBE) for his contributions to medical science and healthcare.</p>
        
        <p>As a Fellow of the Royal College of Physicians, USA, Dr. King brings decades of medical expertise to the Mount Kailash program, teaching students about pathophysiology, disease processes, and how herbal interventions can support conventional medical treatments.</p>
        
        <p>His guidance ensures that graduates understand the scientific mechanisms of disease and healing, enabling them to work safely and effectively as herbal physicians.</p>
        
        <p><strong>Credentials:</strong> Order of the British Empire (OBE) • Fellow, Royal College of Physicians USA • Distinguished Pathologist • Medical Science Educator</p>`
    }
};

// Bio Modal Functions
function openBioModal(mentorId) {
    const modal = document.getElementById('bioModal');
    const bioContent = document.getElementById('bioContent');
    const instructor = instructorBios[mentorId];
    
    if (instructor) {
        bioContent.innerHTML = `
            <h2>${instructor.name}</h2>
            <h3>${instructor.title}</h3>
            ${instructor.bio}
        `;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeBioModal() {
    const modal = document.getElementById('bioModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// Close modal on outside click
document.getElementById('bioModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeBioModal();
    }
});

// Close modal on Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeBioModal();
    }
});

// Enhanced Mentor Card Hover Effects
document.querySelectorAll('.mentor-card-featured, .mentor-card-standard').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.zIndex = '10';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.zIndex = '1';
    });
});

// Interactive Journey Stage Buttons
document.querySelectorAll('.btn-expand-stage').forEach(button => {
    button.addEventListener('click', function() {
        const stage = this.closest('.journey-stage');
        const stageNumber = stage.getAttribute('data-stage');
        
        // Expand stage details
        if (stage.classList.contains('expanded')) {
            stage.classList.remove('expanded');
            this.textContent = 'Explore This Stage';
        } else {
            // Collapse all other stages
            document.querySelectorAll('.journey-stage').forEach(s => {
                s.classList.remove('expanded');
                const btn = s.querySelector('.btn-expand-stage');
                if (btn && !btn.classList.contains('summit-btn')) {
                    btn.textContent = 'Explore This Stage';
                }
            });
            
            stage.classList.add('expanded');
            this.textContent = 'Show Less';
            
            // Smooth scroll to expanded stage
            setTimeout(() => {
                stage.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 100);
        }
    });
});

// Logo Marquee Pause on Hover (already handled by CSS, but adding extra interaction)
const logoTrack = document.querySelector('.logo-track');
if (logoTrack) {
    logoTrack.addEventListener('mouseenter', function() {
        this.style.animationPlayState = 'paused';
    });
    
    logoTrack.addEventListener('mouseleave', function() {
        this.style.animationPlayState = 'running';
    });
}

// FAQ Accordion Enhancement
document.querySelectorAll('.faq-item').forEach(item => {
    const summary = item.querySelector('.faq-question');
    summary.addEventListener('click', () => {
        // Optional: Close other open FAQs
        const wasOpen = item.hasAttribute('open');
        document.querySelectorAll('.faq-item').forEach(otherItem => {
            if (otherItem !== item && otherItem.hasAttribute('open')) {
                otherItem.removeAttribute('open');
            }
        });
        
        // Analytics tracking
        if (!wasOpen) {
            console.log(`FAQ opened: ${summary.textContent}`);
        }
    });
});

// Journey Stage Intersection Observer for Staggered Animation
const stageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animationPlayState = 'running';
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll('.journey-stage').forEach(stage => {
    stage.style.animationPlayState = 'paused';
    stageObserver.observe(stage);
});

// Stats Counter Animation
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const finalValue = stat.textContent;
                const numericValue = parseInt(finalValue.replace(/\D/g, ''));
                
                if (!isNaN(numericValue)) {
                    animateCounter(stat, numericValue, finalValue.includes('+'));
                }
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const journeyStats = document.querySelector('.journey-stats');
if (journeyStats) {
    statsObserver.observe(journeyStats);
}

function animateCounter(element, target, hasPlus) {
    let current = 0;
    const increment = target / 50;
    const duration = 2000;
    const stepTime = duration / 50;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + (hasPlus ? '+' : '');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + (hasPlus ? '+' : '');
        }
    }, stepTime);
}

// CTA Button Analytics Tracking
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function() {
        const buttonText = this.textContent.trim();
        console.log(`Button clicked: ${buttonText}`);
        
        // Google Analytics tracking (when integrated)
        if (typeof gtag !== 'undefined') {
            gtag('event', 'click', {
                event_category: 'CTA',
                event_label: buttonText,
                value: 1
            });
        }
    });
});

// Brochure Download Tracking
document.querySelectorAll('a[download]').forEach(link => {
    link.addEventListener('click', function() {
        console.log('Brochure downloaded');
        
        // Analytics tracking
        if (typeof gtag !== 'undefined') {
            gtag('event', 'download', {
                event_category: 'Lead Magnet',
                event_label: 'Herbal Physician Brochure',
                value: 1
            });
        }
    });
});

// Video Play/Pause on Visibility (Performance Optimization)
const videos = document.querySelectorAll('video');
const videoObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.play().catch(e => console.log('Video play failed:', e));
        } else {
            entry.target.pause();
        }
    });
}, { threshold: 0.5 });

videos.forEach(video => {
    videoObserver.observe(video);
});

// Parallax Effect for Hero Video
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroMedia = document.querySelector('.hero-media');
    
    if (heroMedia && scrolled < window.innerHeight) {
        heroMedia.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Add hover effect to credential badges
document.querySelectorAll('.credential-badge, .credential-badge-small').forEach(badge => {
    badge.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
        this.style.transition = 'transform 0.2s ease-out';
    });
    
    badge.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
});

// Add interactive glow effect to featured mentor cards on mouse move
document.querySelectorAll('.mentor-card-featured').forEach(card => {
    card.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const angleX = (y - centerY) / 20;
        const angleY = (centerX - x) / 20;
        
        this.style.transform = `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg) translateY(-8px)`;
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = '';
    });
});

// Smooth module item reveals on stage expansion
document.querySelectorAll('.stage-content').forEach(content => {
    const modules = content.querySelectorAll('.module-item');
    modules.forEach((module, index) => {
        module.style.opacity = '0';
        module.style.transform = 'translateX(-20px)';
        module.style.transition = `all 0.3s ease-out ${index * 0.1}s`;
    });
    
    const stage = content.closest('.journey-stage');
    const stageRevealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                modules.forEach(module => {
                    module.style.opacity = '1';
                    module.style.transform = 'translateX(0)';
                });
                stageRevealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    
    stageRevealObserver.observe(stage);
});

// Add ripple effect to buttons on click
document.querySelectorAll('.btn, .btn-expand-stage, .btn-view-bio').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        ripple.classList.add('ripple');
        
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.backgroundColor = 'rgba(255, 255, 255, 0.5)';
        ripple.style.pointerEvents = 'none';
        ripple.style.animation = 'ripple-animation 0.6s ease-out';
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// Add ripple animation keyframes dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple-animation {
        from {
            transform: scale(0);
            opacity: 1;
        }
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Page Load Animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease-in';
        document.body.style.opacity = '1';
    }, 100);
    
    // Hero Meta Highlight Animation - After 2 seconds
    setTimeout(() => {
        const heroMeta = document.querySelector('.hero-meta');
        if (heroMeta) {
            heroMeta.classList.add('visible');
            console.log('🎯 Cohort date highlighted');
        }
    }, 2000);
});

// Social Proof Notification System
const socialProofData = [
    {
        icon: '🌿',
        name: 'Sarah Martinez',
        location: 'Toronto, Canada',
        action: 'just enrolled in the March 2026 cohort'
    },
    {
        icon: '🎓',
        name: 'Marcus Johnson',
        location: 'London, UK',
        action: 'completed their application'
    },
    {
        icon: '✨',
        name: 'Amara Patterson',
        location: 'Kingston, Jamaica',
        action: 'downloaded the course brochure'
    },
    {
        icon: '🌱',
        name: 'David Chen',
        location: 'New York, USA',
        action: 'just reserved their spot'
    },
    {
        icon: '💚',
        name: 'Elena Rodriguez',
        location: 'Miami, USA',
        action: 'enrolled in the program'
    },
    {
        icon: '🍃',
        name: 'James Williams',
        location: 'Sydney, Australia',
        action: 'started their application'
    },
    {
        icon: '🌿',
        name: 'Sophia Brown',
        location: 'Barbados',
        action: 'just enrolled for March 2026'
    },
    {
        icon: '🎯',
        name: 'Michael Taylor',
        location: 'Atlanta, USA',
        action: 'completed payment plan setup'
    }
];

let notificationIndex = 0;
let notificationTimerStarted = false;

function showSocialProof() {
    const container = document.getElementById('socialProofContainer');
    if (!container) return;
    
    // Get current notification data
    const data = socialProofData[notificationIndex];
    notificationIndex = (notificationIndex + 1) % socialProofData.length;
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'social-proof-notification';
    notification.style.cursor = 'pointer';
    notification.setAttribute('role', 'alert');
    notification.setAttribute('aria-live', 'polite');
    
    const timeAgo = 'Just now';
    
    notification.innerHTML = `
        <div class="notification-icon">${data.icon}</div>
        <div class="notification-content">
            <div class="notification-name">${data.name}</div>
            <div class="notification-action">${data.action}</div>
            <div class="notification-time">${timeAgo} • ${data.location}</div>
        </div>
    `;
    
    container.appendChild(notification);
    
    // Click to close
    notification.addEventListener('click', () => {
        closeNotification(notification);
    });
    
    // Trigger show animation
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Auto-hide after 6 seconds
    const autoCloseTimer = setTimeout(() => {
        closeNotification(notification);
    }, 6000);
    
    // Store timer reference in case user clicks to close early
    notification.dataset.timerId = autoCloseTimer;
}

function closeNotification(notification) {
    // Clear auto-close timer if exists
    if (notification.dataset.timerId) {
        clearTimeout(parseInt(notification.dataset.timerId));
    }
    
    notification.classList.remove('show');
    notification.classList.add('hide');
    setTimeout(() => {
        notification.remove();
    }, 500);
}

// Start notification system after page load
window.addEventListener('load', () => {
    if (!notificationTimerStarted) {
        notificationTimerStarted = true;
        
        // First notification after 15 seconds
        setTimeout(() => {
            showSocialProof();
            
            // Then show every 30 seconds
            setInterval(() => {
                showSocialProof();
            }, 30000);
        }, 15000);
    }
});

// WhatsApp Widget Click Tracking
const whatsappWidget = document.querySelector('.whatsapp-widget');
if (whatsappWidget) {
    whatsappWidget.addEventListener('click', function() {
        console.log('📱 WhatsApp widget clicked');
        
        // Track with Google Analytics if available
        if (typeof gtag !== 'undefined') {
            gtag('event', 'whatsapp_click', {
                event_category: 'Contact',
                event_label: 'WhatsApp Widget',
                value: 1
            });
        }
    });
}

// Track Social Proof Notification Clicks
document.addEventListener('click', function(e) {
    if (e.target.closest('.social-proof-notification')) {
        console.log('🔔 Social proof notification clicked');
        
        if (typeof gtag !== 'undefined') {
            gtag('event', 'notification_click', {
                event_category: 'Engagement',
                event_label: 'Social Proof',
                value: 1
            });
        }
    }
});

console.log('✅ Mount Kailash School - Enhanced Website Loaded Successfully!');
console.log('📊 All interactive features enabled');
console.log('🎓 Ready to transform lives through herbal medicine education');
console.log('📱 WhatsApp widget active');
console.log('🔔 Social proof notifications: First at 15s, then every 30s');

// ============================================
// AUTHENTICATION SYSTEM
// ============================================

// Sync theme toggle in top nav
const themeToggleTop = document.getElementById('themeToggleTop');
if (themeToggleTop) {
    themeToggleTop.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        htmlElement.setAttribute('data-theme', newTheme);
        
        // Save as MANUAL preference (overrides auto time-based)
        localStorage.setItem('themeManual', newTheme);
        
        console.log(`🎨 Theme manually switched to: ${newTheme} (top nav)`);
        
        // Update all theme icons
        document.querySelectorAll('.theme-icon').forEach(icon => {
            icon.textContent = newTheme === 'dark' ? '☀️' : '🌙';
        });
        
        if (typeof gtag !== 'undefined') {
            gtag('event', 'theme_toggle', {
                event_category: 'UI',
                event_label: newTheme,
                method: 'manual',
                location: 'top_nav'
            });
        }
    });
}

// Modal Functions
function openLoginModal() {
    const modal = document.getElementById('loginModal');
    if (modal) {
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
        
        if (typeof gtag !== 'undefined') {
            gtag('event', 'open_login_modal', {
                event_category: 'Authentication',
                event_label: 'Login Modal Opened'
            });
        }
    }
}

function closeLoginModal() {
    const modal = document.getElementById('loginModal');
    if (modal) {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto';
    }
}

function openRegisterModal() {
    const modal = document.getElementById('registerModal');
    if (modal) {
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
        
        if (typeof gtag !== 'undefined') {
            gtag('event', 'open_register_modal', {
                event_category: 'Authentication',
                event_label: 'Register Modal Opened'
            });
        }
    }
}

function closeRegisterModal() {
    const modal = document.getElementById('registerModal');
    if (modal) {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto';
    }
}

function switchToRegister(event) {
    event.preventDefault();
    closeLoginModal();
    setTimeout(() => openRegisterModal(), 300);
}

function switchToLogin(event) {
    event.preventDefault();
    closeRegisterModal();
    setTimeout(() => openLoginModal(), 300);
}

// Close modals when clicking outside
window.addEventListener('click', (event) => {
    const loginModal = document.getElementById('loginModal');
    const registerModal = document.getElementById('registerModal');
    
    if (event.target === loginModal) {
        closeLoginModal();
    }
    if (event.target === registerModal) {
        closeRegisterModal();
    }
});

// Handle Login Form Submission
function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    console.log('🔐 Login attempt:', email);
    
    // TODO: Implement actual authentication logic here
    // This is a placeholder - connect to your backend authentication system
    
    // Simulate successful login for demo
    setTimeout(() => {
        const userData = {
            name: email.split('@')[0],
            email: email,
            avatar: `https://ui-avatars.com/api/?name=${email.split('@')[0]}&background=A0522D&color=F5F1E8`
        };
        
        localStorage.setItem('user', JSON.stringify(userData));
        updateUIForLoggedInUser(userData);
        closeLoginModal();
        
        // Show success notification
        showNotification('Welcome back! Successfully logged in.', 'success');
        
        if (typeof gtag !== 'undefined') {
            gtag('event', 'login', {
                event_category: 'Authentication',
                event_label: 'Email Login Success'
            });
        }
    }, 1000);
}

// Handle Register Form Submission
function handleRegister(event) {
    event.preventDefault();
    
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('registerConfirmPassword').value;
    
    if (password !== confirmPassword) {
        showNotification('Passwords do not match!', 'error');
        return;
    }
    
    console.log('📝 Registration attempt:', name, email);
    
    // TODO: Implement actual registration logic here
    // This is a placeholder - connect to your backend registration system
    
    // Simulate successful registration
    setTimeout(() => {
        const userData = {
            name: name,
            email: email,
            avatar: `https://ui-avatars.com/api/?name=${name}&background=A0522D&color=F5F1E8`
        };
        
        localStorage.setItem('user', JSON.stringify(userData));
        updateUIForLoggedInUser(userData);
        closeRegisterModal();
        
        // Show success notification
        showNotification('Account created successfully! Welcome to Mount Kailash School.', 'success');
        
        if (typeof gtag !== 'undefined') {
            gtag('event', 'sign_up', {
                event_category: 'Authentication',
                event_label: 'Email Registration Success'
            });
        }
    }, 1000);
}

// Google Sign-In Handler
function handleCredentialResponse(response) {
    console.log('🔐 Google Sign-In successful');
    console.log('JWT Token:', response.credential);
    
    // TODO: Send the token to your backend for verification
    // Decode the JWT token to get user info (or do this server-side)
    
    // For demo purposes, extract basic info
    const userData = parseJwt(response.credential);
    const user = {
        name: userData.name,
        email: userData.email,
        avatar: userData.picture
    };
    
    localStorage.setItem('user', JSON.stringify(user));
    updateUIForLoggedInUser(user);
    closeLoginModal();
    closeRegisterModal();
    
    showNotification(`Welcome ${user.name}! Successfully logged in with Google.`, 'success');
    
    if (typeof gtag !== 'undefined') {
        gtag('event', 'login', {
            event_category: 'Authentication',
            event_label: 'Google Sign-In Success'
        });
    }
}

// Parse JWT token (client-side only for demo - do this server-side in production)
function parseJwt(token) {
    try {
        const base64Url = token.split('.')[1];
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
            return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
        }).join(''));
        return JSON.parse(jsonPayload);
    } catch (e) {
        return {};
    }
}

// Update UI for logged-in user
function updateUIForLoggedInUser(user) {
    const authButtons = document.getElementById('authButtons');
    const userMenu = document.getElementById('userMenu');
    const userName = document.getElementById('userName');
    const userAvatar = document.getElementById('userAvatar');
    
    if (authButtons) authButtons.style.display = 'none';
    if (userMenu) userMenu.style.display = 'block';
    if (userName) userName.textContent = user.name;
    if (userAvatar) userAvatar.src = user.avatar;
}

// Toggle user dropdown
function toggleUserDropdown() {
    const dropdown = document.getElementById('userDropdown');
    const avatar = document.querySelector('.user-avatar');
    
    if (dropdown && avatar) {
        dropdown.classList.toggle('show');
        avatar.classList.toggle('active');
    }
}

// Close dropdown when clicking outside
document.addEventListener('click', (event) => {
    const userMenu = document.getElementById('userMenu');
    const dropdown = document.getElementById('userDropdown');
    
    if (userMenu && !userMenu.contains(event.target)) {
        if (dropdown) dropdown.classList.remove('show');
        const avatar = document.querySelector('.user-avatar');
        if (avatar) avatar.classList.remove('active');
    }
});

// Handle Logout
function handleLogout() {
    localStorage.removeItem('user');
    
    const authButtons = document.getElementById('authButtons');
    const userMenu = document.getElementById('userMenu');
    
    if (authButtons) authButtons.style.display = 'flex';
    if (userMenu) userMenu.style.display = 'none';
    
    showNotification('Successfully logged out. See you soon!', 'success');
    
    if (typeof gtag !== 'undefined') {
        gtag('event', 'logout', {
            event_category: 'Authentication',
            event_label: 'User Logout'
        });
    }
}

// Show notification (reuse social proof style)
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = 'social-proof-notification show';
    notification.style.background = type === 'success' 
        ? 'linear-gradient(135deg, var(--olive-drab), var(--sage-mist))'
        : 'linear-gradient(135deg, var(--terracotta), #D4735A)';
    
    notification.innerHTML = `
        <div class="notification-content">
            <div class="notification-icon">${type === 'success' ? '✓' : '⚠'}</div>
            <div class="notification-text">
                <p class="notification-message">${message}</p>
            </div>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 500);
    }, 4000);
}

// Check if user is already logged in on page load
document.addEventListener('DOMContentLoaded', () => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
        try {
            const user = JSON.parse(savedUser);
            updateUIForLoggedInUser(user);
        } catch (e) {
            console.error('Error parsing saved user data:', e);
            localStorage.removeItem('user');
        }
    }
    
    // Update theme icon in top nav
    const currentTheme = htmlElement.getAttribute('data-theme');
    document.querySelectorAll('.theme-icon').forEach(icon => {
        icon.textContent = currentTheme === 'dark' ? '☀️' : '🌙';
    });
});

console.log('🔐 Authentication system initialized');
