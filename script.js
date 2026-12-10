/* Trama · landing page
   Menu mobile, revelação ao rolar, progresso de rolagem e etapas do processo. */
(() => {
  const root = document.documentElement;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Menu mobile ---------- */
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');

  const setMenu = (open) => {
    if (!toggle || !nav) return;
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('menu-open', open);
  };

  toggle?.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  nav?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
  window.matchMedia('(min-width: 861px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });

  /* ---------- Progresso de rolagem (nó laranja no cabeçalho) ---------- */
  const line = document.querySelector('.scroll-line');
  const wa = document.querySelector('.whatsapp-float');
  let ticking = false;

  const updateProgress = () => {
    ticking = false;
    const max = root.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    line?.style.setProperty('--p', `${(p * 100).toFixed(2)}%`);
    wa?.classList.toggle('is-hidden', window.scrollY < 420);
    updateSteps();
  };

  const requestUpdate = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(updateProgress);
  };

  /* ---------- Etapas do processo: o nó laranja avança com a rolagem ---------- */
  const steps = Array.from(document.querySelectorAll('.step'));

  function updateSteps() {
    if (!steps.length) return;
    const trigger = window.innerHeight * 0.72;
    let current = -1;
    steps.forEach((step, i) => {
      if (step.getBoundingClientRect().top <= trigger) current = i;
    });
    steps.forEach((step, i) => {
      step.classList.toggle('is-done', i < current);
      step.classList.toggle('is-current', i === current);
    });
  }

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate);
  window.addEventListener('pageshow', requestUpdate);

  /* ---------- Revelação ao rolar e desenho dos circuitos ---------- */
  const revealSelectors = [
    '.hero .lead', '.hero .btn-row',
    '.pain .split > *', '.pain-grid li', '.callout',
    '.solution .title', '.solution .split > *',
    '.services .title', '.services .section-lead', '.service',
    '.outcomes .title', '.outcome-list li',
    '.about .title', '.trio li', '.statement',
    '.proof .split > *', '.sectors > *',
    '.process .title', '.step',
    '.final-cta .display', '.final-bottom > *',
  ];

  const drawTargets = Array.from(document.querySelectorAll('.hero-diagram, .circuit-steps'));

  if (reduced || !('IntersectionObserver' in window)) {
    updateProgress();
    return;
  }

  root.classList.add('has-js');

  const items = Array.from(document.querySelectorAll(revealSelectors.join(',')));
  items.forEach((el) => {
    el.classList.add('reveal');
    const siblings = el.parentElement ? Array.from(el.parentElement.children) : [];
    el.style.setProperty('--d', `${Math.min(siblings.indexOf(el), 4) * 90}ms`);
  });

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      io.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  items.forEach((el) => io.observe(el));

  const drawIo = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('draw');
      drawIo.unobserve(entry.target);
    });
  }, { threshold: 0.35 });
  drawTargets.forEach((el) => drawIo.observe(el));

  updateProgress();
})();
