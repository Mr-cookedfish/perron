// Hands a connection shared from Perron on to the app.
//
// The link looks like https://name.github.io/perron/#c=H4sI... The connection is the part
// after "#c=". Browsers never send that part to the website: it is read here, on the phone,
// and passed to Perron. This script loads nothing and sends nothing.
(function () {
  'use strict';

  var status = document.getElementById('status');
  var button = document.getElementById('open');

  // Back here from the fallback below: Perron is not on this phone.
  if (location.hash === '#noapp') {
    status.textContent = 'Perron is not installed on this phone. Install it, then open the link again.';
    return;
  }

  // Only the characters a Perron link uses, so nothing else can be passed on.
  var match = /^#c=([A-Za-z0-9_-]{16,})$/.exec(location.hash);
  if (!match) {
    status.textContent = 'This link holds no connection.';
    return;
  }
  var code = match[1];

  var target;
  if (/Android/i.test(navigator.userAgent)) {
    // Chrome and most Android browsers: open Perron, or come back here if it is missing.
    var back = location.origin + location.pathname + '#noapp';
    target = 'intent://open?c=' + code +
      '#Intent;scheme=perron;package=com.example.perron;S.browser_fallback_url=' +
      encodeURIComponent(back) + ';end';
  } else {
    target = 'perron://open?c=' + code;
  }

  button.href = target;
  button.hidden = false;

  // Most browsers open the app straight away; some wait for the tap on the button.
  try {
    window.location.href = target;
  } catch (e) {
    // The button is there.
  }
})();
