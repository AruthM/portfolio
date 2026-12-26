// Mobile menu
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

function setMenu(open) {
  hamburger.classList.toggle('open', open);
  mobileMenu.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', open);
  document.body.style.overflow = open ? 'hidden' : '';
}
hamburger.addEventListener('click', () => setMenu(!mobileMenu.classList.contains('open')));
mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));

// Active menu item and back-to-top button
const sections = document.querySelectorAll('section[id]');
const scrollTopButton = document.getElementById('scrollTop');

function onScroll() {
  let current = '';
  sections.forEach(s => {
    if (s.getBoundingClientRect().top < 300) current = s.id;
  });
  document.querySelectorAll('.nav-link[href^="#"]').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
  });
  scrollTopButton.classList.toggle('visible', window.scrollY > 300);
  document.querySelector('.nav').classList.toggle('solid', !document.querySelector('.hero') || window.scrollY > 40);
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();
scrollTopButton.addEventListener('click', () => window.scrollTo({ top: 0 }));

// Enlarged photos (main page only)
const lightbox = document.getElementById('lightbox');
let opener = null;

function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
  if (opener) opener.focus();
}

document.querySelectorAll('.lightbox-trigger').forEach(button => {
  button.addEventListener('click', () => {
    opener = button;
    document.getElementById('lightboxImg').src = button.querySelector('img').src;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
    lightbox.querySelector('button').focus();
  });
});
if (lightbox) lightbox.addEventListener('click', closeLightbox);

document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  setMenu(false);
  if (lightbox && lightbox.classList.contains('open')) closeLightbox();
});

// Duo tabs (duo page only)
const duoTabs = document.querySelectorAll('.duo-tab');

duoTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    duoTabs.forEach(other => {
      const selected = other === tab;
      const panel = document.getElementById(other.getAttribute('aria-controls'));
      other.classList.toggle('active', selected);
      other.setAttribute('aria-selected', selected);
      panel.hidden = !selected;
      // Pause the video in the hidden duo
      if (!selected) {
        panel.querySelector('iframe').contentWindow.postMessage('{"event":"command","func":"pauseVideo","args":""}', '*');
      }
    });
  });
});

// Photo strip arrows
const strip = document.querySelector('.strip');
document.querySelectorAll('.strip-buttons button').forEach(b => {
  b.addEventListener('click', () => strip.scrollBy({ left: b.dataset.dir * strip.clientWidth * 0.8, behavior: 'smooth' }));
});
