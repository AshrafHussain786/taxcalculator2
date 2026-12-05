/* print-helper.js — adds a "Print / Save as PDF" button under calculator results
   and stamps the printed copy with the date (the print layout hides the site header/footer). */
(function () {
  'use strict';
  var targets = [
    { result: 'itc-output', label: 'Print / Save as PDF' },
    { result: 'fbr-out', label: 'Print / Save as PDF' }
  ];
  var stamp = document.querySelector('.print-date');
  if (stamp) stamp.textContent = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

  targets.forEach(function (t) {
    var box = document.getElementById(t.result);
    if (!box) return;
    var wrap = document.createElement('div');
    wrap.className = 'no-print';
    wrap.style.cssText = 'text-align:center;margin:16px 0 4px;';
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = '\uD83D\uDDA8 ' + t.label;
    btn.style.cssText = 'background:#fff;border:1px solid #94a3b8;color:#1e293b;border-radius:6px;padding:8px 18px;font-size:14px;cursor:pointer;width:auto;margin:0;';
    btn.addEventListener('click', function () { window.print(); });
    wrap.appendChild(btn);
    box.appendChild(wrap);
  });
})();
