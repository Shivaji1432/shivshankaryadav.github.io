/* ═══════════════════════════════════════════════════════
   ShivShankar Yadav Portfolio — script.js
   Handles: Navbar, Typing, Scroll reveal, Counter, Form
═══════════════════════════════════════════════════════ */

'use strict';

/* ── Navbar scroll behaviour ─────────────────────────── */
(function initNavbar() {
  const navbar   = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  function onScroll() {
    const y = window.scrollY;

    // Sticky glass effect
    navbar.classList.toggle('scrolled', y > 60);

    // Active link highlight
    let current = '';
    sections.forEach(sec => {
      if (y >= sec.offsetTop - 120) current = sec.id;
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

/* ── Mobile hamburger ─────────────────────────────────── */
(function initHamburger() {
  const btn   = document.getElementById('hamburger');
  const links = document.getElementById('navLinks');

  btn.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    btn.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open);
  });

  // Close on nav-link click (mobile)
  links.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      links.classList.remove('open');
      btn.classList.remove('open');
    });
  });
})();

/* ── Typing animation (hero role) ────────────────────── */
(function initTyping() {
  const el    = document.getElementById('typedRole');
  const words = [
    'JavaBackendDeveloper',
    'SpringBoot_Engineer',
    'REST_API_Architect',
    'SecuritySpecialist'
  ];
  let wordIdx = 0;
  let charIdx = 0;
  let deleting = false;
  let pauseMs  = 0;

  function type() {
    const word    = words[wordIdx];
    const current = deleting
      ? word.substring(0, charIdx - 1)
      : word.substring(0, charIdx + 1);

    el.textContent = current;

    if (!deleting && current === word) {
      // finished typing — pause then delete
      pauseMs  = 2200;
      deleting = true;
    } else if (deleting && current === '') {
      deleting = false;
      wordIdx  = (wordIdx + 1) % words.length;
      charIdx  = 0;
      pauseMs  = 400;
    } else {
      charIdx += deleting ? -1 : 1;
    }

    const speed = deleting ? 55 : 90;
    setTimeout(type, pauseMs || speed);
    pauseMs = 0;
  }

  type();
})();

/* ── Scroll-reveal ───────────────────────────────────── */
(function initReveal() {
  const targets = document.querySelectorAll(
    '.glass-card, .section-eyebrow, .section-title, .timeline-item, .cert-card'
  );

  targets.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // slight stagger for sibling cards
        const delay = (entry.target.closest('.skills-grid, .projects-grid, .certs-grid, .github-stats-grid'))
          ? Array.from(entry.target.parentElement.children).indexOf(entry.target) * 80
          : 0;
        setTimeout(() => entry.target.classList.add('visible'), delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  targets.forEach(el => observer.observe(el));
})();

/* ── Counter animation (GitHub stats) ───────────────── */
(function initCounters() {
  const cards = document.querySelectorAll('.github-stat-card .stat-value');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);

      const el     = entry.target;
      const target = parseInt(el.dataset.target, 10);
      const suffix = el.dataset.suffix || (target === 100 ? '%' : '+');
      const dur    = 1800;
      const step   = 16;
      const steps  = dur / step;
      let   count  = 0;

      const timer = setInterval(() => {
        count++;
        const val = Math.round(easeOut(count / steps) * target);
        el.textContent = val + (count >= steps ? suffix : '');
        if (count >= steps) { el.textContent = target + suffix; clearInterval(timer); }
      }, step);
    });
  }, { threshold: 0.5 });

  function easeOut(t) { return 1 - Math.pow(1 - t, 3); }

  cards.forEach(el => observer.observe(el));
})();

/* ── Language bar animation ──────────────────────────── */
(function initLangBar() {
  const segments = document.querySelectorAll('.lang-segment');
  const targets  = [];

  segments.forEach(seg => {
    targets.push(seg.style.width);
    seg.style.width = '0';
  });

  const observer = new IntersectionObserver((entries) => {
    if (!entries[0].isIntersecting) return;
    observer.disconnect();
    segments.forEach((seg, i) => {
      setTimeout(() => { seg.style.width = targets[i]; }, i * 120);
    });
  }, { threshold: 0.4 });

  const track = document.querySelector('.lang-bar-track');
  if (track) observer.observe(track);
})();

/* ── Smooth anchor scroll ────────────────────────────── */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const id = link.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
})();

/* ── Contact form ────────────────────────────────────── */
function handleFormSubmit(e) {
  e.preventDefault();
  const btn     = e.target.querySelector('.form-submit');
  const success = document.getElementById('formSuccess');

  btn.textContent = 'Sending...';
  btn.disabled    = true;

  // Simulate async send (replace with real endpoint)
  setTimeout(() => {
    btn.textContent = 'Sent ✓';
    success.classList.add('visible');
    e.target.reset();

    setTimeout(() => {
      btn.textContent = 'Send Message';
      btn.disabled    = false;
      success.classList.remove('visible');

      // Re-add send icon
      const icon = document.createElementNS('http://www.w3.org/2000/svg','svg');
      icon.setAttribute('width','16'); icon.setAttribute('height','16');
      icon.setAttribute('viewBox','0 0 24 24');
      icon.setAttribute('fill','none');
      icon.setAttribute('stroke','currentColor');
      icon.setAttribute('stroke-width','2');
      icon.innerHTML = '<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>';
      btn.appendChild(icon);
    }, 4000);
  }, 1200);
}

/* ── Resume download ─────────────────────────────────── */
function downloadResume() {
  // Replace 'ShivShankar_Yadav_Resume.pdf' with your actual resume file path
  const link = document.createElement('a');
  link.href     = 'ShivShankar_Yadav_Resume.pdf';
  link.download = 'ShivShankar_Yadav_Resume.pdf';
  link.click();
}

/* ── Skill card tilt effect ──────────────────────────── */
(function initTilt() {
  const cards = document.querySelectorAll('.skill-category, .project-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width  - 0.5) * 8;
      const y = ((e.clientY - rect.top)  / rect.height - 0.5) * 8;
      card.style.transform = `translateY(-4px) rotateX(${-y}deg) rotateY(${x}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();

/* ── Active nav highlight on load ───────────────────── */
window.addEventListener('load', () => {
  document.body.style.visibility = 'visible';
});
