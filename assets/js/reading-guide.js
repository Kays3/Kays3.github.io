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
