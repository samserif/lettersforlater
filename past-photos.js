(() => {
  const track = document.getElementById('past-track');
  if (!track) return;
  const card = track.closest('.postcard-art');
  const slides = [...track.children];
  const prev = card.querySelector('.past-prev');
  const next = card.querySelector('.past-next');
  const position = card.querySelector('.past-position');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const index = () => Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
  function sync() {
    const i = Math.min(slides.length - 1, Math.max(0, index()));
    position.textContent = `${i + 1} / ${slides.length}`;
    prev.disabled = i === 0;
    next.disabled = i === slides.length - 1;
  }
  function go(delta) {
    const i = Math.min(slides.length - 1, Math.max(0, index() + delta));
    track.scrollTo({ left: i * track.clientWidth, behavior: reduced.matches ? 'instant' : 'smooth' });
  }
  prev.addEventListener('click', () => go(-1));
  next.addEventListener('click', () => go(1));
  track.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); go(e.key === 'ArrowRight' ? 1 : -1); }
  });
  track.addEventListener('scroll', sync, { passive: true });
  window.addEventListener('resize', sync);
  sync();
})();
