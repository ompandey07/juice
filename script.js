// Initialize Lucide Icons
lucide.createIcons();

// Custom Cursor
const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');

let mouseX = 0, mouseY = 0;
let cursorX = 0, cursorY = 0;
let followerX = 0, followerY = 0;

// Check if device supports hover (desktop)
const isDesktop = window.matchMedia('(hover: hover)').matches;

if (isDesktop && cursor && cursorFollower) {
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animateCursor() {
        cursorX += (mouseX - cursorX) * 0.2;
        cursorY += (mouseY - cursorY) * 0.2;
        followerX += (mouseX - followerX) * 0.1;
        followerY += (mouseY - followerY) * 0.1;
        
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
        cursorFollower.style.left = followerX + 'px';
        cursorFollower.style.top = followerY + 'px';
        
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Cursor hover effects
    document.querySelectorAll('a, button, .product-image, .nav-hamburger').forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(2)';
            cursorFollower.style.transform = 'translate(-50%, -50%) scale(1.5)';
        });
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1)';
            cursorFollower.style.transform = 'translate(-50%, -50%) scale(1)';
        });
    });
}

// Mobile Menu Toggle
const hamburger = document.querySelector('.nav-hamburger');
const mobileMenu = document.querySelector('.mobile-menu');

if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Close menu when clicking links
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

// Loader Animation
const loaderTl = gsap.timeline();

loaderTl
    .to('.loader-text span', {
        y: 0,
        duration: 1,
        stagger: 0.1,
        ease: 'power4.out'
    })
    .to('.loader-bar::after', {
        width: '100%',
        duration: 1.5,
        ease: 'power2.inOut'
    }, '-=0.5')
    .to('.loader', {
        yPercent: -100,
        duration: 1,
        ease: 'power4.inOut',
        delay: 0.3
    })
    .set('.loader', { display: 'none' });

// Locomotive Scroll - Increased Speed
const scroll = new LocomotiveScroll({
    el: document.querySelector('[data-scroll-container]'),
    smooth: true,
    multiplier: 1.5, // Increased from 0.8 to 1.5 for faster scrolling
    lerp: 0.06, // Slightly increased for more responsive scrolling
    smartphone: {
        smooth: true,
        multiplier: 1.2
    },
    tablet: {
        smooth: true,
        multiplier: 1.3
    }
});

// ScrollTrigger Proxy
gsap.registerPlugin(ScrollTrigger);

scroll.on('scroll', ScrollTrigger.update);

ScrollTrigger.scrollerProxy('[data-scroll-container]', {
    scrollTop(value) {
        return arguments.length ? scroll.scrollTo(value, { duration: 0, disableLerp: true }) : scroll.scroll.instance.scroll.y;
    },
    getBoundingClientRect() {
        return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight };
    },
    pinType: document.querySelector('[data-scroll-container]').style.transform ? 'transform' : 'fixed'
});

// Hero Animations
const heroTl = gsap.timeline({ delay: 2.5 });

heroTl
    .to('.title-mask span', {
        y: 0,
        duration: 1.5,
        stagger: 0.15,
        ease: 'power4.out'
    })
    .from('.hero-tagline', {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    }, '-=0.8')
    .from('.hero-scroll-indicator', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
    }, '-=0.5');

// Image Mask Reveal Animations
const imageMasks = document.querySelectorAll('.img-mask');

imageMasks.forEach((mask) => {
    const reveal = mask.querySelector('.img-reveal');
    const img = mask.querySelector('img');
    
    if (reveal) {
        gsap.to(reveal, {
            scaleY: 0,
            transformOrigin: 'top',
            duration: 1.5,
            ease: 'power4.inOut',
            scrollTrigger: {
                trigger: mask,
                scroller: '[data-scroll-container]',
                start: 'top 80%',
                toggleActions: 'play none none none'
            },
            onComplete: () => {
                mask.classList.add('revealed');
            }
        });
    }
    
    if (img) {
        gsap.to(img, {
            scale: 1,
            duration: 1.5,
            ease: 'power4.out',
            scrollTrigger: {
                trigger: mask,
                scroller: '[data-scroll-container]',
                start: 'top 80%',
                toggleActions: 'play none none none'
            }
        });
    }
});

// Text Reveal Animations
const textReveals = document.querySelectorAll('.text-reveal');

textReveals.forEach((text) => {
    const splitText = text.textContent;
    text.innerHTML = `<span>${splitText}</span>`;
    
    gsap.from(text.querySelector('span'), {
        y: '100%',
        duration: 1.2,
        ease: 'power4.out',
        scrollTrigger: {
            trigger: text,
            scroller: '[data-scroll-container]',
            start: 'top 85%',
            toggleActions: 'play none none none'
        }
    });
});

// Stats Counter Animation
const statNums = document.querySelectorAll('.stat-num');

statNums.forEach((num) => {
    const target = num.textContent;
    const isNumber = !isNaN(parseInt(target));
    
    if (isNumber) {
        const value = parseInt(target);
        const suffix = target.replace(/[0-9]/g, '');
        
        gsap.from(num, {
            textContent: 0,
            duration: 2,
            ease: 'power2.out',
            snap: { textContent: 1 },
            scrollTrigger: {
                trigger: num,
                scroller: '[data-scroll-container]',
                start: 'top 80%',
                toggleActions: 'play none none none'
            },
            onUpdate: function() {
                num.textContent = Math.round(this.targets()[0].textContent) + suffix;
            }
        });
    }
});

// Product Image Parallax
document.querySelectorAll('.product-image img').forEach((img) => {
    gsap.to(img, {
        yPercent: -20,
        ease: 'none',
        scrollTrigger: {
            trigger: img.parentElement,
            scroller: '[data-scroll-container]',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1
        }
    });
});

// Product Image Hover Effect
document.querySelectorAll('.product-image').forEach((img) => {
    img.addEventListener('mouseenter', () => {
        gsap.to(img.querySelector('img'), {
            scale: 1.1,
            duration: 0.6,
            ease: 'power2.out'
        });
    });
    
    img.addEventListener('mouseleave', () => {
        gsap.to(img.querySelector('img'), {
            scale: 1,
            duration: 0.6,
            ease: 'power2.out'
        });
    });
});

// Section Title Parallax
document.querySelectorAll('.products-title, .about-title, .cta-title').forEach((title) => {
    gsap.to(title, {
        yPercent: -30,
        ease: 'none',
        scrollTrigger: {
            trigger: title,
            scroller: '[data-scroll-container]',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.5
        }
    });
});

// Background Text Parallax
const heroBgText = document.querySelector('.hero-bg-text');
if (heroBgText) {
    gsap.to('.hero-bg-text', {
        xPercent: -20,
        ease: 'none',
        scrollTrigger: {
            trigger: '.hero',
            scroller: '[data-scroll-container]',
            start: 'top top',
            end: 'bottom top',
            scrub: 2
        }
    });
}

// Floating Circles Animation
gsap.to('.c1', {
    y: -100,
    x: 50,
    rotation: 360,
    duration: 20,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
});

gsap.to('.c2', {
    y: 80,
    x: -40,
    duration: 15,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
});

gsap.to('.c3', {
    y: -50,
    x: 30,
    scale: 1.5,
    duration: 10,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
});

// CTA Background Parallax
const ctaBg = document.querySelector('.cta-bg img');
if (ctaBg) {
    gsap.to('.cta-bg img', {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
            trigger: '.cta-section',
            scroller: '[data-scroll-container]',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.5
        }
    });
}

// Nav Animation on Scroll
const nav = document.querySelector('.nav');
if (nav) {
    scroll.on('scroll', (args) => {
        if (args.scroll.y > 100) {
            nav.style.padding = window.innerWidth <= 768 ? '1rem 2rem' : '1rem 4rem';
            nav.style.background = 'rgba(12, 12, 12, 0.9)';
            nav.style.backdropFilter = 'blur(20px)';
        } else {
            nav.style.padding = window.innerWidth <= 768 ? '1.5rem 2rem' : '2rem 4rem';
            nav.style.background = 'transparent';
            nav.style.backdropFilter = 'none';
        }
    });
}

// Magnetic Button Effect (only on desktop)
if (isDesktop) {
    document.querySelectorAll('.cta-button, .nav-cta').forEach((btn) => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            gsap.to(btn, {
                x: x * 0.3,
                y: y * 0.3,
                duration: 0.3,
                ease: 'power2.out'
            });
        });
        
        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, {
                x: 0,
                y: 0,
                duration: 0.5,
                ease: 'elastic.out(1, 0.5)'
            });
        });
    });
}

// Refresh ScrollTrigger
ScrollTrigger.addEventListener('refresh', () => scroll.update());
ScrollTrigger.refresh();

// Window Resize Handler
let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        scroll.update();
        ScrollTrigger.refresh();
    }, 250);
});

// Handle smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            scroll.scrollTo(target);
        }
    });
});

// Touch device detection and handling
if ('ontouchstart' in window) {
    document.body.classList.add('touch-device');
}

// Visibility change handler (pause animations when tab is hidden)
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        gsap.globalTimeline.pause();
    } else {
        gsap.globalTimeline.resume();
    }
});