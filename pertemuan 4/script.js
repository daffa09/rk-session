// Deklarasi variabel
const judul = document.querySelector('#judul');
const tombol = document.querySelector('#btn-promo')

tombol.addEventListener('click', () => {
  // console.log("tombol di tekan")
  // judul
  judul.textContent = "Diskon 50% untuk hari ini";
  judul.style.color = 'red';
  // tombol
  tombol.textContent = 'Promo sudah aktif'
  tombol.style.backgroundColor = 'green'
  tombol.style.color = 'white'
})