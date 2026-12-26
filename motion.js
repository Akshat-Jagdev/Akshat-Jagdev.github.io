// Plays each data exhibit once, when it scrolls into view. Without this script everything is simply drawn.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const seen = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      target.classList.remove('wait');
      seen.unobserve(target);
    }
  }, { threshold: 0.35 });
  for (const el of document.querySelectorAll('.plot, .trip, .bays')) {
    if (el.getBoundingClientRect().top < innerHeight) continue;
    el.classList.add('wait');
    seen.observe(el);
  }
}

// Underlines the section being read. The automotive page already marks itself.
if (!document.querySelector('nav [aria-current]')) {
  const links = [...document.querySelectorAll('nav a[href^="#"]')];
  const reading = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      const now = links.findLast((a) => {
        const s = document.querySelector(a.hash);
        return s === target || s.compareDocumentPosition(target) & Node.DOCUMENT_POSITION_FOLLOWING;
      });
      for (const a of links) a === now ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current');
    }
  }, { rootMargin: '-45% 0px -54% 0px' });
  for (const s of document.querySelectorAll('main > *')) reading.observe(s);
}
