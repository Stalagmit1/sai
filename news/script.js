    (function() {
      const newsGrid = document.getElementById('news-grid');
      const loadMore = document.getElementById('load-more-news');

      const allNews = [
        { title: 'Открыт приём заявок на новый сезон', date: '24 марта 2026', text: 'Регистрация участников уже стартовала. Выберите направление, заполните заявку и получите подтверждение на почту.' },
        { title: 'Партнёры чемпионата подготовили специальные кейсы', date: '20 марта 2026', text: 'Участники будут решать задачи, основанные на реальных запросах компаний и отраслевых экспертов.' },
        { title: 'Опубликованы рекомендации по подготовке к трекам', date: '18 марта 2026', text: 'Мы собрали полезные материалы и советы наставников, чтобы помочь участникам увереннее пройти отборочный этап.' },
        { title: 'Финал пройдёт в гибридном формате', date: '15 марта 2026', text: 'Заключительный этап объединит очные защиты и онлайн-подключение региональных участников.' }
      ];

      let newsVisible = 2;

      function renderNews() {
        newsGrid.innerHTML = '';
        for (let i = 0; i < newsVisible && i < allNews.length; i++) {
          const n = allNews[i];
          newsGrid.innerHTML += `
            <article class="main__news__card">
              <h3>${n.title}</h3>
              <span class="main__news__meta">${n.date}</span>
              <p>${n.text}</p>
            </article>
          `;
        }
        
        if (loadMore) {
          if (newsVisible >= allNews.length) {
            loadMore.disabled = true;
            loadMore.style.opacity = '0.5';
            loadMore.style.cursor = 'not-allowed';
          } else {
            loadMore.disabled = false;
            loadMore.style.opacity = '';
            loadMore.style.cursor = '';
          }
        }
      }

      if (loadMore) {
        loadMore.addEventListener('click', () => {
          newsVisible += 2;
          renderNews();
        });
      }

      renderNews();
    })();