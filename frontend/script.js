let cart = [];
let total = 0;

fetch("http://localhost:8080/api/products")
  .then(res => res.json())
  .then(products => {
    const menContainer = document.getElementById("men-products");
    const womenContainer = document.getElementById("women-products");

    products.forEach(product => {
      const card = document.createElement("div");
      card.className = "product";

      card.innerHTML = `
        <img src="${product.imageUrl}">
        <h3>${product.name}</h3>
        <p>Rs. ${product.price}</p>
        <button class="add-btn">Add to Cart</button>
      `;

      const btn = card.querySelector(".add-btn");

      // 🔥 DEBUG LINE
      btn.addEventListener("click", () => {
        console.log("Clicked:", product.name);
        addToCart(product);
      });

      if (product.category.toLowerCase() === "men") {
        menContainer.appendChild(card);
      } else {
        womenContainer.appendChild(card);
      }
    });
  });

function addToCart(product) {
  console.log("Added to cart:", product);

  cart.push(product);
  total += product.price;

  document.getElementById("cart-count").innerText = cart.length;

  const cartItems = document.getElementById("cart-items");

  const item = document.createElement("div");
  item.innerHTML = `${product.name} - Rs.${product.price}`;

  cartItems.appendChild(item);

  document.getElementById("cart-total").innerText = total;
}