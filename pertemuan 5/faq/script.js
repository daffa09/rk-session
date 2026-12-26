// FAQ accordion
document.querySelectorAll('.faq-tanya').forEach((tombol) => {
  tombol.addEventListener('click', () => {
  const terbuka = tombol.parentElement.classList.toggle('buka');
  tombol.setAttribute('aria-expanded', terbuka);
  });
});