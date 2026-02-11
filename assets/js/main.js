/**
 * MAIN JAVASCRIPT - Clés Auto Liège
 * Features premium pour conversion maximale
 */

// ============================================
// 1. EMERGENCY MODE & SMART CONTEXT
// ============================================

class EmergencyMode {
  constructor() {
    this.init();
  }

  init() {
    this.updateContext();
    this.updateArrivalTime();
    // Update every minute
    setInterval(() => {
      this.updateContext();
      this.updateArrivalTime();
    }, 60000);
  }

  getTimeContext() {
    const hour = new Date().getHours();
    const day = new Date().getDay();
    
    return {
      isNight: hour >= 22 || hour < 7,
      isEvening: hour >= 18 && hour < 22,
      isDay: hour >= 7 && hour < 18,
      isWeekend: day === 0 || day === 6
    };
  }

  updateContext() {
    const context = this.getTimeContext();
    const subtitle = document.getElementById('hero-subtitle');
    const heroCTA = document.getElementById('hero-cta-call');
    
    if (!subtitle || !heroCTA) return;

    // Update subtitle based on time
    if (context.isNight) {
      subtitle.textContent = '🚨 URGENCE NOCTURNE – Intervention immédiate';
      heroCTA.classList.add('emergency-pulse');
    } else if (context.isEvening) {
      subtitle.textContent = 'Disponible jusqu\'à tard – Appelez-nous maintenant';
      heroCTA.classList.remove('emergency-pulse');
    } else if (context.isWeekend) {
      subtitle.textContent = 'Ouvert le week-end – Intervention garantie 7j/7';
      heroCTA.classList.remove('emergency-pulse');
    } else {
      subtitle.textContent = 'Intervention rapide • Sans destruction • Toutes marques';
      heroCTA.classList.remove('emergency-pulse');
    }
  }

  updateArrivalTime() {
    const hour = new Date().getHours();
    const arrivalTimeElement = document.getElementById('arrival-time');
    
    if (!arrivalTimeElement) return;

    let estimatedTime;
    if (hour >= 8 && hour < 17) {
      estimatedTime = '~20 min';
    } else if (hour >= 17 && hour < 22) {
      estimatedTime = '~30 min';
    } else {
      estimatedTime = '~40 min';
    }

    arrivalTimeElement.textContent = estimatedTime;
  }
}

// ============================================
// 2. HERO CAROUSEL
// ============================================

class HeroCarousel {
  constructor(selector) {
    this.carousel = document.querySelector(selector);
    if (!this.carousel) return;
    
    this.slides = this.carousel.querySelectorAll('.hero-slide');
    this.currentIndex = 0;
    this.interval = null;
    this.init();
  }

  init() {
    if (this.slides.length <= 1) return;
    this.startAutoPlay();
  }

  goToSlide(index) {
    this.slides[this.currentIndex].classList.remove('active');
    this.currentIndex = index;
    this.slides[this.currentIndex].classList.add('active');
  }

  next() {
    const nextIndex = (this.currentIndex + 1) % this.slides.length;
    this.goToSlide(nextIndex);
  }

  startAutoPlay() {
    this.interval = setInterval(() => this.next(), 5000);
  }

  stopAutoPlay() {
    if (this.interval) {
      clearInterval(this.interval);
    }
  }
}

// ============================================
// 3. SCROLL PROGRESS INDICATOR
// ============================================

class ScrollProgress {
  constructor() {
    this.progressBar = document.querySelector('.scroll-progress');
    if (!this.progressBar) return;
    this.init();
  }

  init() {
    window.addEventListener('scroll', () => this.update(), { passive: true });
  }

  update() {
    const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = (window.pageYOffset / windowHeight) * 100;
    this.progressBar.style.transform = `scaleX(${scrolled / 100})`;
  }
}

// ============================================
// 4. SCROLL REVEAL ANIMATIONS
// ============================================

class ScrollReveal {
  constructor() {
    this.elements = document.querySelectorAll('.scroll-reveal');
    if (this.elements.length === 0) return;
    this.init();
  }

  init() {
    const options = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          // Optional: unobserve after reveal
          // this.observer.unobserve(entry.target);
        }
      });
    }, options);

    this.elements.forEach(el => this.observer.observe(el));
  }
}

// ============================================
// 5. STICKY HEADER BEHAVIOR
// ============================================

class StickyHeader {
  constructor() {
    this.header = document.getElementById('header');
    if (!this.header) return;
    
    this.lastScroll = 0;
    this.init();
  }

  init() {
    window.addEventListener('scroll', () => this.handleScroll(), { passive: true });
  }

  handleScroll() {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll <= 0) {
      this.header.classList.remove('hidden');
      return;
    }

    // Hide header on scroll down, show on scroll up
    if (currentScroll > this.lastScroll && currentScroll > 100) {
      this.header.classList.add('hidden');
    } else {
      this.header.classList.remove('hidden');
    }

    this.lastScroll = currentScroll;
  }
}

// ============================================
// 6. PROOF BAR & EMERGENCY DOCK
// ============================================

class ProofBar {
  constructor() {
    this.proofBar = document.getElementById('proof-bar');
    this.emergencyDock = document.getElementById('emergency-dock');
    this.init();
  }

  init() {
    window.addEventListener('scroll', () => this.update(), { passive: true });
    // Show after initial load
    setTimeout(() => this.update(), 1000);
  }

  update() {
    const scrolled = window.pageYOffset;
    const isMobile = window.innerWidth < 768;

    if (scrolled > 300) {
      if (isMobile && this.emergencyDock) {
        this.emergencyDock.classList.add('visible');
      } else if (this.proofBar) {
        this.proofBar.classList.add('visible');
      }
    } else {
      if (this.emergencyDock) this.emergencyDock.classList.remove('visible');
      if (this.proofBar) this.proofBar.classList.remove('visible');
    }
  }
}

// ============================================
// 7. FAQ ACCORDION
// ============================================

class FAQ {
  constructor() {
    this.faqItems = document.querySelectorAll('.faq-item');
    if (this.faqItems.length === 0) return;
    this.init();
  }

  init() {
    this.faqItems.forEach(item => {
      const question = item.querySelector('.faq-question');
      question.addEventListener('click', () => this.toggle(item));
    });
  }

  toggle(item) {
    const isActive = item.classList.contains('active');
    
    // Close all items
    this.faqItems.forEach(faqItem => {
      faqItem.classList.remove('active');
      const btn = faqItem.querySelector('.faq-question');
      btn.setAttribute('aria-expanded', 'false');
    });

    // Open clicked item if it wasn't active
    if (!isActive) {
      item.classList.add('active');
      const btn = item.querySelector('.faq-question');
      btn.setAttribute('aria-expanded', 'true');
    }
  }
}

// ============================================
// 8. CTA ESCALATION (Scroll-triggered)
// ============================================

class CTAEscalation {
  constructor() {
    this.ctas = document.querySelectorAll('.btn-primary');
    if (this.ctas.length === 0) return;
    this.init();
  }

  init() {
    window.addEventListener('scroll', () => this.update(), { passive: true });
  }

  update() {
    const scrollPercent = (window.pageYOffset / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    
    this.ctas.forEach(cta => {
      // Skip emergency pulse buttons
      if (cta.classList.contains('emergency-pulse')) return;

      if (scrollPercent > 60) {
        cta.style.boxShadow = 'var(--glow-orange-escalate)';
      } else if (scrollPercent > 30) {
        cta.style.boxShadow = 'var(--glow-orange-intense)';
      } else {
        cta.style.boxShadow = '';
      }
    });
  }
}

// ============================================
// 9. INACTIVITY DETECTOR
// ============================================

class InactivityDetector {
  constructor() {
    this.timeout = null;
    this.delay = 45000; // 45 seconds
    this.shown = false;
    this.init();
  }

  init() {
    this.resetTimer();
    
    // Reset timer on any user activity
    ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'].forEach(event => {
      document.addEventListener(event, () => this.resetTimer(), { passive: true });
    });
  }

  resetTimer() {
    clearTimeout(this.timeout);
    
    if (!this.shown) {
      this.timeout = setTimeout(() => this.showMessage(), this.delay);
    }
  }

  showMessage() {
    if (this.shown) return;
    
    this.shown = true;
    const toast = this.createToast();
    document.body.appendChild(toast);

    // Animate in
    setTimeout(() => toast.classList.add('visible'), 100);

    // Auto hide after 8 seconds
    setTimeout(() => {
      toast.classList.remove('visible');
      setTimeout(() => toast.remove(), 300);
    }, 8000);
  }

  createToast() {
    const toast = document.createElement('div');
    toast.className = 'inactivity-toast';
    toast.innerHTML = `
      <div class="toast-content">
        <span style="font-size: 24px;">📞</span>
        <div>
          <strong>Besoin d'aide immédiate ?</strong>
          <p>Nous sommes disponibles 24/7</p>
        </div>
        <a href="tel:0493447205" class="toast-cta">Appeler</a>
      </div>
      <button class="toast-close" aria-label="Fermer">&times;</button>
    `;

    // Add styles inline for simplicity
    toast.style.cssText = `
      position: fixed;
      bottom: 100px;
      right: 24px;
      max-width: 400px;
      background: var(--glass-bg);
      backdrop-filter: var(--glass-blur);
      border: 1px solid var(--glass-border);
      border-radius: var(--radius-lg);
      padding: var(--spacing-md);
      box-shadow: var(--shadow-xl);
      z-index: var(--z-popover);
      transform: translateX(450px);
      transition: transform 0.3s var(--easing-premium);
    `;

    const style = document.createElement('style');
    style.textContent = `
      .inactivity-toast.visible { transform: translateX(0); }
      .toast-content {
        display: flex;
        align-items: center;
        gap: var(--spacing-md);
      }
      .toast-content > div { flex: 1; }
      .toast-content p {
        font-size: var(--font-size-sm);
        color: var(--gray-light);
        margin: 4px 0 0;
      }
      .toast-cta {
        padding: var(--spacing-xs) var(--spacing-md);
        background: var(--orange-primary);
        border-radius: var(--radius-sm);
        font-weight: var(--font-weight-semibold);
        font-size: var(--font-size-sm);
        white-space: nowrap;
      }
      .toast-close {
        position: absolute;
        top: 8px;
        right: 8px;
        width: 24px;
        height: 24px;
        border: none;
        background: none;
        color: var(--gray-light);
        font-size: 24px;
        cursor: pointer;
        line-height: 1;
      }
      @media (max-width: 768px) {
        .inactivity-toast {
          right: 16px;
          left: 16px;
          max-width: none;
          bottom: 80px;
        }
      }
    `;
    document.head.appendChild(style);

    // Close button functionality
    toast.querySelector('.toast-close').addEventListener('click', () => {
      toast.classList.remove('visible');
      setTimeout(() => toast.remove(), 300);
    });

    return toast;
  }
}

// ============================================
// 10. CLICK-TO-CALL CONFIRMATION
// ============================================

class CallConfirmation {
  constructor() {
    this.init();
  }

  init() {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="tel:"]');
      if (link) {
        this.showConfirmation();
        
        // Vibrate on mobile if supported
        if (navigator.vibrate) {
          navigator.vibrate(50);
        }
      }
    });
  }

  showConfirmation() {
    const overlay = this.createOverlay();
    document.body.appendChild(overlay);

    setTimeout(() => overlay.classList.add('visible'), 10);

    setTimeout(() => {
      overlay.classList.remove('visible');
      setTimeout(() => overlay.remove(), 300);
    }, 2000);
  }

  createOverlay() {
    const overlay = document.createElement('div');
    overlay.className = 'call-confirmation-overlay';
    overlay.innerHTML = `
      <div class="call-confirmation-content">
        <div class="call-icon">📞</div>
        <h3>Appel en cours...</h3>
        <p>Restez à proximité de votre véhicule</p>
      </div>
    `;

    overlay.style.cssText = `
      position: fixed;
      inset: 0;
      background: rgba(10, 10, 10, 0.95);
      z-index: var(--z-modal);
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0;
      transition: opacity 0.3s ease;
    `;

    const style = document.createElement('style');
    style.textContent = `
      .call-confirmation-overlay.visible { opacity: 1; }
      .call-confirmation-content {
        text-align: center;
        padding: var(--spacing-2xl);
      }
      .call-icon {
        font-size: 64px;
        margin-bottom: var(--spacing-md);
        animation: scalePulse 1s ease-in-out infinite;
      }
      .call-confirmation-content h3 {
        font-size: var(--font-size-3xl);
        margin-bottom: var(--spacing-sm);
      }
      .call-confirmation-content p {
        font-size: var(--font-size-lg);
        color: var(--gray-light);
      }
    `;
    document.head.appendChild(style);

    return overlay;
  }
}

// ============================================
// 11. CONTEXTUAL CTA TEXT
// ============================================

class ContextualCTA {
  constructor() {
    this.sections = document.querySelectorAll('section[id]');
    this.cta = document.getElementById('hero-cta-call');
    if (!this.cta || this.sections.length === 0) return;
    
    this.originalText = this.cta.textContent;
    this.init();
  }

  init() {
    const options = {
      threshold: 0.5
    };

    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.updateCTA(entry.target.id);
        }
      });
    }, options);

    this.sections.forEach(section => this.observer.observe(section));
  }

  updateCTA(sectionId) {
    const textMap = {
      'services': '📞 Découvrir nos services',
      'faq': '📞 Poser votre question',
      'default': '📞 Appeler maintenant – 24/7'
    };

    const newText = textMap[sectionId] || textMap.default;
    
    // Only update if on desktop
    if (window.innerWidth > 768) {
      const icon = this.cta.querySelector('.btn-icon');
      if (icon) {
        this.cta.childNodes[2].textContent = newText.replace('📞 ', '');
      }
    }
  }
}

// ============================================
// 12. MOBILE MENU HAMBURGER
// ============================================

class MobileMenu {
  constructor() {
    this.hamburger = document.querySelector('.hamburger');
    this.navLinks = document.querySelector('.nav-links');
    this.overlay = document.querySelector('.mobile-menu-overlay');
    this.dropdowns = document.querySelectorAll('.nav-dropdown');
    
    if (!this.hamburger) return;
    this.init();
  }

  init() {
    // Toggle menu on hamburger click
    this.hamburger.addEventListener('click', () => this.toggle());
    
    // Close menu on overlay click
    if (this.overlay) {
      this.overlay.addEventListener('click', () => this.close());
    }
    
    // Handle dropdown clicks in mobile menu
    this.dropdowns.forEach(dropdown => {
      const button = dropdown.querySelector('.nav-link');
      button.addEventListener('click', (e) => {
        if (window.innerWidth <= 1024) {
          e.preventDefault();
          this.toggleDropdown(dropdown);
        }
      });
    });
    
    // Close menu on link click (but not on dropdowns)
    document.querySelectorAll('.nav-links a:not(.nav-dropdown .nav-link)').forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth <= 1024) {
          this.close();
        }
      });
    });
    
    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.isOpen()) {
        this.close();
      }
    });
  }

  toggle() {
    if (this.isOpen()) {
      this.close();
    } else {
      this.open();
    }
  }

  open() {
    this.hamburger.classList.add('active');
    this.navLinks.classList.add('active');
    if (this.overlay) this.overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  close() {
    this.hamburger.classList.remove('active');
    this.navLinks.classList.remove('active');
    if (this.overlay) this.overlay.classList.remove('active');
    document.body.style.overflow = '';
    
    // Close all dropdowns
    this.dropdowns.forEach(dd => dd.classList.remove('active'));
  }

  isOpen() {
    return this.navLinks.classList.contains('active');
  }

  toggleDropdown(dropdown) {
    dropdown.classList.toggle('active');
    const button = dropdown.querySelector('.nav-link');
    const isExpanded = dropdown.classList.contains('active');
    button.setAttribute('aria-expanded', isExpanded);
  }
}

// ============================================
// 13. NAVIGATION DROPDOWN HANDLER (Desktop)
// ============================================

class DropdownNav {
  constructor() {
    this.dropdowns = document.querySelectorAll('.nav-dropdown');
    if (this.dropdowns.length === 0) return;
    this.init();
  }

  init() {
    // Handle desktop hover/click
    this.dropdowns.forEach(dropdown => {
      const button = dropdown.querySelector('.nav-link');
      
      // Toggle on click for desktop
      button.addEventListener('click', (e) => {
        if (window.innerWidth > 1024) {
          e.preventDefault();
          this.toggleDropdown(dropdown);
        }
      });

      // Close on outside click
      document.addEventListener('click', (e) => {
        if (!dropdown.contains(e.target) && window.innerWidth > 1024) {
          dropdown.classList.remove('active');
          button.setAttribute('aria-expanded', 'false');
        }
      });
    });

    // Set active page indicator
    this.setActivePage();
  }

  toggleDropdown(dropdown) {
    const isActive = dropdown.classList.contains('active');
    const button = dropdown.querySelector('.nav-link');
    
    // Close all dropdowns
    this.dropdowns.forEach(dd => {
      dd.classList.remove('active');
      const btn = dd.querySelector('.nav-link');
      btn.setAttribute('aria-expanded', 'false');
    });
    
    // Toggle current dropdown
    if (!isActive) {
      dropdown.classList.add('active');
      button.setAttribute('aria-expanded', 'true');
    }
  }

  setActivePage() {
    const currentPath = window.location.pathname;
    
    // Check all dropdown links
    document.querySelectorAll('.dropdown-menu a').forEach(link => {
      const linkPath = new URL(link.href).pathname;
      if (currentPath.includes(linkPath) && linkPath !== '/') {
        link.classList.add('active');
        
        // Also mark parent nav link as active
        const parentDropdown = link.closest('.nav-dropdown');
        if (parentDropdown) {
          const parentLink = parentDropdown.querySelector('.nav-link');
          if (parentLink) {
            parentLink.classList.add('active');
          }
        }
      }
    });

    // Check main nav links
    document.querySelectorAll('.nav-links > li > a.nav-link').forEach(link => {
      const linkPath = new URL(link.href).pathname;
      if (currentPath === linkPath || (currentPath === '/' && linkPath.includes('index.html'))) {
        link.classList.add('active');
      }
    });
  }
}

// ============================================
// 14. PERFORMANCE OPTIMIZATIONS
// ============================================

// Lazy load images
if ('loading' in HTMLImageElement.prototype) {
  const images = document.querySelectorAll('img[loading="lazy"]');
  images.forEach(img => {
    img.src = img.src;
  });
} else {
  // Fallback for browsers that don't support lazy loading
  const script = document.createElement('script');
  script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
  document.body.appendChild(script);
}

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  // Initialize all features
  new EmergencyMode();
  new HeroCarousel('.hero-carousel');
  new ScrollProgress();
  new ScrollReveal();
  new StickyHeader();
  new ProofBar();
  new FAQ();
  new CTAEscalation();
  new InactivityDetector();
  new CallConfirmation();
  new ContextualCTA();
  new MobileMenu(); // Mobile hamburger menu
  new DropdownNav(); // Desktop dropdowns
});
