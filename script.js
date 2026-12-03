// ── Custom cursor ─────────────────────────────
const cursorGlow = document.getElementById('cursor-glow');
const cursorDot  = document.getElementById('cursor-dot');

if (window.matchMedia('(pointer: fine)').matches && cursorDot && cursorGlow) {
  let mouseX = -999, mouseY = -999;
  let glowX  = -999, glowY  = -999;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorDot.style.left = mouseX + 'px';
    cursorDot.style.top  = mouseY + 'px';
  });
  document.addEventListener('mouseleave', () => {
    cursorDot.style.opacity  = '0';
    cursorGlow.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    cursorDot.style.opacity  = '1';
    cursorGlow.style.opacity = '1';
  });

  (function animateCursor() {
    glowX += (mouseX - glowX) * 0.10;
    glowY += (mouseY - glowY) * 0.10;
    cursorGlow.style.left = glowX + 'px';
    cursorGlow.style.top  = glowY + 'px';
    requestAnimationFrame(animateCursor);
  })();

  const hoverSel = 'a, button, .project-card, .certifications-card, .skill-category, .stat-box, .timeline-content, .stack-item';
  document.querySelectorAll(hoverSel).forEach(el => {
    el.addEventListener('mouseenter', () => cursorDot.classList.add('hovered'));
    el.addEventListener('mouseleave', () => cursorDot.classList.remove('hovered'));
  });
} else {
  // Touch device — hide cursor elements entirely
  if (cursorDot)  cursorDot.style.display  = 'none';
  if (cursorGlow) cursorGlow.style.display = 'none';
}

// ── Dark / Light theme toggle ─────────────────
const html        = document.documentElement;
const themeToggle = document.getElementById('themeToggle');

// Persist preference
const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
html.setAttribute('data-theme', savedTheme);

themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next    = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('portfolio-theme', next);
});

// ── Navbar scroll effect ──────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// ── Hamburger menu ────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.querySelector('.nav-links');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ── Typewriter effect ─────────────────────────
const roles   = ['Web Developer', 'UI/UX Designer', 'Programmer'];
const twEl    = document.getElementById('typewriter');
let   roleIdx = 0, charIdx = 0, deleting = false;

function typeLoop() {
  const current = roles[roleIdx];
  if (!deleting) {
    twEl.textContent = current.slice(0, ++charIdx);
    if (charIdx === current.length) {
      deleting = true;
      setTimeout(typeLoop, 1800);
      return;
    }
    setTimeout(typeLoop, 80);
  } else {
    twEl.textContent = current.slice(0, --charIdx);
    if (charIdx === 0) {
      deleting = false;
      roleIdx  = (roleIdx + 1) % roles.length;
    }
    setTimeout(typeLoop, deleting ? 45 : 120);
  }
}
typeLoop();

// ── Stack filter buttons ───────────────────────
const categoryMap = {
  stackAll:      null,
  stackFrontend: ['HTML5', 'CSS3', 'Bootstrap', 'JavaScript', 'React', 'JQuery', 'Tailwind', 'TypeScript'],
  stackBackend:  ['Node.js', 'Express', 'Java', 'JavaScript', 'TypeScript', 'Python'],
  stackMobile:   ['AndroidStudio', 'Kotlin', 'Compose'],
  stackDatabase: ['MySQL', 'MongoDB', 'PostgreSQL'],
  stackTools:    ['Netbeans', 'VSCode', 'Figma', 'Github', 'Wordpress', 'Netlify', 'AmazonWebServices', 'Postman', 'Supabase', 'Git', 'Vercel', 'Firebase', 'Docker'],
};

const filterBtns = document.querySelectorAll('.stack-filter button');
const stackItems = document.querySelectorAll('.stack-item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const category = [...btn.classList].find(c => categoryMap.hasOwnProperty(c));
    const allowed  = categoryMap[category];

    stackItems.forEach(item => {
      const show = !allowed || allowed.includes(item.dataset.name);
      item.style.opacity       = show ? '1'       : '0.15';
      item.style.transform     = show ? 'scale(1)' : 'scale(0.88)';
      item.style.pointerEvents = show ? 'auto'    : 'none';
    });
  });
});

// ── Scroll reveal ──────────────────────────────
function assignRevealClasses() {
  document.querySelectorAll('.section-title').forEach(el => {
    el.classList.add('reveal-up');
  });
  document.querySelectorAll('.stat-box').forEach((el, i) => {
    el.classList.add('reveal-scale');
    el.classList.add(`delay-${(i % 6) + 1}`);
  });
  document.querySelectorAll('.about-text p').forEach((el, i) => {
    el.classList.add('reveal-up');
    el.classList.add(`delay-${(i % 6) + 1}`);
  });
  document.querySelectorAll('.certifications-card').forEach((el, i) => {
    el.classList.add('reveal-up');
    el.classList.add(`delay-${(i % 6) + 1}`);
  });
  document.querySelectorAll('.contact-item').forEach((el, i) => {
    el.classList.add('reveal-left');
    el.classList.add(`delay-${(i % 6) + 1}`);
  });
  const contactForm = document.querySelector('.contact-form');
  if (contactForm) contactForm.classList.add('reveal-up');
  document.querySelectorAll('.skill-category').forEach((el, i) => {
    el.classList.add('reveal-up');
    el.classList.add(`delay-${(i % 6) + 1}`);
  });
}
assignRevealClasses();

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal-up, .reveal-left, .reveal-scale').forEach(el => {
  revealObserver.observe(el);
});

// ── Timeline stagger ──────────────────────────
const timelineItems = document.querySelectorAll('.timeline-item');
const observeTL = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      entry.target.style.transitionDelay = `${i * 0.12}s`;
      entry.target.style.opacity         = '1';
      entry.target.style.transform       = 'translateX(0)';
      observeTL.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

timelineItems.forEach(item => {
  item.style.opacity    = '0';
  item.style.transform  = 'translateX(-20px)';
  item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observeTL.observe(item);
});

// ── Stack items stagger on enter ──────────────
const observeStack = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) {
    stackItems.forEach((item, i) => {
      item.style.transitionDelay = `${i * 0.05}s`;
      item.style.opacity         = '1';
      item.style.transform       = 'scale(1)';
    });
    observeStack.disconnect();
  }
}, { threshold: 0.1 });

stackItems.forEach(item => {
  item.style.opacity    = '0';
  item.style.transform  = 'scale(0.88)';
  item.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
});
const stackGrid = document.querySelector('.stack-grid');
if (stackGrid) observeStack.observe(stackGrid);

// ── Contact form / EmailJS ────────────────────
const EMAILJS_PUBLIC_KEY  = '7YlXc7p91ewwHqbng';
const EMAILJS_SERVICE_ID  = 'service_mgppn6f';
const EMAILJS_TEMPLATE_ID = 'template_duiw0h4';

const form      = document.getElementById('contactForm');
const formNote  = document.getElementById('formNote');
const submitBtn = form ? form.querySelector('button[type="submit"]') : null;

if (form) {
  form.addEventListener('submit', async e => {
    e.preventDefault();

    const name  = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const msg   = document.getElementById('message').value.trim();

    if (!name || !email || !msg) {
      formNote.textContent = '⚠ Please fill in all fields.';
      formNote.style.color = '#e05252';
      return;
    }

    const keysConfigured =
      EMAILJS_PUBLIC_KEY  !== 'YOUR_PUBLIC_KEY' &&
      EMAILJS_SERVICE_ID  !== 'YOUR_SERVICE_ID' &&
      EMAILJS_TEMPLATE_ID !== 'YOUR_TEMPLATE_ID';

    if (!keysConfigured) {
      const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
      const body    = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${msg}`);
      window.location.href = `mailto:jericocrisostomo29@gmail.com?subject=${subject}&body=${body}`;
      formNote.textContent = '✓ Opening your mail app…';
      formNote.style.color = 'var(--accent)';
      form.reset();
      setTimeout(() => { formNote.textContent = ''; }, 5000);
      return;
    }

    if (typeof emailjs === 'undefined') {
      formNote.textContent = '⚠ Email service not loaded. Please try again.';
      formNote.style.color = '#e05252';
      return;
    }

    submitBtn.textContent = 'Sending…';
    submitBtn.classList.add('sending');
    formNote.textContent = '';

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        { from_name: name, from_email: email, message: msg, reply_to: email }
      );
      formNote.textContent = '✓ Message sent! I\'ll get back to you soon.';
      formNote.style.color = 'var(--accent)';
      form.reset();
    } catch (err) {
      formNote.textContent = '⚠ Something went wrong. Please email me directly.';
      formNote.style.color = '#e05252';
      console.error('EmailJS error:', err);
    } finally {
      submitBtn.textContent = 'Send Message';
      submitBtn.classList.remove('sending');
      setTimeout(() => { formNote.textContent = ''; }, 6000);
    }
  });
}

// ── Active nav link on scroll ─────────────────
const sections   = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

const highlightNav = () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 80) current = sec.id;
  });
  navAnchors.forEach(a => {
    a.style.color = a.getAttribute('href') === `#${current}`
      ? 'var(--accent)'
      : '';
  });
};
window.addEventListener('scroll', highlightNav);

// ── Footer year ───────────────────────────────
const yearEl = document.getElementById('footer-year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ── Lightbox modal ────────────────────────────
const lbModal  = document.getElementById('lightbox-modal');
const lbImg    = document.getElementById('lightbox-img');
const lbClose  = document.querySelector('.lightbox-close');

document.querySelectorAll('.view-cert-btn').forEach(btn => {
  btn.addEventListener('click', e => {
    e.preventDefault();
    lbImg.src = btn.dataset.img;
    lbModal.style.display = 'flex';
  });
});

lbClose.onclick = () => { lbModal.style.display = 'none'; };
lbModal.onclick = e => { if (e.target === lbModal) lbModal.style.display = 'none'; };

// ── Demo modal ────────────────────────────────
function openDemo(videoPath, posterPath = '') {
  const modal  = document.getElementById('demoModal');
  const video  = document.getElementById('demoVideo');
  const source = document.getElementById('videoSource');
  video.poster = posterPath || '';
  source.src = videoPath;
  video.load();
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeDemo() {
  const modal = document.getElementById('demoModal');
  const video = document.getElementById('demoVideo');
  video.pause();
  video.currentTime = 0;
  video.poster = '';
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

window.addEventListener('click', function(e) {
  const modal = document.getElementById('demoModal');
  if (e.target === modal) closeDemo();
});

// ── CV Dropdown ───────────────────────────────
const cvDropdown = document.getElementById('cvDropdown');
const cvTrigger  = document.getElementById('cvTrigger');

if (cvTrigger && cvDropdown) {
  cvTrigger.addEventListener('click', e => {
    e.stopPropagation();
    cvDropdown.classList.toggle('open');
  });

  // Close when clicking outside
  document.addEventListener('click', e => {
    if (!cvDropdown.contains(e.target)) {
      cvDropdown.classList.remove('open');
    }
  });

  // Close when pressing Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') cvDropdown.classList.remove('open');
  });
}

// ── CV Preview Modal ──────────────────────────
function openCVModal() {
  const modal  = document.getElementById('cvModal');
  const obj    = document.getElementById('cvObject');
  const frame  = document.getElementById('cvFrame');
  const pdfSrc = 'assets/Jerico_Crisostomo_Resume.pdf#toolbar=1&view=FitH';
  obj.data  = pdfSrc;
  frame.src = pdfSrc;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
  document.getElementById('cvDropdown').classList.remove('open');
}

function closeCVModal() {
  const modal = document.getElementById('cvModal');
  const obj   = document.getElementById('cvObject');
  const frame = document.getElementById('cvFrame');
  modal.classList.remove('open');
  obj.data  = '';
  frame.src = '';
  document.body.style.overflow = '';
}

window.addEventListener('click', e => {
  const cvModal = document.getElementById('cvModal');
  if (e.target === cvModal) closeCVModal();
});

// ── Horizontal project slider (scroll-driven) + tracker ──
(function () {
  const section = document.getElementById('projects');
  const inner   = section && section.querySelector('.section-inner');
  const list    = section && section.querySelector('.projects-list');
  const label   = section && section.querySelector('.section-label');
  const cards   = list ? [...list.querySelectorAll('.project-card')] : [];
  if (cards.length < 2) return;

  const STICKY_TOP = 60;   // must match top: 60px on .section-inner
  const GAP        = '1.5rem'; // must match .projects-list gap
  const n = cards.length;
  const small = window.matchMedia('(max-width: 600px)').matches;

  // ── Tracker (segmented progress bar with labels) ──
  const tracker = document.createElement('div');
  tracker.style.cssText = 'display:flex;gap:0.8rem;margin-top:1.8rem;';

  const segs = cards.map((card, i) => {
    const title = card.querySelector('.project-title').textContent;
    const num   = String(i + 1).padStart(2, '0');

    const b = document.createElement('button');
    b.type = 'button';
    b.title = title;
    b.style.cssText = 'flex:1;min-width:0;background:none;border:0;padding:0.5rem 0 0;text-align:left;';

    const bar  = document.createElement('span');
    bar.style.cssText = 'display:block;height:3px;background:var(--border);border-radius:2px;overflow:hidden;';
    const fill = document.createElement('span');
    fill.style.cssText = 'display:block;height:100%;width:0;background:var(--accent);transition:width 0.4s ease;';
    bar.appendChild(fill);

    const text = document.createElement('span');
    text.className = 'project-number';   // reuses existing mono label style
    text.textContent = small ? num : `${num} · ${title}`;
    text.style.cssText = 'display:block;margin-top:0.55rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;transition:color 0.3s ease;';

    b.append(bar, text);
    b.addEventListener('click', () => jumpTo(i));
    tracker.appendChild(b);
    return { fill, text };
  });
  inner.appendChild(tracker);

  // ── Geometry ──
  let natural = 0, total = 0;
  function measure() {
    const cs = getComputedStyle(section);
    const padT = parseFloat(cs.paddingTop);
    const padB = parseFloat(cs.paddingBottom);
    const labelBlock = label.offsetHeight + parseFloat(getComputedStyle(label).marginBottom);
    natural = padT + labelBlock;
    total   = (n - 1) * window.innerHeight * 0.8;
    section.style.height = (padT + padB + labelBlock + inner.offsetHeight + total) + 'px';
  }

  function update() {
    const top = section.getBoundingClientRect().top;
    const p = Math.min(Math.max((STICKY_TOP - top - natural) / total, 0), 1);
    const k = p * (n - 1);
    const active = Math.round(k);

    cards.forEach((c, i) => {
      const d = Math.min(Math.abs(i - k), 1);          // 0 = focused, 1 = away
      c.style.transform = `translateX(calc(${-k} * (100% + ${GAP}))) scale(${1 - d * 0.05})`;
      c.style.opacity = String(1 - d * 0.65);
      c.style.pointerEvents = i === active ? '' : 'none';
    });

    segs.forEach((s, i) => {
      s.fill.style.width = i <= active ? '100%' : '0';
      s.text.style.color = i === active ? 'var(--accent)' : 'var(--text-faint)';
    });
  }

  function jumpTo(i) {
    const top = section.getBoundingClientRect().top;
    const targetTop = STICKY_TOP - natural - (i / (n - 1)) * total;
    window.scrollTo({ top: window.scrollY + top - targetTop, behavior: 'smooth' });
  }

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => { update(); ticking = false; });
      ticking = true;
    }
  }, { passive: true });
  window.addEventListener('resize', () => { measure(); update(); });
  window.addEventListener('load', () => { measure(); update(); });

  measure();
  update();
})();