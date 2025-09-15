

  document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('menu-toggle');
  const navbar = document.getElementById('navbar');
  if (!toggle || !navbar) return;

  toggle.addEventListener('click', () => {
    const isOpen = navbar.classList.contains('open');

    if (isOpen) {
      navbar.style.maxHeight = navbar.scrollHeight + 'px';
      requestAnimationFrame(() => { navbar.style.maxHeight = '0'; });
      navbar.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    } else {
      navbar.style.maxHeight = navbar.scrollHeight + 'px';
      navbar.classList.add('open');
      toggle.setAttribute('aria-expanded', 'true');

      const onEnd = () => {
        if (navbar.classList.contains('open')) {
          navbar.style.maxHeight = 'none';
        }
        navbar.removeEventListener('transitionend', onEnd);
      };
      navbar.addEventListener('transitionend', onEnd);
    }
  });

  // zavřít menu při kliknutí na odkaz (a zabránit defaultu)
  navbar.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = a.getAttribute('href').replace('#','');
      const target = document.getElementById(targetId);
      if (target) {
        window.scrollTo({ top: target.offsetTop, behavior: 'smooth' });
      }
      if (navbar.classList.contains('open')) {
        navbar.style.maxHeight = navbar.scrollHeight + 'px';
        requestAnimationFrame(() => { navbar.style.maxHeight = '0'; });
        navbar.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  });
});
