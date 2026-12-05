/* contact.js — Contact Us form: validation + sending (see config.js for the two sending options) */
(function () {
  'use strict';
  var form = document.getElementById('contact-form');
  if (!form) return;
  var cfg = window.SITE_CONFIG || {};
  var msgBox = document.getElementById('form-message');
  var btn = form.querySelector('button[type="submit"]');

  function showMessage(type, text) {
    msgBox.className = 'form-message show ' + type;
    msgBox.textContent = text;
  }
  function setError(input, show) {
    input.classList.toggle('invalid', show);
    var err = input.parentNode.querySelector('.field-error');
    if (err) err.classList.toggle('show', show);
  }
  function validate() {
    var ok = true;
    var name = form.elements.name, mobile = form.elements.mobile, email = form.elements.email;
    [name, mobile].forEach(function (el) {
      var bad = !el.value.trim();
      setError(el, bad);
      if (bad) ok = false;
    });
    var badEmail = email.value.trim() !== '' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
    setError(email, badEmail);
    if (badEmail) ok = false;
    return ok;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    msgBox.className = 'form-message';
    if (form.elements.website.value) return;            // honeypot: bots fill this hidden field
    if (!validate()) { showMessage('error', 'Please correct the highlighted fields.'); return; }

    var data = {
      name: form.elements.name.value.trim(),
      mobile: form.elements.mobile.value.trim(),
      email: form.elements.email.value.trim(),
      message: form.elements.message.value.trim(),
      page: location.href
    };

    if (cfg.formEndpoint) {
      btn.disabled = true; btn.textContent = 'Sending...';
      fetch(cfg.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(data)
      }).then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        form.reset();
        showMessage('success', 'Thanks! Your message has been sent.');
      }).catch(function () {
        showMessage('error', 'Sorry, your message could not be sent. Please try again later.');
      }).then(function () { btn.disabled = false; btn.textContent = 'Submit'; });
    } else {
      var body = 'Name: ' + data.name + '\nMobile: ' + data.mobile + '\nEmail: ' + data.email + '\n\n' + data.message;
      window.location.href = 'mailto:' + encodeURIComponent(cfg.contactEmail || '') +
        '?subject=' + encodeURIComponent('Website contact: ' + data.name) +
        '&body=' + encodeURIComponent(body);
      showMessage('success', 'Your email app should now open with the message ready to send.');
    }
  });

  form.querySelectorAll('input, textarea').forEach(function (el) {
    el.addEventListener('input', function () { setError(el, false); });
  });
})();
