const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
const mobile = matchMedia('(max-width: 56rem)');
const header = document.querySelector('.site-header');
const progressBar = document.querySelector('.scroll-progress span');

function updateScrollProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
  progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
}

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
}

document.documentElement.classList.add('menu-enabled');
menu.hidden = false;
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') === 'false'));
navigation.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (!mobile.matches || !link) return;
  setMenu(false);
  const target = document.getElementById(link.hash.slice(1));
  if (!target) return;
  const needsTabIndex = !target.hasAttribute('tabindex') && target.tabIndex < 0;
  if (needsTabIndex) target.setAttribute('tabindex', '-1');
  target.focus({ preventScroll: true });
  if (needsTabIndex) target.removeAttribute('tabindex');
});
mobile.addEventListener('change', () => setMenu(false));
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || menu.getAttribute('aria-expanded') !== 'true') return;
  setMenu(false);
  menu.focus();
});

const navLinks = [...navigation.querySelectorAll('a[href^="#"]:not(.button)')];
const navSections = navLinks.map((link) => document.getElementById(link.hash.slice(1)));
let scrollQueued = false;

function updateNavigation() {
  scrollQueued = false;
  const threshold = header.getBoundingClientRect().height + 32;
  let active = navSections.findLastIndex((section) => section && section.getBoundingClientRect().top <= threshold);
  active = Math.max(0, active);
  navLinks.forEach((link, index) => {
    if (index === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

function scheduleNavigationUpdate() {
  if (scrollQueued) return;
  scrollQueued = true;
  requestAnimationFrame(updateNavigation);
}

window.addEventListener('scroll', scheduleNavigationUpdate, { passive: true });
window.addEventListener('scroll', updateScrollProgress, { passive: true });
window.addEventListener('resize', scheduleNavigationUpdate);
window.addEventListener('resize', updateScrollProgress);
window.addEventListener('load', scheduleNavigationUpdate);
window.addEventListener('load', updateScrollProgress);
updateNavigation();
updateScrollProgress();

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  });
  document.documentElement.classList.add('reveal-ready');
  document.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element));
}

document.querySelector('#year').textContent = new Date().getFullYear();

const form = document.querySelector('#contact-form');
form.addEventListener('input', (event) => event.target.setCustomValidity?.(''));
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = form.elements.namedItem('name');
  const email = form.elements.namedItem('email');
  const message = form.elements.namedItem('message');
  name.setCustomValidity(name.value.trim() ? '' : 'Enter your name.');
  message.setCustomValidity(message.value.trim() ? '' : 'Enter a message.');
  if (!form.reportValidity()) return;
  const subject = encodeURIComponent('Portfolio inquiry from ' + name.value.trim());
  const body = encodeURIComponent([name.value.trim(), email.value.trim(), '', message.value.trim()].join('\r\n'));
  window.location.href = form.getAttribute('action') + '?subject=' + subject + '&body=' + body;
});
