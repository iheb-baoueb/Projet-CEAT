/**
 * Presentation Gallery & Map — CEAT
 * Gallery: swipeable image modal for 3 categories
 * Map: Leaflet/OpenStreetMap with clickable gouvernorat markers
 */

(function () {
  'use strict';

  /* ── GALLERY DATA ──────────────────────────────────────── */
  var galleries = {
    agrements: {
      title: "Agréments & Domaine d'intervention",
      images: [
        { src: 'img/presentation/photo2.png', caption: 'Agréé par le ministère de l’équipement depuis Mars 2000, inscrit sur la liste des ingénieurs conseils en fluide éligibles de participer dans les projets des bâtiments civils, et nous avons effectué plus des centaines des références au seins des établissements de l’enseignement scolaires, secondaires, supérieur, hospitaliers, des complexes culturels et sportifs, administratifs et sociaux ' },
        { src: 'img/presentation/photo3.jpg', caption: 'Auditeurs énergétique depuis 2008, Inscrit sur la liste des auditeurs auprès de l’agence nationale de la maitrise d’énergie.' },
        { src: 'img/presentation/photo4.jpg', caption: "Expert auprès des assurances depuis 2005, Inscrit sur la liste des experts de la fédération Tunisienne des Sociétés d’assurances " },
        { src: 'img/presentation/photo5.jpg', caption: "Expert au près les tribunaux depuis 2005, Inscrit sur la liste des experts judiciaires du ministère de la justice " }
      ]
    },
    formations: {
      title: 'Formations & Stages',
      images: [
        { src: 'img/presentation/photo6.jpg', caption: 'Attestation - GTZ - 2007' },
        { src: 'img/presentation/photo7.jpg', caption: 'Certificat de qualification - LG - 2006' },
        { src: 'img/presentation/photo8.jpg', caption: 'Diplôme - 2009' },
        { src: 'img/presentation/photo9.jpg', caption: 'Certificat de qualification - LG - 2007' },
        { src: 'img/presentation/photo10.jpg', caption: 'Certificat de qualification - LG - 2007' },
        { src: 'img/presentation/photo11.jpg', caption: 'Certificat - 2016' },
        { src: 'img/presentation/photo12.jpg', caption: 'Certificat de participation - 2017' }
      ]
    },
    salons: {
      title: 'Salons',
      images: [
        { src: 'img/presentation/photo15.jpg', caption: 'Salon BATIMENT INTERCLIMAT "PARIS" ' },
        { src: 'img/presentation/photo17.jpg', caption: 'Salon BATIMENT INTERCLIMAT "PARIS 2002"' },
        { src: 'img/presentation/photo16.jpg', caption: 'Salon BATIMENT INTERCLIMAT "PARIS 2004" ' },
        { src: 'img/presentation/photo13.jpg', caption: 'Salon BATIMENT INTERCLIMAT "PARIS  2015" ' },
        { src: 'img/presentation/photo21.jpg', caption: 'Salon CLIMATIZACION "MADRID 2005"' },
        { src: 'img/presentation/photo23.jpg', caption: 'Salon Expocomfort "MILAN 2014"' },
        { src: 'img/presentation/photo14.jpg', caption: 'Salon Expocomfort "MILAN 2016" ' },
        { src: 'img/presentation/photo18.jpg', caption: 'Salon BATIMAGHREB "TUNIS 2021" Les 5eme Conventions  d\'affaires' },
        { src: 'img/presentation/photo19.jpg', caption: 'Salon ISH "Francfort"' },
        { src: 'img/presentation/photo22.jpg', caption: 'CARTHAGE 2012 Salon Professionnel de la Construction et du Batiment' },
        { src: 'img/presentation/photo24.JPG', caption: 'Exposition technique' },
        { src: 'img/presentation/photo26.JPG', caption: 'Salon international ' },
        { src: 'img/presentation/photo27.JPG', caption: 'Salon international ' },
        { src: 'img/presentation/photo28.JPG', caption: 'Salon international ' }
      ]
    }
  };

  /* ── GOUVERNORAT DATA (lat / lng / villes) ─────────────── */
  var gouvernorats = [
    { gov: 'Bizerte', lat: 37.27, lng: 9.87, cities: 'Bizerte, Manzel Jmil, Elaalia, Ras Jbal' },
    { gov: 'Ariana', lat: 36.90, lng: 10.11, cities: 'Riadh Elandalous, Sidi Thabet' },
    { gov: 'Tunis', lat: 36.82, lng: 10.20, cities: 'Tunis, Ghmmarth' },
    { gov: 'Ben Arous', lat: 36.73, lng: 10.28, cities: 'Mourouj 6, Borj Cedria' },
    { gov: 'Nabeul', lat: 36.45, lng: 10.74, cities: 'Nabeul, Slimene, Tazarka, Korba' },
    { gov: 'Zaghouan', lat: 36.40, lng: 10.14, cities: 'Zriba, Saouaf' },
    { gov: 'Siliana', lat: 36.08, lng: 9.37, cities: 'Gaafour, Bouaarada, Ain Bousaadia' },
    { gov: 'Kairouan', lat: 35.67, lng: 10.10, cities: 'Kairouan, Nasrallah, Haffouz, Sbikha, Rakkada, Elhajeb, Boouhajla, Chbika, Chrarda' },
    { gov: 'Sousse', lat: 35.90, lng: 10.64, cities: 'Sousse, Kessibet, Sidi Elheni, Kalaa Sghira, Thrayett, Enfidha, Kondar, Akkouda' },
    { gov: 'Monastir', lat: 35.77, lng: 10.87, cities: 'Monastir, Khniss, Ksibetelmediouni, Bannene, Bodheur, Touza, Beni Hassen, Bembla, Menzel Ennour, Jemmal, Zarmedine, Menzel Hayett, Lamta, Sayada, Bouhjar, Ksar Helal, Moknine, Laamiret, Teboulba, Bekalta, Ouerdanine' },
    { gov: 'Mahdia', lat: 35.50, lng: 11.07, cities: 'Mahdia, Chebba, Sidi Alouen, Awled Chemakh, Chorben, Souassi, Eljam, Ksour Essef, Salakta' },
    { gov: 'Sfax', lat: 34.74, lng: 10.76, cities: 'Sfax, Teniour, Chihia' },
    { gov: 'Gabes', lat: 33.88, lng: 9.86, cities: 'Matmata Eljadida' },
    { gov: 'Tataouine', lat: 32.93, lng: 10.45, cities: 'Tataouine' }
  ];

  /* ── MARKER STYLES (bleu / blanc — pas de vert) ────────── */
  var styleDefault = {
    radius: 13,
    fillColor: '#3a51d1',
    color: '#13216e',
    weight: 2,
    opacity: 1,
    fillOpacity: 0.88
  };

  var styleHover = {
    radius: 16,
    fillColor: '#5a70e8',
    color: '#13216e',
    weight: 2.5,
    opacity: 1,
    fillOpacity: 1
  };

  var styleSelected = {
    radius: 18,
    fillColor: '#13216e',
    color: '#f4c542',
    weight: 3,
    opacity: 1,
    fillOpacity: 1
  };

  /* ── STATE ─────────────────────────────────────────────── */
  var currentGallery = null;
  var currentIndex = 0;
  var touchStartX = 0;
  var leafletMap = null;
  var markers = {};
  var selectedGov = null;

  /* ── DOM REFS ───────────────────────────────────────────── */
  var galleryModal = document.getElementById('pres-gallery-modal');
  var modalTitle = document.getElementById('pres-modal-title');
  var currentImg = document.getElementById('pres-current-img');
  var imgCaption = document.getElementById('pres-img-caption');
  var dotsNav = document.getElementById('pres-dots-nav');
  var counter = document.getElementById('pres-counter');
  var btnPrev = document.getElementById('pres-prev');
  var btnNext = document.getElementById('pres-next');
  var btnClose = document.getElementById('pres-modal-close');
  var mapModal = document.getElementById('pres-map-modal');
  var btnMapClose = document.getElementById('pres-map-close');
  var govList = document.getElementById('pres-gov-list');
  var mapInfo = document.getElementById('pres-map-info');

  /* ═══════════════════════════════════════════════════════════
     GALLERY LOGIC
  ═══════════════════════════════════════════════════════════ */
  function openGallery(key) {
    currentGallery = galleries[key];
    currentIndex = 0;
    modalTitle.textContent = currentGallery.title;
    buildDots();
    showImage(0);
    galleryModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    document.body.classList.add('modal-open');
  }

  function closeGallery() {
    galleryModal.classList.remove('active');
    document.body.style.overflow = '';
    document.body.classList.remove('modal-open');
    currentImg.src = '';
  }

  function showImage(idx) {
    var imgs = currentGallery.images;
    if (idx < 0) idx = imgs.length - 1;
    if (idx >= imgs.length) idx = 0;
    currentIndex = idx;

    currentImg.style.opacity = '0';
    currentImg.style.transform = 'scale(0.96)';

    setTimeout(function () {
      currentImg.src = imgs[idx].src;
      imgCaption.textContent = imgs[idx].caption;
      counter.textContent = (idx + 1) + ' / ' + imgs.length;

      var finalizeImg = function () {
        currentImg.style.opacity = '1';
        currentImg.style.transform = 'scale(1)';
      };

      currentImg.onload = finalizeImg;
      currentImg.onerror = finalizeImg; // Ensure it shows even if broken link

      if (currentImg.complete) {
        finalizeImg();
      }
    }, 120);

    updateDots(idx);
  }

  function buildDots() {
    dotsNav.innerHTML = '';
    currentGallery.images.forEach(function (_, i) {
      var dot = document.createElement('span');
      dot.className = 'pres-dot';
      dot.addEventListener('click', function () { showImage(i); });
      dotsNav.appendChild(dot);
    });
  }

  function updateDots(idx) {
    dotsNav.querySelectorAll('.pres-dot').forEach(function (d, i) {
      d.classList.toggle('active', i === idx);
    });
  }

  /* ═══════════════════════════════════════════════════════════
     MAP LOGIC  (Leaflet / OpenStreetMap)
  ═══════════════════════════════════════════════════════════ */
  function openMap() {
    mapModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    document.body.classList.add('modal-open');
    buildGovList();
    resetMapInfo();

    if (!leafletMap) {
      setTimeout(initLeaflet, 400); // wait for modal animation to finish
    } else {
      setTimeout(function () { leafletMap.invalidateSize(); }, 400);
    }
  }

  function closeMap() {
    mapModal.classList.remove('active');
    document.body.style.overflow = '';
    document.body.classList.remove('modal-open');
    resetMapInfo();
    deselectAll();
    if (govList) {
      govList.querySelectorAll('li').forEach(function (li) {
        li.classList.remove('active');
      });
    }
  }

  function initLeaflet() {
    if (leafletMap || !window.L) return;

    leafletMap = L.map('pres-leaflet-map', {
      center: [35.2, 9.8],
      zoom: 6,
      zoomControl: true,
      scrollWheelZoom: true
    });

    /* OpenStreetMap tiles — free, no API key */
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 18
    }).addTo(leafletMap);

    /* Add a CircleMarker + permanent tooltip per gouvernorat */
    gouvernorats.forEach(function (g) {
      var marker = L.circleMarker([g.lat, g.lng], styleDefault);

      marker.bindTooltip(g.gov, {
        permanent: true,
        direction: 'top',
        offset: [0, -15],
        className: 'pres-map-tooltip'
      });

      marker.addTo(leafletMap);

      marker.on('mouseover', function () {
        if (selectedGov !== g.gov) marker.setStyle(styleHover);
      });
      marker.on('mouseout', function () {
        if (selectedGov !== g.gov) marker.setStyle(styleDefault);
      });
      marker.on('click', function () {
        selectGov(g.gov, g.cities, marker);
        syncListSelection(g.gov);
      });

      markers[g.gov] = marker;
    });

    leafletMap.invalidateSize();
  }

  function selectGov(govName, cities, marker) {
    deselectAll();
    selectedGov = govName;

    if (marker) {
      marker.setStyle(styleSelected);
      marker.bringToFront();
    }

    var citiesArr = cities.split(',').map(function (c) { return c.trim(); });
    mapInfo.innerHTML =
      '<div class="pres-map-info-content">' +
      '<h4><i class="lnr lnr-map-marker"></i> ' + govName + '</h4>' +
      '<ul>' +
      citiesArr.map(function (c) { return '<li>' + c + '</li>'; }).join('') +
      '</ul>' +
      '</div>';
  }

  function deselectAll() {
    Object.keys(markers).forEach(function (key) {
      markers[key].setStyle(styleDefault);
    });
    selectedGov = null;
  }

  function syncListSelection(govName) {
    if (!govList) return;
    govList.querySelectorAll('li').forEach(function (li) {
      li.classList.toggle('active', li.getAttribute('data-gov') === govName);
    });
    /* Scroll active item into view */
    var active = govList.querySelector('li.active');
    if (active) active.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  function buildGovList() {
    if (!govList) return;
    govList.innerHTML = '';
    gouvernorats.forEach(function (g) {
      var li = document.createElement('li');
      li.textContent = g.gov;
      li.setAttribute('data-gov', g.gov);

      li.addEventListener('click', function () {
        var marker = markers[g.gov];
        selectGov(g.gov, g.cities, marker);
        syncListSelection(g.gov);
        /* Fly to gouvernorat on map */
        if (leafletMap && marker) {
          leafletMap.flyTo([g.lat, g.lng], 9, { duration: 1 });
        }
      });

      govList.appendChild(li);
    });
  }

  function resetMapInfo() {
    if (!mapInfo) return;
    mapInfo.innerHTML =
      '<div class="pres-map-info-default">' +
      '<i class="lnr lnr-map-marker"></i>' +
      '<p>Cliquez sur un gouvernorat pour voir les villes des projets réalisés</p>' +
      '</div>';
  }

  /* ── SWIPE (touch) ──────────────────────────────────────── */
  var imgWrap = document.querySelector('.pres-img-wrap');
  if (imgWrap) {
    imgWrap.addEventListener('touchstart', function (e) {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    imgWrap.addEventListener('touchend', function (e) {
      var diff = touchStartX - e.changedTouches[0].screenX;
      if (Math.abs(diff) > 50) {
        showImage(diff > 0 ? currentIndex + 1 : currentIndex - 1);
      }
    }, { passive: true });
  }

  /* ── KEYBOARD ───────────────────────────────────────────── */
  document.addEventListener('keydown', function (e) {
    if (galleryModal && galleryModal.classList.contains('active')) {
      if (e.key === 'ArrowRight') showImage(currentIndex + 1);
      if (e.key === 'ArrowLeft') showImage(currentIndex - 1);
      if (e.key === 'Escape') closeGallery();
    }
    if (mapModal && mapModal.classList.contains('active')) {
      if (e.key === 'Escape') closeMap();
    }
  });

  /* ── CLICK LISTENERS ────────────────────────────────────── */
  document.querySelectorAll('.pres-box').forEach(function (box) {
    box.addEventListener('click', function () {
      var key = box.getAttribute('data-gallery');
      if (key === 'map') openMap();
      else if (galleries[key]) openGallery(key);
    });
  });

  if (btnPrev) btnPrev.addEventListener('click', function () { showImage(currentIndex - 1); });
  if (btnNext) btnNext.addEventListener('click', function () { showImage(currentIndex + 1); });
  if (btnClose) btnClose.addEventListener('click', closeGallery);
  if (btnMapClose) btnMapClose.addEventListener('click', closeMap);

  if (galleryModal) {
    galleryModal.addEventListener('click', function (e) {
      if (e.target === galleryModal) closeGallery();
    });
  }
  if (mapModal) {
    mapModal.addEventListener('click', function (e) {
      if (e.target === mapModal) closeMap();
    });
  }

})();
