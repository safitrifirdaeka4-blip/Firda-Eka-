const judul= document.getElementById("judul produk");
const harga= document.querySelector("harga produk");
const card= document.querySelector("produk-card");
const button= document.getElementById("lihatDetail");
const detail= document.querySelector("detailProduk");
const header = document.getElementById("mainHeader");
const footer = document.getElementById("mainFooter");

if (header) {
    header.innerHTML = 
    `<div>
       <ul>        
        <a href="/">home</a>
        <a href="/pages/profile">profile</a>
        <a href="/pages/kategori">kategori</a>
        <a href="/pages/order">order</a>
        <a href="/pages/kontak/">Kontak</a>
        </ul> 
    </div>`
}  

if(footer) {
    footer.innerHTML =
     `<div class="container footer-content">
            <p>© 2026 Rumah Jahit Mufida</p>
            <p>Bojonegoro, Jawa Timur | WA: 085xxxxxxxxx</p>
        </div>`

}

if(judul) {
    judul.innerHTML = "produk 1";
}

if (harga) {
    detail.innerHTML= "RP 50.000";
}

if (detail) {
    detail.innerHTML = "<Strong>promo;</Strong gratis ongkir untuk 10 pemesanan pertama";
}

//fungsi button
// button = addEventListener("click" , function(){

//     detail.hidden = detail.hidden;
//     button.textContent= detail.hidden ,"lihat detail" ;
// }) 

console.log(header)