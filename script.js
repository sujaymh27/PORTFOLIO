/* ============================================
   PORTFOLIO — script.js
   ============================================ */

/* ========== THEME TOGGLE ========== */
const themeToggle = document.getElementById('theme-toggle');
const rootEl = document.documentElement;

function applyTheme(theme) {
  rootEl.setAttribute('data-theme', theme);
  if (themeToggle) {
    const isLight = theme === 'light';
    themeToggle.innerHTML = isLight
      ? '<i class="fas fa-moon" aria-hidden="true"></i>'
      : '<i class="fas fa-sun" aria-hidden="true"></i>';
    themeToggle.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
    themeToggle.setAttribute('title', isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode');
  }
}

const savedTheme = localStorage.getItem('portfolio-theme');
applyTheme(savedTheme === 'light' ? 'light' : 'dark');

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const nextTheme = rootEl.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    applyTheme(nextTheme);
    localStorage.setItem('portfolio-theme', nextTheme);
  });
}

/* ========== CURSOR ========== */
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursor-follower');
let mouseX = 0, mouseY = 0, followerX = 0, followerY = 0;

if (cursor && follower) {
  document.addEventListener('mousemove', e => {
    mouseX = e.clientX; mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
  });

  // Smooth follower
  (function animateFollower() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    follower.style.left = followerX + 'px';
    follower.style.top  = followerY + 'px';
    requestAnimationFrame(animateFollower);
  })();

  // Expand on interactive elements
  document.querySelectorAll('a, button, .skill-chip, .project-card, .social-btn').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform = 'translate(-50%,-50%) scale(2)';
      follower.style.width = '48px'; follower.style.height = '48px';
      follower.style.opacity = '0.3';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform = 'translate(-50%,-50%) scale(1)';
      follower.style.width = '32px'; follower.style.height = '32px';
      follower.style.opacity = '0.5';
    });
  });
}

/* ========== NAVBAR ========== */
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
  highlightNav();
});

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
});

// Close mobile nav on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
  });
});

/* ========== ACTIVE NAV HIGHLIGHT ========== */
const sections = document.querySelectorAll('section[id]');
function highlightNav() {
  const scrollY = window.scrollY + 120;
  sections.forEach(section => {
    const top = section.offsetTop;
    const h   = section.offsetHeight;
    const id  = section.getAttribute('id');
    const link = document.querySelector(`.nav-link[data-section="${id}"]`);
    if (link) {
      link.classList.toggle('active', scrollY >= top && scrollY < top + h);
    }
  });
}
highlightNav();

/* ========== TYPED TEXT ========== */
const roles = [
  'Student Developer',
  'Frontend Enthusiast',
  'Problem Solver',
  'Tech Learner',
];
let roleIndex = 0, charIndex = 0, isDeleting = false;
const typedEl = document.getElementById('typed-text');

function type() {
  if (!typedEl) return;
  const current = roles[roleIndex];
  if (isDeleting) {
    typedEl.textContent = current.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typedEl.textContent = current.substring(0, charIndex + 1);
    charIndex++;
  }

  let delay = isDeleting ? 50 : 90;

  if (!isDeleting && charIndex === current.length) {
    delay = 2000;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 400;
  }
  setTimeout(type, delay);
}
setTimeout(type, 800);

/* ========== REVEAL ON SCROLL ========== */
const revealEls = document.querySelectorAll('.reveal, .reveal-right');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = entry.target.dataset.delay || 0;
      setTimeout(() => entry.target.classList.add('visible'), parseInt(delay));
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => revealObserver.observe(el));

/* ========== COUNTER ANIMATION ========== */
const counters = document.querySelectorAll('.stat-num');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const duration = 1500;
  const step = target / (duration / 16);
  let current = 0;
  const update = () => {
    current = Math.min(current + step, target);
    el.textContent = Math.floor(current);
    if (current < target) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}
counters.forEach(c => counterObserver.observe(c));

/* ========== SKILL BAR ANIMATION ========== */
const bars = document.querySelectorAll('.bar-fill');
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const width = entry.target.dataset.width;
      setTimeout(() => { entry.target.style.width = width + '%'; }, 200);
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });
bars.forEach(b => barObserver.observe(b));

/* ========== CONTACT FORM ========== */
const form = document.getElementById('contact-form');
const note = document.getElementById('form-note');

form && form.addEventListener('submit', e => {
  e.preventDefault();
  const name    = form.querySelector('#name').value.trim();
  const email   = form.querySelector('#email').value.trim();
  const message = form.querySelector('#message').value.trim();

  if (!name || !email || !message) {
    note.textContent = 'Please fill in all fields.';
    note.style.color = '#8052ff';
    return;
  }

  // Simulate send
  const btn = form.querySelector('button[type="submit"]');
  btn.textContent = 'Sending...';
  btn.disabled = true;

  setTimeout(() => {
    btn.innerHTML = '✓ Message Sent!';
    btn.style.background = '#22c55e';
    note.textContent = 'Thanks! I\'ll get back to you soon 🙌';
    note.style.color = '#22c55e';
    form.reset();
    setTimeout(() => {
      btn.innerHTML = 'Send Message <i class="fas fa-paper-plane"></i>';
      btn.style.background = '';
      btn.disabled = false;
      note.textContent = '';
    }, 4000);
  }, 1400);
});

/* ========== SMOOTH SCROLL for anchor links ========== */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
    }
  });
});

/* ========== TRIANGLE CONSTELLATIONS ========== */
function setupTriangleConstellation(canvas, options = {}) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const colors = ['#8052ff', '#ffb829', '#15846e', '#9b5cff', '#2da8ff', '#ff5ca8'];
  const particles = [];
  let width = 0;
  let height = 0;
  let dpr = 1;
  let rafId = 0;

  function brainPoint() {
    const side = Math.random() < 0.5 ? -1 : 1;
    const lobe = Math.random();
    const angle = Math.random() * Math.PI * 2;
    const radius = Math.sqrt(Math.random());
    const cx = width * (side < 0 ? 0.43 : 0.57);
    const cy = height * (lobe < 0.45 ? 0.43 : 0.56);
    const rx = width * (lobe < 0.45 ? 0.26 : 0.21);
    const ry = height * (lobe < 0.45 ? 0.28 : 0.22);
    return {
      x: cx + Math.cos(angle) * rx * radius,
      y: cy + Math.sin(angle) * ry * radius
    };
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    width = Math.max(1, rect.width || window.innerWidth);
    height = Math.max(1, rect.height || window.innerHeight);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    particles.length = 0;

    const count = options.ambient
      ? Math.min(180, Math.floor((width * height) / 10000))
      : Math.min(850, Math.floor((width * height) / 420));

    for (let i = 0; i < count; i++) {
      const point = options.ambient
        ? { x: Math.random() * width, y: Math.random() * height }
        : brainPoint();
      particles.push({
        x: point.x,
        y: point.y,
        baseX: point.x,
        baseY: point.y,
        size: Math.random() * (options.ambient ? 2.2 : 3.4) + 1.2,
        drift: Math.random() * 0.8 + 0.25,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.02,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: options.ambient ? Math.random() * 0.28 + 0.08 : Math.random() * 0.5 + 0.32
      });
    }
  }

  function drawTriangle(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.angle);
    ctx.globalAlpha = p.alpha;
    ctx.strokeStyle = p.color;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, -p.size);
    ctx.lineTo(p.size * 0.9, p.size * 0.7);
    ctx.lineTo(-p.size * 0.9, p.size * 0.7);
    ctx.closePath();
    ctx.stroke();
    ctx.restore();
  }

  function animate(time) {
    ctx.clearRect(0, 0, width, height);
    particles.forEach((p, index) => {
      const wave = time * 0.001 * p.drift + index;
      p.x = p.baseX + Math.cos(wave) * (options.ambient ? 8 : 5);
      p.y = p.baseY + Math.sin(wave * 0.86) * (options.ambient ? 10 : 6);
      p.angle += p.spin;
      drawTriangle(p);
    });
    rafId = requestAnimationFrame(animate);
  }

  resize();
  animate(0);
  window.addEventListener('resize', resize);
  return () => cancelAnimationFrame(rafId);
}

setupTriangleConstellation(document.getElementById('brain-constellation'));
setupTriangleConstellation(document.getElementById('particle-field'), { ambient: true });

/* ========== SKILL CHIP HOVER RIPPLE ========== */
document.querySelectorAll('.skill-chip').forEach(chip => {
  chip.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    ripple.style.cssText = `
      position:absolute; border-radius:50%;
      width:60px; height:60px; background:rgba(128,82,255,0.25);
      transform:translate(-50%,-50%) scale(0);
      animation:rippleAnim 0.5s ease-out forwards;
      pointer-events:none;
      left:${e.offsetX}px; top:${e.offsetY}px;
    `;
    this.style.position = 'relative'; this.style.overflow = 'hidden';
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 500);
  });
});

// Inject ripple keyframe
const style = document.createElement('style');
style.textContent = '@keyframes rippleAnim{to{transform:translate(-50%,-50%) scale(3);opacity:0}}';
document.head.appendChild(style);

/* ========== PROJECTS SEE MORE TOGGLE ========== */
const projectsGrid = document.querySelector('.projects-grid');
const projectsMoreBtn = document.getElementById('projects-more-btn');

if (projectsGrid && projectsMoreBtn) {
  projectsMoreBtn.addEventListener('click', () => {
    const isExpanded = projectsGrid.classList.toggle('expanded');
    projectsMoreBtn.setAttribute('aria-expanded', String(isExpanded));
    projectsMoreBtn.innerHTML = isExpanded
      ? 'Show Less <i class="fas fa-chevron-up"></i>'
      : 'See More <i class="fas fa-chevron-down"></i>';

    if (isExpanded) {
      projectsGrid.querySelectorAll('.project-extra').forEach(card => {
        card.classList.add('visible');
      });
    }
  });
}

/* ========== PAGE LOAD ANIMATION ========== */
window.addEventListener('load', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.5s ease';
  requestAnimationFrame(() => { document.body.style.opacity = '1'; });

  // Trigger hero reveals immediately
  document.querySelectorAll('.hero .reveal, .hero .reveal-right').forEach((el, i) => {
    setTimeout(() => el.classList.add('visible'), 200 + i * 150);
  });
});
