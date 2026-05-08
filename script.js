// Minimal JS: toggles mobile nav, theme toggle, small form demo
document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menu-toggle');
  const navList = document.getElementById('nav-list');
  menuToggle.addEventListener('click', () => {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!expanded));
    if (navList.hasAttribute('hidden')) { navList.removeAttribute('hidden'); }
    else { navList.setAttribute('hidden', ''); }
  });

  // Theme toggle (light/dark)
  const themeToggle = document.getElementById('theme-toggle');
  themeToggle && themeToggle.addEventListener('click', () => {
    const pressed = themeToggle.getAttribute('aria-pressed') === 'true';
    themeToggle.setAttribute('aria-pressed', String(!pressed));
    if (!pressed) {
      document.documentElement.style.setProperty('--bg', '#f7fbff');
      document.documentElement.style.setProperty('--text', '#042237');
      document.documentElement.style.setProperty('--card', '#ffffff');
      document.documentElement.style.setProperty('--muted', '#3b5a73');
      themeToggle.textContent = 'Light';
      document.body.style.background = 'linear-gradient(180deg,#f7fbff,#eef6ff)';
    } else {
      document.documentElement.style.removeProperty('--bg');
      document.documentElement.style.removeProperty('--text');
      document.documentElement.style.removeProperty('--card');
      document.documentElement.style.removeProperty('--muted');
      themeToggle.textContent = 'Dark';
      document.body.style.background = '';
    }
  });

  // Year in footer
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Contact form: client-side validation and fake submit
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  if (form){
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        status.textContent = 'Please fill out required fields correctly.';
        status.style.color = '#f1b0b0';
        return;
      }
      const data = {
        name: form.name.value.trim(),
        email: form.email.value.trim(),
        message: form.message.value.trim()
      };
      status.textContent = 'Sending…';
      // Simulate network request
      setTimeout(() => {
        status.textContent = 'Thanks — your message was sent (demo).';
        status.style.color = '#8ef0d6';
        form.reset();
      }, 700);
    });
  }

  // Smooth scroll for in-page links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (ev) => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        ev.preventDefault();
        target.scrollIntoView({behavior:'smooth', block:'start'});
        target.focus({preventScroll:true});
      }
    });
  });
});
