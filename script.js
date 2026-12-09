(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
    }));
  }

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('is-visible'));
  }

  document.getElementById('year').textContent = new Date().getFullYear();

  const packageInput = document.getElementById('requested-package');
  document.querySelectorAll('[data-package]').forEach(link => {
    link.addEventListener('click', () => {
      if (packageInput) packageInput.value = link.dataset.package;
    });
  });

  const form = document.getElementById('inquiry-form');
  const status = document.getElementById('form-status');
  if (form && status) {
    form.addEventListener('submit', event => {
      event.preventDefault();
      status.textContent = 'Thanks for preparing your inquiry. This website is currently a frontend demo: no information has been sent or stored because a backend endpoint is not connected yet.';
      status.style.color = '#e7c078';
    });
  }
})();