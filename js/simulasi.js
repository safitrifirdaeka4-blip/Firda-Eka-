const namaToko = "Rumah Jahit Mufida"; // string
const barang = "kebaya"; // string
const hargaBarang = 350000; // number
const available = true; // boolean
const diskon = null; // null
let catatan; // undefined

// ======================
// Perhitungan Sederhana
// ======================

const ongkir = 2500; // number
const subTotal = hargaBarang;
const total = subTotal + ongkir;

console.log("Nama Toko :", namaToko);
console.log("barang:", barang);
console.log("Harga Barang :", hargaBarang);
console.log("Ongkir :", ongkir);
console.log("Total Bayar :", total);

// ======================
// Function Simulasi
// ======================

function hitungTotal(hargaBarang, ongkirBarang){
    const totalBayar = hargaBarang + ongkirBarang;
    return totalBayar;
}

const hasilTotal = hitungTotal(350000, 2500);
console.log("Total dari function :", hasilTotal);

// ======================
// Percabangan IF ELSE
// ======================

const jumlah = 10;

if(jumlah <= 10){
    console.log("Nilai kurang atau sama dengan 10");

}else if(jumlah >= 20){
    console.log("Nilai melebihi 20");

}else{
    console.log("Nilai di antara 10 dan 20");
}

// ======================
// Switch Case
// ======================

const metodePengiriman = "express";
let estimasi = "";

switch(metodePengiriman){

    case "reguler":
        estimasi = "Estimasi pengiriman 5 hari";
        break;

    case "express":
        estimasi = "Estimasi pengiriman 2 hari";
        break;

    case "same day":
        estimasi = "Estimasi pengiriman hari ini";
        break;

    default:
        estimasi = "Metode tidak dikenali";
}

console.log("Metode Pengiriman :", metodePengiriman);
console.log("Estimasi :", estimasi);