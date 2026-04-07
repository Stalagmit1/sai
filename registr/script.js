    (function() {
      const form = document.getElementById('registration-form');
      const modalOverlay = document.getElementById('success-modal-overlay');
      const modalCloseBtn = document.getElementById('modal-close-btn');
      const phoneField = document.getElementById('phone');
      
      function closeModal() {
        if (modalOverlay) {
          modalOverlay.classList.remove('active');
          modalOverlay.setAttribute('aria-hidden', 'true');
          document.body.style.overflow = '';
        }
      }
      
      if (phoneField) {
        phoneField.addEventListener('input', function(e) {
          let val = e.target.value.replace(/\D/g, '');
          if (val.startsWith('8')) val = '7' + val.slice(1);
          if (!val.startsWith('7')) val = '7' + val;
          
          let result = '+7';
          if (val.length > 1) result += ' (' + val.slice(1, 4);
          if (val.length >= 4) result += ')';
          if (val.length > 4) result += ' ' + val.slice(4, 7);
          if (val.length > 7) result += '-' + val.slice(7, 9);
          if (val.length > 9) result += '-' + val.slice(9, 11);
          
          e.target.value = result.slice(0, 18);
        });
      }
      
      function saveFormData() {
        const formData = {
          name: document.getElementById('name')?.value || '',
          email: document.getElementById('email')?.value || '',
          phone: document.getElementById('phone')?.value || '',
          track: document.getElementById('track-select')?.value || '',
          agreement: document.getElementById('agreement')?.checked || false
        };
        localStorage.setItem('championship-form-data', JSON.stringify(formData));
      }
      
      function loadSavedForm() {
        const saved = localStorage.getItem('championship-form-data');
        if (saved) {
          try {
            const data = JSON.parse(saved);
            if (document.getElementById('name')) document.getElementById('name').value = data.name || '';
            if (document.getElementById('email')) document.getElementById('email').value = data.email || '';
            if (document.getElementById('phone')) document.getElementById('phone').value = data.phone || '';
            if (document.getElementById('track-select')) document.getElementById('track-select').value = data.track || '';
            if (document.getElementById('agreement')) document.getElementById('agreement').checked = data.agreement || false;
          } catch(e) {}
        }
      }
      
      if (form) {
        document.querySelectorAll('#registration-form input, #registration-form select').forEach(field => {
          field.addEventListener('input', saveFormData);
          field.addEventListener('change', saveFormData);
        });
        loadSavedForm();
        
        form.addEventListener('submit', (e) => {
          e.preventDefault();
          
          const name = document.getElementById('name');
          const email = document.getElementById('email');
          const phone = document.getElementById('phone');
          const track = document.getElementById('track-select');
          const agree = document.getElementById('agreement');
          
          let hasError = false;
          
          if (!name.value.trim() || name.value.trim().length < 2) {
            document.getElementById('name-error').textContent = 'Имя слишком короткое';
            hasError = true;
          } else {
            document.getElementById('name-error').textContent = '';
          }
          
          const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailPattern.test(email.value.trim())) {
            document.getElementById('email-error').textContent = 'Email неправильный';
            hasError = true;
          } else {
            document.getElementById('email-error').textContent = '';
          }
          
          const digits = phone.value.replace(/\D/g, '');
          if (!((digits.length === 11 && digits.startsWith('7')) || digits.length === 9)) {
            document.getElementById('phone-error').textContent = 'Телефон неправильный';
            hasError = true;
          } else {
            document.getElementById('phone-error').textContent = '';
          }
          
          if (!track.value) {
            document.getElementById('track-error').textContent = 'Выберите трек';
            hasError = true;
          } else {
            document.getElementById('track-error').textContent = '';
          }
          
          if (!agree.checked) {
            document.getElementById('agreement-error').textContent = 'Согласие нужно';
            hasError = true;
          } else {
            document.getElementById('agreement-error').textContent = '';
          }
          
          if (!hasError && modalOverlay) {
            modalOverlay.classList.add('active');
            modalOverlay.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
            form.reset();
            document.getElementById('phone').value = '';
            localStorage.removeItem('championship-form-data');
          }
        });
      }
      
      if (modalOverlay) {
        modalOverlay.addEventListener('click', (e) => {
          if (e.target === modalOverlay) closeModal();
        });
      }
      
      if (modalCloseBtn) {
        modalCloseBtn.addEventListener('click', closeModal);
      }
      
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalOverlay && modalOverlay.classList.contains('active')) {
          closeModal();
        }
      });
    })();
