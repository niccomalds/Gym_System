// BAKAL GYM HOMEPAGE JAVASCRIPT

// INITIAL SETUP
console.log("BAKAL GYM Homepage loaded");

// Function to handle the CTA button clicks
function handleCTAClick(message) {
    alert(message);
}

// SCROLL PROGRESS BAR
function updateScrollProgress() {
    const scrollProgress = document.getElementById('scrollProgress');
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollPercentage = (scrollTop / scrollHeight) * 100;
    scrollProgress.style.width = scrollPercentage + '%';
}

window.addEventListener('scroll', updateScrollProgress);

// NAVIGATION ACTIVE STATE & SCROLL BEHAVIOR
function updateActiveNav() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    const nav = document.querySelector('nav');
    
    // Shrink nav on scroll
    if (window.scrollY > 100) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', updateActiveNav);

// SCROLL FADE EFFECTS WITH STAGGER
function initScrollFade() {
    checkVisibility();
    window.addEventListener('scroll', checkVisibility);
}

function checkVisibility() {
    const fadeSections = document.querySelectorAll('.fade-section');
    const staggerElements = document.querySelectorAll('.stagger-animation');
    const windowHeight = window.innerHeight;
    const triggerPoint = 150;
    
    fadeSections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const sectionBottom = section.getBoundingClientRect().bottom;
        
        if (sectionTop < windowHeight - triggerPoint && sectionBottom > 0) {
            section.classList.add('visible');
        }
    });
    
    staggerElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        
        if (elementTop < windowHeight - triggerPoint) {
            element.classList.add('visible');
        }
    });
}

// ANIMATED COUNTER FOR STATS
let statsAnimated = false;

function animateStats() {
    if (statsAnimated) return;
    
    const statNumbers = document.querySelectorAll('.stat-number');
    const statsSection = document.querySelector('.stats-section');
    
    if (!statsSection) return;
    
    const statsSectionTop = statsSection.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    
    if (statsSectionTop < windowHeight - 200) {
        statsAnimated = true;
        
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'));
            const duration = 2000; // 2 seconds
            const increment = target / (duration / 16); // 60fps
            let current = 0;
            
            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    stat.textContent = Math.floor(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    stat.textContent = target;
                }
            };
            
            updateCounter();
        });
    }
}

window.addEventListener('scroll', animateStats);

// CAROUSEL FUNCTIONALITY
let currentSlide = 0;
const totalSlides = 5;
let isDragging = false;
let startPos = 0;
let currentTranslate = 0;
let prevTranslate = 0;
let animationID = 0;

function initCarousel() {
    const dotsContainer = document.getElementById('carouselDots');
    if (!dotsContainer) return;
    
    // Create dots
    for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('div');
        dot.className = 'dot' + (i === 0 ? ' active' : '');
        dot.onclick = () => goToSlide(i);
        dotsContainer.appendChild(dot);
    }
    
    // Add drag/swipe functionality
    const carousel = document.querySelector('.image-carousel');
    const track = document.getElementById('carouselTrack');
    
    if (!carousel || !track) return;
    
    // Mouse events
    carousel.addEventListener('mousedown', dragStart);
    carousel.addEventListener('mouseup', dragEnd);
    carousel.addEventListener('mouseleave', dragEnd);
    carousel.addEventListener('mousemove', drag);
    
    // Touch events
    carousel.addEventListener('touchstart', dragStart);
    carousel.addEventListener('touchend', dragEnd);
    carousel.addEventListener('touchmove', drag);
    
    // Auto-play carousel (optional)
    // startAutoPlay();
}

function dragStart(e) {
    isDragging = true;
    startPos = getPositionX(e);
    animationID = requestAnimationFrame(animation);
    
    const track = document.getElementById('carouselTrack');
    track.classList.add('dragging');
}

function drag(e) {
    if (!isDragging) return;
    
    const currentPosition = getPositionX(e);
    currentTranslate = prevTranslate + currentPosition - startPos;
}

function dragEnd() {
    isDragging = false;
    cancelAnimationFrame(animationID);
    
    const track = document.getElementById('carouselTrack');
    track.classList.remove('dragging');
    
    const movedBy = currentTranslate - prevTranslate;
    
    // If moved enough, go to next/prev slide
    if (movedBy < -100 && currentSlide < totalSlides - 1) {
        currentSlide += 1;
    }
    
    if (movedBy > 100 && currentSlide > 0) {
        currentSlide -= 1;
    }
    
    updateCarousel();
}

function getPositionX(e) {
    return e.type.includes('mouse') ? e.pageX : e.touches[0].clientX;
}

function animation() {
    const track = document.getElementById('carouselTrack');
    if (track) {
        track.style.transform = `translateX(${currentTranslate}px)`;
    }
    
    if (isDragging) requestAnimationFrame(animation);
}

function moveCarousel(direction) {
    currentSlide += direction;
    if (currentSlide < 0) currentSlide = totalSlides - 1;
    if (currentSlide >= totalSlides) currentSlide = 0;
    updateCarousel();
}

function goToSlide(index) {
    currentSlide = index;
    updateCarousel();
}

function updateCarousel() {
    const track = document.getElementById('carouselTrack');
    if (!track) return;
    
    const carousel = document.querySelector('.image-carousel');
    const slideWidth = carousel.offsetWidth;
    
    currentTranslate = currentSlide * -slideWidth;
    prevTranslate = currentTranslate;
    
    track.style.transform = `translateX(${currentTranslate}px)`;
    
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlide);
    });
}

// Optional: Auto-play carousel
let autoPlayInterval;

function startAutoPlay() {
    autoPlayInterval = setInterval(() => {
        if (!isDragging) {
            moveCarousel(1);
        }
    }, 5000); // Change slide every 5 seconds
}

function stopAutoPlay() {
    clearInterval(autoPlayInterval);
}

// Update carousel on window resize
window.addEventListener('resize', updateCarousel);

// SMOOTH SCROLL WITH OFFSET
function smoothScrollTo(target) {
    const element = document.querySelector(target);
    if (!element) return;
    
    const offsetTop = element.offsetTop - 80; // Nav height offset
    
    window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
    });
}

// PARALLAX EFFECT FOR HERO
function parallaxEffect() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    const scrolled = window.pageYOffset;
    const parallax = scrolled * 0.5;
    
    hero.style.transform = `translateY(${parallax}px)`;
}

window.addEventListener('scroll', () => {
    requestAnimationFrame(parallaxEffect);
});

// EVENT LISTENERS
document.addEventListener('DOMContentLoaded', function() {
    // Initialize carousel
    initCarousel();
    
    // Initialize scroll fade effects
    initScrollFade();
    
    // Initial checks
    updateActiveNav();
    updateScrollProgress();
    
    // Add event listeners to CTA buttons
    const ctaButtons = document.querySelectorAll('.cta-button');
    
    ctaButtons.forEach(button => {
        button.addEventListener('click', function() {
            const message = this.getAttribute('data-message') || "Ready to lift? Contact us to start your journey!";
            handleCTAClick(message);
        });
    });
    
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            smoothScrollTo(targetId);
        });
    });
    
    // Hide scroll indicator on scroll
    const scrollIndicator = document.querySelector('.scroll-indicator');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100 && scrollIndicator) {
            scrollIndicator.style.opacity = '0';
        } else if (scrollIndicator) {
            scrollIndicator.style.opacity = '1';
        }
    });
});

// PERFORMANCE OPTIMIZATION
// Debounce function for scroll events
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

// Apply debounce to heavy scroll functions
const debouncedCheckVisibility = debounce(checkVisibility, 50);
window.addEventListener('scroll', debouncedCheckVisibility);

console.log("All interactive features initialized successfully!");
// END EVENT LISTENERS