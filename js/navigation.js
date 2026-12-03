export function initNavigation() {
  const button = document.querySelector('.menu-toggle');
  const menu = document.querySelector('#nav-links');
  const links = [...menu.querySelectorAll('a')];
  const mobile = window.matchMedia('(max-width: 700px)');
  function closeMenu(restoreFocus = false) {
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-label', 'Open navigation menu');
    menu.classList.remove('is-open');
    document.body.classList.remove('menu-open');
    document.querySelector('main').inert = false;
    document.querySelector('.site-footer').inert = false;
    links.forEach(link => { link.removeAttribute('tabindex'); });
    if (restoreFocus) button.focus();
  }
  function openMenu() {
    button.setAttribute('aria-expanded', 'true');
    button.setAttribute('aria-label', 'Close navigation menu');
    menu.classList.add('is-open');
    document.body.classList.add('menu-open');
    document.querySelector('main').inert = true;
    document.querySelector('.site-footer').inert = true;
    links.forEach(link => link.removeAttribute('tabindex'));
    links[0]?.focus();
  }
  button.addEventListener('click', () => button.getAttribute('aria-expanded') === 'true' ? closeMenu() : openMenu());
  links.forEach(link => link.addEventListener('click', () => { if (mobile.matches) closeMenu(); }));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') closeMenu(true);
    if (event.key === 'Tab' && button.getAttribute('aria-expanded') === 'true') {
      const focusable = [button, ...links];
      const first = focusable[0], last = focusable.at(-1);
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });
  mobile.addEventListener('change', event => { if (!event.matches) closeMenu(); });

  const sections = [...document.querySelectorAll('main section[id]')];
  let scrollFrame = 0;
  function updateActiveLink() {
    scrollFrame = 0;
    const marker = window.innerHeight * .35;
    const active = sections.find(section => {
      const rect = section.getBoundingClientRect();
      return rect.top <= marker && rect.bottom > marker;
    }) || sections.reduce((nearest, section) =>
      Math.abs(section.getBoundingClientRect().top - marker) < Math.abs(nearest.getBoundingClientRect().top - marker) ? section : nearest
    , sections[0]);
    links.forEach(link => {
      if (link.getAttribute('href') === `#${active.id}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  function scheduleActiveLinkUpdate() {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(updateActiveLink);
  }
  window.addEventListener('scroll', scheduleActiveLinkUpdate, { passive: true });
  window.addEventListener('resize', scheduleActiveLinkUpdate);
  updateActiveLink();

  function scrollToTarget(target, behavior) {
    if (behavior === 'instant') window.scrollTo(0, target.getBoundingClientRect().top + window.scrollY);
    else target.scrollIntoView({ behavior, block: 'start' });
    scheduleActiveLinkUpdate();
  }
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', event => {
      const hash = link.getAttribute('href');
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (!target) return;
      event.preventDefault();
      if (mobile.matches && button.getAttribute('aria-expanded') === 'true') closeMenu();
      if (window.location.hash !== hash) history.pushState(null, '', hash);
      requestAnimationFrame(() => scrollToTarget(target, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'));
    });
  });
  window.addEventListener('load', () => {
    if (!window.location.hash) return;
    const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
    if (target) requestAnimationFrame(() => scrollToTarget(target, 'instant'));
  }, { once: true });
  window.addEventListener('popstate', () => {
    if (!window.location.hash) return;
    const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
    if (target) scrollToTarget(target, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth');
  });
}
