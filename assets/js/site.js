(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Mobile navigation ------------------------------------------------ */
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#site-nav');
  const menuLabel = document.querySelector('.menu-toggle-label');

  const closeMenu = (returnFocus = false) => {
    if (!menuToggle || !nav) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    nav.classList.remove('is-open');
    document.body.classList.remove('menu-open');
    if (menuLabel) menuLabel.textContent = 'Menu';
    if (returnFocus) menuToggle.focus();
  };

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      const open = menuToggle.getAttribute('aria-expanded') !== 'true';
      menuToggle.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
      document.body.classList.toggle('menu-open', open);
      if (menuLabel) menuLabel.textContent = open ? 'Close' : 'Menu';
      if (open) nav.querySelector('a')?.focus();
    });

    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) closeMenu();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        closeMenu(true);
      }
    });

    window.matchMedia('(min-width: 901px)').addEventListener('change', (event) => {
      if (event.matches) closeMenu();
    });
  }

  /* Work index filtering ---------------------------------------------- */
  const filterButtons = [...document.querySelectorAll('[data-filter]')];
  const workItems = [...document.querySelectorAll('[data-work-item]')];
  const workCount = document.querySelector('[data-work-count]');

  if (filterButtons.length && workItems.length) {
    filterButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const filter = button.dataset.filter;
        filterButtons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
        let visible = 0;
        workItems.forEach((item) => {
          const categories = (item.dataset.categories || '').trim().split(/\s+/);
          const show = filter === 'all' || categories.includes(filter);
          item.hidden = !show;
          if (show) visible += 1;
        });
        if (workCount) workCount.textContent = `${visible} ${visible === 1 ? 'project' : 'projects'}`;
      });
    });
  }

  /* Gentle scroll reveal ---------------------------------------------- */
  const revealItems = [...document.querySelectorAll('[data-reveal]')];
  if (!revealItems.length) return;

  if (reducedMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((item) => item.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -32px 0px' });

  revealItems.forEach((item) => observer.observe(item));
})();
