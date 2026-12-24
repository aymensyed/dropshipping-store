
let cart = JSON.parse(localStorage.getItem("syra-cart") || "[]");

function updateCart() {
  document.getElementById("cart-count").textContent = cart.length;
  localStorage.setItem("syra-cart", JSON.stringify(cart));
}

function addToCart(productName) {
  cart.push(productName);
  updateCart();
  alert(productName + " added to your bag!");
}

updateCart();
