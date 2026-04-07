(function() {
  const modalOverlay = document.getElementById('track-modal-overlay');
  const modalTitle = document.getElementById('track-modal-title');
  const modalBody = document.getElementById('track-modal-body');
  const closeBtn = document.getElementById('modal-close-btn');
  
  const trackInfo = {
    web: {
      title: 'Веб-разработка',
      content: 'Участники создают современные веб-приложения с использованием HTML, CSS, JavaScript и популярных фреймворков. Оценивается адаптивность, производительность, UX/UI дизайн и чистота кода. Финальное задание — разработка полноценного веб-сервиса по техническому заданию.'
    },
    security: {
      title: 'Информационная безопасность',
      content: 'Участники ищут уязвимости в тестовых системах, анализируют риски и предлагают меры защиты. Задания включают: анализ защищённости, криптографию, безопасную разработку и реагирование на инциденты. Оценивается глубина анализа, практические навыки и обоснованность решений.'
    },
    data: {
      title: 'Анализ данных',
      content: 'Участники работают с реальными датасетами, визуализируют данные, строят прогнозные модели и формулируют выводы. Необходимо владение Python (pandas, matplotlib, sklearn) или аналогичными инструментами. Оценивается качество анализа, статистическая грамотность и интерпретация результатов.'
    }
  };
  
  function openModal(trackKey) {
    const info = trackInfo[trackKey];
    if (info) {
      modalTitle.textContent = info.title;
      modalBody.innerHTML = info.content;
      modalOverlay.classList.add('active');
      modalOverlay.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
  }
  
  function closeModal() {
    modalOverlay.classList.remove('active');
    modalOverlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  
  const buttons = document.querySelectorAll('.main__tracks__track__more');
  buttons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const track = btn.getAttribute('data-track');
      if (track && trackInfo[track]) {
        openModal(track);
      }
    });
  });
  
  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }
  
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
      closeModal();
    }
  });
  
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
      closeModal();
    }
  });
})();