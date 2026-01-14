// ============================================
// STARTUP SATHI - ANIME.JS ANIMATIONS
// ============================================

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {
    initAnimations();
    initHeroVideo();
});

// ============================================
// HERO VIDEO CONTROL
// ============================================
function initHeroVideo() {
    const video = document.getElementById('heroVideo');
    
    if (video) {
        console.log('Video element found');
        
        // Check if video can play
        video.addEventListener('canplay', () => {
            console.log('Video can play');
        });
        
        video.addEventListener('error', (e) => {
            console.error('Video error:', e);
            console.error('Video error code:', video.error);
        });
        
        // Set video to loop between 0 and 6 seconds
        video.addEventListener('loadedmetadata', () => {
            console.log('Video metadata loaded, duration:', video.duration);
            video.currentTime = 0;
        });
        
        // Loop video from 0 to 6 seconds
        video.addEventListener('timeupdate', () => {
            if (video.currentTime >= 6) {
                video.currentTime = 0;
            }
        });
        
        // Force play on load
        setTimeout(() => {
            video.play().then(() => {
                console.log('Video playing successfully');
            }).catch(err => {
                console.error('Video autoplay prevented:', err);
                // Try to play on user interaction
                const playOnInteraction = () => {
                    video.play().then(() => {
                        console.log('Video started after user interaction');
                    });
                    document.removeEventListener('click', playOnInteraction);
                    document.removeEventListener('touchstart', playOnInteraction);
                };
                document.addEventListener('click', playOnInteraction);
                document.addEventListener('touchstart', playOnInteraction);
            });
        }, 100);
        
        // Pause video when not in viewport (performance optimization)
        const videoObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    video.play().catch(err => console.log('Play error:', err));
                } else {
                    video.pause();
                }
            });
        }, { threshold: 0.25 });
        
        videoObserver.observe(video);
    } else {
        console.error('Video element not found');
    }
}

function initAnimations() {
    // Hero Section Animations
    animateHero();
    
    // Navbar Animations
    animateNavbar();
    
    // Scroll-triggered Animations
    setupScrollAnimations();
    
    // Tech Stack Animation
    animateTechStack();
    
    // Mobile Menu
    setupMobileMenu();
    
    // Smooth Scroll
    setupSmoothScroll();
    
    // Parallax Effects
    setupParallax();
    
    // Floating Elements
    setupFloatingElements();
}

// ============================================
// HERO SECTION ANIMATIONS
// ============================================
function animateHero() {
    // Animate hero title words
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const words = heroTitle.querySelectorAll('.reveal-text');
        
        anime.timeline()
            .add({
                targets: words[0],
                opacity: [0, 1],
                translateY: [50, 0],
                duration: 1000,
                easing: 'easeOutExpo'
            })
            .add({
                targets: words[1],
                opacity: [0, 1],
                translateY: [50, 0],
                scale: [0.8, 1],
                duration: 1200,
                easing: 'easeOutExpo'
            }, '-=600')
            .add({
                targets: words[2],
                opacity: [0, 1],
                translateY: [30, 0],
                duration: 1000,
                easing: 'easeOutExpo'
            }, '-=800');
    }
    
    // Animate CTA buttons
    anime({
        targets: '.hero-cta .btn-primary, .hero-cta .btn-secondary',
        opacity: [0, 1],
        translateY: [30, 0],
        scale: [0.9, 1],
        delay: anime.stagger(200, {start: 1500}),
        duration: 800,
        easing: 'easeOutElastic(1, .8)'
    });
    
    // Animate hero background
    anime({
        targets: '.hero-bg',
        opacity: [0, 1],
        scale: [1.2, 1],
        duration: 2000,
        easing: 'easeOutQuad'
    });
}

// ============================================
// TECH STACK ANIMATION
// ============================================
function animateTechStack() {
    anime({
        targets: '.tech-items span',
        opacity: [0, 1],
        translateX: [-30, 0],
        scale: [0.8, 1],
        delay: anime.stagger(100, {start: 2000}),
        duration: 600,
        easing: 'easeOutExpo'
    });
    
    // Continuous floating animation
    anime({
        targets: '.tech-items span',
        translateY: [-5, 5],
        duration: 2000,
        loop: true,
        direction: 'alternate',
        easing: 'easeInOutSine',
        delay: anime.stagger(200)
    });
}

// ============================================
// NAVBAR ANIMATIONS
// ============================================
function animateNavbar() {
    const navbar = document.querySelector('.navbar');
    
    // Initial navbar animation
    anime({
        targets: '.navbar',
        translateY: [-100, 0],
        opacity: [0, 1],
        duration: 1000,
        easing: 'easeOutExpo'
    });
    
    // Animate nav links
    anime({
        targets: '.nav-links li',
        opacity: [0, 1],
        translateY: [-20, 0],
        delay: anime.stagger(100, {start: 500}),
        duration: 800,
        easing: 'easeOutExpo'
    });
    
    // Scroll effect
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
}

// ============================================
// SCROLL-TRIGGERED ANIMATIONS
// ============================================
function setupScrollAnimations() {
    // Service Cards
    const serviceObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                anime({
                    targets: entry.target,
                    opacity: [0, 1],
                    translateY: [50, 0],
                    scale: [0.9, 1],
                    duration: 800,
                    easing: 'easeOutExpo'
                });
                serviceObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });
    
    document.querySelectorAll('.service-card').forEach(card => {
        serviceObserver.observe(card);
    });
    
    // Feature Items with stagger
    const featureObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const features = document.querySelectorAll('.feature-item');
                anime({
                    targets: features,
                    opacity: [0, 1],
                    translateX: [-50, 0],
                    delay: anime.stagger(150),
                    duration: 1000,
                    easing: 'easeOutExpo'
                });
                featureObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    const firstFeature = document.querySelector('.feature-item');
    if (firstFeature) {
        featureObserver.observe(firstFeature);
    }
    
    // Process Steps
    const processObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const steps = document.querySelectorAll('.process-step');
                anime({
                    targets: steps,
                    opacity: [0, 1],
                    translateY: [60, 0],
                    scale: [0.8, 1],
                    delay: anime.stagger(200),
                    duration: 1000,
                    easing: 'easeOutElastic(1, .6)'
                });
                
                // Animate step numbers
                anime({
                    targets: '.step-number',
                    scale: [0, 1],
                    rotate: [180, 0],
                    delay: anime.stagger(200, {start: 300}),
                    duration: 800,
                    easing: 'easeOutExpo'
                });
                
                processObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    const firstStep = document.querySelector('.process-step');
    if (firstStep) {
        processObserver.observe(firstStep);
    }
    
    // Portfolio Items
    const portfolioObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                anime({
                    targets: entry.target,
                    opacity: [0, 1],
                    translateY: [80, 0],
                    rotateX: [45, 0],
                    duration: 1000,
                    easing: 'easeOutExpo'
                });
                portfolioObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });
    
    document.querySelectorAll('.portfolio-item').forEach(item => {
        portfolioObserver.observe(item);
    });
    
    // Team Members
    const teamObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const members = document.querySelectorAll('.team-member');
                anime({
                    targets: members,
                    opacity: [0, 1],
                    scale: [0.5, 1],
                    rotate: [-10, 0],
                    delay: anime.stagger(300),
                    duration: 1200,
                    easing: 'easeOutElastic(1, .8)'
                });
                teamObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });
    
    const firstMember = document.querySelector('.team-member');
    if (firstMember) {
        teamObserver.observe(firstMember);
    }
    
    // Contact Cards
    const contactObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const cards = document.querySelectorAll('.contact-card');
                anime({
                    targets: cards,
                    opacity: [0, 1],
                    translateY: [50, 0],
                    scale: [0.8, 1],
                    delay: anime.stagger(150),
                    duration: 800,
                    easing: 'easeOutExpo'
                });
                contactObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });
    
    const firstContact = document.querySelector('.contact-card');
    if (firstContact) {
        contactObserver.observe(firstContact);
    }
    
    // Stats Cards
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                anime({
                    targets: entry.target,
                    opacity: [0, 1],
                    scale: [0.5, 1],
                    duration: 800,
                    easing: 'easeOutElastic(1, .8)'
                });
                
                // Animate stat number
                const statNumber = entry.target.querySelector('h3');
                if (statNumber) {
                    anime({
                        targets: statNumber,
                        scale: [0, 1],
                        rotate: [360, 0],
                        duration: 1000,
                        easing: 'easeOutExpo',
                        delay: 200
                    });
                }
                
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    
    document.querySelectorAll('.stat-card').forEach(card => {
        statsObserver.observe(card);
    });
    
    // Section Headers
    const headerObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                anime.timeline()
                    .add({
                        targets: entry.target.querySelector('.section-tag'),
                        opacity: [0, 1],
                        translateY: [30, 0],
                        scale: [0.8, 1],
                        duration: 600,
                        easing: 'easeOutExpo'
                    })
                    .add({
                        targets: entry.target.querySelector('.section-title'),
                        opacity: [0, 1],
                        translateY: [40, 0],
                        duration: 800,
                        easing: 'easeOutExpo'
                    }, '-=400')
                    .add({
                        targets: entry.target.querySelector('.section-description'),
                        opacity: [0, 1],
                        translateY: [30, 0],
                        duration: 600,
                        easing: 'easeOutExpo'
                    }, '-=600');
                
                headerObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    document.querySelectorAll('.section-header').forEach(header => {
        headerObserver.observe(header);
    });
}

// ============================================
// FLOATING ELEMENTS
// ============================================
function setupFloatingElements() {
    // Service icons floating
    anime({
        targets: '.service-icon',
        translateY: [-10, 10],
        duration: 3000,
        loop: true,
        direction: 'alternate',
        easing: 'easeInOutSine',
        delay: anime.stagger(500)
    });
    
    // Contact icons rotation
    anime({
        targets: '.contact-icon svg',
        rotate: [0, 360],
        duration: 20000,
        loop: true,
        easing: 'linear'
    });
}

// ============================================
// PARALLAX EFFECTS
// ============================================
function setupParallax() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        
        // Hero background parallax
        const heroBg = document.querySelector('.hero-bg');
        if (heroBg) {
            heroBg.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
        
        // Hero content parallax
        const heroContent = document.querySelector('.hero-content');
        if (heroContent && scrolled < window.innerHeight) {
            heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
            heroContent.style.opacity = 1 - (scrolled / window.innerHeight);
        }
    });
}

// ============================================
// MOBILE MENU
// ============================================
function setupMobileMenu() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuToggle && navLinks) {
        mobileMenuToggle.addEventListener('click', () => {
            const isActive = navLinks.classList.contains('active');
            
            if (!isActive) {
                navLinks.classList.add('active');
                mobileMenuToggle.classList.add('active');
                
                // Animate menu items
                anime({
                    targets: '.nav-links li',
                    opacity: [0, 1],
                    translateX: [-50, 0],
                    delay: anime.stagger(100),
                    duration: 600,
                    easing: 'easeOutExpo'
                });
            } else {
                navLinks.classList.remove('active');
                mobileMenuToggle.classList.remove('active');
            }
        });
    }
}

// ============================================
// SMOOTH SCROLL
// ============================================
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                const offsetTop = target.offsetTop - 80;
                
                anime({
                    targets: 'html, body',
                    scrollTop: offsetTop,
                    duration: 1000,
                    easing: 'easeInOutQuad'
                });
                
                // Close mobile menu
                const navLinks = document.querySelector('.nav-links');
                const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
                if (navLinks && mobileMenuToggle) {
                    navLinks.classList.remove('active');
                    mobileMenuToggle.classList.remove('active');
                }
            }
        });
    });
}

// ============================================
// BUTTON HOVER ANIMATIONS
// ============================================
document.querySelectorAll('.btn-primary, .btn-secondary').forEach(btn => {
    btn.addEventListener('mouseenter', () => {
        anime({
            targets: btn,
            scale: 1.05,
            duration: 300,
            easing: 'easeOutExpo'
        });
    });
    
    btn.addEventListener('mouseleave', () => {
        anime({
            targets: btn,
            scale: 1,
            duration: 300,
            easing: 'easeOutExpo'
        });
    });
});

// ============================================
// CARD HOVER ANIMATIONS
// ============================================
document.querySelectorAll('.service-card, .portfolio-item, .team-member, .contact-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        anime({
            targets: card,
            translateY: -10,
            duration: 400,
            easing: 'easeOutExpo'
        });
    });
    
    card.addEventListener('mouseleave', () => {
        anime({
            targets: card,
            translateY: 0,
            duration: 400,
            easing: 'easeOutExpo'
        });
    });
});

// ============================================
// ACTIVE NAV LINK
// ============================================
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-links a[href="#${sectionId}"]`);
        
        if (navLink && scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-links a').forEach(link => {
                link.classList.remove('active');
            });
            navLink.classList.add('active');
        }
    });
});

// ============================================
// LOGO ANIMATION
// ============================================
anime({
    targets: '.logo-img',
    opacity: [0, 1],
    scale: [0.8, 1],
    rotate: [-10, 0],
    duration: 1000,
    easing: 'easeOutElastic(1, .8)',
    delay: 200
});

anime({
    targets: '.logo-text',
    opacity: [0, 1],
    translateX: [-30, 0],
    duration: 1000,
    easing: 'easeOutExpo',
    delay: 300
});

console.log('🚀 Startup Sathi - Powered by Anime.js!');
