/* main.js — behaviour shared by every page: mobile menu + footer year */
(function () {
  'use strict';
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('site-navigation');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  var year = document.getElementById('footer-year');
  if (year) year.textContent = new Date().getFullYear();
})();
