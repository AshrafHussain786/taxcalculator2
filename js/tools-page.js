/* tools-page.js — live search for the Tools page */
(function () {
  'use strict';
  var input = document.getElementById('tool-filter');
  if (!input) return;
  var cards = Array.prototype.slice.call(document.querySelectorAll('.tool-card'));
  var empty = document.getElementById('tool-empty');
  input.addEventListener('input', function () {
    var q = input.value.trim().toLowerCase(), shown = 0;
    cards.forEach(function (c) {
      var hit = !q || c.textContent.toLowerCase().indexOf(q) !== -1;
      c.style.display = hit ? '' : 'none';
      if (hit) shown++;
    });
    empty.hidden = shown !== 0;
  });
})();
