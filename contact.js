/* Trotline — contact.js
   Async Formspree form submission handler */

(function () {
  'use strict';

  var form = document.getElementById('contactForm');
  var msg  = document.getElementById('formMessage');

  if (!form || !msg) return;

  // Mirror email to _replyto hidden field
  var emailField   = document.getElementById('email');
  var replyField   = document.getElementById('replyEmail');
  if (emailField && replyField) {
    emailField.addEventListener('input', function () {
      replyField.value = emailField.value;
    });
  }

  form.addEventListener('submit', async function (e) {
    e.preventDefault();

    var btn = form.querySelector('button[type="submit"]');
    var originalText = btn.textContent;

    btn.disabled = true;
    btn.textContent = 'Sending…';
    msg.className = 'form-message';
    msg.style.display = 'none';

    try {
      var res = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      });

      if (res.ok) {
        form.reset();
        msg.textContent = "Message sent! I'll reply within 1 business day. Talk soon.";
        msg.className = 'form-message success';
      } else {
        var data = await res.json().catch(function () { return {}; });
        throw new Error(data.error || 'Server error');
      }
    } catch (err) {
      msg.textContent = 'Something went wrong — please email directly at DanielLWeidman@trotline.ai or call (850) 768-2655.';
      msg.className = 'form-message error';
    }

    btn.disabled = false;
    btn.textContent = originalText;
  });

})();
