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
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      links.forEach(link => {
        if (link.getAttribute('href') === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }), { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach(section => observer.observe(section));
  }
}
