/*
  Runs before the first paint on every page (a plain, render-blocking script).
  Sets <html data-motion="on|off">: the visitor's saved choice from the
  "Pause motion" button, or off when the system asks for reduced motion.
  Looping and decorative animations only run under [data-motion='on'].
*/
(function () {
  var root = document.documentElement;
  var saved = null;
  try {
    saved = localStorage.getItem('motion');
  } catch (error) {
    /* storage blocked: fall back to the system setting */
  }
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  root.dataset.motion = saved === 'on' || saved === 'off' ? saved : reduce ? 'off' : 'on';

  /* With motion paused, page-to-page transitions are skipped too */
  function skipWhenPaused(event) {
    if (event.viewTransition && root.dataset.motion === 'off') event.viewTransition.skipTransition();
  }
  window.addEventListener('pageswap', skipWhenPaused);
  window.addEventListener('pagereveal', skipWhenPaused);
})();
