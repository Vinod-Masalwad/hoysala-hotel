/* ============================================================
   HOYSALA HOTEL — script.js
   Vanilla JavaScript: Navigation, Animations, Parallax, etc.
   ============================================================ */

(function () {
  'use strict';

  /* --------------------------------------------------------
     UTILITY — run after DOM is ready
  -------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initMobileMenu();
    initScrollReveal();
    initHeroParticles();
    initBackToTop();
    initNavHighlight();
    initSmoothScroll();
    initRoomCardHover();
  });


  /* --------------------------------------------------------
     1. STICKY NAVBAR — adds 'scrolled' class on scroll
  -------------------------------------------------------- */
  function initNavbar() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    const handleScroll = () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // run once on load
  }


  /* --------------------------------------------------------
     2. MOBILE MENU TOGGLE
  -------------------------------------------------------- */
  function initMobileMenu() {
    const toggle  = document.getElementById('navToggle');
    const navList = document.getElementById('navLinks');
    if (!toggle || !navList) return;

    toggle.addEventListener('click', () => {
      const isOpen = navList.classList.toggle('open');
      toggle.classList.toggle('open', isOpen);
      // Prevent body scroll when menu is open
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close when a link is clicked
    navList.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navList.classList.remove('open');
        toggle.classList.remove('open');
        document.body.style.overflow = '';
      });
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navList.classList.contains('open')) {
        navList.classList.remove('open');
        toggle.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  }


  /* --------------------------------------------------------
     3. SCROLL REVEAL — IntersectionObserver-based
  -------------------------------------------------------- */
  function initScrollReveal() {
    const elements = document.querySelectorAll('[data-reveal]');
    if (!elements.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target); // animate once
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    elements.forEach(el => observer.observe(el));
  }


  /* --------------------------------------------------------
     4. HERO FLOATING PARTICLES
  -------------------------------------------------------- */
  function initHeroParticles() {
    const container = document.getElementById('heroParticles');
    if (!container) return;

    const count = window.innerWidth < 600 ? 18 : 35;

    for (let i = 0; i < count; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';

      // Randomise properties via CSS variables
      const x       = Math.random() * 100;
      const dur     = 7 + Math.random() * 10;   // 7–17s
      const delay   = Math.random() * 12;         // 0–12s delay
      const size    = 1 + Math.random() * 3;      // 1–4px
      const opacity = 0.2 + Math.random() * 0.6; // 0.2–0.8

      particle.style.cssText = `
        left: ${x}%;
        width: ${size}px;
        height: ${size}px;
        --dur: ${dur}s;
        --delay: ${delay}s;
        --op: ${opacity};
        animation-delay: ${delay}s;
      `;

      container.appendChild(particle);
    }
  }


  /* --------------------------------------------------------
     5. BACK TO TOP BUTTON
  -------------------------------------------------------- */
  function initBackToTop() {
    const btn = document.getElementById('backToTop');
    if (!btn) return;

    // Show/hide based on scroll position
    window.addEventListener('scroll', () => {
      btn.classList.toggle('visible', window.scrollY > 500);
    }, { passive: true });

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }


  /* --------------------------------------------------------
     6. ACTIVE NAV LINK HIGHLIGHTING (Intersection Observer)
  -------------------------------------------------------- */
  function initNavHighlight() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    if (!sections.length || !navLinks.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach(link => {
            link.classList.toggle(
              'active',
              link.getAttribute('href') === `#${id}`
            );
          });
        }
      });
    }, {
      threshold: 0.4,
      rootMargin: '-80px 0px -40% 0px'
    });

    sections.forEach(section => observer.observe(section));
  }


  /* --------------------------------------------------------
     7. SMOOTH SCROLL for anchor links (polyfill-style)
  -------------------------------------------------------- */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(link => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href === '#') return;

        const target = document.querySelector(href);
        if (!target) return;

        e.preventDefault();

        const navbarHeight = document.getElementById('navbar')?.offsetHeight || 70;
        const targetTop = target.getBoundingClientRect().top + window.scrollY - navbarHeight;

        window.scrollTo({ top: targetTop, behavior: 'smooth' });
      });
    });
  }


  /* --------------------------------------------------------
     8. ROOM CARD — subtle tilt on mouse move
  -------------------------------------------------------- */
  function initRoomCardHover() {
    const cards = document.querySelectorAll('.room-card');
    if (!cards.length) return;

    // Only enable on non-touch devices
    if (window.matchMedia('(hover: none)').matches) return;

    cards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const cx   = rect.left + rect.width  / 2;
        const cy   = rect.top  + rect.height / 2;
        const dx   = (e.clientX - cx) / (rect.width  / 2);
        const dy   = (e.clientY - cy) / (rect.height / 2);

        card.style.transform = `
          translateY(-8px)
          perspective(600px)
          rotateY(${dx * 4}deg)
          rotateX(${-dy * 4}deg)
        `;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
        card.style.transition = 'transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)';
      });
    });
  }


  /* --------------------------------------------------------
     9. SUBTLE PARALLAX on hero section (scroll)
  -------------------------------------------------------- */
  (function initParallax() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (y > window.innerHeight) return; // only in view
      const content = hero.querySelector('.hero-content');
      if (content) {
        content.style.transform = `translateY(${y * 0.22}px)`;
        content.style.opacity   = `${1 - y / (window.innerHeight * 0.75)}`;
      }
    }, { passive: true });
  })();


  /* --------------------------------------------------------
     10. GALLERY LIGHTBOX (minimal)
  -------------------------------------------------------- */
  (function initGalleryLightbox() {
    const items = document.querySelectorAll('.gallery-item');
    if (!items.length) return;

    // Build lightbox DOM
    const overlay = document.createElement('div');
    overlay.style.cssText = `
      position: fixed; inset: 0; z-index: 9000;
      background: rgba(0, 0, 0, 0.92);
      display: flex; align-items: center; justify-content: center;
      opacity: 0; pointer-events: none;
      transition: opacity 0.3s ease;
      backdrop-filter: blur(10px);
      cursor: zoom-out;
    `;

    const lightboxImg = document.createElement('img');
    lightboxImg.style.cssText = `
      max-width: 92vw; max-height: 88vh;
      border-radius: 12px;
      box-shadow: 0 24px 80px rgba(0,0,0,0.7);
      transform: scale(0.9);
      transition: transform 0.35s cubic-bezier(0.23, 1, 0.32, 1);
      pointer-events: none;
    `;

    const caption = document.createElement('p');
    caption.style.cssText = `
      position: fixed; bottom: 2rem; left: 50%; transform: translateX(-50%);
      font-family: 'Cormorant Garamond', serif; font-style: italic;
      color: #e8c98a; font-size: 1rem; letter-spacing: 0.08em;
    `;

    const closeBtn = document.createElement('button');
    closeBtn.innerHTML = '&times;';
    closeBtn.setAttribute('aria-label', 'Close');
    closeBtn.style.cssText = `
      position: fixed; top: 1.5rem; right: 1.5rem;
      background: none; border: 1px solid rgba(200,169,110,0.4);
      color: #c8a96e; font-size: 1.75rem; line-height: 1;
      width: 44px; height: 44px; border-radius: 50%;
      cursor: pointer; z-index: 1;
      transition: background 0.2s;
    `;

    overlay.appendChild(lightboxImg);
    overlay.appendChild(caption);
    overlay.appendChild(closeBtn);
    document.body.appendChild(overlay);

    function openLightbox(src, alt) {
      lightboxImg.src = src;
      caption.textContent = alt;
      overlay.style.opacity = '1';
      overlay.style.pointerEvents = 'auto';
      document.body.style.overflow = 'hidden';
      // Small delay to trigger transition
      requestAnimationFrame(() => {
        lightboxImg.style.transform = 'scale(1)';
      });
    }

    function closeLightbox() {
      overlay.style.opacity = '0';
      overlay.style.pointerEvents = 'none';
      lightboxImg.style.transform = 'scale(0.9)';
      document.body.style.overflow = '';
    }

    items.forEach(item => {
      item.addEventListener('click', () => {
        const img = item.querySelector('img');
        const label = item.querySelector('.gallery-overlay span');
        if (img) openLightbox(img.src, label ? label.textContent : '');
      });
    });

    overlay.addEventListener('click', closeLightbox);
    closeBtn.addEventListener('click', closeLightbox);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeLightbox();
    });
  })();


  /* --------------------------------------------------------
     11. COUNTER ANIMATION for stats (about section)
  -------------------------------------------------------- */
  (function initCounterAnimation() {
    const stats = document.querySelectorAll('.stat-num');
    if (!stats.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseFloat(el.textContent);
        const isDecimal = el.textContent.includes('.');
        const duration = 1500;
        const step = 16;
        const steps = duration / step;
        let current = 0;

        const timer = setInterval(() => {
          current += target / steps;
          if (current >= target) {
            el.textContent = isDecimal ? target.toFixed(1) : Math.floor(target) + (el.textContent.includes('+') ? '+' : '');
            clearInterval(timer);
          } else {
            el.textContent = isDecimal ? current.toFixed(1) : Math.floor(current) + '';
          }
        }, step);

        observer.unobserve(el);
      });
    }, { threshold: 0.8 });

    stats.forEach(el => observer.observe(el));
  })();

})();
