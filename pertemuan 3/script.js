// variabels
var umur = 25;
var nama = "Daffa";

const nama2 = "Daffa Fathan";
let umur2 = "26";
const live = true;

function tampilNama() {
  console.log(nama);
  console.log(nama2);
}

tampilNama()
console.log(umur)

function hitungTotal(harga, qty) {
  const total = harga * qty;
  return total;
}

const sapa_user = (nama) => {
  return `Halo ${nama}`;
}

console.log("Total harga: " + hitungTotal(15000, 2));
console.log(sapa_user("Daffa"));