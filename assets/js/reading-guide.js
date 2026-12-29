// Marks papers by how much the AI assistant read. Nothing is hidden, and without JavaScript the plain list remains.
(function () {
  var box = document.getElementById('reading-filter');
  if (!box) { return; }
  var status = document.getElementById('reading-filter-status');
  var next = document.getElementById('reading-filter-next');
  var buttons = Array.prototype.slice.call(box.querySelectorAll('button[data-label]'));
  var items = Array.prototype.filter.call(document.querySelectorAll('.page__content li, .page__content p'), function (el) {
    return el.querySelector(':scope > a[href^="https://doi.org/"]') && /\[(FULL|PART|ABS)\]/.test(el.textContent);
  });
  var marked = [], position = -1;

  function apply(button) {
    var tag = button.getAttribute('data-label');
    marked = tag ? items.filter(function (el) { return el.textContent.indexOf('[' + tag + ']') !== -1; }) : [];
    position = -1;
    items.forEach(function (el) { el.classList.toggle('reading-match', marked.indexOf(el) !== -1); });
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', b === button ? 'true' : 'false'); });
    next.hidden = !marked.length;
    status.textContent = tag ? marked.length + ' of ' + items.length + ' entries marked with a coloured bar.' : items.length + ' entries, none marked.';
  }

  buttons.forEach(function (b) { b.addEventListener('click', function () { apply(b); }); });
  next.addEventListener('click', function () {
    position = (position + 1) % marked.length;
    marked[position].scrollIntoView({ block: 'center' });
    marked[position].querySelector('a').focus({ preventScroll: true });
  });
  box.hidden = false;
  apply(buttons[0]);
})();

// Steps through the two-panel drawing. It starts still, never plays by itself and stops after the last step.
(function () {
  var figure = document.getElementById('gene-movement');
  if (!figure) { return; }
  var controls = figure.querySelector('.gene-movement__controls');
  var play = controls.querySelector('[data-action="play"]');
  var status = controls.querySelector('[role="status"]');
  var steps = figure.querySelectorAll('.gene-movement__steps li');
  var motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var last = steps.length, step = last, timer = 0, playing = false;

  function show(number) {
    step = number;
    figure.setAttribute('data-step', step);
    Array.prototype.forEach.call(steps, function (item, i) {
      if (i + 1 === step) { item.setAttribute('aria-current', 'step'); } else { item.removeAttribute('aria-current'); }
    });
    status.textContent = 'Step ' + step + ' of ' + last;
  }
  function setPlaying(value) {
    playing = value;
    clearTimeout(timer);
    figure.classList.toggle('is-paused', !playing && step !== last);
    play.textContent = playing ? 'Pause' : 'Play';
    if (playing) { timer = setTimeout(advance, 4500); }
  }
  function advance() {
    show(step + 1);
    setPlaying(step < last);
  }
  function syncMotion() {
    if (motion.matches) { setPlaying(false); }
    play.hidden = motion.matches;
  }

  play.addEventListener('click', function () {
    if (!playing && step === last) { show(1); }
    setPlaying(!playing);
  });
  controls.querySelector('[data-action="next"]').addEventListener('click', function () {
    setPlaying(false);
    show(step % last + 1);
    figure.classList.remove('is-paused');
  });
  document.addEventListener('visibilitychange', function () { if (document.hidden && playing) { setPlaying(false); } });
  motion.addEventListener('change', syncMotion);
  syncMotion();
  controls.hidden = false;
})();
