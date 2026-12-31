/*
  Runs before the first paint on every page (a plain, render-blocking script).
  Sets <html data-motion="on|off">: off when the system asks for reduced motion.
  Looping and decorative animations only run under [data-motion='on'].
*/
(function () {
  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  function apply() {
    root.dataset.motion = reduce.matches ? 'off' : 'on';
  }
  apply();
  reduce.addEventListener('change', apply);

  /* With reduced motion, page-to-page transitions are skipped too */
  function skipWhenReduced(event) {
    if (event.viewTransition && reduce.matches) event.viewTransition.skipTransition();
  }
  window.addEventListener('pageswap', skipWhenReduced);
  window.addEventListener('pagereveal', skipWhenReduced);
})();
