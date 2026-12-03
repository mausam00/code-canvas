const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

const cursor = $('.custom-cursor');
let cursorTarget = { x: innerWidth / 2, y: innerHeight / 2 };
let cursorPosition = { ...cursorTarget };
let cursorFrame = 0;
window.addEventListener('pointermove', event => {
  cursorTarget = { x: event.clientX, y: event.clientY };
  cursor.classList.add('is-visible');
  if (!cursorFrame) cursorFrame = requestAnimationFrame(animateCursor);
});
window.addEventListener('pointerout', event => {
  if (!event.relatedTarget) cursor.classList.remove('is-visible');
});
document.addEventListener('pointerover', event => cursor.classList.toggle('is-hovering', Boolean(event.target.closest('a,button'))));
function animateCursor() {
  cursorPosition.x += (cursorTarget.x - cursorPosition.x) * 0.82;
  cursorPosition.y += (cursorTarget.y - cursorPosition.y) * 0.82;
  cursor.style.transform = `translate3d(${cursorPosition.x}px,${cursorPosition.y}px,0)`;
  if (Math.abs(cursorTarget.x - cursorPosition.x) + Math.abs(cursorTarget.y - cursorPosition.y) > 0.4) cursorFrame = requestAnimationFrame(animateCursor);
  else cursorFrame = 0;
}

const revealTargets = $$('.archive-hero,.archive-tools,.archive-status,.gallery-card,.film-card,.video-note,.media-next,.footer');
revealTargets.forEach((element, index) => {
  element.classList.add('scroll-reveal');
  element.style.setProperty('--reveal-delay', `${Math.min(index % 4, 3) * 85}ms`);
});
if (!reducedMotion.matches && 'IntersectionObserver' in window) {
  document.body.classList.add('has-scroll-motion');
  const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('is-in');
    revealObserver.unobserve(entry.target);
  }), { threshold: 0.12, rootMargin: '0px 0px -28px 0px' });
  revealTargets.forEach(element => revealObserver.observe(element));
}

const progressBar = $('.scroll-progress');
let scrollFrame = 0;
window.addEventListener('scroll', () => {
  if (scrollFrame) return;
  scrollFrame = requestAnimationFrame(() => {
    const maximum = document.documentElement.scrollHeight - innerHeight;
    progressBar.style.transform = `scaleX(${maximum > 0 ? Math.min(1, scrollY / maximum) : 0})`;
    scrollFrame = 0;
  });
}, { passive: true });

const cards = $$('.gallery-card,.film-card');
const filterButtons = $$('.filter-chip');
const searchInput = $('#image-search');
const emptyMessage = $('#empty-archive');
let selectedFilter = 'all';
function filterCards() {
  const term = (searchInput?.value || '').trim().toLowerCase();
  let visible = 0;
  cards.forEach(card => {
    const eraMatches = selectedFilter === 'all' || card.dataset.era === selectedFilter;
    const textMatches = !term || `${card.dataset.terms || ''} ${card.textContent}`.toLowerCase().includes(term);
    card.hidden = !(eraMatches && textMatches);
    if (!card.hidden) visible += 1;
  });
  const label = $('#image-count');
  if (label) label.textContent = `${String(visible).padStart(2, '0')} ${searchInput ? 'FRAMES IN VIEW' : 'FILMS IN THE ROOM'}`;
  if (emptyMessage) emptyMessage.hidden = visible > 0;
  document.body.dataset.era = selectedFilter === 'all' ? (document.body.classList.contains('images-page') ? 'egypt' : 'moon') : selectedFilter;
}
filterButtons.forEach(button => button.addEventListener('click', () => {
  selectedFilter = button.dataset.filter;
  filterButtons.forEach(item => {
    item.classList.toggle('is-active', item === button);
    item.setAttribute('aria-pressed', String(item === button));
  });
  filterCards();
}));
searchInput?.addEventListener('input', filterCards);

if ($('.gallery-card')) {
  const savedKey = 'timeshift-saved-frames';
  let savedFrames = new Set();
  try { savedFrames = new Set(JSON.parse(localStorage.getItem(savedKey) || '[]')); } catch { savedFrames = new Set(); }
  const saveButtons = $$('.save-frame');
  function updateSavedCount() {
    const output = $('#saved-count');
    if (output) output.textContent = `${savedFrames.size} SAVED`;
  }
  saveButtons.forEach(button => {
    const card = button.closest('.gallery-card');
    button.setAttribute('aria-pressed', String(savedFrames.has(card.dataset.terms)));
    button.textContent = savedFrames.has(card.dataset.terms) ? '★' : '☆';
    button.addEventListener('click', () => {
      if (savedFrames.has(card.dataset.terms)) savedFrames.delete(card.dataset.terms);
      else savedFrames.add(card.dataset.terms);
      localStorage.setItem(savedKey, JSON.stringify([...savedFrames]));
      button.setAttribute('aria-pressed', String(savedFrames.has(card.dataset.terms)));
      button.textContent = savedFrames.has(card.dataset.terms) ? '★' : '☆';
      updateSavedCount();
    });
  });
  updateSavedCount();

  const lightbox = $('#image-lightbox');
  const lightboxImage = $('#lightbox-image');
  let currentImageIndex = 0;
  function openLightbox(card) {
    const imageCards = cards.filter(item => item.classList.contains('gallery-card') && !item.hidden);
    currentImageIndex = imageCards.indexOf(card);
    if (currentImageIndex < 0) currentImageIndex = 0;
    showLightboxImage(imageCards);
    lightbox.showModal();
  }
  function showLightboxImage(imageCards) {
    if (!imageCards.length) return;
    const card = imageCards[currentImageIndex];
    const image = $('img', card);
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    $('#lightbox-title').textContent = $('h2', card).textContent;
    $('#lightbox-era').textContent = $('.image-era-mark', card).textContent;
    $('#lightbox-credit').textContent = $('.image-credit', card).textContent;
  }
  $$('.gallery-open').forEach(button => button.addEventListener('click', () => openLightbox(button.closest('.gallery-card'))));
  $('.lightbox-close').addEventListener('click', () => lightbox.close());
  const changeImage = direction => {
    const imageCards = cards.filter(item => item.classList.contains('gallery-card') && !item.hidden);
    if (!imageCards.length) return;
    currentImageIndex = (currentImageIndex + direction + imageCards.length) % imageCards.length;
    showLightboxImage(imageCards);
  };
  $('.lightbox-prev').addEventListener('click', () => changeImage(-1));
  $('.lightbox-next').addEventListener('click', () => changeImage(1));
  lightbox.addEventListener('click', event => { if (event.target === lightbox) lightbox.close(); });
  lightbox.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') changeImage(-1);
    if (event.key === 'ArrowRight') changeImage(1);
  });
}

$$('.film-poster').forEach(button => button.addEventListener('click', () => {
  const frame = button.closest('.film-frame');
  const videoId = frame.dataset.video;
  const iframe = document.createElement('iframe');
  iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?rel=0&modestbranding=1`;
  iframe.title = button.getAttribute('aria-label').replace(/^Play /, '');
  iframe.loading = 'lazy';
  iframe.referrerPolicy = 'strict-origin-when-cross-origin';
  iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
  iframe.allowFullscreen = true;
  frame.replaceChildren(iframe);
  frame.classList.add('is-playing');
}));

filterCards();
