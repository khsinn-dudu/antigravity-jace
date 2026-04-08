/* =========================================
   ANTIGRAVITY — MARKETER EDITION JS
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {
  // --- Progress Bar ---
  const progressBar = document.getElementById('progressBar');
  
  function updateProgressBar() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (progressBar) progressBar.style.width = progress + '%';
  }

  // --- Navbar Scroll Effect ---
  const navbar = document.getElementById('navbar');
  
  function updateNavbar() {
    if (navbar) {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }
  }

  // --- Mobile Menu Toggle ---
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('open');
      navLinks.classList.toggle('open');
    });

    // Close menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('open');
        navLinks.classList.remove('open');
      });
    });
  }

  // --- Scroll Animations (Intersection Observer) ---
  const animElements = document.querySelectorAll('.anim-fade-up');
  
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          // Stagger the animations
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, index * 80);
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    });

    animElements.forEach(el => observer.observe(el));
  } else {
    // Fallback: show all elements
    animElements.forEach(el => el.classList.add('visible'));
  }

  // --- Counter Animation (Hero Stats) ---
  const statNumbers = document.querySelectorAll('.stat-number');
  
  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-count'), 10);
    if (isNaN(target)) return;
    
    // Special case for infinity symbol
    if (el.classList.contains('stat-infinity')) {
      el.textContent = '∞';
      return;
    }

    // Special case for ZERO text
    if (el.classList.contains('stat-zero')) {
      el.textContent = 'ZERO';
      return;
    }
    
    const duration = 1500;
    const start = performance.now();
    
    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      el.textContent = current;
      
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = target;
      }
    }
    
    requestAnimationFrame(update);
  }

  if (statNumbers.length > 0 && 'IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    statNumbers.forEach(el => counterObserver.observe(el));
  }

  // --- Browser Demo Step Animation (Page 2) ---
  const browserSteps = document.querySelectorAll('.browser-step');
  
  if (browserSteps.length > 0) {
    let currentStep = 0;
    
    function highlightStep() {
      browserSteps.forEach(s => s.classList.remove('active'));
      browserSteps[currentStep].classList.add('active');
      currentStep = (currentStep + 1) % browserSteps.length;
    }
    
    // Start animation when visible
    const browserDemo = document.querySelector('.browser-demo');
    if (browserDemo && 'IntersectionObserver' in window) {
      const browserObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setInterval(highlightStep, 1200);
            browserObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.3 });
      
      browserObserver.observe(browserDemo);
    }
  }

  // --- Scroll Event Listener (throttled) ---
  let ticking = false;
  
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        updateProgressBar();
        updateNavbar();
        ticking = false;
      });
      ticking = true;
    }
  });

  // Initial calls
  updateProgressBar();
  updateNavbar();

  // --- Page Transition Effect ---
  document.querySelectorAll('a[href]').forEach(link => {
    const href = link.getAttribute('href');
    // Only apply to page navigation links (not anchors)
    if (href && (href.endsWith('.html') || href === 'index.html') && !href.startsWith('#')) {
      link.addEventListener('click', (e) => {
        // Don't intercept if it's the current page
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        if (href === currentPage) return;
        
        e.preventDefault();
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.3s ease';
        
        setTimeout(() => {
          window.location.href = href;
        }, 300);
      });
    }
  });

  // Fade in on page load
  document.body.style.opacity = '0';
  requestAnimationFrame(() => {
    document.body.style.transition = 'opacity 0.4s ease';
    document.body.style.opacity = '1';
  });
});
