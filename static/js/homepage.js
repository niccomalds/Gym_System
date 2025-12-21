// BAKAL GYM HOMEPAGE JAVASCRIPT

// INITIAL SETUP
console.log("BAKAL GYM Homepage loaded");

// Function to handle the CTA button clicks
function handleCTAClick(message) {
    alert(message);
}

// Function to handle scroll fade effects
function initScrollFade() {
    // Trigger check on load
    checkVisibility();
    
    // Check visibility on scroll
    window.addEventListener('scroll', checkVisibility);
}

function checkVisibility() {
    const fadeSections = document.querySelectorAll('.fade-section');
    const windowHeight = window.innerHeight;
    
    fadeSections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        
        // Trigger fade when section is 150px from the bottom of the viewport
        if (sectionTop < windowHeight - 150) {
            section.classList.add('visible');
        }
    });
}
// END INITIAL SETUP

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

// Update carousel on window resize
window.addEventListener('resize', updateCarousel);
// END CAROUSEL FUNCTIONALITY

// EVENT LISTENERS
// Add event listeners when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize carousel
    initCarousel();
    
    // Initialize scroll fade effects
    initScrollFade();
    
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
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});
// END EVENT LISTENERS