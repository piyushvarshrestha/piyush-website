const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

const setMenuOpen = (open) => {
  nav.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
};

menuButton.addEventListener('click', (event) => {
  event.stopPropagation();
  setMenuOpen(!nav.classList.contains('open'));
});

nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenuOpen(false));
});

document.addEventListener('click', (event) => {
  if (nav.classList.contains('open') && !nav.contains(event.target) && !menuButton.contains(event.target)) {
    setMenuOpen(false);
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenuOpen(false);
    menuButton.focus();
  }
});

// Dynamic copyright year
const yearEl = document.querySelector('#year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Live local time in Nepal (Asia/Kathmandu)
const timeEl = document.querySelector('#nepal-time');
const updateNepalTime = () => {
  if (!timeEl) return;
  try {
    const formatted = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kathmandu',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    }).format(new Date());
    timeEl.textContent = `NPT · ${formatted}`;
  } catch {
    timeEl.textContent = 'NPT · NEPAL';
  }
};
updateNepalTime();
setInterval(updateNepalTime, 30000);

// Toast notification & copy-to-clipboard buttons
const toast = document.querySelector('.toast');
let toastTimeout;

const showToast = (message) => {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('show'), 2400);
};

document.querySelectorAll('[data-copy]').forEach((button) => {
  button.addEventListener('click', async () => {
    const value = button.dataset.copy;
    const label = button.dataset.label || 'Copied to clipboard';
    try {
      await navigator.clipboard.writeText(value);
      showToast(label);
    } catch {
      showToast(`Email: ${value}`);
    }
  });
});

// Active nav state & scroll reveals
const navLinks = Array.from(document.querySelectorAll('.nav a[href^="#"]'));
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

if ('IntersectionObserver' in window && sections.length) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === id);
          });
        }
      });
    },
    { rootMargin: '-35% 0px -55% 0px' }
  );
  sections.forEach((section) => navObserver.observe(section));
}

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  const revealTargets = document.querySelectorAll(
    '.about-grid, .org-card, .cap-card, .method-row, .contact-card'
  );
  revealTargets.forEach((item) => item.classList.add('reveal-ready'));

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealTargets.forEach((item) => revealObserver.observe(item));
}
