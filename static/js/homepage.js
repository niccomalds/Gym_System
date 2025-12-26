// BAKAL GYM HOMEPAGE JAVASCRIPT

// INITIAL SETUP
console.log("BAKAL GYM Homepage loaded");

// Function to handle the CTA button clicks
function handleCTAClick(message) {
    // Instead of showing an alert, open the signup modal
    openModal();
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

// MODAL / POPUP FUNCTIONALITY

let modal = null;
let modalOverlay = null;

// Initialize Modal
function initModal() {
    modal = document.querySelector('.modal-container');
    modalOverlay = document.getElementById('modalOverlay');
    const modalClose = document.getElementById('modalClose');
    const signupForm = document.getElementById('signupForm');
    
    if (!modal || !modalOverlay) return;
    
    // Close modal when clicking close button
    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }
    
    // Close modal when clicking overlay
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            closeModal();
        }
    });
    
    // Close modal with ESC key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
            closeModal();
        }
    });
    
    // Handle form submission
    if (signupForm) {
        signupForm.addEventListener('submit', handleFormSubmit);
    }
    
    // Add CTA button listeners to open modal
    const ctaButtons = document.querySelectorAll('.cta-button');
    ctaButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            openModal();
        });
    });
}

// Open Modal
function openModal() {
    if (!modalOverlay) return;
    
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
    
    // Focus on first input field
    setTimeout(() => {
        const firstInput = document.getElementById('fullName');
        if (firstInput) firstInput.focus();
    }, 400);
}

// Close Modal
function closeModal() {
    if (!modalOverlay) return;
    
    modalOverlay.classList.remove('active');
    document.body.style.overflow = ''; // Restore scrolling
    
    // Reset form after animation completes
    setTimeout(() => {
        const form = document.getElementById('signupForm');
        if (form) form.reset();
    }, 400);
}

// Handle Form Submission
function handleFormSubmit(e) {
    e.preventDefault();
    
    const submitBtn = e.target.querySelector('.modal-submit-btn');
    const formData = new FormData(e.target);
    
    // Add loading state
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;
    
    // Collect form data
    const data = {
        username: formData.get('fullName').replace(/\s+/g, '').toLowerCase(), // Create username from full name
        first_name: formData.get('fullName').split(' ')[0],
        last_name: formData.get('fullName').split(' ').slice(1).join(' '),
        email: formData.get('email'),
        password1: 'TempPass123!', // We'll use a default password that will need to be changed
        password2: 'TempPass123!',
        phone_number: formData.get('phone'),
        membership_type: 'basic', // Default to basic membership
        experience: formData.get('experience'),
        goals: formData.get('goals'),
        terms: formData.get('terms')
    };
    
    console.log('Form submitted with data:', data);
    
    // Send data to Django backend
    fetch('/register/', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            'X-CSRFToken': getCookie('csrftoken') // Django CSRF token
        },
        body: new URLSearchParams(data)
    })
    .then(response => {
        // Check if the response is JSON
        const contentType = response.headers.get('content-type');
        if (contentType && contentType.includes('application/json')) {
            return response.json();
        } else {
            // If not JSON, return a success object
            return response.text().then(text => {
                console.log('Non-JSON response:', text);
                return { success: true };
            });
        }
    })
    .then(result => {
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
        
        if (result.success) {
            // Show success message
            showSuccessMessage();
            
            // Close modal after success
            setTimeout(() => {
                closeModal();
            }, 2000);
        } else {
            // Handle errors
            console.error('Registration failed:', result.errors);
            alert('Registration failed. Please try again.');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
        alert('An error occurred. Please try again.');
    });
}

// Helper function to get CSRF token
function getCookie(name) {
    let cookieValue = null;
    if (document.cookie && document.cookie !== '') {
        const cookies = document.cookie.split(';');
        for (let i = 0; i < cookies.length; i++) {
            const cookie = cookies[i].trim();
            if (cookie.substring(0, name.length + 1) === (name + '=')) {
                cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                break;
            }
        }
    }
    return cookieValue;
}

// Show Success Message
function showSuccessMessage() {
    const modalContent = document.querySelector('.modal-content');
    if (!modalContent) return;
    
    // Create success message element
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.innerHTML = `
        <div class="success-icon">✓</div>
        <h3>Welcome to BAKAL Gym!</h3>
        <p>We'll contact you shortly to complete your registration.</p>
    `;
    
    // Add success styles
    successDiv.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: #1a1a1a;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        text-align: center;
        padding: 2rem;
        z-index: 100;
    `;
    
    const successIcon = successDiv.querySelector('.success-icon');
    if (successIcon) {
        successIcon.style.cssText = `
            width: 80px;
            height: 80px;
            background: #d4af37;
            color: #0a0a0a;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 3rem;
            font-weight: bold;
            margin-bottom: 1.5rem;
            animation: scaleIn 0.5s ease;
        `;
    }
    
    const successTitle = successDiv.querySelector('h3');
    if (successTitle) {
        successTitle.style.cssText = `
            color: #d4af37;
            font-size: 2rem;
            margin-bottom: 1rem;
            text-transform: uppercase;
            letter-spacing: 2px;
        `;
    }
    
    const successText = successDiv.querySelector('p');
    if (successText) {
        successText.style.cssText = `
            color: #b0b0b0;
            font-size: 1.1rem;
            font-family: Arial, sans-serif;
        `;
    }
    
    // Add scale-in animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes scaleIn {
            from {
                transform: scale(0);
            }
            to {
                transform: scale(1);
            }
        }
    `;
    document.head.appendChild(style);
    
    modalContent.appendChild(successDiv);
    
    // Remove success message when modal closes
    setTimeout(() => {
        successDiv.remove();
        style.remove();
    }, 2500);
}

// Phone number formatting (optional enhancement)
function formatPhoneNumber(input) {
    let value = input.value.replace(/\D/g, '');
    
    if (value.startsWith('63')) {
        value = value.substring(2);
    }
    
    if (value.length <= 3) {
        input.value = value;
    } else if (value.length <= 6) {
        input.value = value.slice(0, 3) + ' ' + value.slice(3);
    } else if (value.length <= 10) {
        input.value = value.slice(0, 3) + ' ' + value.slice(3, 6) + ' ' + value.slice(6);
    } else {
        input.value = value.slice(0, 3) + ' ' + value.slice(3, 6) + ' ' + value.slice(6, 10);
    }
}

// Add phone formatting to phone input
document.addEventListener('DOMContentLoaded', () => {
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function() {
            formatPhoneNumber(this);
        });
    }
});

// Initialize modal when DOM is ready
document.addEventListener('DOMContentLoaded', initModal);

// END MODAL / POPUP FUNCTIONALITY