(() => {
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  // Every document route starts at the top; do not restore the previous page's scroll.
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  const goTop = () => window.scrollTo({top:0,left:0,behavior:'instant'});
  window.addEventListener('pageshow', goTop);
  goTop();

  const menu = $('.menu-toggle');
  const nav = $('.nav');
  if (menu && nav) {
    menu.addEventListener('click', () => {
      const opened = nav.classList.toggle('open');
      menu.setAttribute('aria-expanded', String(opened));
      menu.setAttribute('aria-label', opened ? 'Close navigation' : 'Open navigation');
    });
    $$('.nav a').forEach(a => a.addEventListener('click', () => {
      nav.classList.remove('open');
      menu.setAttribute('aria-expanded','false');
    }));
  }

  // Gentle page entry transition for internal navigation.
  $$('a[data-page-link]').forEach(a => a.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || a.target === '_blank') return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin) return;
    event.preventDefault();
    document.body.classList.add('is-leaving');
    setTimeout(() => { location.href = a.href; }, 110);
  }));

  const reveal = $$('.reveal');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const io = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); io.unobserve(entry.target); }
    }), {threshold:.12,rootMargin:'0px 0px -25px 0px'});
    reveal.forEach(el => io.observe(el));
  } else reveal.forEach(el => el.classList.add('visible'));

  const range = $('#compare-range');
  const after = $('.compare-after');
  const control = $('.compare-control');
  if (range && after && control) {
    const update = () => {
      const v = Number(range.value);
      after.style.clipPath = `inset(0 0 0 ${v}%)`;
      control.style.left = v + '%';
      range.setAttribute('aria-valuetext', v + '% before / after comparison');
    };
    range.addEventListener('input', update); update();
  }

  // Restrained 3D pointer parallax on the hero artwork.
  const art = $('.hero-art');
  if (art && matchMedia('(pointer:fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    art.addEventListener('pointermove', e => {
      const r = art.getBoundingClientRect();
      const x = (e.clientX-r.left)/r.width-.5;
      const y = (e.clientY-r.top)/r.height-.5;
      const primary = $('.art-card.primary', art), secondary = $('.art-card.secondary', art);
      if(primary) primary.style.transform = `rotate(-7deg) translate(${-24+x*10}px,${4+y*10}px) rotateY(${x*5}deg)`;
      if(secondary) secondary.style.transform = `rotate(8deg) translate(${90+x*14}px,${115+y*12}px)`;
    });
    art.addEventListener('pointerleave', () => {
      const primary = $('.art-card.primary', art), secondary = $('.art-card.secondary', art);
      if(primary) primary.style.transform='rotate(-7deg) translate(-24px,4px)';
      if(secondary) secondary.style.transform='rotate(8deg) translate(90px,115px)';
    });
  }

  // Small magnetic response for primary calls to action.
  if (matchMedia('(pointer:fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    $$('.magnetic').forEach(el => {
      el.addEventListener('pointermove', e => {
        const r=el.getBoundingClientRect(), x=e.clientX-r.left-r.width/2, y=e.clientY-r.top-r.height/2;
        el.style.transform=`translate(${x*.07}px,${y*.09}px)`;
      });
      el.addEventListener('pointerleave',()=>el.style.transform='');
    });
  }

  const form = $('#inquiry-form');
  const status = $('#form-status');
  if (form && status) form.addEventListener('submit', e => {
    e.preventDefault();
    status.textContent = 'This is a frontend preview. Your inquiry has not been sent or stored yet. A secure form endpoint must be connected before accepting real submissions.';
  });
  const year = $('#year'); if (year) year.textContent = new Date().getFullYear();
})();