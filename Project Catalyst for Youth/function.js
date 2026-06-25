

// =========================================
// 1. HAMBURGER MENU LOGIC (The Three Lines)
// =========================================
const menuBtn = document.querySelector('.nav');
const fullMenu = document.querySelector('.slide');

if (menuBtn && fullMenu) {
    menuBtn.addEventListener('click', function(event) {
        event.preventDefault();
        menuBtn.classList.toggle('active');
        fullMenu.classList.toggle('open');
    });
}

const allDropdowns = document.querySelectorAll('.slide details');
allDropdowns.forEach((targetDropdown) => {
    targetDropdown.addEventListener('click', () => {
        allDropdowns.forEach((dropdown) => {
            if (dropdown !== targetDropdown) {
                dropdown.removeAttribute('open');
            }
        });
    });
});

// =========================================
// 2. CAROUSEL / SLIDER LOGIC
// =========================================
let currentSlideIndex = 0;
document.addEventListener('click', function(event) {
    const isNext = event.target.id === 'nextBtn' || event.target.closest('#nextBtn');
    const isPrev = event.target.id === 'prevBtn' || event.target.closest('#prevBtn');

    if (!isNext && !isPrev) return;

    const slides = document.querySelectorAll('.carousel-slide');
    if (slides.length === 0) return; 

    if (isNext) {
        currentSlideIndex = (currentSlideIndex + 1) % slides.length;
    } else if (isPrev) {
        currentSlideIndex = (currentSlideIndex - 1 + slides.length) % slides.length;
    }

    slides.forEach((slide) => {
        slide.classList.remove('active');
    });
    slides[currentSlideIndex].classList.add('active');
});

// =========================================
// 3. HOTSPOT DOTS LOGIC
// =========================================
const dots = document.querySelectorAll('.pulse-dot');
dots.forEach(dot => {
    dot.addEventListener('click', function() {
        const targetId = this.getAttribute('data-target');
        const targetPanel = document.getElementById(targetId);
        
        if (!targetPanel) return;

        const isCurrentlyOpen = targetPanel.classList.contains('active');

        const panels = document.querySelectorAll('.info-panel');
        panels.forEach(panel => {
            panel.classList.remove('active');
        });

        if (!isCurrentlyOpen) {
            targetPanel.classList.add('active');
        }
    });
});

// =========================================
// 4. HEADER SCROLL & TEXT FADE LOGIC
// =========================================
let lastScrollTop = 0;
const header = document.querySelector('.container');
const fadeElements = document.querySelectorAll('.fade-text');

window.addEventListener('scroll', function() {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    // Header Smart Scroll Logic
    if (header) {
        if (scrollTop > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        if (scrollTop > lastScrollTop && scrollTop > 150) {
            header.classList.add('hide-header');
        } else {
            header.classList.remove('hide-header');
        }
    }
    
    // Upgraded Text Fading Logic (Fades out smoothly as it hits the top of the screen)
    fadeElements.forEach(el => {
        let elementTop = el.getBoundingClientRect().top;
        let windowHeight = window.innerHeight;
        
        // Starts fading when the text enters the top 30% of the screen
        let fadePoint = windowHeight * 0.3; 
        
        let opacity = 1;
        if (elementTop < fadePoint) {
            opacity = elementTop / fadePoint; 
        }
        
        if (opacity < 0) opacity = 0;
        if (opacity > 1) opacity = 1;
        
        el.style.opacity = opacity;
        el.style.pointerEvents = opacity === 0 ? 'none' : 'auto';
    });

    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop; 
});


// =========================================
// 5. INTERACTIVE MOUSE PARALLAX LOGIC
// =========================================
const follower = document.getElementById('instafollow');
const container = document.querySelector('.instapage');

if (follower && container) {
    document.addEventListener('mousemove', function(e) {
        // 1. Get the exact size and location of the box on the screen
        const rect = container.getBoundingClientRect();
        
        // 2. Find the dead-center of the box itself
        const centerX = rect.left + (rect.width / 2);
        const centerY = rect.top + (rect.height / 2);

        // 3. Calculate movement relative to the box!
        const moveX = (e.clientX - centerX) * 0.04;
        const moveY = (e.clientY - centerY) * 0.04;

        follower.style.transform = `translate(calc(-50% + ${moveX}px), calc(-50% + ${moveY}px))`;
    });
}