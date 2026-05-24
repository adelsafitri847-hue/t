let cart = 0;

let cartItems = [];

const cartIcon =
document.querySelector(".cart");

const cartPopup =
document.getElementById("cartPopup");

cartIcon.addEventListener("click",()=>{

if(cartPopup.style.display==="block"){

cartPopup.style.display="none";

}else{

cartPopup.style.display="block";

}

});

/* LOGIN */

function openLogin(){

document.getElementById("loginPopup")
.style.display="flex";

}

function closeLogin(){

document.getElementById("loginPopup")
.style.display="none";

}

function loginUser(){

alert("Login berhasil");

closeLogin();

}

/* SELLER */

function openSeller(){

document.getElementById("sellerPopup")
.style.display="flex";

}

function closeSeller(){

document.getElementById("sellerPopup")
.style.display="none";

}

/* KIRIM SELLER */

function kirimSeller(){

let nama =
document.getElementById("sellerNama").value;

let daerah =
document.getElementById("sellerDaerah").value;

let produk =
document.getElementById("sellerProduk").value;

let wa =
document.getElementById("sellerWa").value;

let rek =
document.getElementById("sellerRek").value;

let pesan =

`Halo Admin PASIGO,%0A%0A` +

`Saya ingin daftar seller PASIGO.%0A%0A` +

`Nama : ${nama}%0A` +

`Daerah : ${daerah}%0A` +

`Produk : ${produk}%0A` +

`WhatsApp : ${wa}%0A` +

`Rekening : ${rek}%0A%0A` +

`Mohon info langkah selanjutnya 🙏`;

window.open(

`https://wa.me/62895327715278?text=${pesan}`,

"_blank"

);

}

/* KERANJANG */

function addToCart(
product,
price,
seller,
rekening
){

cart++;

document.getElementById("cart-count")
.innerText = cart;

cartItems.push({
product,
price,
seller,
rekening
});

renderCart();

alert(product + " berhasil masuk keranjang");

}

/* RENDER KERANJANG */

function renderCart(){

const cartContainer =
document.getElementById("cart-items");

cartContainer.innerHTML = "";

cartItems.forEach((item,index)=>{

cartContainer.innerHTML += `

<div class="cart-item">

<b>${item.product}</b>

<br><br>

${item.price}

<br>

Seller : ${item.seller}

</div>

`;

});

}

/* CHECKOUT */

function checkoutWA(){

let message =
"Halo Admin PASIGO,%0A%0A";

message +=
"Saya ingin checkout:%0A%0A";

cartItems.forEach((item,index)=>{

message +=
`${index+1}. ${item.product}%0A`;

message +=
`Harga : ${item.price}%0A`;

message +=
`Transfer : ${item.rekening}%0A%0A`;

});

message +=
"Metode Pembayaran:%0A";

message +=
"1. QRIS%0A";

message +=
"2. Transfer%0A";

message +=
"3. COD daerah Cikupa%0A%0A";

message +=
"Mohon info pembayaran 🙏";

window.open(

`https://wa.me/62895327715278?text=${message}`,

"_blank"

);

}

/* CHAT SELLER */

function chatSeller(
product,
seller
){

let pesan =

`Halo ${seller},%0A%0A` +

`Saya tertarik dengan produk ${product}.%0A%0A` +

`Apakah produk ready?%0A` +

`Apakah bisa COD daerah Cikupa?%0A` +

`Apakah bisa kirim luar kota?%0A` +

`Apakah hari ini toko buka?%0A%0A` +

`Mohon info ya kak 🙏`;

window.open(

`https://wa.me/62895327715278?text=${pesan}`,

"_blank"

);

}