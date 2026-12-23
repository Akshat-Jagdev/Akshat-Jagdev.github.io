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
