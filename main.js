/**
 * AjwaTech - Clean 2-Color & 2D Line-Art Interactive Script
 * Fonts: Comfortaa & Quicksand | Colors: #70c142 & #2c3137
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initEstimator();
  initModal();
  initServiceButtons();
  initNewsletter();
});

/* ==========================================================================
   0. MOBILE NAV — Hamburger toggle
   ========================================================================== */
function initMobileNav() {
  const toggle = document.getElementById('mobile-toggle');
  const drawer = document.getElementById('mobile-nav-drawer');
  if (!toggle || !drawer) return;

  toggle.addEventListener('click', () => {
    const isOpen = drawer.classList.toggle('open');
    toggle.classList.toggle('open', isOpen);
    toggle.setAttribute('aria-expanded', isOpen);
  });

  // Close drawer when any nav link is clicked
  drawer.querySelectorAll('.mobile-nav-item').forEach(link => {
    link.addEventListener('click', () => {
      drawer.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', false);
    });
  });
}

/* ==========================================================================
   1. PROJECT ESTIMATOR
   ========================================================================== */
function initEstimator() {
  const serviceButtons = document.querySelectorAll('#est-service-group .choice-btn');
  const scaleButtons = document.querySelectorAll('#est-scale-group .choice-btn');
  const priceDisplay = document.getElementById('est-price-display');
  const timeDisplay = document.getElementById('est-time-display');
  const requestBtn = document.getElementById('est-request-btn');

  if (!serviceButtons.length || !priceDisplay) return;

  let currentBase = 800;
  let currentDays = 7;
  let currentFactor = 1.0;
  let selectedService = 'Website';

  function updateCalculation() {
    const minPrice = Math.round(currentBase * currentFactor);
    const maxPrice = Math.round(minPrice * 1.35);
    const days = Math.round(currentDays * (currentFactor === 1.0 ? 1 : 1.3));

    priceDisplay.textContent = `$${minPrice.toLocaleString()} - $${maxPrice.toLocaleString()}`;
    timeDisplay.textContent = `Delivery: ~${days} Working Days`;
  }

  serviceButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      serviceButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currentBase = parseInt(btn.dataset.cost, 10);
      currentDays = parseInt(btn.dataset.days, 10);
      selectedService = btn.textContent.trim();
      updateCalculation();
    });
  });

  scaleButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      scaleButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currentFactor = parseFloat(btn.dataset.factor);
      updateCalculation();
    });
  });

  if (requestBtn) {
    requestBtn.addEventListener('click', () => {
      openModalWithService(selectedService, `${priceDisplay.textContent} (Approx. ${timeDisplay.textContent})`);
    });
  }

  updateCalculation();
}

/* ==========================================================================
   2. INQUIRY MODAL
   ========================================================================== */
function initModal() {
  const modal = document.getElementById('contact-modal');
  const closeBtn = document.getElementById('modal-close-btn');
  const heroBtn = document.getElementById('hero-get-started-btn');
  const navSignupBtn = document.getElementById('nav-signup-btn');
  const navLoginBtn = document.getElementById('nav-login-btn');
  const wavyCtaBtn = document.getElementById('wavy-cta-btn');
  const form = document.getElementById('inquiry-form');
  const successMsg = document.getElementById('form-success-msg');
  const submitBtn = document.getElementById('form-submit-btn');

  const open = () => {
    if (modal) modal.classList.add('active');
  };

  const close = () => {
    if (modal) modal.classList.remove('active');
  };

  if (heroBtn) heroBtn.addEventListener('click', open);
  if (navSignupBtn) navSignupBtn.addEventListener('click', open);
  if (navLoginBtn) navLoginBtn.addEventListener('click', open);
  if (wavyCtaBtn) wavyCtaBtn.addEventListener('click', open);
  if (closeBtn) closeBtn.addEventListener('click', close);

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) close();
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
      close();
    }
  });

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
      }

      setTimeout(() => {
        if (successMsg) successMsg.style.display = 'block';
        if (submitBtn) submitBtn.style.display = 'none';

        setTimeout(() => {
          form.reset();
          if (successMsg) successMsg.style.display = 'none';
          if (submitBtn) {
            submitBtn.style.display = 'block';
            submitBtn.disabled = false;
            submitBtn.textContent = 'Send Inquiry';
          }
          close();
        }, 2200);
      }, 600);
    });
  }
}

function openModalWithService(serviceName, extraDetails = '') {
  const modal = document.getElementById('contact-modal');
  const select = document.getElementById('form-service');
  const notes = document.getElementById('form-notes');

  if (modal) {
    modal.classList.add('active');
    if (select) {
      if (serviceName.includes('Website')) select.value = 'Website';
      else if (serviceName.includes('Automation')) select.value = 'Automation';
      else if (serviceName.includes('Bundle')) select.value = 'Both';
      else select.value = 'Cloud';
    }
    if (notes && extraDetails) {
      notes.value = `Estimated requirements: ${extraDetails}`;
    }
  }
}

/* ==========================================================================
   3. SERVICE CTA BUTTONS
   ========================================================================== */
function initServiceButtons() {
  const buttons = document.querySelectorAll('.btn-service-cta');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const service = btn.dataset.service || 'Web Development';
      openModalWithService(service);
    });
  });

  const demoBtn = document.getElementById('hero-video-btn');
  if (demoBtn) {
    demoBtn.addEventListener('click', () => {
      openModalWithService('Live Demo Scoping Call');
    });
  }
}

/* ==========================================================================
   4. NEWSLETTER FORM
   ========================================================================== */
function initNewsletter() {
  const form = document.getElementById('newsletter-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input');
      const btn = form.querySelector('button');
      if (input && btn) {
        btn.textContent = 'Subscribed ✓';
        btn.style.backgroundColor = '#2c3137';
        input.value = '';
        setTimeout(() => {
          btn.textContent = 'Subscribe';
          btn.style.backgroundColor = '';
        }, 3000);
      }
    });
  }
}
