document.addEventListener('DOMContentLoaded', function () {
  const toggle = document.getElementById('themeToggle');
  const back = document.getElementById('backToTop');
  const root = document.documentElement;

  // Initialize theme from localStorage
  const saved = localStorage.getItem('theme');
  if (saved === 'dark') {
    root.setAttribute('data-theme', 'dark');
    if (toggle) toggle.textContent = '☀️';
  }

  if (toggle) {
    toggle.addEventListener('click', function () {
      const isDark = root.getAttribute('data-theme') === 'dark';
      if (isDark) {
        root.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
        toggle.textContent = '🌙';
      } else {
        root.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        toggle.textContent = '☀️';
      }
    });
  }

  // Back to top behavior
  function handleScroll() {
    if (!back) return;
    if (window.scrollY > 300) {
      back.style.display = 'block';
    } else {
      back.style.display = 'none';
    }
  }

  window.addEventListener('scroll', handleScroll);
  handleScroll();

  if (back) {
    back.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Smooth internal link scrolling
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      const href = a.getAttribute('href');
      if (href === '#') return;
      const el = document.querySelector(href);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
});