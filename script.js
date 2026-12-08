// Mobile menu
const nav = document.getElementById('nav');
const menuBtn = document.getElementById('menu-btn');

function setMenu(open) {
  nav.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open);
}

menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));

// Light / dark theme
const themeBtn = document.getElementById('theme-btn');

themeBtn.addEventListener('click', () => {
  const isLight = document.documentElement.classList.toggle('light');
  themeBtn.textContent = isLight ? 'Dark mode' : 'Light mode';
});

// Counter
const countEl = document.getElementById('count');
let count = 0;

function setCount(value) {
  count = value;
  countEl.textContent = count;
}

document.getElementById('increase').addEventListener('click', () => setCount(count + 1));
document.getElementById('decrease').addEventListener('click', () => setCount(count - 1));
document.getElementById('reset').addEventListener('click', () => setCount(0));

// Contact form (demo only, nothing is sent)
const form = document.getElementById('contact-form');

form.addEventListener('submit', event => {
  event.preventDefault();
  const name = form.elements.name.value.trim();
  document.getElementById('form-status').textContent =
    `Thanks, ${name}! This is a demo, so nothing was actually sent.`;
  form.reset();
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();
