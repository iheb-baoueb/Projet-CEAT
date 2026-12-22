/* ============================================================
   MOT DE L'INGENIEUR — Image Slider + Navbar Dropdowns
   ============================================================ */
(function () {
  'use strict';

  /* -------------------------------------------------------
     1.  INGÉNIEUR SLIDER (bg + photo synchronisés)
  ------------------------------------------------------- */
  var ingBgSlides   = document.querySelectorAll('.ing-bg-slide');
  var ingPhotoSlides = document.querySelectorAll('.ing-photo-slide');
  var ingDots       = document.querySelectorAll('.ing-dot');
  var ingCurrent    = 0;
  var ingTotal      = ingBgSlides.length;
  var ingTimer      = null;

  function ingGoTo(index) {
    if (ingTotal === 0) return;
    // Remove active from all
    ingBgSlides.forEach(function (el) { el.classList.remove('active'); });
    ingPhotoSlides.forEach(function (el) { el.classList.remove('active'); });
    ingDots.forEach(function (el) { el.classList.remove('active'); });

    ingCurrent = (index + ingTotal) % ingTotal;

    ingBgSlides[ingCurrent].classList.add('active');
    if (ingPhotoSlides[ingCurrent]) ingPhotoSlides[ingCurrent].classList.add('active');
    if (ingDots[ingCurrent])        ingDots[ingCurrent].classList.add('active');
  }

  function ingStartTimer() {
    ingTimer = setInterval(function () {
      ingGoTo(ingCurrent + 1);
    }, 5000);
  }

  function ingResetTimer() {
    clearInterval(ingTimer);
    ingStartTimer();
  }

  // Dot click
  ingDots.forEach(function (dot) {
    dot.addEventListener('click', function () {
      var idx = parseInt(this.getAttribute('data-ing-slide'), 10);
      ingGoTo(idx);
      ingResetTimer();
    });
  });

  // Init
  if (ingTotal > 0) {
    ingGoTo(0);
    ingStartTimer();
  }


  /* -------------------------------------------------------
     2.  NAVBAR DROPDOWNS  (Présentation & Références)
         Scroll to section first, then open modal/gallery
  ------------------------------------------------------- */

  // ---- helper: smooth scroll to a section ----
  function scrollToSection(sectionId, callback) {
    var target = document.querySelector(sectionId);
    if (!target) { if (callback) callback(); return; }

    var navH = document.querySelector('.navbar') ? document.querySelector('.navbar').offsetHeight : 80;
    var targetTop = target.getBoundingClientRect().top + window.pageYOffset - navH;

    window.scrollTo({ top: targetTop, behavior: 'smooth' });

    // wait for scroll to finish (~700ms) then fire callback
    setTimeout(function () { if (callback) callback(); }, 750);
  }

  // ---- Présentation dropdown items → open gallery ----
  document.querySelectorAll('[data-open-gallery]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      var gallery = this.getAttribute('data-open-gallery');

      // Close any open submenu
      closeAllSubmenus();

      scrollToSection('#features', function () {
        // Find the matching pres-box and simulate a click
        var box = document.querySelector('.pres-box[data-gallery="' + gallery + '"]');
        if (box) box.click();
      });
    });
  });

  // ---- Références dropdown items → open ref modal ----
  document.querySelectorAll('[data-open-ref]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      var refType = this.getAttribute('data-open-ref');

      closeAllSubmenus();

      scrollToSection('#references', function () {
        var card = document.getElementById('ref-card-' + refType);
        if (card) card.click();
      });
    });
  });

  // ---- Close submenus helper ----
  function closeAllSubmenus() {
    document.querySelectorAll('.nav-dropdown.open').forEach(function (el) {
      el.classList.remove('open');
    });
  }

  // ---- Click outside to close ----
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.nav-dropdown')) {
      closeAllSubmenus();
    }
  });

  // ---- Mobile: toggle on click (touch devices) ----
  document.querySelectorAll('.nav-dropdown-toggle').forEach(function (toggle) {
    toggle.addEventListener('click', function (e) {
      // On mobile/touch, prevent link nav and toggle submenu
      if (window.innerWidth < 992) {
        var parent = this.closest('.nav-dropdown');
        var isOpen = parent.classList.contains('open');
        closeAllSubmenus();
        if (!isOpen) {
          e.preventDefault();
          parent.classList.add('open');
        }
      }
    });
  });

}());
