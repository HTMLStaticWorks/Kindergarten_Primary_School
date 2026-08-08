/**
 * Little Stars - Kindergarten & Primary School
 * Main Functional Logic & Animation Engine
 */

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initRTL();
    initNavbar();
    initBackToTop();
    initStarAnimationSystem();
    initScrollAnimations();
    initPasswordToggle();
});

/**
 * PASSWORD VISIBILITY TOGGLE
 */
function initPasswordToggle() {
    const toggles = document.querySelectorAll('.password-toggle');
    toggles.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const container = btn.closest('.password-group');
            const input = container.querySelector('input');
            const icon = btn.querySelector('i');
            if (input.type === 'password') {
                input.type = 'text';
                icon.classList.replace('bi-eye', 'bi-eye-slash');
            } else {
                input.type = 'password';
                icon.classList.replace('bi-eye-slash', 'bi-eye');
            }
        });
    });
}

/**
 * THEME TOGGLE LOGIC
 */
function initTheme() {
    const themeToggles = document.querySelectorAll('.theme-toggle');
    const root = document.documentElement;
    
    // Check saved theme
    const savedTheme = localStorage.getItem('theme') || 'light';
    root.setAttribute('data-theme', savedTheme);
    themeToggles.forEach(toggle => updateThemeIcon(toggle, savedTheme));

    themeToggles.forEach(toggle => {
        toggle.addEventListener('click', (e) => {
            // Prevent theme toggle if the element is a real navigation link (like Dashboard)
            // or an RTL switch that shares the same styling class
            if ((toggle.tagName === 'A' && toggle.getAttribute('href') && toggle.getAttribute('href') !== '#') || 
                toggle.classList.contains('rtl-toggle-btn')) {
                return;
            }
            
            const currentTheme = root.getAttribute('data-theme');
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            
            root.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            themeToggles.forEach(t => updateThemeIcon(t, newTheme));
        });
    });
}

function updateThemeIcon(toggle, theme) {
    const icon = toggle.querySelector('i');
    if (theme === 'dark') {
        icon.classList.replace('bi-moon-fill', 'bi-sun-fill');
    } else {
        icon.classList.replace('bi-sun-fill', 'bi-moon-fill');
    }
}

/**
 * RTL TOGGLE LOGIC
 */
function initRTL() {
    const rtlToggles = document.querySelectorAll('#rtl-toggle, #rtl-toggle-off, .rtl-toggle-input, .rtl-toggle-btn');
    const root = document.documentElement;
    
    // Load saved preference
    const savedRTL = localStorage.getItem('rtl') === 'true';
    if (savedRTL) {
        root.setAttribute('dir', 'rtl');
        rtlToggles.forEach(toggle => {
            if (toggle.type === 'checkbox') toggle.checked = true;
        });
    }

    rtlToggles.forEach(toggle => {
        const toggleAction = (state) => {
            root.setAttribute('dir', state ? 'rtl' : 'ltr');
            localStorage.setItem('rtl', state);
            // Sync all toggles
            rtlToggles.forEach(t => {
                if (t.type === 'checkbox') t.checked = state;
            });
        };

        if (toggle.type === 'checkbox') {
            toggle.addEventListener('change', () => toggleAction(toggle.checked));
        } else {
            toggle.addEventListener('click', (e) => {
                e.preventDefault();
                const currentState = root.getAttribute('dir') === 'rtl';
                toggleAction(!currentState);
            });
        }
    });

    console.log('RTL Logic Unified');
}

/**
 * NAVBAR & OFFCANVAS LOGIC
 */
function initNavbar() {
    const header = document.querySelector('header');
    const hamburger = document.getElementById('hamburger');
    const offcanvas = document.getElementById('offcanvas-menu');
    const backdrop = document.getElementById('offcanvas-backdrop');
    const offcanvasLinks = document.querySelectorAll('.offcanvas-link');
    const closeBtn = document.getElementById('offcanvas-close');

    // Scroll Sticky
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Toggle Menu
    function toggleOffcanvas() {
        offcanvas.classList.toggle('active');
        backdrop.classList.toggle('active');
    }

    hamburger.addEventListener('click', toggleOffcanvas);
    backdrop.addEventListener('click', toggleOffcanvas);
    if (closeBtn) closeBtn.addEventListener('click', toggleOffcanvas);

    offcanvasLinks.forEach(link => {
        link.addEventListener('click', toggleOffcanvas);
    });

    // Close on ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && offcanvas.classList.contains('active')) {
            toggleOffcanvas();
        }
    });
}

/**
 * BACK-TO-TOP "STAR FLIGHT" ANIMATION
 */
function initBackToTop() {
    const btt = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            btt.classList.add('show');
        } else {
            btt.classList.remove('show');
        }
    });

    btt.addEventListener('click', () => {
        // Simple smooth scroll
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });

        // Add flight animation to icon
        // Usually, the star would fly up as you scroll up
        const icon = btt.querySelector('i');
        icon.style.transition = 'transform 1s cubic-bezier(0.17, 0.67, 0.83, 0.67)';
        icon.style.transform = 'translateY(-100vh) scale(0.5)';
        
        setTimeout(() => {
            icon.style.transition = 'none';
            icon.style.transform = 'translateY(0) scale(1)';
        }, 1000);
    });
}

/**
 * STAR ANIMATION SYSTEM (requestAnimationFrame)
 * Creates floating stars across the sections.
 */
function initStarAnimationSystem() {
    const containers = document.querySelectorAll('.star-container');
    
    containers.forEach(container => {
        const starCount = parseInt(container.dataset.starCount) || 3;
        for (let i = 0; i < starCount; i++) {
            createStar(container);
        }
    });

    function createStar(container) {
        const star = document.createElement('div');
        star.className = 'floating-star';
        star.innerHTML = '<i class="bi bi-star-fill text-gold"></i>';
        
        // Initial setup
        let posX = Math.random() * container.offsetWidth;
        let posY = Math.random() * container.offsetHeight;
        let angle = Math.random() * Math.PI * 2;
        let speed = 0.2 + Math.random() * 0.8;
        let baseScale = 0.3 + Math.random() * 0.7;
        let rotation = Math.random() * 360;
        let rotationSpeed = (Math.random() - 0.5) * 1.5;
        
        container.appendChild(star);

        function update() {
            // Add subtle noise to angle
            angle += (Math.random() - 0.5) * 0.05;
            
            posX += Math.cos(angle) * speed;
            posY += Math.sin(angle) * speed;
            rotation += rotationSpeed;

            // Wrap around boundaries smoothly
            if (posX < -50) posX = container.offsetWidth + 50;
            if (posX > container.offsetWidth + 50) posX = -50;
            if (posY < -50) posY = container.offsetHeight + 50;
            if (posY > container.offsetHeight + 50) posY = -50;

            star.style.transform = `translate(${posX}px, ${posY}px) rotate(${rotation}deg) scale(${baseScale})`;
            
            requestAnimationFrame(update);
        }

        update();
    }
}

/**
 * SCROLL ANIMATIONS (Intersection Observer)
 */
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-active');
                // observer.unobserve(entry.target); // If we want it only once
            }
        });
    }, observerOptions);

    const animateElements = document.querySelectorAll('.animate-on-scroll');
    animateElements.forEach(el => observer.observe(el));
}

/**
 * HONEY-DRIP EFFECT LOAD (Auto)
 */
window.addEventListener('load', () => {
    const drippers = document.querySelectorAll('.honey-drip');
    drippers.forEach((el, index) => {
        setTimeout(() => {
            el.classList.add('drip-reveal');
        }, index * 200);
    });
});
