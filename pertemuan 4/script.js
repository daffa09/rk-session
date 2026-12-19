// Deklarasi variabel
const judul = document.querySelector('#judul');
const tombol = document.querySelector('#btn-promo')
const tombolTheme = document.querySelector('#btn-theme')
const tombolThemeBlue = document.querySelector('#btn-theme-blue')

tombol.addEventListener('click', () => {
  // console.log("tombol di tekan")
  // judul
  judul.textContent = "Diskon 50% untuk hari ini";
  judul.style.color = 'red';
  // tombol
  tombol.textContent = 'Promo sudah aktif'
  tombol.style.backgroundColor = 'green'
  tombol.style.color = 'white'
  tombol.style.marginLeft = "20rem"
})

tombolTheme.addEventListener('click', () =>{
  document.body.classList.toggle('dark')
})

tombolThemeBlue.addEventListener('click', () =>{
  document.body.classList.toggle('blue')
})