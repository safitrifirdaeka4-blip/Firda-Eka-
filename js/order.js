// // ambil elemen form
// const form = document.getElementById("orderForm");

// // tempat menampilkan hasil
// const hasil = document.getElementById("hasilPesanan");

// // event saat form dikirim
// form.addEventListener("submit", function(event){

//     // mencegah reload halaman
//     event.preventDefault();

//     // variabel data input
//     let nama = document.getElementById("nama").value;
//     let whatsapp = document.getElementById("whatsapp").value;
//     let produk = document.getElementById("produk").value;
//     let catatan = document.getElementById("catatan").value;

//     // percabangan kondisi
//     if(produk === ""){
//         alert("Silakan pilih layanan terlebih dahulu!");
//     }else{

//         hasil.innerHTML =
//         "<b>Pesanan berhasil dikirim!</b><br>" +
//         "Nama: " + nama + "<br>" +
//         "WhatsApp: " + whatsapp + "<br>" +
//         "Layanan: " + produk + "<br>" +
//         "Catatan: " + catatan;

//     }

// });