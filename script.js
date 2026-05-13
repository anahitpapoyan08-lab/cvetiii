let cart = [];
let total = 0;

function addToCart(name, price){
  cart.push({
    name: name,
    price: price
  });

  total += price;

  updateCart();
}

function updateCart(){
  const cartItems = document.getElementById("cart-items");
  const totalElement = document.getElementById("total");

  cartItems.innerHTML = "";

  cart.forEach(item => {

    const div = document.createElement("div");

    div.classList.add("cart-item");

    div.innerHTML = `
      <span>${item.name}</span>
      <span>${item.price} ₽</span>
    `;

    cartItems.appendChild(div);
  });

  totalElement.textContent = total;
}

document
  .getElementById("orderForm")
  .addEventListener("submit", function(e){

    e.preventDefault();

    document.getElementById("successMessage")
      .textContent = "Заказ успешно оформлен!";

    this.reset();

    cart = [];
    total = 0;

    updateCart();
});