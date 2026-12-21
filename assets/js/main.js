/**
 * main.js — interaction layer only. Content is already in the HTML (SEO friendly).
 * Features: sticky header, mobile nav, category cards, filtering, product dialog,
 *           scroll reveal.
 * Rule set: strict equality, null-check every querySelector result, no async forEach.
 */
'use strict';

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));
const closestFrom = (target, selector) =>
  target instanceof Element ? target.closest(selector) : null;

/* ---------- Footer year ---------- */
const yearEl = $('#year');
if (yearEl) { yearEl.textContent = String(new Date().getFullYear()); }

/* ---------- Sticky header ---------- */
const header = $('#siteHeader');
const syncHeader = () => {
  if (header) { header.classList.toggle('is-scrolled', window.scrollY > 40); }
};
syncHeader();
window.addEventListener('scroll', syncHeader, { passive: true });

/* ---------- Mobile navigation ---------- */
const navToggle = $('#navToggle');
const nav = $('#primaryNav');
const closeNav = () => {
  if (nav && navToggle) {
    nav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open menu');
  }
};
if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
    if (isOpen) {
      closeNav();
    } else {
      nav.classList.add('is-open');
      navToggle.setAttribute('aria-expanded', 'true');
      navToggle.setAttribute('aria-label', 'Close menu');
    }
  });
  nav.addEventListener('click', (event) => {
    if (closestFrom(event.target, 'a')) { closeNav(); }
  });
}

/* ---------- Category cards ---------- */
const CAT_PHOTO_ALT = {
  pumps: 'Digital display electric bike inflator',
  tools: 'Professional bicycle wrench and repair tool kit',
  care: 'Neutral foam cleaner being applied to a bicycle',
  cages: 'Bicycle bottle cages and handlebar cup holders',
  racks: 'Bicycle wall mounts, floor stands and storage poles',
  bags: 'Waterproof panniers and frame bags fitted to a bicycle'
};
const catGrid = $('#catGrid');
const getCategory = (key) => CATEGORIES.find((c) => c.key === key);
const iconRef = (key) => {
  const cat = getCategory(key);
  return cat ? `#icon-${cat.icon}` : '#icon-tool';
};

if (catGrid) {
  const cards = CATEGORIES.map((cat, index) => {
    const card = document.createElement('a');
    card.className = 'cat-card reveal';
    card.href = '#products';
    card.dataset.jump = cat.key;
    card.setAttribute('aria-label', `Browse ${cat.label}`);
    card.innerHTML = `
      <img class="cat-card__photo" src="${cat.catPhoto}" alt="${CAT_PHOTO_ALT[cat.key]}" loading="lazy" decoding="async">
      <svg class="cat-card__icon" viewBox="0 0 200 200" width="108" height="108" aria-hidden="true"><use href="#icon-${cat.icon}"></use></svg>
      <div class="cat-card__content">
        <span class="cat-card__no">0${index + 1} / 06</span>
        <h3>${cat.label}</h3>
        <p class="cat-card__cn">${cat.cn}</p>
        <p>${cat.desc}</p>
        <span class="cat-card__foot">${String(cat.count).padStart(2, '0')} products <svg class="icon" aria-hidden="true"><use href="#icon-arrow"></use></svg></span>
      </div>`;
    return card;
  });
  cards.forEach((card) => catGrid.appendChild(card));
}

/* ---------- Product filtering ---------- */
const productGrid = $('#productGrid');
const filterButtons = $$('.filter');
const filterStatus = $('#filterStatus');

const applyFilter = (key) => {
  if (!productGrid) { return; }
  const cards = $$('.product-card');
  let visible = 0;
  cards.forEach((card) => {
    const match = key === 'all' || card.dataset.category === key;
    card.classList.toggle('is-hidden', !match);
    if (match) { visible += 1; }
  });
  filterButtons.forEach((btn) => {
    const active = btn.dataset.filter === key;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
  if (filterStatus) {
    const label = key === 'all' ? 'all categories' : (getCategory(key)?.label ?? key);
    filterStatus.textContent = `Showing ${visible} product${visible === 1 ? '' : 's'} in ${label}`;
  }
};

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => applyFilter(btn.dataset.filter));
});

// Category cards & footer links jump to the products section with the filter applied
document.addEventListener('click', (event) => {
  const jump = closestFrom(event.target, '[data-jump]');
  if (jump && jump.dataset.jump) { applyFilter(jump.dataset.jump); }
});

/* ---------- Product detail dialog ---------- */
const modal = $('#productModal');
const modalQuote = $('#modalQuote');
let lastFocused = null;

const fillModal = (product) => {
  const cat = getCategory(product.category);
  const setText = (id, value) => {
    const el = $(id);
    if (el) { el.textContent = value; }
  };
  setText('#modalNo', product.no);
  setText('#modalCat', cat ? `${cat.label.toUpperCase()} · ${cat.cn}` : '');
  setText('#modalTitle', product.name);
  setText('#modalCn', product.cn);
  setText('#modalTagline', product.tagline);
  const icon = $('#modalIcon');
  if (icon) {
    const use = icon.querySelector('use');
    if (use) { use.setAttribute('href', iconRef(product.category)); }
  }
  const photo = $('#modalPhoto');
  if (photo && product.photo) {
    photo.src = product.photo;
    photo.alt = `${product.name} — product reference photo`;
  }
  const specs = $('#modalSpecs');
  if (specs) {
    specs.replaceChildren(...product.specs.map((text) => {
      const li = document.createElement('li');
      li.textContent = text;
      return li;
    }));
  }
  if (modalQuote) { modalQuote.dataset.category = cat ? cat.label : 'Not specified'; }
};

const openModal = (product, trigger) => {
  if (!modal) { return; }
  lastFocused = trigger ?? document.activeElement;
  fillModal(product);
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  const closeBtn = $('.modal__close');
  if (closeBtn) { closeBtn.focus(); }
};

const closeModal = () => {
  if (!modal) { return; }
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  if (lastFocused && typeof lastFocused.focus === 'function') { lastFocused.focus(); }
};

if (productGrid) {
  productGrid.addEventListener('click', (event) => {
    const card = closestFrom(event.target, '.product-card');
    if (!card) { return; }
    const product = PRODUCTS.find((p) => p.id === Number(card.dataset.id));
    if (product) { openModal(product, card); }
  });
  productGrid.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') { return; }
    const card = closestFrom(event.target, '.product-card');
    if (!card) { return; }
    event.preventDefault();
    const product = PRODUCTS.find((p) => p.id === Number(card.dataset.id));
    if (product) { openModal(product, card); }
  });
}

if (modal) {
  modal.addEventListener('click', (event) => {
    if (closestFrom(event.target, '[data-close]')) { closeModal(); }
  });
  // Simple focus trap: keep Tab inside the dialog while it is open
  modal.addEventListener('keydown', (event) => {
    if (event.key !== 'Tab') { return; }
    const focusables = $$('button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])')
      .filter((el) => modal.contains(el) && el.offsetParent !== null);
    if (focusables.length === 0) { return; }
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault(); last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault(); first.focus();
    }
  });
}

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Esc' && event.key !== 'Escape') { return; }
  if (modal && modal.classList.contains('is-open')) { closeModal(); }
  closeNav();
});

if (modalQuote) {
  modalQuote.addEventListener('click', closeModal);
}

/* ---------- Scroll reveal ---------- */
const revealEls = $$('.reveal');
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reduced || !('IntersectionObserver' in window)) {
  revealEls.forEach((el) => el.classList.add('is-visible'));
} else {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  revealEls.forEach((el) => observer.observe(el));
}
