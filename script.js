// ===============================
// XzY Autókozmetika | script.js frissítés: valódi előtte-utána csúszkák
// ===============================

document.addEventListener('DOMContentLoaded', () => {
  // Smooth scroll minden belső linkre
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        window.scrollTo({ top: target.offsetTop - 60, behavior: 'smooth' });
      }
    });
  });

  // Függőleges előtte-utána csúszkák működése
  const sliders = document.querySelectorAll('.ba-slider');
  sliders.forEach(slider => {
    const container = slider.parentElement;
    const afterWrapper = container.querySelector('.after-wrapper');
    const maxWidth = container.offsetWidth;

    // Alap állapot
    afterWrapper.style.width = '50%';
    slider.style.left = '50%';

    slider.addEventListener('mousedown', (e) => {
      e.preventDefault();
      const move = (event) => {
        let rect = container.getBoundingClientRect();
        let offsetX = event.clientX - rect.left;
        if(offsetX < 0) offsetX = 0;
        if(offsetX > rect.width) offsetX = rect.width;
        afterWrapper.style.width = `${(offsetX / rect.width) * 100}%`;
        slider.style.left = `${(offsetX / rect.width) * 100}%`;
      };
      const up = () => {
        window.removeEventListener('mousemove', move);
        window.removeEventListener('mouseup', up);
      };
      window.addEventListener('mousemove', move);
      window.addEventListener('mouseup', up);
    });

    // Érintés támogatás mobilon
    slider.addEventListener('touchstart', (e) => {
      e.preventDefault();
      const move = (event) => {
        let touch = event.touches[0];
        let rect = container.getBoundingClientRect();
        let offsetX = touch.clientX - rect.left;
        if(offsetX < 0) offsetX = 0;
        if(offsetX > rect.width) offsetX = rect.width;
        afterWrapper.style.width = `${(offsetX / rect.width) * 100}%`;
        slider.style.left = `${(offsetX / rect.width) * 100}%`;
      };
      const up = () => {
        window.removeEventListener('touchmove', move);
        window.removeEventListener('touchend', up);
      };
      window.addEventListener('touchmove', move);
      window.addEventListener('touchend', up);
    });
  });

  // Galéria slider
  const track = document.querySelector('.gallery-track');
  const prev = document.querySelector('.gallery-slider .prev');
  const next = document.querySelector('.gallery-slider .next');
  const scrollStep = 220;

  next.addEventListener('click', () => track.scrollBy({ left: scrollStep, behavior: 'smooth' }));
  prev.addEventListener('click', () => track.scrollBy({ left: -scrollStep, behavior: 'smooth' }));


  // Touch events mobilra
  track.addEventListener('touchstart', e => {
    startX = e.touches[0].pageX - track.offsetLeft;
    scrollLeft = track.scrollLeft;
  });
  track.addEventListener('touchmove', e => {
    const x = e.touches[0].pageX - track.offsetLeft;
    const walk = (startX - x);
    track.scrollLeft = scrollLeft + walk;
  });


  // Lightbox
  const galleryImages = document.querySelectorAll('.gallery-track img');
  const lightbox = document.createElement('div');
  lightbox.id = 'lightbox';
  document.body.appendChild(lightbox);
  lightbox.style.position = 'fixed';
  lightbox.style.top = '0';
  lightbox.style.left = '0';
  lightbox.style.width = '100%';
  lightbox.style.height = '100%';
  lightbox.style.background = 'rgba(0,0,0,0.9)';
  lightbox.style.display = 'none';
  lightbox.style.alignItems = 'center';
  lightbox.style.justifyContent = 'center';
  lightbox.style.zIndex = '1000';
  lightbox.style.cursor = 'zoom-out';

  const img = document.createElement('img');
  img.style.maxWidth = '90%';
  img.style.maxHeight = '90%';
  img.style.borderRadius = '8px';
  lightbox.appendChild(img);

  galleryImages.forEach(image => {
    image.addEventListener('click', () => {
      img.src = image.src;
      lightbox.style.display = 'flex';
    });
  });

  lightbox.addEventListener('click', () => { lightbox.style.display = 'none'; });

  //Telefonhoz hamburger-menü
  const menuBtn = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  menuBtn.addEventListener('click', () => {
    menuBtn.classList.toggle('active');
    navLinks.classList.toggle('show');
  });


});

document.addEventListener('DOMContentLoaded', () => {

  // ---------------- Scroll-alapú animációk ----------------
  const scrollElements = document.querySelectorAll('.scroll-animate');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.25 });

  scrollElements.forEach(el => observer.observe(el));

  // ---------------- Automatikus előtte-utána csúsztatás ----------------
  
  const sliders = document.querySelectorAll('.ba-slider');
  sliders.forEach(slider => {
    const container = slider.parentElement;
    const afterWrapper = container.querySelector('.after-wrapper');
    afterWrapper.style.width = '80%';
    slider.style.left = '20%';

    // automatikus animáció
    let direction = 1;
    setInterval(() => {
      let current = parseFloat(afterWrapper.style.width);
      if(current >= 80) direction = -1;
      if(current <= 20) direction = 1;
      afterWrapper.style.width = (current + direction) + '%';
      slider.style.left = (current + direction) + '%';
    }, 50);
  });

  // ---------------- Lazy load animáció ----------------
  const lazyImages = document.querySelectorAll('img.lazy-img');
  const lazyObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('visible');
        lazyObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  lazyImages.forEach(img => lazyObserver.observe(img));
  

  // ---------------- Értékelések csillagai ----------------
  const reviewCards = document.querySelectorAll('.review-card');
  reviewCards.forEach(card => observer.observe(card));


  
});
