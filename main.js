/* ============================================================
   Citizen39 site script.
   No dependencies. Each page is its own HTML file, so this only
   drives the mobile navigation toggle and reports phone and email
   clicks to Microsoft Clarity. (Old /#/page links are redirected
   by a small inline script in the home page's <head>.)
   ============================================================ */

(function () {
  'use strict';

  /* ---- Mobile navigation ------------------------------------ */

  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('primary-nav');

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    // Close the menu with Escape and return focus to the toggle.
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });
  }

  /* ---- Lead tracking (Microsoft Clarity custom events) ------- */

  // Every click on a tel:, mailto: or Microsoft Bookings link sends one
  // Clarity event:
  //   phone_click, email_click  or  booking_click
  // plus a session tag saying which page and part of the page it
  // came from, e.g. contact_link = "/contact/ main". In Clarity, filter
  // recordings and dashboards by these under Custom events and Custom tags.
  // If Clarity is blocked or hasn't loaded, nothing is sent and the
  // link still works normally.

  function areaOf(link) {
    if (link.closest('.site-footer')) return 'footer';
    if (link.closest('.site-header')) return 'header';
    if (link.closest('main')) return 'main';
    return 'other';
  }

  document.addEventListener('click', function (e) {
    var link = e.target.closest && e.target.closest(
      'a[href^="tel:"], a[href^="mailto:"], a[href^="https://bookings.cloud.microsoft/"]');
    if (!link || typeof window.clarity !== 'function') return;

    var href = link.getAttribute('href');
    var name = href.indexOf('tel:') === 0 ? 'phone_click'
             : href.indexOf('mailto:') === 0 ? 'email_click'
             : 'booking_click';
    window.clarity('event', name);
    window.clarity('set', 'contact_link', location.pathname + ' ' + areaOf(link));
  });
})();
