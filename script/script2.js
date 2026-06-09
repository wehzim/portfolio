const dot  = document.getElementById('cursor-dot');
const ring = document.getElementById('cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;
document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
function animCursor() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  dot.style.left  = mx + 'px';
  dot.style.top   = my + 'px';
  ring.style.left = rx + 'px';
  ring.style.top  = ry + 'px';
  requestAnimationFrame(animCursor);
}
animCursor();
document.querySelectorAll('a,button,.t-tag,.proj-tag,.s-tag,.stack-pill').forEach(el => {
  el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
  el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
});

// ── Hero mouse-follow glow ───────────────────────────────
const heroEl  = document.getElementById('hero');
const heroGlow= document.getElementById('hero-glow');
heroEl.addEventListener('mousemove', e => {
  const r = heroEl.getBoundingClientRect();
  heroGlow.style.left = (e.clientX - r.left) + 'px';
  heroGlow.style.top  = (e.clientY - r.top)  + 'px';
});

// ── Scroll reveal ────────────────────────────────────────
const revealEls = document.querySelectorAll('.reveal');
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el    = e.target;
    const delay = parseFloat(el.style.transitionDelay || 0);
    setTimeout(() => {
      el.classList.add('visible');
      // stagger skill tags
      el.querySelectorAll('[data-stagger] .s-tag').forEach((tag, i) => {
        setTimeout(() => tag.classList.add('popped'), i * 50);
      });
    }, delay * 1000);
    revealObs.unobserve(el);
  });
}, { threshold: 0.1 });
revealEls.forEach(el => revealObs.observe(el));

// Also catch standalone stagger groups
document.querySelectorAll('[data-stagger]').forEach(group => {
  new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      [...e.target.querySelectorAll('.s-tag')].forEach((tag, i) => {
        setTimeout(() => tag.classList.add('popped'), i * 50);
      });
      e.target.closest('.reveal') || e.target.querySelectorAll('.s-tag');
    });
  }, { threshold: 0.2 }).observe(group);
});

// ── Active nav ───────────────────────────────────────────
const sections   = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
function setActive(id) {
  navAnchors.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + id));
}
new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); });
}, { rootMargin: '-40% 0px -55% 0px', threshold: 0 }).observe;
const secObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); });
}, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });
sections.forEach(s => secObs.observe(s));

// ── Nav bg ───────────────────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.style.background = window.scrollY > 40 ? 'rgba(10,10,15,0.97)' : 'rgba(10,10,15,0.8)';
}, { passive:true });

// ── Mobile menu ──────────────────────────────────────────
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
hamburger.addEventListener('click', () => mobileMenu.classList.toggle('open'));
function closeMobileMenu() { mobileMenu.classList.remove('open'); }

// ── FAB ──────────────────────────────────────────────────
const fab = document.getElementById('back-to-top');
let fabVisible = false;
window.addEventListener('scroll', () => {
  const should = window.scrollY > 400;
  if (should === fabVisible) return;
  fabVisible = should;
  fab.classList.toggle('fab-visible', should);
  fab.classList.toggle('fab-hide', !should);
}, { passive:true });
fab.addEventListener('click', () => window.scrollTo({ top:0, behavior:'smooth' }));

const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');
if (contactForm && formStatus) {
  contactForm.addEventListener('submit', event => {
    event.preventDefault();
    formStatus.textContent = 'Sending message...';
    const formData = new FormData(contactForm);

    fetch(contactForm.action, {
      method: 'POST',
      body: formData,
    })
      .then(async response => {
        const data = await response.json().catch(() => null);
        if (response.ok && data && (data.success || data.message === 'SUCCESS')) {
          formStatus.textContent = 'Message sent successfully. Thank you!';
          contactForm.reset();
        } else {
          throw new Error(data?.message || 'Submission failed');
        }
      })
      .catch(error => {
        formStatus.textContent = 'Unable to send message right now. Please try again later.';
        console.error('Web3Forms error:', error);
      });
  });
}
