// VividFrame - Digital Art Marketplace JavaScript

// Dynamic Color System
const accentColors = ['#ff00ff', '#00ffff', '#ffff00', '#ff0080', '#00ff80', '#8000ff'];
let currentColorIndex = 0;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeDynamicColors();
    initializeHeroGallery();
    initializeScrollAnimations();
    initializeNavigation();
});

// Dynamic Color System
function initializeDynamicColors() {
    // Set random accent color on page load
    const randomColor = accentColors[Math.floor(Math.random() * accentColors.length)];
    document.documentElement.style.setProperty('--accent-color', randomColor);
    
    // Update artist name in top bar to match current artwork
    updateArtistName();
}

// Hero Gallery Functionality
let currentSlide = 0;
const artworks = document.querySelectorAll('.artwork');
const totalSlides = artworks.length;

function initializeHeroGallery() {
    if (artworks.length === 0) return;
    
    // Auto-advance slides every 5 seconds
    setInterval(nextSlide, 5000);
    
    // Initialize navigation buttons
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    
    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowLeft') prevSlide();
        if (e.key === 'ArrowRight') nextSlide();
    });
    
    // Touch/swipe support for mobile
    let startX = 0;
    let endX = 0;
    
    document.addEventListener('touchstart', function(e) {
        startX = e.touches[0].clientX;
    });
    
    document.addEventListener('touchend', function(e) {
        endX = e.changedTouches[0].clientX;
        handleSwipe();
    });
    
    function handleSwipe() {
        const threshold = 50;
        const diff = startX - endX;
        
        if (Math.abs(diff) > threshold) {
            if (diff > 0) {
                nextSlide();
            } else {
                prevSlide();
            }
        }
    }
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateSlide();
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    updateSlide();
}

function updateSlide() {
    // Remove active class from all artworks
    artworks.forEach(artwork => artwork.classList.remove('active'));
    
    // Add active class to current artwork
    if (artworks[currentSlide]) {
        artworks[currentSlide].classList.add('active');
        
        // Update artist name in top bar
        const artistName = artworks[currentSlide].dataset.artist;
        updateArtistName(artistName);
        
        // Change accent color for this slide
        const newColor = accentColors[currentSlide % accentColors.length];
        document.documentElement.style.setProperty('--accent-color', newColor);
    }
}

function updateArtistName(name) {
    const artistNameElement = document.getElementById('artistName');
    if (artistNameElement && name) {
        artistNameElement.textContent = name;
    }
}

// Scroll Animations
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Add fade-in class to elements that should animate
    const animateElements = document.querySelectorAll('.artist-card, .collection-card, .step-card, .testimonial-card');
    animateElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
}

// Navigation Functionality
function initializeNavigation() {
    // Smooth scrolling for anchor links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const topBarHeight = document.querySelector('.top-bar').offsetHeight;
                const offset = headerHeight + topBarHeight + 20;
                
                window.scrollTo({
                    top: targetElement.offsetTop - offset,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Mobile menu toggle
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    if (navbarToggler && navbarCollapse) {
        navbarToggler.addEventListener('click', function() {
            navbarCollapse.classList.toggle('show');
        });
        
        // Close mobile menu when clicking on a link
        const mobileNavLinks = navbarCollapse.querySelectorAll('.nav-link');
        mobileNavLinks.forEach(link => {
            link.addEventListener('click', function() {
                navbarCollapse.classList.remove('show');
            });
        });
    }
}

// Utility Functions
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

// Handle window resize
window.addEventListener('resize', debounce(function() {
    // Recalculate any size-dependent elements
    updateSlide();
}, 250));

// Loading Animation
function showLoading(element) {
    if (element) {
        element.innerHTML = '<div class="loading"></div>';
    }
}

function hideLoading(element, content) {
    if (element && content) {
        element.innerHTML = content;
    }
}

// Error Handling
window.addEventListener('error', function(e) {
    console.error('VividFrame Error:', e.error);
});

// Performance Optimization
function preloadImages() {
    const imageUrls = [
        'https://picsum.photos/1200/800?random=1',
        'https://picsum.photos/1200/800?random=2',
        'https://picsum.photos/1200/800?random=3',
        'https://picsum.photos/1200/800?random=4'
    ];
    
    imageUrls.forEach(url => {
        const img = new Image();
        img.src = url;
    });
}

// Initialize image preloading
preloadImages();

// Export functions for potential external use
window.VividFrame = {
    nextSlide,
    prevSlide,
    updateSlide,
    showLoading,
    hideLoading
};
