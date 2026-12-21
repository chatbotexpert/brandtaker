const toggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#site-nav');
const dropdown = navigation?.querySelector('.nav-dropdown');

if (toggle && navigation) {
  document.documentElement.classList.add('nav-ready');
  toggle.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!isOpen));
    if (isOpen && dropdown) dropdown.open = false;
  });
  navigation.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      toggle.setAttribute('aria-expanded', 'false');
      if (dropdown) dropdown.open = false;
    }
  });
  document.addEventListener('click', (event) => {
    if (dropdown?.open && !dropdown.contains(event.target)) dropdown.open = false;
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (dropdown?.open) {
      dropdown.open = false;
      dropdown.querySelector('summary').focus();
    } else if (toggle.getAttribute('aria-expanded') === 'true') {
      toggle.setAttribute('aria-expanded', 'false');
      if (getComputedStyle(toggle).display !== 'none') toggle.focus();
    }
  });
}

for (const filter of document.querySelectorAll('[data-category-filter]')) {
  const controls = filter.querySelector('[data-filter-controls]');
  const buttons = controls.querySelectorAll('button[data-category]');
  const cards = filter.querySelectorAll('[data-filter-item]');
  const count = controls.querySelector('[data-filter-count]');
  const label = filter.dataset.categoryFilter;

  controls.hidden = false;
  controls.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-category]');
    if (!button || button.getAttribute('aria-pressed') === 'true') return;

    for (const option of buttons) option.setAttribute('aria-pressed', String(option === button));

    let visible = 0;
    for (const card of cards) {
      const matches = button.dataset.category === 'all' || card.dataset.filterItem === button.dataset.category;
      card.hidden = !matches;
      if (matches) visible++;
    }

    count.textContent = button.dataset.category === 'all'
      ? `Showing all ${visible} ${label}`
      : `Showing ${visible} ${label} in ${button.textContent.trim()}`;
  });
}

const contactMotionToggle = document.querySelector('.contact-motion-toggle');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

if (contactMotionToggle) {
  contactMotionToggle.hidden = false;
  contactMotionToggle.addEventListener('click', () => {
    const paused = contactMotionToggle.getAttribute('aria-pressed') === 'true';
    contactMotionToggle.setAttribute('aria-pressed', String(!paused));
  });
}

if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }
  });

  for (const element of document.querySelectorAll('.reveal')) {
    if (element.getBoundingClientRect().top >= window.innerHeight) {
      element.classList.add('reveal-ready');
      observer.observe(element);
    }
  }
}
