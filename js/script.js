// ===== INTERAKSI TOMBOL HARGA =====

// variabel status tampil harga
let hargaTampil = false;

// ambil semua tombol detail
const tombolDetail = document.querySelectorAll(".btn-detail");

tombolDetail.forEach(function(button){

    button.addEventListener("click", function(){

        // ambil elemen harga di card yang sama
        const card = this.parentElement;
        const harga = card.querySelector(".harga");

        // kondisi tampil/sembunyi harga
        if(harga.style.display === "none"){
            harga.style.display = "block";
            this.innerText = "Sembunyikan Harga";
        }else{
            harga.style.display = "none";
            this.innerText = "Lihat Harga";
        }

    });

});


// ===== FORM ORDER =====

// variabel elemen form
const form = document.getElementById("orderForm");
const pesan = document.getElementById("pesanSukses");

form.addEventListener("submit", function(event){

    event.preventDefault(); // mencegah reload halaman
    console.log("form dikirim")

    // variabel data input
    let nama = document.getElementById("nama").value;
    let layanan = document.getElementById("layanan").value;

    // percabangan kondisi
    if(nama === ""){
        alert("Nama harus diisi!");
    }else{

        pesan.innerHTML =
        "Terima kasih <b>" + nama + "</b>, pesanan untuk layanan <b>" + layanan + "</b> telah diterima.";

        form.reset();
    }

});

// ambil elemen form
constform = document.getElementById("orderForm");

// tempat menampilkan hasil
const hasil = document.getElementById("hasilPesanan");

// event saat form dikirim
form.addEventListener("submit", function(event){

    // mencegah reload halaman
    event.preventDefault();

    // variabel data input
    let nama = document.getElementById("nama").value;
    let whatsapp = document.getElementById("whatsapp").value;
    let produk = document.getElementById("produk").value;
    let catatan = document.getElementById("catatan").value;

    // percabangan kondisi
    if(produk === ""){
        alert("Silakan pilih layanan terlebih dahulu!");
    }else{

        hasil.innerHTML =
        "<b>Pesanan berhasil dikirim!</b><br>" +
        "Nama: " + nama + "<br>" +
        "WhatsApp: " + whatsapp + "<br>" +
        "Layanan: " + produk + "<br>" +
        "Catatan: " + catatan;

    }

});

// =============================
// DOM SELECTION
// =============================

// mengambil semua tombol detail
const buttonDetail = document.querySelectorAll(".btn-detail")

// mengambil semua harga
const hargaList = document.querySelectorAll(".harga")

// mengambil container produk
const produkList = document.getElementById("produkList")

// tombol tambah produk
const btnTambah = document.getElementById("tambahProduk")


// =============================
// FITUR 1: TAMPILKAN / SEMBUNYIKAN HARGA
// =============================

tombolDetail.forEach((btn, index) => {

    btn.addEventListener("click", function () {

        const harga = hargaList[index]

        if (harga.style.display === "none") {

            harga.style.display = "block"
            btn.textContent = "Sembunyikan Harga"

        } else {

            harga.style.display = "none"
            btn.textContent = "Lihat Harga"

        }

    })

})


// =============================
// DATA PRODUK BARU
// =============================

const produkBaru = {
    nama: "Jahit Baju Pesta",
    deskripsi: "Jahitan elegan untuk acara formal dan pesta.",
    harga: "Harga mulai Rp400.000"
}


// =============================
// FITUR 2: TAMBAH PRODUK DINAMIS
// =============================

// ambil form
const orderForm = document.getElementById("orderForm")

// ambil hasil
const hasilPesanan = document.getElementById("hasilPesanan")

form.addEventListener("submit", function(event){

    event.preventDefault()

    const nama = document.getElementById("nama").value
    const whatsapp = document.getElementById("whatsapp").value
    const produk = document.getElementById("produk").value
    const catatan = document.getElementById("catatan").value

    hasil.textContent =
    `Pesanan diterima dari ${nama} untuk layanan ${produk}. 
    Kami akan menghubungi ke WhatsApp ${whatsapp}.`

});

// membuat card baru
const card = document.createElement("div")
card.classList.add("card")

// membuat elemen produk
const produk = document.createElement("h3")
produk.textContent = "Jahit Baju Pesta"

// deskripsi
const deskripsi = document.createElement("p")
deskripsi.textContent = "Jahitan elegan untuk acara formal."

// harga
const harga = document.createElement("p")
harga.textContent = "Harga mulai Rp400.000"

// tombol
const tombol = document.createElement("button")
tombol.textContent = "Lihat Harga"

    // memasukkan elemen
    card.appendChild(produk)
    card.appendChild(deskripsi)
    card.appendChild(harga)
    card.appendChild(tombol)


