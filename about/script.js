(function() {
  const tabPanel = document.getElementById('tab-panel');
  const tabs = document.querySelectorAll('.main__about__tab');
  
  const contentMap = {
    goals: '<p style="color: var(--text-muted);"><strong>Цели конкурса:</strong> Выявление талантливой молодёжи, развитие практических навыков в IT, создание сообщества профессионалов, помощь в старте карьеры через решение реальных бизнес-задач.</p>',
    history: '<p style="color: var(--text-muted);"><strong>История:</strong> Конкурс проводится с 2021 года. За это время в нём приняли участие более 5000 молодых специалистов из 40 регионов России, а партнёрами стали 15+ ведущих IT-компаний.</p>',
    prizes: '<p style="color: var(--text-muted);"><strong>Призы:</strong> Ценные призы от партнёров, стажировки в ведущих IT-компаниях, наставничество от экспертов, публикация проектов в открытых источниках и приглашения на профильные мероприятия.</p>'
  };
  
  function setActiveTab(activeTab) {
    tabs.forEach(tab => {
      const isActive = tab.getAttribute('data-tab') === activeTab;
      tab.classList.toggle('active', isActive);
      tab.setAttribute('aria-selected', isActive);
    });
    if (contentMap[activeTab]) {
      tabPanel.innerHTML = contentMap[activeTab];
    }
  }
  
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const tabName = tab.getAttribute('data-tab');
      setActiveTab(tabName);
    });
  });
  
  setActiveTab('goals');
})();