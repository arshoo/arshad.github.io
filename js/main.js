/**
 * ShieldXpert Waterproofing – Main JavaScript
 * Handles: navbar scroll effect, back-to-top, counter animation,
 *          contact form validation, and misc UI enhancements.
 */

document.addEventListener('DOMContentLoaded', () => {

  // ─── Navbar scroll shadow ──────────────────────────────────────
  const navbar = document.querySelector('.navbar-custom');
  if (navbar) {
    const onScroll = () => {
      navbar.classList.toggle('scrolled', window.scrollY > 30);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // ─── Highlight active nav link based on current page ──────────
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (
      href === currentPage ||
      (currentPage === '' && href === 'index.html') ||
      (currentPage === 'index.html' && href === 'index.html')
    ) {
      link.classList.add('active');
    }
  });

  // ─── Back to Top button ────────────────────────────────────────
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      backToTop.classList.toggle('visible', window.scrollY > 350);
    }, { passive: true });

    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ─── Animated counter (Stats section) ─────────────────────────
  const counters = document.querySelectorAll('[data-count]');

  const animateCounter = (el) => {
    const target   = parseInt(el.dataset.count, 10);
    const suffix   = el.dataset.suffix || '';
    const duration = 1800;
    const step     = 16;
    const increment = target / (duration / step);
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        clearInterval(timer);
        el.textContent = target.toLocaleString() + suffix;
      } else {
        el.textContent = Math.floor(current).toLocaleString() + suffix;
      }
    }, step);
  };

  if (counters.length) {
    // Use IntersectionObserver so animation triggers on scroll-into-view
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });

    counters.forEach(c => io.observe(c));
  }

  // ─── Generic fade-in on scroll ─────────────────────────────────
  const fadeEls = document.querySelectorAll('.fade-in-up');
  if (fadeEls.length) {
    const fadeIO = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          fadeIO.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    fadeEls.forEach(el => fadeIO.observe(el));
  }

  // ─── Contact Form Validation ───────────────────────────────────
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    const successMsg = document.getElementById('formSuccessMsg');

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      let isValid = true;

      // Helper: show/clear field error
      const setError = (fieldId, msg) => {
        const field    = document.getElementById(fieldId);
        const feedback = field?.nextElementSibling;
        if (!field) return;

        if (msg) {
          field.classList.add('is-invalid');
          field.classList.remove('is-valid');
          if (feedback && feedback.classList.contains('invalid-feedback')) {
            feedback.textContent = msg;
          }
          isValid = false;
        } else {
          field.classList.remove('is-invalid');
          field.classList.add('is-valid');
        }
      };

      // Name
      const name = document.getElementById('contactName')?.value.trim();
      if (!name || name.length < 2) {
        setError('contactName', 'Please enter your full name (at least 2 characters).');
      } else {
        setError('contactName', '');
      }

      // Email
      const email = document.getElementById('contactEmail')?.value.trim();
      const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email || !emailRx.test(email)) {
        setError('contactEmail', 'Please enter a valid email address.');
      } else {
        setError('contactEmail', '');
      }

      // Phone (optional but validated if provided)
      const phone = document.getElementById('contactPhone')?.value.trim();
      const phoneRx = /^[+\d\s\-().]{7,20}$/;
      if (phone && !phoneRx.test(phone)) {
        setError('contactPhone', 'Please enter a valid phone number.');
      } else {
        // Clear phone error even if empty
        const phoneField = document.getElementById('contactPhone');
        if (phoneField) {
          phoneField.classList.remove('is-invalid');
          if (phone) phoneField.classList.add('is-valid');
        }
      }

      // Message
      const message = document.getElementById('contactMessage')?.value.trim();
      if (!message || message.length < 10) {
        setError('contactMessage', 'Please write a message (at least 10 characters).');
      } else {
        setError('contactMessage', '');
      }

      // If all valid, show success message
      if (isValid) {
        contactForm.reset();
        contactForm.querySelectorAll('.is-valid').forEach(f => f.classList.remove('is-valid'));
        if (successMsg) {
          successMsg.style.display = 'block';
          setTimeout(() => { successMsg.style.display = 'none'; }, 5000);
        }
      }
    });

    // Live validation: clear error as user types
    contactForm.querySelectorAll('.form-control').forEach(input => {
      input.addEventListener('input', () => {
        if (input.classList.contains('is-invalid')) {
          input.classList.remove('is-invalid');
        }
      });
    });
  }

  // ─── Smooth scroll for anchor links ───────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

});
