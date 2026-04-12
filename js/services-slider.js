/**
 * Services Slider Script
 * Adds a fading background image slider to the #services section
 */
(function() {
  'use strict';

  var slider = document.getElementById('services-slider');
  if (!slider) return;

  var images = [
    '30.jpg', '32.png', '33.png', '34.png', '35.png', '36.png', 
    '37.png', '38.png', '39.png', '40.png', '41.png', '42.png', '45.png'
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
