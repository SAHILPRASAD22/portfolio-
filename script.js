// Theme toggle (dark/light)
const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click', () => {
  document.documentElement.classList.toggle('light');
  if(document.documentElement.classList.contains('light')){
    document.documentElement.style.setProperty('--bg','#f7fbff');
    document.documentElement.style.setProperty('--card','#ffffff');
    document.documentElement.style.setProperty('--accent','#0b6bff');
    document.documentElement.style.setProperty('--muted','#4b5563');
    document.documentElement.style.setProperty('--text','#0f1720');
    themeToggle.textContent = '🌙';
  } else {
    document.documentElement.style.setProperty('--bg','#0f111a');
    document.documentElement.style.setProperty('--card','#141623');
    document.documentElement.style.setProperty('--accent','#00e0ff');
    document.documentElement.style.setProperty('--muted','#bfc6cc');
    document.documentElement.style.setProperty('--text','#e6eef3');
    themeToggle.textContent = '🌗';
  }
});

// Mobile menu toggle
const menuToggle = document.getElementById('menu-toggle');
const nav = document.getElementById('nav');
menuToggle.addEventListener('click', () => {
  nav.classList.toggle('show');
});

// Simple typing effect
const typingEl = document.querySelector('.typing');
const phrases = ['AWS Cloud Engineer', 'DevOps Enthusiast', 'B.Tech CSE Student'];
let pIndex = 0, lIndex = 0, typing = true;
function type() {
  let current = phrases[pIndex];
  if (typing) {
    typingEl.textContent = current.slice(0, lIndex++);
    if (lIndex > current.length) { typing = false; setTimeout(type, 700); return; }
  } else {
    typingEl.textContent = current.slice(0, lIndex--);
    if (lIndex === 0) { typing = true; pIndex = (pIndex+1)%phrases.length; }
  }
  setTimeout(type, typing ? 120 : 60);
}
type();

// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    if(this.getAttribute('href') === '#') return;
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if(target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if(nav.classList.contains('show')) nav.classList.remove('show');
  });
});

// Contact form submit (EmailJS placeholder)
const form = document.getElementById('contact-form');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('This form is ready for EmailJS or Formspree integration. Configure the service key and uncomment network call in script.');
  form.reset();
});
