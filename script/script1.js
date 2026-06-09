const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });
revealEls.forEach(el => revealObserver.observe(el));

// Mobile menu
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
hamburger.addEventListener('click', () => mobileMenu.classList.toggle('open'));
function closeMobileMenu() { mobileMenu.classList.remove('open'); }

// Nav background on scroll
const navbar = document.getElementById('navbar');
function updateNavBg() {
  navbar.style.background = window.scrollY > 40
    ? 'rgba(19,19,22,0.97)'
    : 'rgba(23,23,27,0.85)';
}
window.addEventListener('scroll', updateNavBg, { passive: true });

// Active nav link via IntersectionObserver
// Watch each section; whichever is most visible wins
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

function setActive(id) {
  navAnchors.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + id);
  });
}

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      setActive(entry.target.id);
    }
  });
}, {
  // Fire when section crosses the middle of the viewport
  rootMargin: '-40% 0px -55% 0px',
  threshold: 0
});

sections.forEach(sec => sectionObserver.observe(sec));

// Back-to-top FAB
const fab = document.getElementById('back-to-top');
window.addEventListener('scroll', () => {
  fab.classList.toggle('fab-visible', window.scrollY > 400);
}, { passive: true });
fab.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));