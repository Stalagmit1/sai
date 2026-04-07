    (function() {
      const scheduleBody = document.getElementById('schedule-body');
      const sortButton = document.getElementById('sort-date-button');

      let schedule = [
        { date: '2026-04-05', event: 'Открытие регистрации участников', status: 'Открыта' },
        { date: '2026-04-18', event: 'Публикация конкурсных заданий', status: 'Скоро' },
        { date: '2026-05-03', event: 'Отборочный онлайн-этап', status: 'Скоро' },
        { date: '2026-05-21', event: 'Финальные защиты проектов', status: 'Скоро' }
      ];

      let sortUp = true;

      function getStatusClass(status) {
        if (status === 'Открыта') return 'main__schedule__status__open';
        if (status === 'Скоро') return 'main__schedule__status__soon';
        return 'main__schedule__status__done';
      }

      function showSchedule() {
        let html = '';
        for (let i = 0; i < schedule.length; i++) {
          const item = schedule[i];
          const date = new Date(item.date);
          const formatted = date.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });
          const statusClass = getStatusClass(item.status);
          
          html += `<tr>
            <td>${formatted}</td>
            <td>${item.event}</td>
            <td><span class="main__schedule__status__pill ${statusClass}">${item.status}</span></td>
          </tr>`;
        }
        scheduleBody.innerHTML = html;
      }

      if (sortButton) {
        sortButton.addEventListener('click', () => {
          if (sortUp) {
            schedule.sort((a, b) => new Date(a.date) - new Date(b.date));
            sortButton.innerHTML = '<i class="fas fa-sort"></i> Дата ↓';
          } else {
            schedule.sort((a, b) => new Date(b.date) - new Date(a.date));
            sortButton.innerHTML = '<i class="fas fa-sort"></i> Дата ↑';
          }
          sortUp = !sortUp;
          showSchedule();
        });
      }

      showSchedule();
    })();
