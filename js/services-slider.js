/**
 * Services Slider Script
 * Adds a fading background image slider to the #services section
 */
(function() {
  'use strict';

  var slider = document.getElementById('services-slider');
  if (!slider) return;

  var images = [
    '30.jpg', 
    'Local Chaufferie.png', 
    'Salle d\'opération.png', 
    'local eau glacee.png', 
    'local eau glacee2.png',
    'WhatsApp Image 2026-05-03 at 18.14.20 (1).jpeg',
    'WhatsApp Image 2026-05-03 at 18.14.20 (2).jpeg',
    'WhatsApp Image 2026-05-03 at 18.14.20 (3).jpeg',
    'WhatsApp Image 2026-05-03 at 18.14.20 (4).jpeg',
    'WhatsApp Image 2026-05-03 at 18.14.20 (5).jpeg',
    'WhatsApp Image 2026-05-03 at 18.14.20 (6).jpeg',
    'WhatsApp Image 2026-05-03 at 18.14.20.jpeg'
  ];

  var slides = [];

  // Create slide elements
  images.forEach(function(img, index) {
    var div = document.createElement('div');
    div.className = 'services-slide';
    
    // Set background image
    div.style.backgroundImage = 'url("img/services/' + img + '")';
    
    // Make first image visible
    if (index === 0) {
      div.classList.add('active');
    }
    
    slider.appendChild(div);
    slides.push(div);
  });

  var currentSlide = 0;

  // Change image every 4 seconds
  setInterval(function() {
    slides[currentSlide].classList.remove('active');
    
    currentSlide++;
    if (currentSlide >= slides.length) {
      currentSlide = 0;
    }
    
    slides[currentSlide].classList.add('active');
  }, 4000);

})();
