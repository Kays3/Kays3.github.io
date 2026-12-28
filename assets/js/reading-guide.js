// Filters the reading list by how much of each paper was read. Without JavaScript the full list stays visible.
(function () {
  var box = document.getElementById('reading-filter');
  if (!box) { return; }
  var items = Array.prototype.filter.call(document.querySelectorAll('.page__content li, .page__content p'), function (el) {
    return el.querySelector(':scope > a[href^="https://doi.org/"]') && el.querySelector(':scope > strong');
  });
  var buttons = box.querySelectorAll('button');
  var status = document.getElementById('reading-filter-status');
  function apply(button) {
    var tag = button.getAttribute('data-label'), shown = 0;
    items.forEach(function (el) {
      var match = !tag || el.textContent.indexOf('[' + tag + ']') !== -1;
      el.classList.toggle('reading-dim', !match);
      if (match) { shown += 1; }
    });
    Array.prototype.forEach.call(buttons, function (b) { b.setAttribute('aria-pressed', b === button ? 'true' : 'false'); });
    status.textContent = tag ? shown + ' of ' + items.length + ' entries highlighted. The others are faded, not removed.' : 'All ' + items.length + ' entries shown.';
  }
  Array.prototype.forEach.call(buttons, function (b) { b.addEventListener('click', function () { apply(b); }); });
  box.hidden = false;
  apply(buttons[0]);
})();
