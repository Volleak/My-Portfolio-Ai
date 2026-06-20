/* =========================================================================
   KANHALEAK OCEAN — PORTFOLIO SCRIPT
   Sections:
   1. Mobile navigation (hamburger toggle)
   2. Sticky header shadow on scroll
   3. Smooth-scroll active link highlighting (scrollspy)
   4. Scroll-reveal animations (IntersectionObserver)
   5. Animated skill progress bars
   6. Hero typewriter effect
   7. Contact form validation + simulated submit
   8. Back-to-top button
   9. Footer year
   ========================================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- 1. MOBILE NAVIGATION ---------- */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    hamburger.classList.toggle('is-open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
  });

  // Close the mobile menu whenever a nav link is tapped
  document.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('is-open');
      hamburger.classList.remove('is-open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- 2. STICKY HEADER SHADOW ---------- */
  const header = document.getElementById('header');

  const toggleHeaderShadow = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  toggleHeaderShadow();
  window.addEventListener('scroll', toggleHeaderShadow, { passive: true });

  /* ---------- 3. SCROLLSPY (highlight current section in nav) ---------- */
  const sections = document.querySelectorAll('main section[id]');
  const navAnchors = document.querySelectorAll('.nav-link');

  const spyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navAnchors.forEach((a) => {
            a.classList.toggle('active-link', a.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    { rootMargin: '-45% 0px -50% 0px', threshold: 0 } // triggers when a section crosses the middle of the viewport
  );
  sections.forEach((section) => spyObserver.observe(section));

  /* ---------- 4. SCROLL-REVEAL ANIMATIONS ---------- */
  const revealEls = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target); // animate once, then stop watching
        }
      });
    },
    { threshold: 0.15 }
  );
  revealEls.forEach((el) => revealObserver.observe(el));

  /* ---------- 5. ANIMATED SKILL BARS ---------- */
  // Bars fill to their data-level percentage only once their card scrolls into view
  const skillBars = document.querySelectorAll('.skill-bar-fill');

  const skillObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const bar = entry.target;
          const level = bar.getAttribute('data-level') || 0;
          bar.style.width = `${level}%`;
          observer.unobserve(bar);
        }
      });
    },
    { threshold: 0.4 }
  );
  skillBars.forEach((bar) => skillObserver.observe(bar));

  /* ---------- 6. HERO TYPEWRITER EFFECT ---------- */
  const typewriterEl = document.getElementById('typewriter');
  const phrases = [
    'Junior Frontend Developer',
    'Building clean, responsive UIs',
    'Learning Angular & PHP',
    'Open to Frontend Internships'
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeLoop() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      charIndex -= 1;
    } else {
      charIndex += 1;
    }

    typewriterEl.textContent = currentPhrase.slice(0, charIndex);

    let delay = isDeleting ? 35 : 65;

    if (!isDeleting && charIndex === currentPhrase.length) {
      delay = 1500; // pause when a full phrase is shown
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      delay = 300;
    }

    setTimeout(typeLoop, delay);
  }
  typeLoop();

  /* ---------- 7. CONTACT FORM VALIDATION + SIMULATED SUBMIT ---------- */
  const form = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  const fields = {
    name: { input: document.getElementById('name'), error: document.getElementById('nameError') },
    email: { input: document.getElementById('email'), error: document.getElementById('emailError') },
    message: { input: document.getElementById('message'), error: document.getElementById('messageError') }
  };

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function validateField(key) {
    const { input, error } = fields[key];
    const value = input.value.trim();
    let message = '';

    if (!value) {
      message = 'This field is required.';
    } else if (key === 'email' && !emailPattern.test(value)) {
      message = 'Please enter a valid email address.';
    } else if (key === 'message' && value.length < 10) {
      message = 'Message should be at least 10 characters.';
    }

    input.classList.toggle('invalid', Boolean(message));
    error.textContent = message;
    return !message;
  }

  // Validate each field as the user leaves it
  Object.keys(fields).forEach((key) => {
    fields[key].input.addEventListener('blur', () => validateField(key));
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const isNameValid = validateField('name');
    const isEmailValid = validateField('email');
    const isMessageValid = validateField('message');

    if (!isNameValid || !isEmailValid || !isMessageValid) {
      formStatus.textContent = 'Please fix the highlighted fields and try again.';
      formStatus.className = 'form-status error';
      return;
    }

    // NOTE: This project has no backend, so the "send" step is simulated.
    // To make this live, replace the block below with a fetch() call to
    // your own API or a form service (e.g. Formspree, EmailJS).
    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    formStatus.textContent = 'Sending...';
    formStatus.className = 'form-status';

    setTimeout(() => {
      formStatus.textContent = `Thanks, ${fields.name.input.value.trim().split(' ')[0]}! Your message has been noted — I'll reply by email soon.`;
      formStatus.className = 'form-status success';
      form.reset();
      submitBtn.disabled = false;
    }, 900);
  });

  /* ---------- 8. BACK-TO-TOP BUTTON ---------- */
  const backToTop = document.getElementById('backToTop');

  window.addEventListener(
    'scroll',
    () => backToTop.classList.toggle('is-visible', window.scrollY > 500),
    { passive: true }
  );

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- 9. FOOTER YEAR ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();
});