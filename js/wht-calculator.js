/* ==========================================================================
   wht-calculator.js — FBR Withholding Tax calculator (plain JS, runs fully in the browser)
   Replaces the original PHP + AJAX + jQuery implementation. Data comes from wht-data.js.
   ========================================================================== */
(function () {
  'use strict';

  var DATA = window.WHT_DATA || {};
  var root = document.getElementById('fbr-wht-calculator');
  if (!root) return;

  /* ---------- helpers ---------- */
  var $ = function (id) { return document.getElementById(id); };
  function fmtPKR(n) {
    if (n === null || n === undefined) return '\u2014';
    return parseFloat(n).toLocaleString('en-PK', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function show(el) { el.style.display = ''; }
  function hide(el) { el.style.display = 'none'; }
  var round2 = function (x) { return Math.round((x + Number.EPSILON) * 100) / 100; };

  /* Section keys such as 148, 151, 151A, 151B: sort by number, then by suffix */
  function sortedKeys(year) {
    return Object.keys(DATA[year]).sort(function (a, b) {
      var na = parseInt(a, 10), nb = parseInt(b, 10);
      return na !== nb ? na - nb : a.localeCompare(b);
    });
  }

  var YEAR_LABELS = {
    TY2027: 'Tax Year 2027 (Finance Act 2026)', TY2026: 'Tax Year 2026 (Finance Act 2025)',
    TY2025: 'Tax Year 2025 (Finance Act 2024)', TY2024: 'Tax Year 2024 (Finance Act 2023)',
    TY2023: 'Tax Year 2023 (Finance Act 2022)', TY2022: 'Tax Year 2022 (Finance Act 2021)',
    TY2021: 'Tax Year 2021 (Finance Act 2020)'
  };

  var NATURE_INFO = {
    adjustable: { label: 'Adjustable', icon: '\u21BA',
      desc: 'The WHT deducted is a tax credit (advance tax) that is adjustable against the final income tax liability determined upon filing of the annual return. If WHT exceeds the final liability, a refund can be claimed.' },
    final: { label: 'Final', icon: '\u2713',
      desc: "The WHT deducted constitutes the full and final discharge of the taxpayer's income tax liability on this income. No further income tax is payable; filing of return may not be required for this source of income." },
    minimum: { label: 'Minimum', icon: '\u25BC',
      desc: "The WHT deducted is a minimum tax. If the taxpayer's normal income tax liability (computed at applicable rates on total income) exceeds the WHT amount, the higher amount is payable. The WHT cannot be reduced below this floor." }
  };

  /* ---------- calculation (port of calculator.php) ---------- */
  function computeSlab(slabs, amount) {
    for (var i = 0; i < slabs.length; i++) {
      var s = slabs[i];
      // "amount <= to" (instead of the PHP from/to pair) also covers decimal amounts that fall between two slabs
      if (s.to === null || s.to === undefined || amount <= s.to) {
        return s.fixed + ((amount - s.over) * s.rate / 100);
      }
    }
    return null;
  }

  function compute(year, sectionKey, nature, amount) {
    var sec = DATA[year] && DATA[year][sectionKey];
    if (!sec) return { error: 'Invalid section or tax year.' };
    if (sec.natures.indexOf(nature) === -1) return { error: 'The selected nature is not applicable for this section.' };

    var rows = sec.rates.map(function (row) {
      var atl = row.atl === undefined ? null : row.atl;
      var nonAtl = row.non_atl === undefined ? null : row.non_atl;
      var atlWht = null, nonAtlWht = null;
      if (amount > 0) {
        if (atl === 'slab') {
          atlWht = computeSlab(sec.slabs, amount);
          nonAtlWht = atlWht;                       // same slabs for ATL / Non-ATL
        } else if (typeof atl === 'number') {
          atlWht = round2(amount * atl / 100);
        }
        if (nonAtl !== 'slab' && typeof nonAtl === 'number') nonAtlWht = round2(amount * nonAtl / 100);
        if (atlWht !== null) atlWht = round2(atlWht);
        if (nonAtlWht !== null) nonAtlWht = round2(nonAtlWht);
      }
      return { desc: row.desc, atl: atl, non_atl: nonAtl, atl_wht: atlWht, non_atl_wht: nonAtlWht, note: row.note || '' };
    });

    return {
      year_label: YEAR_LABELS[year] || year, section: sectionKey, label: sec.label, desc: sec.desc,
      ref: sec.ref, has_slabs: !!sec.has_slabs, slab_note: sec.slab_note || '', slabs: sec.slabs || [],
      nature: nature, nature_info: NATURE_INFO[nature] || {}, amount: amount, rows: rows
    };
  }

  /* ---------- DOM references & state ---------- */
  var yearSel = $('fbr-year'), sectionSel = $('fbr-section'), amountInp = $('fbr-amount');
  var calcBtn = $('fbr-calc'), resetBtn = $('fbr-reset');
  var loader = $('fbr-loader'), errBox = $('fbr-err'), errMsg = $('fbr-err-msg'), out = $('fbr-out');
  var natBtns = Array.prototype.slice.call(root.querySelectorAll('.fbr-nat-btn'));
  var state = { year: '', section: '', nature: '', amount: 0 };

  function setSectionPlaceholder(text, disabled) {
    sectionSel.innerHTML = '<option value="">' + text + '</option>';
    sectionSel.disabled = disabled;
  }
  function showError(msg) { errMsg.textContent = msg; show(errBox); }
  function hideError() { hide(errBox); errMsg.textContent = ''; }
  function updateCalcBtn() { calcBtn.disabled = !(state.year && state.section && state.nature); }
  function clearNature() {
    natBtns.forEach(function (b) { b.classList.remove('active'); b.disabled = true; });
    state.nature = '';
    updateCalcBtn();
  }

  /* ---------- events ---------- */
  yearSel.addEventListener('change', function () {
    state.year = yearSel.value; state.section = ''; state.nature = '';
    clearNature(); hide(out); hideError();
    if (!state.year || !DATA[state.year]) { setSectionPlaceholder('\u2014 Select Tax Year first \u2014', true); updateCalcBtn(); return; }
    setSectionPlaceholder('\u2014 Select WHT Section \u2014', false);
    sortedKeys(state.year).forEach(function (k) {
      var o = document.createElement('option');
      o.value = k; o.textContent = DATA[state.year][k].label;
      sectionSel.appendChild(o);
    });
    updateCalcBtn();
  });

  sectionSel.addEventListener('change', function () {
    state.section = sectionSel.value; state.nature = '';
    clearNature(); hide(out); hideError();
    if (!state.section) return;
    var sec = DATA[state.year][state.section];
    natBtns.forEach(function (b) {
      var ok = sec.natures.indexOf(b.getAttribute('data-val')) !== -1;
      b.disabled = !ok;
      b.classList.toggle('fbr-na-hidden', !ok);
    });
  });

  natBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      if (b.disabled) return;
      natBtns.forEach(function (x) { x.classList.remove('active'); });
      b.classList.add('active');
      state.nature = b.getAttribute('data-val');
      hide(out); hideError(); updateCalcBtn();
    });
  });

  amountInp.addEventListener('input', updateCalcBtn);

  calcBtn.addEventListener('click', function () {
    state.amount = Math.max(0, parseFloat(amountInp.value) || 0);
    hide(out); hideError();
    var res = compute(state.year, state.section, state.nature, state.amount);
    if (res.error) { showError(res.error); return; }
    render(res);
  });

  resetBtn.addEventListener('click', function () {
    yearSel.value = '';
    setSectionPlaceholder('\u2014 Select Tax Year first \u2014', true);
    clearNature();
    amountInp.value = '';
    state = { year: '', section: '', nature: '', amount: 0 };
    hide(out); hideError(); hide(loader);
    updateCalcBtn();
  });

  /* ---------- render ---------- */
  function render(d) {
    $('fbr-out-title').textContent = d.label;

    var m = /^Tax Year (\d{4}) \((Finance Act \d{4})\)$/.exec(d.year_label);
    var al = m ? ['TY ' + m[1], m[2]] : [d.year_label, ''];
    var natClass = { adjustable: 'fbr-tag-adj', final: 'fbr-tag-fin', minimum: 'fbr-tag-min' }[d.nature] || '';
    var tags = '<span class="fbr-tag fbr-tag-year">' + esc(al[0]) + '</span>' +
      (al[1] ? '<span class="fbr-tag fbr-tag-act">' + esc(al[1]) + '</span>' : '') +
      '<span class="fbr-tag ' + natClass + '">' + esc(d.nature_info.label || d.nature) + '</span>';
    if (d.amount > 0) tags += '<span class="fbr-tag fbr-tag-amt">Rs. ' + fmtPKR(d.amount) + '</span>';
    $('fbr-tags').innerHTML = tags;
    $('fbr-out-ref').textContent = d.ref || '';
    $('fbr-out-desc').innerHTML = d.desc || '';

    var ni = d.nature_info || {};
    $('fbr-nat-box-ico').textContent = ni.icon || '';
    $('fbr-nat-box-lbl').textContent = (ni.label || '') + ' Tax';
    $('fbr-nat-box-txt').textContent = ni.desc || '';

    /* slab table */
    var slabSection = $('fbr-slab-section');
    if (d.has_slabs && d.slabs.length) {
      $('fbr-slab-title').textContent = d.slab_note || 'Tax Rate Slabs';
      $('fbr-slab-body').innerHTML = d.slabs.map(function (s) {
        var inSlab = d.amount > 0 && d.amount >= s.from && d.amount <= (s.to || Number.MAX_VALUE);
        var html = '<tr' + (inSlab ? ' class="fbr-slab-active"' : '') + '>';
        html += '<td>' + esc(s.label) + (inSlab ? '<span class="fbr-slab-active-badge">Your amount falls here</span>' : '') + '</td>';
        if (s.fixed === 0 && s.rate === 0) html += '<td><span class="fbr-slab-nil">Nil</span></td>';
        else html += '<td>' + (s.fixed > 0 ? 'Rs. ' + fmtPKR(s.fixed) : '<span class="fbr-slab-nil">\u2014</span>') + '</td>';
        html += '<td>' + (s.rate > 0 ? '<span class="fbr-slab-rate">' + s.rate + '%</span>' : '<span class="fbr-slab-nil">Nil</span>') + '</td>';
        html += '<td>' + (s.over > 0 ? 'Rs. ' + fmtPKR(s.over) : '<span class="fbr-slab-nil">\u2014</span>') + '</td></tr>';
        return html;
      }).join('');
      show(slabSection);
    } else {
      hide(slabSection);
    }

    /* result cards */
    var cards = $('fbr-result-cards'), thA = $('fbr-th-atl-wht'), thN = $('fbr-th-non-atl-wht');
    var oldNote = $('fbr-multi-note'); if (oldNote) oldNote.remove();
    if (d.amount > 0) {
      var atlTotal = null, nonTotal = null, atlMulti = false, nonMulti = false;
      d.rows.forEach(function (r) {
        if (r.atl_wht !== null) { if (atlTotal === null) atlTotal = r.atl_wht; else atlMulti = true; }
        if (r.non_atl_wht !== null) { if (nonTotal === null) nonTotal = r.non_atl_wht; else nonMulti = true; }
      });
      var rateText = function (total, multi) {
        if (!multi && total !== null) return 'Rate: ' + (total / d.amount * 100).toFixed(4) + '%  on  Rs. ' + fmtPKR(d.amount);
        return multi ? 'Multiple rates apply \u2014 see table below' : '';
      };
      $('fbr-atl-amt').textContent = atlTotal !== null ? 'Rs. ' + fmtPKR(atlTotal) : 'N/A';
      $('fbr-atl-rate').textContent = rateText(atlTotal, atlMulti);
      $('fbr-non-atl-amt').textContent = nonTotal !== null ? 'Rs. ' + fmtPKR(nonTotal) : 'N/A';
      $('fbr-non-atl-rate').textContent = rateText(nonTotal, nonMulti);
      if (atlMulti || nonMulti) {
        var note = document.createElement('div');
        note.id = 'fbr-multi-note'; note.className = 'fbr-multi-note';
        note.style.cssText = 'padding:6px 22px 10px;grid-column:1/-1;';
        note.textContent = '\u26A0 Multiple sub-categories apply. First applicable rate shown above. Refer to the rates table below for all sub-categories.';
        cards.appendChild(note);
      }
      show(thA); show(thN); show(cards);
    } else {
      hide(thA); hide(thN); hide(cards);
    }

    /* rates table */
    $('fbr-tbl-body').innerHTML = d.rows.map(function (r) {
      var h = '<tr><td><span class="fbr-row-desc">' + esc(r.desc) + '</span>' +
        (r.note ? '<span class="fbr-row-note">' + esc(r.note) + '</span>' : '') + '</td>';
      var rate = function (v, cls, naText) {
        if (v === 'slab') return '<span class="fbr-rate-slab">Slab rate \u2191</span>';
        if (v === null) return '<span class="fbr-rate-na">' + naText + '</span>';
        if (v === 0) return '<span class="' + cls + '">NIL</span>';
        return '<span class="' + cls + '">' + v + '%</span>';
      };
      h += '<td class="fbr-td-rate">' + rate(r.atl, 'fbr-rate-atl', 'N/A') + '</td>';
      h += '<td class="fbr-td-rate">' + rate(r.non_atl, 'fbr-rate-non-atl', 'No Change') + '</td>';
      if (d.amount > 0) {
        h += '<td class="fbr-td-tax fbr-col-tax">' + (r.atl_wht !== null ? '<span class="fbr-wht-atl">Rs. ' + fmtPKR(r.atl_wht) + '</span>' : '<span class="fbr-wht-na">\u2014</span>') + '</td>';
        h += '<td class="fbr-td-tax fbr-col-tax">' + (r.non_atl_wht !== null ? '<span class="fbr-wht-non-atl">Rs. ' + fmtPKR(r.non_atl_wht) + '</span>' : '<span class="fbr-wht-na">\u2014</span>') + '</td>';
      }
      return h + '<td class="fbr-td-note"></td></tr>';
    }).join('');

    show(out);
    window.scrollTo({ top: out.getBoundingClientRect().top + window.pageYOffset - 20, behavior: 'smooth' });
  }
})();
