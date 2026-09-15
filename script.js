const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

toggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});

nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle?.setAttribute('aria-expanded', 'false');
}));

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (!reducedMotion.matches) {
  const revealGroups = [
    '.pain .section-index, .pain-title, .pain-copy',
    '.intro > div:last-child',
    '.services-head > *, .service',
    '.outcome-top > *, .outcome-grid p',
    '.proof-inner > .eyebrow, .proof-inner > h2, .proof-copy, .client-roll, .sectors',
    '.process-intro > *, .steps li',
    '.final-top, .final-cta > h2, .final-bottom',
  ];

  const revealTargets = Array.from(document.querySelectorAll(revealGroups.join(',')));

  revealTargets.forEach((element, index) => {
    element.classList.add('reveal');
    element.style.setProperty('--reveal-delay', `${(index % 4) * 80}ms`);
  });

  document.documentElement.classList.add('has-reveal');

  const revealInView = () => {
    const revealPoint = window.innerHeight * 0.88;

    revealTargets.forEach((element) => {
      if (element.classList.contains('is-visible')) return;
      if (element.getBoundingClientRect().top <= revealPoint) {
        element.classList.add('is-visible');
      }
    });
  };

  let scrollFrame;
  const scheduleReveal = () => {
    if (scrollFrame) return;
    scrollFrame = window.requestAnimationFrame(() => {
      scrollFrame = undefined;
      revealInView();
    });
  };

  window.addEventListener('scroll', scheduleReveal, { passive: true });
  window.addEventListener('resize', scheduleReveal);
  window.addEventListener('pageshow', scheduleReveal);
  scheduleReveal();
}
