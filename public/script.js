const API = "http://localhost:3000";

const prices = {
  Shoes: 1999,
  Phone: 15999,
  Laptop: 45999,
  Watch: 2999,
  Headphones: 1999,
  Camera: 25999,
  Tshirt: 799,
  Bag: 1499,
  Tablet: 18999,
  Monitor: 12999
};

// Add to cart
async function addToCart(item) {
  const token = localStorage.getItem("token");

  await fetch(API + "/cart", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + token
    },
    body: JSON.stringify({ item })
  });

  viewCart(); // 🔥 instantly update UI
}

// View cart
async function viewCart() {
  const token = localStorage.getItem("token");

  const res = await fetch(API + "/cart", {
    headers: {
      "Authorization": "Bearer " + token
    }
  });

  const data = await res.json();

  const list = document.getElementById("cartList");
  list.innerHTML = "";

  let total = 0;

  data.forEach(i => {
    const price = prices[i.item] || 0;
    total += price * i.qty;

    const li = document.createElement("li");
    li.innerHTML = `
      ${i.item} - ₹${price} x ${i.qty}
      <button onclick="updateQty('${i.item}','inc')">+</button>
      <button onclick="updateQty('${i.item}','dec')">-</button>
    `;

    list.appendChild(li);
  });

  document.getElementById("total").innerText = "Total: ₹" + total;
}

// Update quantity
async function updateQty(item, action) {
  const token = localStorage.getItem("token");

  await fetch(API + "/cart/update", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + token
    },
    body: JSON.stringify({ item, action })
  });

  viewCart();
}

// Load cart on page start
window.onload = viewCart;