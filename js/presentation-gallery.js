/**
 * Presentation Gallery & Map — CEAT
 * Nouveau design : modal plein écran
 *   GAUCHE : slider d'images automatique (auto-play toutes les 5s)
 *   DROITE : contenu textuel fixe par catégorie
 * La carte Leaflet (Lieux des projets) reste inchangée.
 */

(function () {
  'use strict';

  /* ══════════════════════════════════════════════════════════════
     DATA : images + texte pour chaque catégorie
  ══════════════════════════════════════════════════════════════ */
  var galleries = {

    agrements: {
      title: "Agréments & Domaines d'Intervention",
      eyebrow: "Présentation CEAT",
      images: [
        { src: "img/presentation/AGREMENTS ET DOMAINES D'INTERVENTION/photo1.png" },
        { src: "img/presentation/AGREMENTS ET DOMAINES D'INTERVENTION/photo2.png" },
        { src: "img/presentation/AGREMENTS ET DOMAINES D'INTERVENTION/photo3.jpg" },
        { src: "img/presentation/AGREMENTS ET DOMAINES D'INTERVENTION/photo4.jpg" },
        { src: "img/presentation/AGREMENTS ET DOMAINES D'INTERVENTION/photo5.jpg" },
        { src: "img/presentation/AGREMENTS ET DOMAINES D'INTERVENTION/photo6.png" },
        { src: "img/presentation/AGREMENTS ET DOMAINES D'INTERVENTION/photo7.png" },
        { src: "img/presentation/AGREMENTS ET DOMAINES D'INTERVENTION/photo8.png" }
      ],
      content: [
        {
          icon: 'lnr-license',
          titre: 'Agrément Ministère de l\'Équipement',
          texte: 'Agréé par le Ministère de l\'Équipement depuis mars 2000, inscrit sur la liste des ingénieurs-conseils en fluides habilités à participer aux projets de bâtiments civils. Nous avons réalisé plusieurs centaines de références au sein des établissements d\'enseignement primaire, secondaire et supérieur, ainsi que dans les établissements hospitaliers, les complexes culturels et sportifs, et les bâtiments administratifs et sociaux.'
        },
        {
          icon: 'lnr-briefcase',
          titre: 'Expert auprès des Tribunaux',
          texte: 'Expert auprès des tribunaux depuis 2005, inscrit sur la liste des experts judiciaires du Ministère de la Justice.'
        },
        {
          icon: 'lnr-shield',
          titre: 'Expert auprès des Assurances',
          texte: 'Expert auprès des assurances depuis 2005, inscrit sur la liste des experts de la Fédération Tunisienne des Sociétés d\'Assurances.'
        },
        {
          icon: 'lnr-bolt',
          titre: 'Auditeur Énergétique',
          texte: 'Auditeur énergétique depuis 2008, inscrit sur la liste des auditeurs agréés auprès de l\'Agence Nationale pour la Maîtrise de l\'Énergie.'
        },
        {
          icon: 'lnr-sun',
          titre: 'Programme PROSOL Tunisie',
          texte: 'Inscrit sur la liste des prescripteurs et contrôleurs techniques de l\'ANME, habilités à intervenir dans le cadre des mécanismes d\'appui pour les installations solaires collectives du programme PROSOL Tunisie.'
        }
      ]
    },

    formations: {
      title: 'Formations & Stages',
      eyebrow: 'Développement Professionnel',
      images: [
        { src: 'img/presentation/FORMATIONS & STAGES/photo6.jpg' },
        { src: 'img/presentation/FORMATIONS & STAGES/photo7.jpg' },
        { src: 'img/presentation/FORMATIONS & STAGES/photo8.jpg' },
        { src: 'img/presentation/FORMATIONS & STAGES/photo9.jpg' },
        { src: 'img/presentation/FORMATIONS & STAGES/photo10.jpg' },
        { src: 'img/presentation/FORMATIONS & STAGES/photo11.jpg' },
        { src: 'img/presentation/FORMATIONS & STAGES/photo 12.jpg' }
      ],
      content: [
        {
          icon: 'lnr-map-marker',
          titre: 'Robinetteries Économiques — Normandie, Avril 2005',
          texte: 'Stage sur les robinetteries économiques, organisé en Normandie, Nord de la France.'
        },
        {
          icon: 'lnr-map-marker',
          titre: 'Canalisations PVC-C — Le Havre, Juin 2005',
          texte: 'Stage sur les canalisations en PVC-C, organisé au Havre, Nord de la France.'
        },
        {
          icon: 'lnr-map-marker',
          titre: 'Expertise & Dispute Boards — Paris, Décembre 2006',
          texte: 'Stage sur les règlements d\'expertise ainsi que les procédures relatives aux Dispute Boards, organisé par la Chambre de Commerce Internationale à Paris.'
        },
        {
          icon: 'lnr-map-marker',
          titre: 'Climatisation VRV — Dubaï, Juillet 2007',
          texte: 'Stage sur les systèmes de climatisation VRV à Dubaï.'
        },
        {
          icon: 'lnr-graduation-hat',
          titre: 'Énergie Solaire — ANME / GTZ, Janv.–Mars 2007',
          texte: 'Formation sur la conception et le dimensionnement des installations collectives de chauffage de l\'eau par l\'énergie solaire, organisée par l\'ANME avec l\'appui de la Coopération Technique Allemande (GTZ).'
        },
        {
          icon: 'lnr-graduation-hat',
          titre: 'Énergies Renouvelables — Strasbourg, Juin 2009',
          texte: 'Formation sur les énergies renouvelables au Centre de Formation International de la société De Dietrich à Strasbourg.'
        }
      ]
    },

    salons: {
      title: 'Salons Professionnels',
      eyebrow: 'Veille Technologique & Rayonnement International',
      images: [
        { src: 'img/presentation/SALONS/1000022872.jpg' },
        { src: 'img/presentation/SALONS/1000022917.jpg' },
        { src: 'img/presentation/SALONS/13.jpg' },
        { src: 'img/presentation/SALONS/14.jpg' },
        { src: 'img/presentation/SALONS/15.jpg' },
        { src: 'img/presentation/SALONS/16.jpg' },
        { src: 'img/presentation/SALONS/17.jpg' },
        { src: 'img/presentation/SALONS/18.jpg' },
        { src: 'img/presentation/SALONS/19.jpg' },
        { src: 'img/presentation/SALONS/20.jpg' },
        { src: 'img/presentation/SALONS/20250115_121404.jpg' },
        { src: 'img/presentation/SALONS/21.jpg' },
        { src: 'img/presentation/SALONS/22.jpg' },
        { src: 'img/presentation/SALONS/23.jpg' },
        { src: 'img/presentation/SALONS/24.JPG' },
        { src: 'img/presentation/SALONS/26.JPG' },
        { src: 'img/presentation/SALONS/27.JPG' },
        { src: 'img/presentation/SALONS/28.JPG' },
        { src: 'img/presentation/SALONS/66e9bfa3-7098-48b7-b3fd-ae229a754119-1_all_3391.jpg' },
        { src: 'img/presentation/SALONS/66e9bfa3-7098-48b7-b3fd-ae229a754119-1_all_3395.jpg' },
        { src: 'img/presentation/SALONS/66e9bfa3-7098-48b7-b3fd-ae229a754119-1_all_3396.jpg' }
      ],
      content: [
        {
          icon: 'lnr-apartment',
          titre: 'Salon INTERCLIMAT — Paris',
          texte: 'Participation aux éditions 2002, 2004, 2006, 2008, 2010 et 2012 du salon INTERCLIMAT à Paris, rendez-vous majeur des professionnels du génie climatique.'
        },
        {
          icon: 'lnr-apartment',
          titre: 'Salon BATIMAT INTERCLIMAT — Paris 2013 & 2015',
          texte: 'Présence au Salon BATIMAT INTERCLIMAT à Paris, l\'un des événements les plus importants du secteur du bâtiment et des installations techniques.'
        },
        {
          icon: 'lnr-apartment',
          titre: 'CARTHAGE 2012 — Tunisie',
          texte: 'Participation au Salon Professionnel de la Construction et du Bâtiment CARTHAGE 2012 en Tunisie.'
        },
        {
          icon: 'lnr-apartment',
          titre: 'Salon Expocomfort — Milan',
          texte: 'Participation aux éditions 2004, 2006, 2008, 2012 et 2014 du Salon Expocomfort de Milan, événement international de référence dans les domaines du confort thermique et des installations techniques.'
        },
        {
          icon: 'lnr-apartment',
          titre: 'Salon CLIMATIZACIÓN — Madrid 2005',
          texte: 'Participation au Salon CLIMATIZACIÓN de Madrid en 2005, dédié aux systèmes de climatisation et de traitement de l\'air.'
        },
        {
          icon: 'lnr-apartment',
          titre: 'Salon ISH — Francfort 2020',
          texte: 'Participation au Salon international ISH de Francfort en 2020, l\'un des plus grands salons mondiaux dédiés aux technologies du bâtiment, de l\'énergie et de la climatisation.'
        },
        {
          icon: 'lnr-apartment',
          titre: 'Salon BATIMAGHREB — Tunis 2021',
          texte: 'Présence au Salon BATIMAGHREB à Tunis en 2021, dans le cadre des 5èmes Conventions d\'Affaires, confirmant notre engagement dans le développement des échanges professionnels.'
        }
      ]
    }
  };

  /* ══════════════════════════════════════════════════════════════
     CARTE / GOUVERNORATS (inchangé)
  ══════════════════════════════════════════════════════════════ */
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

  var styleDefault = { radius: 13, fillColor: '#3a51d1', color: '#13216e', weight: 2, opacity: 1, fillOpacity: 0.88 };
  var styleHover = { radius: 16, fillColor: '#5a70e8', color: '#13216e', weight: 2.5, opacity: 1, fillOpacity: 1 };
  var styleSelected = { radius: 18, fillColor: '#13216e', color: '#f4c542', weight: 3, opacity: 1, fillOpacity: 1 };

  /* ══════════════════════════════════════════════════════════════
     STATE
  ══════════════════════════════════════════════════════════════ */
  var currentGallery = null;
  var currentIndex = 0;
  var autoTimer = null;
  var touchStartX = 0;
  var leafletMap = null;
  var markers = {};
  var selectedGov = null;
  var activeTileLayer = null;
  var tileErrorCount = 0;
  var localMapOverlay = null;

  /* ══════════════════════════════════════════════════════════════
     DOM REFS
  ══════════════════════════════════════════════════════════════ */
  var fsModal = document.getElementById('pres-gallery-modal');
  var fsImgTrack = document.getElementById('pres-fs-img-track');
  var fsTitle = document.getElementById('pres-modal-title');
  var fsTextBody = document.getElementById('pres-text-body');
  var fsCounter = document.getElementById('pres-counter');
  var fsDotsWrap = document.getElementById('pres-dots-nav');
  var btnPrev = document.getElementById('pres-prev');
  var btnNext = document.getElementById('pres-next');
  var btnClose = document.getElementById('pres-modal-close');

  var mapModal = document.getElementById('pres-map-modal');
  var btnMapClose = document.getElementById('pres-map-close');
  var govList = document.getElementById('pres-gov-list');
  var mapInfo = document.getElementById('pres-map-info');

  /* ══════════════════════════════════════════════════════════════
     GALLERY — OPEN / CLOSE
  ══════════════════════════════════════════════════════════════ */
  function openGallery(key) {
    currentGallery = galleries[key];
    if (!currentGallery) return;

    // Remplir titre et texte fixe
    if (fsTitle) fsTitle.textContent = currentGallery.title;
    if (fsTextBody) renderTextContent(currentGallery.content);

    // Construire les slides images
    buildImgSlides(currentGallery.images);
    buildDots(currentGallery.images.length);
    goToSlide(0, false);

    // Ouvrir modal
    fsModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    document.body.classList.add('modal-open');

    startAutoPlay();
  }

  function closeGallery() {
    if (!fsModal) return;
    fsModal.classList.remove('active');
    document.body.style.overflow = '';
    document.body.classList.remove('modal-open');
    stopAutoPlay();
    if (fsImgTrack) fsImgTrack.innerHTML = '';
  }

  /* ══════════════════════════════════════════════════════════════
     GALLERY — SLIDER
  ══════════════════════════════════════════════════════════════ */
  function buildImgSlides(images) {
    if (!fsImgTrack) return;
    fsImgTrack.innerHTML = '';
    images.forEach(function (img, i) {
      var el = document.createElement('div');
      el.className = 'pres-fs-slide' + (i === 0 ? ' active' : '');
      el.style.backgroundImage = 'url("' + img.src.replace(/"/g, '\\"') + '")';
      fsImgTrack.appendChild(el);
    });
  }

  function goToSlide(idx, animate) {
    if (!currentGallery) return;
    var total = currentGallery.images.length;
    if (idx < 0) idx = total - 1;
    if (idx >= total) idx = 0;
    currentIndex = idx;

    // Update slides
    var slides = fsImgTrack ? fsImgTrack.querySelectorAll('.pres-fs-slide') : [];
    slides.forEach(function (s, i) {
      s.classList.toggle('active', i === idx);
    });

    // Update dots & counter
    updateDots(idx);
    if (fsCounter) fsCounter.textContent = (idx + 1) + ' / ' + total;
  }

  function buildDots(total) {
    if (!fsDotsWrap) return;
    fsDotsWrap.innerHTML = '';
    for (var i = 0; i < total; i++) {
      (function (idx) {
        var dot = document.createElement('span');
        dot.className = 'pres-fs-dot';
        dot.addEventListener('click', function () {
          goToSlide(idx, true);
          resetAutoPlay();
        });
        fsDotsWrap.appendChild(dot);
      })(i);
    }
  }

  function updateDots(idx) {
    if (!fsDotsWrap) return;
    fsDotsWrap.querySelectorAll('.pres-fs-dot').forEach(function (d, i) {
      d.classList.toggle('active', i === idx);
    });
  }

  function startAutoPlay() {
    stopAutoPlay();
    autoTimer = setInterval(function () {
      goToSlide(currentIndex + 1, true);
    }, 3000);
  }

  function stopAutoPlay() {
    if (autoTimer) { clearInterval(autoTimer); autoTimer = null; }
  }

  function resetAutoPlay() {
    stopAutoPlay();
    startAutoPlay();
  }

  /* ══════════════════════════════════════════════════════════════
     GALLERY — TEXTE FIXE À DROITE
  ══════════════════════════════════════════════════════════════ */
  function renderTextContent(items) {
    if (!fsTextBody || !items) return;
    var html = '';
    items.forEach(function (item) {
      html += '<div class="pres-fs-item">' +
        '<div class="pres-fs-item-icon"><i class="lnr ' + item.icon + '"></i></div>' +
        '<div class="pres-fs-item-body">' +
        '<h4>' + item.titre + '</h4>' +
        '<p>' + item.texte + '</p>' +
        '</div>' +
        '</div>';
    });
    fsTextBody.innerHTML = html;
  }

  /* ══════════════════════════════════════════════════════════════
     CARTE (inchangée)
  ══════════════════════════════════════════════════════════════ */
  function openMap() {
    mapModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    document.body.classList.add('modal-open');
    buildGovList();
    resetMapInfo();
    setTimeout(function () {
      if (!leafletMap) initLeaflet();
      else leafletMap.invalidateSize({ pan: false });
    }, 250);
  }

  function closeMap() {
    mapModal.classList.remove('active');
    document.body.style.overflow = '';
    document.body.classList.remove('modal-open');
    resetMapInfo();
    deselectAll();
    if (govList) govList.querySelectorAll('li').forEach(function (li) { li.classList.remove('active'); });
    var staticMarkers = mapModal.querySelectorAll('.pres-static-marker');
    staticMarkers.forEach(function (marker) { marker.classList.remove('active'); });
  }

  function initLeaflet() {
    if (leafletMap) return;
    var leafletStylesLoaded = Array.prototype.some.call(document.styleSheets, function (stylesheet) {
      return stylesheet.href && stylesheet.href.indexOf('leaflet.css') !== -1;
    });
    if (!window.L || !leafletStylesLoaded) {
      showStaticMapFallback();
      return;
    }
    leafletMap = L.map('pres-leaflet-map', { center: [35.2, 9.8], zoom: 6, zoomControl: true, scrollWheelZoom: true });
    addTileLayer(0);

    gouvernorats.forEach(function (g) {
      var marker = L.circleMarker([g.lat, g.lng], styleDefault);
      marker.bindTooltip(g.gov, { permanent: false, sticky: true, direction: 'top', offset: [0, -15], className: 'pres-map-tooltip' });
      marker.addTo(leafletMap);
      marker.on('mouseover', function () { if (selectedGov !== g.gov) marker.setStyle(styleHover); });
      marker.on('mouseout', function () { if (selectedGov !== g.gov) marker.setStyle(styleDefault); });
      marker.on('click', function () { selectGov(g.gov, g.cities, marker); syncListSelection(g.gov); });
      markers[g.gov] = marker;
    });
    leafletMap.invalidateSize({ pan: false });
  }

  function addTileLayer(providerIndex) {
    var providers = [
      {
        url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
        options: {
          maxZoom: 19,
          attribution: 'Tiles &copy; Esri, Garmin, FAO, NOAA, USGS and GIS User Community; &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }
      },
      {
        url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
        options: {
          subdomains: 'abc',
          maxZoom: 19,
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }
      }
    ];

    if (providerIndex >= providers.length) {
      showLocalMapFallback();
      return;
    }

    if (activeTileLayer) leafletMap.removeLayer(activeTileLayer);
    if (localMapOverlay) {
      leafletMap.removeLayer(localMapOverlay);
      localMapOverlay = null;
    }
    tileErrorCount = 0;

    var layer = L.tileLayer(providers[providerIndex].url, providers[providerIndex].options);
    activeTileLayer = layer;
    layer.on('tileerror', function () {
      if (activeTileLayer !== layer) return;
      tileErrorCount += 1;
      if (tileErrorCount >= 4) addTileLayer(providerIndex + 1);
    });
    layer.addTo(leafletMap);
  }

  function showLocalMapFallback() {
    if (activeTileLayer) {
      leafletMap.removeLayer(activeTileLayer);
      activeTileLayer = null;
    }
    if (!localMapOverlay) {
      localMapOverlay = L.imageOverlay(
        'img/presentation/tunisia-governorates-map.svg',
        [[30.0, 7.3], [37.8, 11.8]],
        { attribution: 'Carte &copy; Jarke / <a href="https://commons.wikimedia.org/wiki/File:Governorates_of_Tunisia_blank.svg" target="_blank" rel="noopener">Wikimedia Commons</a> — <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener">CC BY-SA 3.0</a>' }
      ).addTo(leafletMap);
    }
  }

  function showStaticMapFallback() {
    var mapElement = document.getElementById('pres-leaflet-map');
    if (!mapElement) return;
    mapElement.classList.add('pres-static-map');
    mapElement.innerHTML = '';

    var image = document.createElement('img');
    image.src = 'img/presentation/tunisia-governorates-map.svg';
    image.alt = 'Carte des gouvernorats de Tunisie avec leurs limites administratives';
    image.addEventListener('load', positionStaticMapMarkers);
    mapElement.appendChild(image);

    gouvernorats.forEach(function (g) {
      var marker = document.createElement('button');
      marker.type = 'button';
      marker.className = 'pres-static-marker';
      marker.textContent = g.gov;
      marker.setAttribute('data-gov', g.gov);
      marker.setAttribute('data-lat', g.lat);
      marker.setAttribute('data-lng', g.lng);
      marker.setAttribute('aria-label', 'Afficher les villes de ' + g.gov);
      marker.addEventListener('click', function () {
        selectGov(g.gov, g.cities, null);
        syncListSelection(g.gov);
        mapElement.querySelectorAll('.pres-static-marker').forEach(function (item) {
          item.classList.toggle('active', item === marker);
        });
      });
      mapElement.appendChild(marker);
    });

    var credit = document.createElement('a');
    credit.className = 'pres-map-fallback-credit';
    credit.href = 'https://commons.wikimedia.org/wiki/File:Governorates_of_Tunisia_blank.svg';
    credit.target = '_blank';
    credit.rel = 'noopener';
    credit.textContent = 'Carte : Jarke / Wikimedia Commons, CC BY-SA 3.0';
    mapElement.appendChild(credit);
    positionStaticMapMarkers();
  }

  function positionStaticMapMarkers() {
    var mapElement = document.getElementById('pres-leaflet-map');
    if (!mapElement || !mapElement.classList.contains('pres-static-map')) return;
    var image = mapElement.querySelector('img');
    if (!image || !image.naturalWidth || !mapElement.clientWidth || !mapElement.clientHeight) return;

    var imageRatio = image.naturalWidth / image.naturalHeight;
    var containerRatio = mapElement.clientWidth / mapElement.clientHeight;
    var fittedWidth = containerRatio > imageRatio ? mapElement.clientHeight * imageRatio : mapElement.clientWidth;
    var fittedHeight = fittedWidth / imageRatio;
    var offsetX = (mapElement.clientWidth - fittedWidth) / 2;
    var offsetY = (mapElement.clientHeight - fittedHeight) / 2;
    var north = mercatorY(37.8);
    var south = mercatorY(30.0);

    mapElement.querySelectorAll('.pres-static-marker').forEach(function (marker) {
      var longitudeRatio = (Number(marker.getAttribute('data-lng')) - 7.3) / 4.5;
      var latitudeRatio = (north - mercatorY(Number(marker.getAttribute('data-lat')))) / (north - south);
      marker.style.left = ((offsetX + longitudeRatio * fittedWidth) / mapElement.clientWidth * 100) + '%';
      marker.style.top = ((offsetY + latitudeRatio * fittedHeight) / mapElement.clientHeight * 100) + '%';
    });
  }

  function mercatorY(latitude) {
    var radians = latitude * Math.PI / 180;
    return Math.log(Math.tan(Math.PI / 4 + radians / 2));
  }

  function selectGov(govName, cities, marker) {
    deselectAll();
    selectedGov = govName;
    if (marker) { marker.setStyle(styleSelected); marker.bringToFront(); marker.openTooltip(); }
    var arr = cities.split(',').map(function (c) { return c.trim(); });
    mapInfo.innerHTML = '<div class="pres-map-info-content"><h4><i class="lnr lnr-map-marker"></i> ' + govName + '</h4><ul>' +
      arr.map(function (c) { return '<li>' + c + '</li>'; }).join('') + '</ul></div>';
  }

  function deselectAll() {
    Object.keys(markers).forEach(function (k) {
      markers[k].setStyle(styleDefault);
      markers[k].closeTooltip();
    });
    selectedGov = null;
  }

  function syncListSelection(govName) {
    if (!govList) return;
    govList.querySelectorAll('li').forEach(function (li) { li.classList.toggle('active', li.getAttribute('data-gov') === govName); });
    var mapElement = document.getElementById('pres-leaflet-map');
    if (mapElement) {
      mapElement.querySelectorAll('.pres-static-marker').forEach(function (marker) {
        marker.classList.toggle('active', marker.getAttribute('data-gov') === govName);
      });
    }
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
        if (leafletMap && marker) leafletMap.flyTo([g.lat, g.lng], 9, { duration: 1 });
      });
      govList.appendChild(li);
    });
  }

  function resetMapInfo() {
    if (!mapInfo) return;
    mapInfo.innerHTML = '<div class="pres-map-info-default"><i class="lnr lnr-map-marker"></i><p>Cliquez sur un gouvernorat pour voir les villes des projets réalisés</p></div>';
  }

  /* ══════════════════════════════════════════════════════════════
     EVENTS
  ══════════════════════════════════════════════════════════════ */
  // Navigation manuelle
  if (btnPrev) btnPrev.addEventListener('click', function () { goToSlide(currentIndex - 1, true); resetAutoPlay(); });
  if (btnNext) btnNext.addEventListener('click', function () { goToSlide(currentIndex + 1, true); resetAutoPlay(); });
  if (btnClose) btnClose.addEventListener('click', closeGallery);
  if (btnMapClose) btnMapClose.addEventListener('click', closeMap);

  // Clic hors modal
  if (fsModal) fsModal.addEventListener('click', function (e) { if (e.target === fsModal) closeGallery(); });
  if (mapModal) mapModal.addEventListener('click', function (e) { if (e.target === mapModal) closeMap(); });

  // Clavier
  document.addEventListener('keydown', function (e) {
    if (fsModal && fsModal.classList.contains('active')) {
      if (e.key === 'ArrowRight') { goToSlide(currentIndex + 1, true); resetAutoPlay(); }
      if (e.key === 'ArrowLeft') { goToSlide(currentIndex - 1, true); resetAutoPlay(); }
      if (e.key === 'Escape') closeGallery();
    }
    if (mapModal && mapModal.classList.contains('active') && e.key === 'Escape') closeMap();
  });

  // Swipe tactile
  if (fsModal) {
    fsModal.addEventListener('touchstart', function (e) { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
    fsModal.addEventListener('touchend', function (e) {
      var diff = touchStartX - e.changedTouches[0].screenX;
      if (Math.abs(diff) > 50) { goToSlide(diff > 0 ? currentIndex + 1 : currentIndex - 1, true); resetAutoPlay(); }
    }, { passive: true });
  }

  // Clic sur les boîtes de présentation
  document.querySelectorAll('.pres-box').forEach(function (box) {
    box.addEventListener('click', function () {
      var key = box.getAttribute('data-gallery');
      if (key === 'map') openMap();
      else if (galleries[key]) openGallery(key);
    });
  });

  window.addEventListener('resize', positionStaticMapMarkers);

  // Exposer openGallery pour le navbar dropdown (mot-ingenieur.js)
  window.__presOpenGallery = openGallery;
  window.__presOpenMap = openMap;

})();
