/**
 * TrueFalse — Enterprise Experience v3.0
 * SCROLL-LOCK FIXED VERSION
 */

document.addEventListener('DOMContentLoaded', () => {
    initLoader();
});

/**
 * Loader V2
 */
function initLoader() {
    const loader = document.getElementById('loader');
    
    if (!loader) {
        initAllModules();
        return;
    }
    
    // Hide loader after animations complete
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('hidden');
            initAllModules();
        }, 2500);
    });
    
    // Fallback timeout
    setTimeout(() => {
        if (loader && !loader.classList.contains('hidden')) {
            loader.classList.add('hidden');
            initAllModules();
        }
    }, 4000);
}

function initAllModules() {
    initCustomCursor();
    initMobileMenu();
    initScrollLocks();
    initRevealAnimations();
    initSmoothScroll();
    initProductAccordions();
    initProductsScrollLock();
    initScrollGlow();
}

/**
 * Scroll Glow Effect (Mobile)
 * Cards light up when they're in the center of the viewport
 */
function initScrollGlow() {
    // Only on touch devices
    if (!window.matchMedia('(pointer: coarse)').matches) return;
    
    const cards = document.querySelectorAll('.h-card, .product-card, .capability-card, .duality-card');
    if (cards.length === 0) return;
    
    function checkCards() {
        const vh = window.innerHeight;
        const centerZoneTop = vh * 0.3;
        const centerZoneBottom = vh * 0.7;
        
        cards.forEach(card => {
            const rect = card.getBoundingClientRect();
            const cardCenter = rect.top + rect.height / 2;
            
            // Card is in the center zone of the viewport
            if (cardCenter >= centerZoneTop && cardCenter <= centerZoneBottom) {
                card.classList.add('scroll-active');
            } else {
                card.classList.remove('scroll-active');
            }
        });
    }
    
    window.addEventListener('scroll', checkCards, { passive: true });
    checkCards(); // Initial check
}

/**
 * Mobile Menu
 */
function initMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const menuClose = document.getElementById('menuClose');
    const mobileMenu = document.getElementById('mobileMenu');
    const menuLinks = document.querySelectorAll('.mobile-menu-content a');
    
    if (!menuToggle || !mobileMenu) return;
    
    // Open menu
    menuToggle.addEventListener('click', () => {
        mobileMenu.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
    
    // Close menu
    function closeMenu() {
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    if (menuClose) {
        menuClose.addEventListener('click', closeMenu);
    }
    
    // Close on link click
    menuLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });
    
    // Close on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
            closeMenu();
        }
    });
}

/**
 * Custom Cursor (PC only)
 */
function initCustomCursor() {
    const cursor = document.getElementById('cursor');
    if (!cursor) return;
    
    // Only on devices with mouse
    if (window.matchMedia('(pointer: coarse)').matches) {
        cursor.style.display = 'none';
        return;
    }
    
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    
    // Track mouse position
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    // Smooth cursor follow
    function animateCursor() {
        const speed = 0.15;
        cursorX += (mouseX - cursorX) * speed;
        cursorY += (mouseY - cursorY) * speed;
        
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
        
        requestAnimationFrame(animateCursor);
    }
    animateCursor();
    
    // Hover effect on interactive elements
    const hoverTargets = document.querySelectorAll('a, button, [role="button"], input, .h-card, .product-card, .capability-card, .duality-card');
    
    hoverTargets.forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });
    
    // Click effect
    document.addEventListener('mousedown', () => cursor.classList.add('clicking'));
    document.addEventListener('mouseup', () => cursor.classList.remove('clicking'));
}

/**
 * SCROLL LOCK SYSTEM
 */
function initScrollLocks() {
    // Get all elements
    const manifestoSection = document.getElementById('manifesto-lock');
    const manifestoLeft = document.querySelector('.left-side');
    const manifestoRight = document.querySelector('.right-side');
    const manifestoCenter = document.querySelector('.center-content');
    const manifestoTexts = document.querySelectorAll('.manifesto-text p');
    
    const horizontalSection = document.getElementById('solutions');
    const horizontalTrack = document.querySelector('.horizontal-track');
    const horizontalBar = document.querySelector('.horizontal-progress .bar');
    
    const gatewaySection = document.querySelector('.design-gateway-section');
    const gatewayLetters = document.querySelectorAll('.gateway-letter');
    
    // Check if elements exist
    console.log('Elements found:', {
        manifesto: !!manifestoSection,
        left: !!manifestoLeft,
        right: !!manifestoRight,
        horizontal: !!horizontalSection,
        track: !!horizontalTrack,
        gateway: !!gatewaySection,
        letters: gatewayLetters.length
    });
    
    // Is mobile?
    let isMobile = window.innerWidth < 768;
    window.addEventListener('resize', () => {
        isMobile = window.innerWidth < 768;
    });
    
    // SCROLL HANDLER
    function onScroll() {
        const vh = window.innerHeight;
        
        // ══════════════════════════════════════════
        // LOCK 1: MANIFESTO (TRUE/FALSE SPLIT)
        // ══════════════════════════════════════════
        if (manifestoSection && manifestoLeft && manifestoRight) {
            const rect = manifestoSection.getBoundingClientRect();
            
            // Progress = 0 when section.top is at viewport top
            // Progress = 1 when section.bottom reaches viewport bottom
            const scrollableDistance = rect.height - vh;
            const scrolled = -rect.top;
            const progress = Math.max(0, Math.min(1, scrolled / scrollableDistance));
            
            
            // Only animate when sticky wrapper is active
            if (rect.top <= 0 && rect.bottom >= vh) {
                // Move sides apart (0% to 100%)
                const movePercent = progress * 100;
                
                if (!isMobile) {
                    manifestoLeft.style.transform = `translateX(-${movePercent}%)`;
                    manifestoRight.style.transform = `translateX(${movePercent}%)`;
                } else {
                    manifestoLeft.style.transform = `translateY(-${movePercent}%)`;
                    manifestoRight.style.transform = `translateY(${movePercent}%)`;
                }
                
                // Fade in center content (starts at 10% progress)
                if (manifestoCenter) {
                    const centerProgress = Math.max(0, (progress - 0.1) / 0.5); // 0.1 to 0.6 mapped to 0-1
                    manifestoCenter.style.opacity = Math.min(1, centerProgress);
                    manifestoCenter.style.transform = `translateY(${30 * (1 - centerProgress)}px)`;
                }
                
                // Reveal text lines progressively
                manifestoTexts.forEach((p, i) => {
                    const startAt = 0.15 + (i * 0.15); // 0.15, 0.30, 0.45, 0.60
                    if (progress >= startAt) {
                        p.classList.add('active');
                    } else {
                        p.classList.remove('active');
                    }
                });
            }
        }
        
        // ══════════════════════════════════════════
        // LOCK 2: HORIZONTAL GALLERY (PC ONLY)
        // ══════════════════════════════════════════
        if (horizontalSection && horizontalTrack && !isMobile) {
            const rect = horizontalSection.getBoundingClientRect();
            
            const scrollableDistance = rect.height - vh;
            const scrolled = -rect.top;
            const progress = Math.max(0, Math.min(1, scrolled / scrollableDistance));
            
            
            // Only animate when sticky is active
            if (rect.top <= 0 && rect.bottom >= vh) {
                // Calculate how far to move horizontally
                const trackWidth = horizontalTrack.scrollWidth;
                const viewportWidth = window.innerWidth;
                const maxMove = trackWidth - viewportWidth + 50; // Extra padding
                
                const translateX = -progress * maxMove;
                horizontalTrack.style.transform = `translateX(${translateX}px)`;
                
                // Update progress bar
                if (horizontalBar) {
                    horizontalBar.style.width = `${progress * 100}%`;
                }
            }
        }
        
        // ══════════════════════════════════════════
        // LOCK 3: DESIGN GATEWAY (LETTERS)
        // ══════════════════════════════════════════
        if (gatewaySection && gatewayLetters.length > 0) {
            const rect = gatewaySection.getBoundingClientRect();
            
            const scrollableDistance = rect.height - vh;
            const scrolled = -rect.top;
            // Complete animation at 70% of scroll
            const progress = Math.max(0, Math.min(1, (scrolled / scrollableDistance) / 0.7));
            
            
            // Only animate when sticky is active
            if (rect.top <= 0 && rect.bottom >= vh) {
                const letterCount = gatewayLetters.length;
                
                gatewayLetters.forEach((letter, i) => {
                    const letterStart = i / letterCount;
                    
                    if (progress >= letterStart) {
                        letter.classList.add('active');
                    } else {
                        letter.classList.remove('active');
                    }
                });
            }
        }
        
    }
    
    // Attach scroll listener
    window.addEventListener('scroll', onScroll, { passive: true });
    
    // Initial call
    onScroll();
}

/**
 * Reveal Animations for other sections
 */
function initRevealAnimations() {
    const reveals = document.querySelectorAll('.product-row, .footer-cta, .impact-statement, .stats-grid');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    reveals.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(el);
    });
}

/**
 * Smooth Scroll for anchor links
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

/**
 * Product Accordions
 */
function initProductAccordions() {
    const expandBtns = document.querySelectorAll('.expand-btn');
    
    expandBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const card = this.closest('.product-card');
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            
            // Close all other cards
            document.querySelectorAll('.product-card.expanded').forEach(openCard => {
                if (openCard !== card) {
                    openCard.classList.remove('expanded');
                    openCard.querySelector('.expand-btn').setAttribute('aria-expanded', 'false');
                    openCard.querySelector('.expand-btn span').textContent = 'En savoir plus';
                }
            });
            
            // Toggle current card
            if (isExpanded) {
                card.classList.remove('expanded');
                this.setAttribute('aria-expanded', 'false');
                this.querySelector('span').textContent = 'En savoir plus';
            } else {
                card.classList.add('expanded');
                this.setAttribute('aria-expanded', 'true');
                this.querySelector('span').textContent = 'Réduire';
            }
        });
    });
}

/**
 * Products Cards Animation
 */
function initProductsScrollLock() {
    const section = document.querySelector('.products-stack-section');
    if (!section) return;
    
    const stack = section.querySelector('.products-cards-stack');
    const cards = section.querySelectorAll('.product-card');
    const counter = section.querySelector('.card-counter .current');
    
    if (!stack || cards.length === 0) return;
    
    // Set initial state
    stack.setAttribute('data-active', '0');
    
    let currentIndex = 0;
    
    function updateActiveCard(index) {
        if (index === currentIndex) return;
        stack.setAttribute('data-active', index.toString());
        
        // Update counter
        if (counter) {
            counter.textContent = String(index + 1).padStart(2, '0');
        }
        
        currentIndex = index;
    }
    
    // Scroll handler
    function onScroll() {
        const rect = section.getBoundingClientRect();
        const vh = window.innerHeight;
        
        // Only animate when section is in view
        if (rect.top > vh || rect.bottom < 0) return;
        
        // Calculate scroll progress within section
        const scrollableDistance = rect.height - vh;
        const scrolled = -rect.top;
        const progress = Math.max(0, Math.min(1, scrolled / scrollableDistance));
        
        // Determine which card to show
        let newIndex = 0;
        if (progress > 0.66) {
            newIndex = 2;
        } else if (progress > 0.33) {
            newIndex = 1;
        } else {
            newIndex = 0;
        }
        
        updateActiveCard(newIndex);
    }
    
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // Initial check
}
