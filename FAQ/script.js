    (function() {
      const faqItems = document.querySelectorAll('.main__faq__item');
      
      faqItems.forEach(item => {
        const button = item.querySelector('.main__faq__accordion__button');
        const content = item.querySelector('.main__faq__accordion__content');
        const icon = button.querySelector('.main__faq__accordion__icon i');
        
        button.addEventListener('click', () => {
          const isOpen = item.classList.contains('open');
          
          if (isOpen) {
            item.classList.remove('open');
            content.style.maxHeight = null;
            if (icon) icon.className = 'fas fa-plus';
            button.setAttribute('aria-expanded', 'false');
          } else {
            item.classList.add('open');
            content.style.maxHeight = content.scrollHeight + 'px';
            if (icon) icon.className = 'fas fa-minus';
            button.setAttribute('aria-expanded', 'true');
          }
        });
      });
    })();
