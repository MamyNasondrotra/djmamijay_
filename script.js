/* ============================================
   DJ MAMI-JAY — script.js
   ============================================ */

// ── Custom Cursor
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursor.style.transform = `translate(${mx}px, ${my}px) translate(-50%,-50%)`;
});

function animateRing() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%,-50%)`;
  requestAnimationFrame(animateRing);
}
animateRing();

document.querySelectorAll('a, button, .mix-card, .gallery-item, .stat').forEach(el => {
  el.addEventListener('mouseenter', () => {
    ring.style.width = '56px';
    ring.style.height = '56px';
    ring.style.opacity = '1';
    ring.style.borderColor = 'rgba(255,32,32,0.9)';
  });
  el.addEventListener('mouseleave', () => {
    ring.style.width = '36px';
    ring.style.height = '36px';
    ring.style.opacity = '0.6';
    ring.style.borderColor = 'rgba(255,32,32,1)';
  });
});

// ── Scroll Reveal
const reveals = document.querySelectorAll('.reveal');
const obs = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
    }
  });
}, { threshold: 0.1 });
reveals.forEach(el => obs.observe(el));

// ── Nav active link on scroll
const sections = document.querySelectorAll('section, header, .gallery-section, .videos-section');
const navLinks = document.querySelectorAll('nav a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 200) current = s.id;
  });
  navLinks.forEach(a => {
    a.style.color = a.getAttribute('href') === `#${current}` ? 'var(--red)' : '';
  });

  // Nav blur on scroll
  const nav = document.querySelector('nav');
  nav.style.backdropFilter = window.scrollY > 50 ? 'blur(12px)' : 'none';
});

// ── Contact form
function handleSubmit(e) {
  e.preventDefault();
  const fb = document.getElementById('form-feedback');
  fb.style.display = 'block';
  fb.textContent = '✓ Message envoyé ! Je vous contacterai bientôt.';
  fb.style.color = '#4caf50';
  e.target.reset();
  setTimeout(() => { fb.style.display = 'none'; }, 5000);
}
