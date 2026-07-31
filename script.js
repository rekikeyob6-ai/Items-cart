let totalPrice = 0;
let totalUnits = 0;

function addCart(price){

totalUnits++;

totalPrice += price;

document.getElementById("cartCount").innerText = totalUnits;
document.getElementById("units").innerText = totalUnits;
document.getElementById("price").innerText = totalPrice.toFixed(2);

}

function clearCart(){

totalPrice = 0;
totalUnits = 0;

document.getElementById("cartCount").innerText = 0;
document.getElementById("units").innerText = 0;
document.getElementById("price").innerText = "0.00";

}