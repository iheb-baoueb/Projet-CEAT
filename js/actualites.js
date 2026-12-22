/**
 * Actualités Module - Interactive News Section V2.0
 * Enhanced with thumbnails, progress bar, swipe gestures, and smooth transitions
 */

class ActualitesManager {
  constructor() {
    this.modal = document.getElementById('actualite-modal');
    this.modalClose = document.querySelector('.actualite-modal-close');
    this.imagesContainer = document.getElementById('actualite-images-container');
    this.carouselDotsContainer = document.getElementById('carousel-dots');
    this.thumbnailsContainer = document.getElementById('carousel-thumbnails');
    this.progressBar = document.getElementById('carousel-progress');
    this.counterText = document.getElementById('counter-text');
    this.currentProjectId = null;
    this.currentImageIndex = 0;
    this.images = [];
    this.projectsData = {};
    this.autoPlayInterval = null;
    this.progressInterval = null;
    this.slideDuration = 4500; // 4.5 seconds per slide
    this.progressStep = 30; // Update progress every 30ms

    // Touch/swipe tracking
    this.touchStartX = 0;
    this.touchStartY = 0;
    this.touchEndX = 0;
    this.isSwiping = false;

    this.init();
  }

  init() {
    this.loadStaticData();
    this.attachEventListeners();
    this.setupIntersectionObserver();
  }

  loadStaticData() {
    this.projectsData = {
      'foyer-ibn-rachik': {
        title: 'Foyer Ibn Rachik',
        images: [
          'img/ACTUALITES/FOYER%20IBN%20RACHIK/1000027617.jpg',
          'img/ACTUALITES/FOYER%20IBN%20RACHIK/ChatGPT%20Image%205%20mai%202026,%2010_18_47.png',
          'img/ACTUALITES/FOYER%20IBN%20RACHIK/ChatGPT%20Image%205%20mai%202026,%2010_23_15.png',
          'img/ACTUALITES/FOYER%20IBN%20RACHIK/ChatGPT%20Image%207%20mai%202026,%2012_10_35.png',
          'img/ACTUALITES/FOYER%20IBN%20RACHIK/ChatGPT%20Image%207%20mai%202026,%2012_14_44.png',
          'img/ACTUALITES/FOYER%20IBN%20RACHIK/ChatGPT%20Image%207%20mai%202026,%2012_28_16.png',
          'img/ACTUALITES/FOYER%20IBN%20RACHIK/ChatGPT%20Image%207%20mai%202026,%2012_31_39.png',
          'img/ACTUALITES/FOYER%20IBN%20RACHIK/WhatsApp%20Image%202026-05-08%20at%2016.54.07.jpeg'
        ]
      },
      'immeuble-ruspina': {
        title: 'Immeuble Ruspina SNIT',
        images: [
          'img/ACTUALITES/IMMEUBLE%20RUSPINA%20SNIT/WhatsApp%20Image%202026-01-29%20at%2014.58.55.jpeg',
          'img/ACTUALITES/IMMEUBLE%20RUSPINA%20SNIT/WhatsApp%20Image%202026-01-29%20at%2014.58.56.jpeg',
          'img/ACTUALITES/IMMEUBLE%20RUSPINA%20SNIT/WhatsApp%20Image%202026-01-29%20at%2014.58.59.jpeg'
        ]
      },
      'maternite-bizerte': {
        title: 'Maternité de Bizerte',
        images: [
          'img/ACTUALITES/MATERNITE%20DE%20BIZERTE/Maternité%20de%20Bizerte.png',
          'img/ACTUALITES/MATERNITE%20DE%20BIZERTE/Local%20Chaufferie.png',
          'img/ACTUALITES/MATERNITE%20DE%20BIZERTE/Salle%20d\'opération.png',
          'img/ACTUALITES/MATERNITE%20DE%20BIZERTE/local%20eau%20glacee.png',
          'img/ACTUALITES/MATERNITE%20DE%20BIZERTE/local%20eau%20glacee2.png'
        ]
      },
      'piscine-municipale': {
        title: 'Piscine Municipale',
        images: [
          'img/ACTUALITES/PISCINE%20MUNICIPALE/WhatsApp%20Image%202026-01-29%20at%2014.59.36.jpeg',
          'img/ACTUALITES/PISCINE%20MUNICIPALE/WhatsApp%20Image%202026-01-29%20at%2014.59.33.jpeg',
          'img/ACTUALITES/PISCINE%20MUNICIPALE/WhatsApp%20Image%202026-01-29%20at%2014.59.39%20(1).jpeg',
          'img/ACTUALITES/PISCINE%20MUNICIPALE/WhatsApp%20Image%202026-01-29%20at%2014.59.39%20(2).jpeg',
          'img/ACTUALITES/PISCINE%20MUNICIPALE/WhatsApp%20Image%202026-01-29%20at%2014.59.39.jpeg',
          'img/ACTUALITES/PISCINE%20MUNICIPALE/WhatsApp%20Image%202026-01-29%20at%2014.59.41%20(4).jpeg',
          'img/ACTUALITES/PISCINE%20MUNICIPALE/WhatsApp%20Image%202026-01-29%20at%2014.59.41%20(5).jpeg',
          'img/ACTUALITES/PISCINE%20MUNICIPALE/WhatsApp%20Image%202026-01-29%20at%2014.59.41.jpeg'
        ]
      },
      'tribunal-bouhajla': {
        title: 'Tribunal Bouhajla',
        images: [
          'img/ACTUALITES/TRIBUNAL%20BOUHAJLA/WhatsApp%20Image%202026-01-13%20at%2016.53.54.jpeg',
          'img/ACTUALITES/TRIBUNAL%20BOUHAJLA/WhatsApp%20Image%202026-01-13%20at%2016.54.12%20(1).jpeg',
          'img/ACTUALITES/TRIBUNAL%20BOUHAJLA/WhatsApp%20Image%202026-01-13%20at%2016.54.12%20(2).jpeg',
          'img/ACTUALITES/TRIBUNAL%20BOUHAJLA/WhatsApp%20Image%202026-01-13%20at%2016.54.13%20(5).jpeg',
          'img/ACTUALITES/TRIBUNAL%20BOUHAJLA/WhatsApp%20Image%202026-01-13%20at%2016.54.13%20(6).jpeg',
          'img/ACTUALITES/TRIBUNAL%20BOUHAJLA/WhatsApp%20Image%202026-05-02%20at%2014.13.54.jpeg'
        ]
      },
      'usine-cuire': {
        title: 'Usine Cuire Laazib',
        images: [
          'img/ACTUALITES/USINE%20CUIRE%20LAAZIB/1000023733.jpg',
          'img/ACTUALITES/USINE%20CUIRE%20LAAZIB/1000028084.jpg',
          'img/ACTUALITES/USINE%20CUIRE%20LAAZIB/1000028096.jpg',
          'img/ACTUALITES/USINE%20CUIRE%20LAAZIB/1000028100.jpg',
          'img/ACTUALITES/USINE%20CUIRE%20LAAZIB/1000028124.jpg',
          'img/ACTUALITES/USINE%20CUIRE%20LAAZIB/1000028125.jpg',
          'img/ACTUALITES/USINE%20CUIRE%20LAAZIB/ChatGPT%20Image%203%20mai%202026,%2019_45_00.png',
          'img/ACTUALITES/USINE%20CUIRE%20LAAZIB/ChatGPT%20Image%203%20mai%202026,%2019_58_44.png',
          'img/ACTUALITES/USINE%20CUIRE%20LAAZIB/ChatGPT%20Image%203%20mai%202026,%2020_02_13.png',
          'img/ACTUALITES/USINE%20CUIRE%20LAAZIB/IMG-20250301-WA0055.jpg'
        ]
      },
      'attestations-documents': {
        title: 'Attestations & Documents Officiels',
        images: [
          'img/ACTUALITES/palais%20pr%C3%A9sidentiel%20Carthage.jpg',
          'img/ACTUALITES/Mat%C3%A9rnit%C3%A9%20Monastir.jpg',
          'img/ACTUALITES/Restau%20universitaire%20fattouma%20bourguiba%20Monastir.jpg',
          'img/ACTUALITES/incendie%20prison.jpg',
          'img/ACTUALITES/piscine%20Monastir.jpg',
          'img/ACTUALITES/prison%204%C3%A8me%20tranche.jpg',
          'img/ACTUALITES/%D8%A7%D9%84%D9%85%D9%82%D8%B1%20%D8%A7%D9%84%D8%AC%D9%87%D9%88%D9%8A%20%D9%84%D9%81%D9%88%D8%AC%20%D8%AD%D9%81%D8%B8%20%D8%A7%D9%84%D9%86%D8%B8%D8%A7%D9%85%20%D8%A7%D9%84%D9%82%D8%B3%D8%B74.jpg'
        ]
      }
    };
  }

  attachEventListeners() {
    // Card click handlers
    document.querySelectorAll('.actualite-card').forEach(card => {
      card.addEventListener('click', () => {
        const projectId = card.getAttribute('data-actualite');
        this.openModal(projectId);
      });
    });

    // Modal close button
    if (this.modalClose) {
      this.modalClose.addEventListener('click', () => this.closeModal());
    }

    // Close modal on outside click
    if (this.modal) {
      this.modal.addEventListener('click', (e) => {
        if (e.target === this.modal) {
          this.closeModal();
        }
      });
    }

    // Carousel navigation
    const prevBtn = document.querySelector('.carousel-prev');
    const nextBtn = document.querySelector('.carousel-next');

    if (prevBtn) {
      prevBtn.addEventListener('click', () => this.previousImage());
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => this.nextImage());
    }

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (!this.modal || !this.modal.classList.contains('active')) return;

      if (e.key === 'ArrowLeft') { e.preventDefault(); this.previousImage(); }
      if (e.key === 'ArrowRight') { e.preventDefault(); this.nextImage(); }
      if (e.key === 'Escape') this.closeModal();
    });

    // Touch/swipe support on carousel
    const carousel = document.querySelector('.actualite-carousel');
    if (carousel) {
      carousel.addEventListener('touchstart', (e) => {
        this.touchStartX = e.changedTouches[0].screenX;
        this.touchStartY = e.changedTouches[0].screenY;
        this.isSwiping = true;
      }, { passive: true });

      carousel.addEventListener('touchend', (e) => {
        if (!this.isSwiping) return;
        this.touchEndX = e.changedTouches[0].screenX;
        const diffX = this.touchStartX - this.touchEndX;
        const diffY = Math.abs(this.touchStartY - e.changedTouches[0].screenY);

        // Only count horizontal swipes (not vertical scrolls)
        if (Math.abs(diffX) > 50 && diffY < 80) {
          if (diffX > 0) {
            this.nextImage();
          } else {
            this.previousImage();
          }
        }
        this.isSwiping = false;
      }, { passive: true });
    }
  }

  // Intersection observer for entrance animations on mobile
  setupIntersectionObserver() {
    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.animationPlayState = 'running';
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    document.querySelectorAll('.actualite-card').forEach((card) => {
      // Only apply on mobile (cards in grid mode)
      if (window.innerWidth < 1024) {
        card.style.animationPlayState = 'paused';
        observer.observe(card);
      }
    });
  }

  startAutoPlay() {
    this.stopAutoPlay();

    // Reset progress bar
    let progress = 0;
    if (this.progressBar) {
      this.progressBar.style.width = '0%';
    }

    // Animate progress bar
    this.progressInterval = setInterval(() => {
      progress += (this.progressStep / this.slideDuration) * 100;
      if (this.progressBar) {
        this.progressBar.style.width = Math.min(progress, 100) + '%';
      }
    }, this.progressStep);

    // Auto-advance slide
    this.autoPlayInterval = setInterval(() => {
      this.nextImage();
    }, this.slideDuration);
  }

  stopAutoPlay() {
    if (this.autoPlayInterval) {
      clearInterval(this.autoPlayInterval);
      this.autoPlayInterval = null;
    }
    if (this.progressInterval) {
      clearInterval(this.progressInterval);
      this.progressInterval = null;
    }
    if (this.progressBar) {
      this.progressBar.style.width = '0%';
    }
  }

  openModal(projectId) {
    const projectData = this.projectsData[projectId];
    if (!projectData) {
      console.error('Project not found:', projectId);
      return;
    }

    if (!projectData.images || projectData.images.length === 0) {
      console.warn('No images found for project:', projectId);
      return;
    }

    this.currentProjectId = projectId;
    this.currentImageIndex = 0;
    this.images = projectData.images;

    this.modal.classList.toggle('modal-portrait', projectId === 'attestations-documents');

    // Update modal title
    document.getElementById('modal-project-title').textContent = projectData.title;

    // Update counter
    this.updateCounter();

    // Clear and load images
    this.imagesContainer.innerHTML = '';
    this.images.forEach((img, index) => {
      const imgElement = document.createElement('img');
      imgElement.alt = `${projectData.title} - Image ${index + 1}`;
      imgElement.loading = index === 0 ? 'eager' : 'lazy';
      if (index === 0) imgElement.classList.add('active');
      if (projectId === 'foyer-ibn-rachik' && index === 5) {
        imgElement.classList.add('show-full-image');
      }
      imgElement.addEventListener('load', () => {
        imgElement.classList.toggle('is-landscape', imgElement.naturalWidth > imgElement.naturalHeight * 1.15);
      });
      imgElement.addEventListener('error', () => {
        console.warn(`Image failed to load: ${img}`);
      });
      imgElement.src = img;
      this.imagesContainer.appendChild(imgElement);
    });

    // Create thumbnails
    this.renderThumbnails();

    // Create carousel dots
    this.renderDots();

    // Show modal with animation
    this.modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    document.body.classList.add('modal-open');

    // Start auto-play
    this.startAutoPlay();
  }

  closeModal() {
    this.stopAutoPlay();
    this.modal.classList.remove('active');
    this.modal.classList.remove('modal-portrait');
    document.body.style.overflow = '';
    document.body.classList.remove('modal-open');
    this.currentImageIndex = 0;
  }

  updateCounter() {
    if (this.counterText) {
      this.counterText.textContent = `${this.currentImageIndex + 1} / ${this.images.length}`;
    }
  }

  renderThumbnails() {
    if (!this.thumbnailsContainer) return;
    this.thumbnailsContainer.innerHTML = '';

    this.images.forEach((img, index) => {
      const thumb = document.createElement('div');
      thumb.className = 'carousel-thumb' + (index === 0 ? ' active' : '');
      thumb.addEventListener('click', () => this.goToImage(index));

      const thumbImg = document.createElement('img');
      thumbImg.src = img;
      thumbImg.alt = `Miniature ${index + 1}`;
      thumbImg.loading = 'lazy';

      thumb.appendChild(thumbImg);
      this.thumbnailsContainer.appendChild(thumb);
    });
  }

  renderDots() {
    this.carouselDotsContainer.innerHTML = '';
    this.images.forEach((_, index) => {
      const dot = document.createElement('div');
      dot.className = 'carousel-dot' + (index === 0 ? ' active' : '');
      dot.addEventListener('click', () => this.goToImage(index));
      this.carouselDotsContainer.appendChild(dot);
    });
  }

  showImage(index) {
    // Validate index
    if (index < 0) index = this.images.length - 1;
    if (index >= this.images.length) index = 0;

    this.currentImageIndex = index;

    // Update image visibility
    const images = this.imagesContainer.querySelectorAll('img');
    images.forEach((img, i) => {
      img.classList.remove('active');
      if (i === index) img.classList.add('active');
    });

    // Update dots
    const dots = this.carouselDotsContainer.querySelectorAll('.carousel-dot');
    dots.forEach((dot, i) => {
      dot.classList.remove('active');
      if (i === index) dot.classList.add('active');
    });

    // Update thumbnails
    if (this.thumbnailsContainer) {
      const thumbs = this.thumbnailsContainer.querySelectorAll('.carousel-thumb');
      thumbs.forEach((thumb, i) => {
        thumb.classList.remove('active');
        if (i === index) {
          thumb.classList.add('active');
          // Scroll active thumbnail into view
          thumb.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        }
      });
    }

    // Update counter
    this.updateCounter();
  }

  nextImage() {
    this.showImage(this.currentImageIndex + 1);
    this.startAutoPlay(); // Reset timer on manual interaction
  }

  previousImage() {
    this.showImage(this.currentImageIndex - 1);
    this.startAutoPlay(); // Reset timer on manual interaction
  }

  goToImage(index) {
    this.showImage(index);
    this.startAutoPlay(); // Reset timer on manual interaction
  }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  new ActualitesManager();
});
