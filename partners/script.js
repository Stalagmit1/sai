    (function() {
      const track = document.getElementById('partners-track');
      const dotsContainer = document.getElementById('partners-dots');
      const prev = document.getElementById('partners-prev');
      const next = document.getElementById('partners-next');

      const partners = ['TechCore', 'DataVision', 'SafeNet', 'WebSphere', 'CloudBridge', 'CodeLab'];

      let slideIndex = 0;
      let slidesToShow = 4;
      let autoRotateInterval;

      function updateSlidesToShow() {
        if (window.innerWidth < 768) {
          slidesToShow = 1;
        } else if (window.innerWidth < 1100) {
          slidesToShow = 3;
        } else {
          slidesToShow = 4;
        }
      }

      function buildSlides() {
        track.innerHTML = '';
        for (let i = 0; i < partners.length; i++) {
          track.innerHTML += `
            <div class="main__partners__slide" style="flex: 0 0 ${100 / slidesToShow}%">
              <div class="main__partners__partner__card">${partners[i]}</div>
            </div>
          `;
        }
      }

      function updateDots() {
        const total = Math.max(1, partners.length - slidesToShow + 1);
        dotsContainer.innerHTML = '';
        for (let i = 0; i < total; i++) {
          const dot = document.createElement('button');
          dot.className = 'main__partners__dot';
          if (i === slideIndex) dot.classList.add('active');
          dot.addEventListener('click', () => {
            slideIndex = i;
            track.style.transform = `translateX(-${(100 / slidesToShow) * slideIndex}%)`;
            updateDots();
            resetAutoRotate();
          });
          dotsContainer.appendChild(dot);
        }
      }

      function updateSlider() {
        const total = Math.max(1, partners.length - slidesToShow + 1);
        if (slideIndex >= total) slideIndex = 0;
        track.style.transform = `translateX(-${(100 / slidesToShow) * slideIndex}%)`;
        updateDots();
      }

      function nextSlide() {
        const total = Math.max(1, partners.length - slidesToShow + 1);
        slideIndex = (slideIndex + 1) % total;
        track.style.transform = `translateX(-${(100 / slidesToShow) * slideIndex}%)`;
        updateDots();
      }

      function prevSlide() {
        const total = Math.max(1, partners.length - slidesToShow + 1);
        slideIndex = slideIndex - 1;
        if (slideIndex < 0) slideIndex = total - 1;
        track.style.transform = `translateX(-${(100 / slidesToShow) * slideIndex}%)`;
        updateDots();
      }

      function startAutoRotate() {
        if (autoRotateInterval) clearInterval(autoRotateInterval);
        autoRotateInterval = setInterval(() => {
          const total = Math.max(1, partners.length - slidesToShow + 1);
          slideIndex = (slideIndex + 1) % total;
          track.style.transform = `translateX(-${(100 / slidesToShow) * slideIndex}%)`;
          updateDots();
        }, 3000);
      }

      function resetAutoRotate() {
        startAutoRotate();
      }

      function init() {
        updateSlidesToShow();
        buildSlides();
        slideIndex = 0;
        updateSlider();
        startAutoRotate();
      }

      if (prev) {
        prev.addEventListener('click', () => {
          prevSlide();
          resetAutoRotate();
        });
      }

      if (next) {
        next.addEventListener('click', () => {
          nextSlide();
          resetAutoRotate();
        });
      }

      if (track) {
        track.addEventListener('mouseenter', () => {
          if (autoRotateInterval) clearInterval(autoRotateInterval);
        });
        track.addEventListener('mouseleave', startAutoRotate);
      }

      window.addEventListener('resize', () => {
        const oldSlidesToShow = slidesToShow;
        updateSlidesToShow();
        if (oldSlidesToShow !== slidesToShow) {
          buildSlides();
          slideIndex = 0;
          updateSlider();
          resetAutoRotate();
        }
      });

      init();
    })();
