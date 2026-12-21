/* ============================================================
   Citizen39 — client-side hash router.
   No dependencies. Content lives in the HTML; this only toggles
   which <section.page> is visible and reflects it in the URL hash.
   ============================================================ */

(function () {
  'use strict';

  var PAGES = ['home', 'about', 'services', 'contact', 'privacy', 'terms', 'cookies'];

  // The closing CTA band is shared chrome, hidden on Contact (per spec) and on
  // the utility legal pages where a sales CTA would be out of place.
  var NO_CTA = { contact: true, privacy: true, terms: true, cookies: true };

  /* ---- Router ------------------------------------------------ */

  // Map a location.hash like "#/services" -> "services". Defaults to "home".
  function pageFromHash() {
    var raw = (location.hash || '').replace(/^#\/?/, '').trim().toLowerCase();
    return PAGES.indexOf(raw) !== -1 ? raw : 'home';
  }

  function showPage(page) {
    PAGES.forEach(function (p) {
      var section = document.getElementById('page-' + p);
      if (section) section.classList.toggle('active', p === page);
    });

    // Active nav underline — drive every text nav link that points at this page.
    var links = document.querySelectorAll('.nav-link[data-nav]');
    for (var i = 0; i < links.length; i++) {
      links[i].classList.toggle('active', links[i].getAttribute('data-nav') === page);
    }

    // Show/hide the shared closing CTA band.
    var cta = document.getElementById('cta-band');
    if (cta) cta.classList.toggle('hidden', !!NO_CTA[page]);

    closeMobileNav();

    // Instant scroll to top on page switch.
    try { window.scrollTo({ top: 0, behavior: 'instant' }); }
    catch (e) { window.scrollTo(0, 0); }
  }

  function route() { showPage(pageFromHash()); }

  window.addEventListener('hashchange', route);

  /* ---- Mobile nav ------------------------------------------- */

  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('primary-nav');

  function closeMobileNav() {
    if (nav) nav.classList.remove('open');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  /* ---- Boot -------------------------------------------------- */

  // Normalize a bare "#" or empty hash to "#/" so the URL is always shareable.
  if (!location.hash || location.hash === '#') {
    if (history.replaceState) history.replaceState(null, '', '#/');
  }

  route();
})();
