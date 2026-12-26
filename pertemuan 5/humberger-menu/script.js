// Menu hamburger
const btnMenu = document.querySelector('#btn-menu');
const menu = document.querySelector('#menu');

btnMenu.addEventListener('click', () => {
  const terbuka = menu.classList.toggle('buka');
  btnMenu.setAttribute('aria-expanded', terbuka);
});