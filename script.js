/**
 * MAYANK KUMAR PORTFOLIO — SCRIPT.JS
 * Premium vanilla JavaScript for all interactions and animations
 * No external libraries. Pure JS. 60fps.
 */

'use strict';

/* ============================================================
   UTILITY HELPERS
   ============================================================ */

/**
 * Debounce function to limit rapid-fire events
 */
function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

/**
 * Throttle function for scroll/resize events
 */
function throttle(fn, limit) {
  let inThrottle;
  return function (...args) {
    if (!inThrottle) {
      fn.apply(this, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

/**
 * Show a toast notification
 */
function showToast(message, type = 'success', duration = 3000) {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast toast--${type}`;

  const icon = type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-times-circle' : 'fa-info-circle';
  toast.innerHTML = `<i class="fas ${icon}" aria-hidden="true"></i>${message}`;

  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('toast--out');
    toast.addEventListener('animationend', () => toast.remove(), { once: true });
  }, duration);
}

/**
 * Check if reduced motion is preferred
 */
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ============================================================
   LOADING SCREEN
   ============================================================ */

(function initLoader() {
  const loader = document.getElementById('loader');
  const bar = document.getElementById('loaderBar');
  const label = document.getElementById('loaderLabel');

  if (!loader || !bar || !label) return;

  const steps = [
    { pct: 20, text: 'Loading assets...' },
    { pct: 45, text: 'Building layout...' },
    { pct: 70, text: 'Preparing animations...' },
    { pct: 90, text: 'Almost ready...' },
    { pct: 100, text: 'Welcome!' },
  ];

  let stepIdx = 0;

  function runStep() {
    if (stepIdx >= steps.length) {
      // All done — hide loader
      setTimeout(() => {
        loader.classList.add('loader--hidden');
        document.body.style.overflow = '';
        // Trigger hero animations
        triggerHeroReveal();
      }, 300);
      return;
    }

    const step = steps[stepIdx];
    bar.style.width = step.pct + '%';
    label.textContent = step.text;
    stepIdx++;

    const delay = prefersReducedMotion ? 50 : stepIdx === steps.length ? 400 : 300;
    setTimeout(runStep, delay);
  }

  // Prevent scroll during load
  document.body.style.overflow = 'hidden';
  setTimeout(runStep, 200);
})();

/* ============================================================
   HERO REVEAL (fires after loader)
   ============================================================ */

function triggerHeroReveal() {
  const heroElements = document.querySelectorAll('.hero .reveal-up');
  heroElements.forEach((el, i) => {
    const delay = parseFloat(el.style.getPropertyValue('--delay') || '0') * 1000;
    setTimeout(() => el.classList.add('revealed'), delay + i * 50);
  });
}

/* ============================================================
   CUSTOM CURSOR
   ============================================================ */

(function initCursor() {
  // Only on devices with fine pointer (desktop)
  if (!window.matchMedia('(pointer: fine)').matches) return;

  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (!dot || !ring) return;

  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;
  let animFrame;

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top = mouseY + 'px';
  });

  function animateRing() {
    ringX = lerp(ringX, mouseX, 0.12);
    ringY = lerp(ringY, mouseY, 0.12);
    ring.style.left = ringX + 'px';
    ring.style.top = ringY + 'px';
    animFrame = requestAnimationFrame(animateRing);
  }
  animateRing();

  // Hover states
  const hoverTargets = 'a, button, .magnetic-btn, .skill-chip, .about__value-card, .project-card, .cert-card, .edu-card, .faq-item__question, .tilt-card';
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(hoverTargets)) {
      ring.classList.add('cursor--hover');
    }
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(hoverTargets)) {
      ring.classList.remove('cursor--hover');
    }
  });

  // Text cursor
  document.addEventListener('mouseover', (e) => {
    if (e.target.matches('p, span, h1, h2, h3, h4, li')) {
      document.body.classList.add('cursor--text');
    }
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.matches('p, span, h1, h2, h3, h4, li')) {
      document.body.classList.remove('cursor--text');
    }
  });

  // Hide cursor when leaving window
  document.addEventListener('mouseleave', () => {
    dot.style.opacity = '0';
    ring.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    dot.style.opacity = '1';
    ring.style.opacity = '1';
  });
})();

/* ============================================================
   SCROLL PROGRESS BAR
   ============================================================ */

(function initScrollProgress() {
  const bar = document.getElementById('scrollProgress');
  if (!bar) return;

  function updateProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = progress + '%';
  }

  window.addEventListener('scroll', throttle(updateProgress, 16), { passive: true });
  updateProgress();
})();

/* ============================================================
   NAVIGATION
   ============================================================ */

(function initNav() {
  const nav = document.getElementById('nav');
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileLinks = document.querySelectorAll('.nav__mobile-link');

  if (!nav) return;

  // Sticky nav styling on scroll
  function handleNavScroll() {
    if (window.scrollY > 20) {
      nav.classList.add('nav--scrolled');
    } else {
      nav.classList.remove('nav--scrolled');
    }
  }

  window.addEventListener('scroll', throttle(handleNavScroll, 50), { passive: true });
  handleNavScroll();

  // Hamburger toggle
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = hamburger.classList.toggle('nav__hamburger--open');
      mobileMenu.classList.toggle('nav__mobile--open', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
      mobileMenu.setAttribute('aria-hidden', String(!isOpen));
    });

    // Close on mobile link click
    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('nav__hamburger--open');
        mobileMenu.classList.remove('nav__mobile--open');
        hamburger.setAttribute('aria-expanded', 'false');
        mobileMenu.setAttribute('aria-hidden', 'true');
      });
    });

    // Close on ESC
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileMenu.classList.contains('nav__mobile--open')) {
        hamburger.classList.remove('nav__hamburger--open');
        mobileMenu.classList.remove('nav__mobile--open');
        hamburger.setAttribute('aria-expanded', 'false');
        mobileMenu.setAttribute('aria-hidden', 'true');
        hamburger.focus();
      }
    });
  }
})();

/* ============================================================
   SCROLL SPY — Active nav link
   ============================================================ */

(function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__link[data-section]');

  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('nav__link--active', link.getAttribute('data-section') === id);
          });
        }
      });
    },
    { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
  );

  sections.forEach((sec) => observer.observe(sec));
})();

/* ============================================================
   THEME TOGGLE (Dark / Light)
   ============================================================ */

(function initTheme() {
  const toggle = document.getElementById('themeToggle');
  const icon = document.getElementById('themeIcon');
  const html = document.documentElement;

  if (!toggle) return;

  // Load saved preference
  const saved = localStorage.getItem('theme');
  if (saved) {
    html.setAttribute('data-theme', saved);
    updateIcon(saved);
  }

  toggle.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    updateIcon(next);
    showToast(`Switched to ${next} mode`, 'success', 2000);
  });

  function updateIcon(theme) {
    if (!icon) return;
    icon.className = theme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
  }
})();

/* ============================================================
   DYNAMIC GREETING
   ============================================================ */

(function initGreeting() {
  const el = document.getElementById('dynamicGreeting');
  if (!el) return;

  const hour = new Date().getHours();
  let greeting;
  if (hour < 12) greeting = 'Good Morning,';
  else if (hour < 17) greeting = 'Good Afternoon,';
  else if (hour < 21) greeting = 'Good Evening,';
  else greeting = 'Good Night,';

  el.textContent = greeting;
})();

/* ============================================================
   CURRENT TIME (Live Clock)
   ============================================================ */

(function initClock() {
  const el = document.getElementById('currentTime');
  if (!el) return;

  function update() {
    const now = new Date();
    el.textContent = now.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
      timeZone: 'Asia/Kolkata',
    }) + ' IST';
  }

  update();
  setInterval(update, 1000);
})();

/* ============================================================
   CURRENT YEAR
   ============================================================ */

(function initYear() {
  const el = document.getElementById('currentYear');
  if (el) el.textContent = new Date().getFullYear();
})();

/* ============================================================
   TYPING ANIMATION
   ============================================================ */

(function initTyping() {
  const el = document.getElementById('typingText');
  if (!el || prefersReducedMotion) {
    if (el) el.textContent = 'Accountant & Tax Professional';
    return;
  }

  const strings = [
    'Accountant & Tax Professional',
    'GST & Income Tax Expert',
    'Financial Records Specialist',
    'BCA-MCA Student',
    'Tally Prime & CompuTax User',
    'Bank Reconciliation Expert',
  ];

  let strIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let timeout;

  function type() {
    const currentStr = strings[strIdx];

    if (isDeleting) {
      charIdx--;
    } else {
      charIdx++;
    }

    el.textContent = currentStr.substring(0, charIdx);

    let speed = isDeleting ? 40 : 80;

    if (!isDeleting && charIdx === currentStr.length) {
      speed = 2200;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      strIdx = (strIdx + 1) % strings.length;
      speed = 400;
    }

    timeout = setTimeout(type, speed);
  }

  // Start after loader
  setTimeout(type, 1800);

  return () => clearTimeout(timeout);
})();

/* ============================================================
   REVEAL ON SCROLL (IntersectionObserver)
   ============================================================ */

(function initRevealObserver() {
  const elements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
  if (!elements.length) return;

  if (prefersReducedMotion) {
    elements.forEach((el) => el.classList.add('revealed'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = parseFloat(entry.target.style.getPropertyValue('--delay') || '0') * 1000;
          setTimeout(() => {
            entry.target.classList.add('revealed');
          }, delay);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
  );

  // Skip hero elements (handled by triggerHeroReveal)
  elements.forEach((el) => {
    if (!el.closest('.hero')) {
      observer.observe(el);
    }
  });
})();

/* ============================================================
   ANIMATED COUNTERS
   ============================================================ */

(function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  if (prefersReducedMotion) {
    counters.forEach((el) => {
      const target = parseInt(el.getAttribute('data-count'), 10);
      const suffix = el.getAttribute('data-suffix') || '';
      el.textContent = target + suffix;
    });
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
          entry.target.classList.add('counted');
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((el) => observer.observe(el));

  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-count'), 10);
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 1800;
    const start = performance.now();

    function easeOutQuart(t) {
      return 1 - Math.pow(1 - t, 4);
    }

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutQuart(progress);
      const current = Math.round(eased * target);
      el.textContent = current + suffix;
      if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
  }
})();

/* ============================================================
   SKILL BAR ANIMATION
   ============================================================ */

(function initSkillBars() {
  const fills = document.querySelectorAll('.skill-item__fill[data-width]');
  if (!fills.length) return;

  if (prefersReducedMotion) {
    fills.forEach((el) => {
      el.style.width = el.getAttribute('data-width') + '%';
    });
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
          entry.target.classList.add('animated');
          const w = entry.target.getAttribute('data-width');
          setTimeout(() => {
            entry.target.style.width = w + '%';
          }, 200);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  fills.forEach((el) => observer.observe(el));
})();

/* ============================================================
   HERO CANVAS ANIMATION (Particle mesh)
   ============================================================ */

(function initHeroCanvas() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas || prefersReducedMotion) return;

  const ctx = canvas.getContext('2d');
  let width, height, particles, animId;

  const PARTICLE_COUNT = window.innerWidth < 768 ? 40 : 80;
  const MAX_DISTANCE = 130;
  const PARTICLE_SPEED = 0.3;

  function resize() {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
  }

  function createParticles() {
    particles = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * PARTICLE_SPEED,
        vy: (Math.random() - 0.5) * PARTICLE_SPEED,
        r: Math.random() * 2 + 1,
        opacity: Math.random() * 0.5 + 0.1,
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);

    // Update positions
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      // Draw particle
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(124, 58, 237, ${p.opacity})`;
      ctx.fill();
    });

    // Draw connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < MAX_DISTANCE) {
          const alpha = (1 - dist / MAX_DISTANCE) * 0.15;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(100, 100, 237, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    animId = requestAnimationFrame(draw);
  }

  function init() {
    resize();
    createParticles();
    draw();
  }

  window.addEventListener('resize', debounce(() => {
    cancelAnimationFrame(animId);
    resize();
    createParticles();
    draw();
  }, 300));

  // Only run when hero is visible
  const heroObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      if (!animId) draw();
    } else {
      cancelAnimationFrame(animId);
      animId = null;
    }
  });

  const hero = document.querySelector('.hero');
  if (hero) heroObserver.observe(hero);

  // Wait for fonts/layout
  setTimeout(init, 100);
})();

/* ============================================================
   MOUSE PARALLAX (Hero floating elements)
   ============================================================ */

(function initParallax() {
  const floats = document.querySelectorAll('.hero__float');
  if (!floats.length || prefersReducedMotion) return;

  let mouseX = 0, mouseY = 0;
  const hero = document.querySelector('.hero');
  if (!hero) return;

  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    mouseX = (e.clientX - rect.left) / rect.width - 0.5;
    mouseY = (e.clientY - rect.top) / rect.height - 0.5;
  });

  const multipliers = [20, -15, 25, -18];

  function animateParallax() {
    floats.forEach((el, i) => {
      const mult = multipliers[i] || 15;
      const x = mouseX * mult;
      const y = mouseY * mult;
      el.style.transform = `translate(${x}px, ${y}px)`;
    });
    requestAnimationFrame(animateParallax);
  }

  animateParallax();
})();

/* ============================================================
   3D CARD TILT (Project Cards)
   ============================================================ */

(function initCardTilt() {
  const cards = document.querySelectorAll('.tilt-card');
  if (!cards.length || prefersReducedMotion) return;

  const MAX_TILT = 8;

  cards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      const rotateX = -y * MAX_TILT;
      const rotateY = x * MAX_TILT;

      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = `transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)`;
      setTimeout(() => {
        card.style.transition = '';
      }, 500);
    });
  });
})();

/* ============================================================
   MAGNETIC BUTTONS
   ============================================================ */

(function initMagneticButtons() {
  const btns = document.querySelectorAll('.magnetic-btn');
  if (!btns.length || prefersReducedMotion) return;

  // Only on devices with fine pointer
  if (!window.matchMedia('(pointer: fine)').matches) return;

  btns.forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * 0.3;
      const y = (e.clientY - rect.top - rect.height / 2) * 0.3;
      btn.style.transform = `translate(${x}px, ${y}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
      btn.style.transition = 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';
      setTimeout(() => { btn.style.transition = ''; }, 400);
    });
  });
})();

/* ============================================================
   RIPPLE EFFECT (Buttons)
   ============================================================ */

(function initRipple() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn');
    if (!btn || prefersReducedMotion) return;

    const rect = btn.getBoundingClientRect();
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    ripple.style.left = (e.clientX - rect.left) + 'px';
    ripple.style.top = (e.clientY - rect.top) + 'px';
    btn.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
  });
})();

/* ============================================================
   TESTIMONIALS SLIDER
   ============================================================ */

(function initTestimonials() {
  const track = document.getElementById('testimonialsTrack');
  const prevBtn = document.getElementById('prevTestimonial');
  const nextBtn = document.getElementById('nextTestimonial');
  const dotsContainer = document.getElementById('testimonialDots');

  if (!track) return;

  const cards = track.querySelectorAll('.testimonial-card');
  if (!cards.length) return;

  let current = 0;
  let autoTimer;

  // Create dots
  cards.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'testimonials__dot' + (i === 0 ? ' testimonials__dot--active' : '');
    dot.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
    dot.addEventListener('click', () => goTo(i));
    if (dotsContainer) dotsContainer.appendChild(dot);
  });

  function goTo(idx) {
    cards[current].classList.remove('testimonial-card--active');
    const dots = dotsContainer?.querySelectorAll('.testimonials__dot');
    if (dots) dots[current]?.classList.remove('testimonials__dot--active');

    current = (idx + cards.length) % cards.length;
    cards[current].classList.add('testimonial-card--active');
    if (dots) dots[current]?.classList.add('testimonials__dot--active');

    resetAuto();
  }

  function resetAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => goTo(current + 1), 5000);
  }

  // Init first card
  cards[0].classList.add('testimonial-card--active');

  prevBtn?.addEventListener('click', () => goTo(current - 1));
  nextBtn?.addEventListener('click', () => goTo(current + 1));

  // Swipe support
  let touchStartX = 0;
  track.addEventListener('touchstart', (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', (e) => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) goTo(current + (diff > 0 ? 1 : -1));
  });

  resetAuto();

  // Pause auto on hover
  track.addEventListener('mouseenter', () => clearInterval(autoTimer));
  track.addEventListener('mouseleave', resetAuto);
})();

/* ============================================================
   FAQ ACCORDION
   ============================================================ */

(function initFAQ() {
  const questions = document.querySelectorAll('.faq-item__question');
  if (!questions.length) return;

  questions.forEach((btn) => {
    btn.addEventListener('click', () => {
      const isExpanded = btn.getAttribute('aria-expanded') === 'true';
      const answerId = btn.getAttribute('aria-controls');
      const answer = answerId ? document.getElementById(answerId) : null;

      // Close others
      questions.forEach((other) => {
        if (other !== btn) {
          other.setAttribute('aria-expanded', 'false');
          const otherId = other.getAttribute('aria-controls');
          const otherAnswer = otherId ? document.getElementById(otherId) : null;
          if (otherAnswer) otherAnswer.setAttribute('aria-hidden', 'true');
        }
      });

      // Toggle this
      const next = !isExpanded;
      btn.setAttribute('aria-expanded', String(next));
      if (answer) answer.setAttribute('aria-hidden', String(!next));
    });
  });
})();

/* ============================================================
   CONTACT FORM
   ============================================================ */

(function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const fields = {
    name: { el: document.getElementById('contactName'), err: document.getElementById('nameError') },
    email: { el: document.getElementById('contactEmail'), err: document.getElementById('emailError') },
    subject: { el: document.getElementById('contactSubject'), err: document.getElementById('subjectError') },
    message: { el: document.getElementById('contactMessage'), err: document.getElementById('messageError') },
  };

  const submitBtn = document.getElementById('submitBtn');

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function setError(field, message) {
    if (field.el) field.el.classList.add('input--error');
    if (field.err) field.err.textContent = message;
  }

  function clearError(field) {
    if (field.el) field.el.classList.remove('input--error');
    if (field.err) field.err.textContent = '';
  }

  function validateField(key) {
    const field = fields[key];
    if (!field.el) return true;

    const val = field.el.value.trim();

    if (key === 'name') {
      if (!val) { setError(field, 'Name is required.'); return false; }
      if (val.length < 2) { setError(field, 'Name must be at least 2 characters.'); return false; }
    }

    if (key === 'email') {
      if (!val) { setError(field, 'Email is required.'); return false; }
      if (!validateEmail(val)) { setError(field, 'Please enter a valid email address.'); return false; }
    }

    if (key === 'subject') {
      if (!val) { setError(field, 'Subject is required.'); return false; }
    }

    if (key === 'message') {
      if (!val) { setError(field, 'Message is required.'); return false; }
      if (val.length < 10) { setError(field, 'Message must be at least 10 characters.'); return false; }
    }

    clearError(field);
    return true;
  }

  // Real-time validation
  Object.keys(fields).forEach((key) => {
    const field = fields[key];
    if (field.el) {
      field.el.addEventListener('blur', () => validateField(key));
      field.el.addEventListener('input', () => {
        if (field.el.classList.contains('input--error')) validateField(key);
      });
    }
  });

  // Submit
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const valid = Object.keys(fields).map((k) => validateField(k)).every(Boolean);
    if (!valid) {
      showToast('Please fix the errors above.', 'error');
      return;
    }

    // Disable button
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.querySelector('.btn__text').textContent = 'Sending...';
    }

    // Simulate send (replace with real endpoint / EmailJS)
    setTimeout(() => {
      form.reset();
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.querySelector('.btn__text').textContent = 'Send Message';
      }
      showToast('Message sent! I\'ll get back to you soon.', 'success', 4000);
    }, 1800);
  });
})();

/* ============================================================
   COPY EMAIL / PHONE BUTTONS
   ============================================================ */

(function initCopyButtons() {
  const btns = document.querySelectorAll('.contact__copy-btn[data-copy]');
  btns.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.getAttribute('data-copy');
      try {
        await navigator.clipboard.writeText(text);
        showToast(`Copied: ${text}`, 'success', 2500);
      } catch {
        // Fallback
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.cssText = 'position:fixed;opacity:0;pointer-events:none';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        showToast(`Copied: ${text}`, 'success', 2500);
      }
    });
  });
})();

/* ============================================================
   RESUME ACTIONS
   ============================================================ */

(function initResumeActions() {
  const printBtn = document.getElementById('printResume');
  const fullscreenBtn = document.getElementById('fullscreenResume');
  const preview = document.getElementById('resumePreview');

  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }

  if (fullscreenBtn && preview) {
    fullscreenBtn.addEventListener('click', () => {
      if (!document.fullscreenElement) {
        preview.requestFullscreen?.().catch(() => {
          showToast('Fullscreen not supported in this browser.', 'error', 2500);
        });
        fullscreenBtn.innerHTML = '<i class="fas fa-compress" aria-hidden="true"></i> Exit';
      } else {
        document.exitFullscreen?.();
        fullscreenBtn.innerHTML = '<i class="fas fa-expand" aria-hidden="true"></i> Full Screen';
      }
    });

    document.addEventListener('fullscreenchange', () => {
      if (!document.fullscreenElement) {
        fullscreenBtn.innerHTML = '<i class="fas fa-expand" aria-hidden="true"></i> Full Screen';
      }
    });
  }
})();

/* ============================================================
   BACK TO TOP BUTTON
   ============================================================ */

(function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', throttle(() => {
    if (window.scrollY > 400) {
      btn.classList.add('back-to-top--visible');
    } else {
      btn.classList.remove('back-to-top--visible');
    }
  }, 100), { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

/* ============================================================
   SMOOTH SCROLLING (internal anchor links)
   ============================================================ */

(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href').slice(1);
      if (!targetId) return;

      const target = document.getElementById(targetId);
      if (!target) return;

      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height'), 10);
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();

/* ============================================================
   KEYBOARD NAVIGATION ENHANCEMENTS
   ============================================================ */

(function initKeyboardNav() {
  // Tab trap for mobile menu
  const mobileMenu = document.getElementById('mobileMenu');
  const hamburger = document.getElementById('hamburger');

  if (mobileMenu && hamburger) {
    document.addEventListener('keydown', (e) => {
      if (!mobileMenu.classList.contains('nav__mobile--open')) return;

      if (e.key === 'Tab') {
        const focusable = mobileMenu.querySelectorAll('a, button, [tabindex="0"]');
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }
})();

/* ============================================================
   LAZY LOAD IMAGES (future-proof)
   ============================================================ */

(function initLazyLoad() {
  const images = document.querySelectorAll('img[data-src]');
  if (!images.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.getAttribute('data-src');
        img.removeAttribute('data-src');
        observer.unobserve(img);
      }
    });
  });

  images.forEach((img) => observer.observe(img));
})();

/* ============================================================
   GRADIENT BORDER AURORA ANIMATION
   ============================================================ */

(function initAuroraCards() {
  // Cards that get an animated aurora gradient border on hover
  const cards = document.querySelectorAll('.project-card');
  if (!cards.length || prefersReducedMotion) return;

  cards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty('--mouse-x', x + '%');
      card.style.setProperty('--mouse-y', y + '%');
    });
  });
})();

/* ============================================================
   SECTION ENTRANCE — subtle ambient glow on scroll
   ============================================================ */

(function initSectionGlow() {
  const sections = document.querySelectorAll('.section');
  if (!sections.length || prefersReducedMotion) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle('section--in-view', entry.isIntersecting);
      });
    },
    { threshold: 0.2 }
  );

  sections.forEach((s) => observer.observe(s));
})();

/* ============================================================
   INITIALISE ALL ON DOM READY
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  // Set current year in case the inline script missed it
  const yearEl = document.getElementById('currentYear');
  if (yearEl && !yearEl.textContent) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Add pointer class to body for CSS cursor control
  if (window.matchMedia('(pointer: fine)').matches) {
    document.body.classList.add('has-custom-cursor');
  }

  // Announce page loaded to screen readers
  const announce = document.createElement('div');
  announce.setAttribute('role', 'status');
  announce.setAttribute('aria-live', 'polite');
  announce.className = 'sr-only';
  announce.style.cssText = 'position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap';
  document.body.appendChild(announce);
  setTimeout(() => {
    announce.textContent = 'Mayank Kumar portfolio loaded.';
  }, 2500);
});

/* ============================================================
   PERFORMANCE: Pause heavy animations when tab is hidden
   ============================================================ */

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    document.body.style.animationPlayState = 'paused';
  } else {
    document.body.style.animationPlayState = 'running';
  }
});

/* ============================================================
   SERVICE WORKER REGISTRATION (offline support)
   ============================================================ */

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    // Only register if sw.js exists
    fetch('sw.js', { method: 'HEAD' })
      .then((res) => {
        if (res.ok) {
          navigator.serviceWorker.register('sw.js').catch(() => {});
        }
      })
      .catch(() => {});
  });
}
