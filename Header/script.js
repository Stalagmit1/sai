const burgerBtn = document.getElementById('burgerBtn');
const mobileMenu = document.getElementById('mobileMenu');
const themeToggle = document.getElementById('themeToggle');
const closeMenuBtn = document.getElementById('closeMenuBtn');
closeMenuBtn.onclick = () => toggleMenu(false);


const toggleMenu = (state) => {
  mobileMenu.classList.toggle('active', state);
  document.body.style.overflow = state ? 'hidden' : '';
};

burgerBtn.onclick = () => toggleMenu(true);
mobileMenu.onclick = (e) => e.target === mobileMenu && toggleMenu(false);
document.onkeydown = (e) => e.key === 'Escape' && toggleMenu(false);

document.querySelectorAll('.header__mobile__nav a')
  .forEach(link => link.onclick = () => toggleMenu(false));




let isDark = true;

themeToggle.onclick = () => {
  document.documentElement.classList.toggle('light');
  themeToggle.innerHTML = isDark 
    ? '<i class="fas fa-sun"></i>' 
    : '<i class="fas fa-moon"></i>';
  isDark = !isDark;
};