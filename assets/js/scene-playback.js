// Both homepage canvases run only while visible. A still scene can be played on demand.
export function startPlayback(canvas, toggle, step) {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let paused = motion.matches;
  let visible = !('IntersectionObserver' in window);
  let frame = 0;
  let previous = null;

  function tick(now) {
    const elapsed = previous === null ? 0 : Math.min((now - previous) / 1000, 0.05);
    previous = now;
    step(elapsed);
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    toggle.setAttribute('aria-pressed', String(paused));
    toggle.textContent = paused ? toggle.dataset.play : toggle.dataset.pause;
    if (visible && !paused && !document.hidden) {
      if (!frame) frame = requestAnimationFrame(tick);
    } else {
      cancelAnimationFrame(frame);
      frame = 0;
      previous = null;
    }
  }
  toggle.hidden = false;
  toggle.addEventListener('click', () => { paused = !paused; sync(); });
  motion.addEventListener('change', event => { paused = event.matches; sync(); });
  document.addEventListener('visibilitychange', sync);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }).observe(canvas);
  }
  sync();
}
