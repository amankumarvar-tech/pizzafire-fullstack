// ===== PIZZA MENU DATA =====
const pizzas = [
  { id: 1, name: "Margherita Classic", emoji: "🍕", price: 549, type: "veg", desc: "Fresh tomato sauce, mozzarella & basil. A timeless Italian classic." },
  { id: 2, name: "Pepperoni Blast", emoji: "🍕", price: 699, type: "non-veg", desc: "Loaded with crispy pepperoni slices on rich tomato sauce." },
  { id: 3, name: "BBQ Chicken", emoji: "🍕", price: 749, type: "non-veg", desc: "Smoky BBQ sauce, grilled chicken, red onions & cheddar." },
  { id: 4, name: "Veggie Supreme", emoji: "🍕", price: 599, type: "veg", desc: "Bell peppers, mushrooms, olives, onions & extra cheese." },
  { id: 5, name: "Fire Spicy Special", emoji: "🔥", price: 799, type: "special", desc: "Double spice, jalapeños, habanero sauce — for the brave only!" },
  { id: 6, name: "Chicken Tikka", emoji: "🍕", price: 729, type: "non-veg", desc: "Marinated tikka chicken, mint chutney base & desi masala." },
  { id: 7, name: "Four Cheese", emoji: "🧀", price: 679, type: "veg", desc: "Mozzarella, cheddar, gouda & parmesan. Cheese heaven!" },
  { id: 8, name: "PizzaFire Special", emoji: "⭐", price: 849, type: "special", desc: "Our signature pizza — secret sauce, premium toppings & love." },
  { id: 9, name: "Mushroom Mania", emoji: "🍕", price: 629, type: "veg", desc: "Button mushrooms, garlic butter, herbs & stretchy mozzarella." },
  { id: 10, name: "Paneer Tikka", emoji: "🍕", price: 659, type: "veg", desc: "Tandoori paneer, capsicum, onion & spicy tikka sauce." },
  { id: 11, name: "Keema Spicy", emoji: "🍕", price: 769, type: "non-veg", desc: "Spiced minced meat, green chillies & onion on tomato base." },
  { id: 12, name: "Hawaiian Twist", emoji: "🍕", price: 649, type: "non-veg", desc: "Chicken ham, pineapple chunks & mozzarella — sweet & savoury!" },
  { id: 13, name: "Double Chicken", emoji: "🍗", price: 799, type: "non-veg", desc: "Grilled + shredded chicken, ranch drizzle & jalapeños." },
  { id: 14, name: "Corn & Capsicum", emoji: "🍕", price: 579, type: "veg", desc: "Sweet corn, tri-colour capsicum, oregano & extra cheese." },
  { id: 15, name: "Peri Peri Chicken", emoji: "🔥", price: 749, type: "non-veg", desc: "Fiery peri peri sauce, grilled chicken & red onion rings." },
  { id: 16, name: "Garlic Bread Pizza", emoji: "🧄", price: 499, type: "veg", desc: "Buttery garlic base, herbs, cheese — simple & delicious!" },
  { id: 17, name: "Loaded Nachos Pizza", emoji: "⭐", price: 879, type: "special", desc: "Nacho chips, salsa, jalapeños, sour cream & cheddar explosion." },
  { id: 18, name: "Spinach Alfredo", emoji: "🍕", price: 619, type: "veg", desc: "Creamy white alfredo sauce, spinach, garlic & mozzarella." },
  { id: 19, name: "Mutton Seekh", emoji: "🍕", price: 849, type: "non-veg", desc: "Juicy mutton seekh pieces, mint chutney & caramelised onions." },
  { id: 20, name: "Volcano Special", emoji: "🌋", price: 999, type: "special", desc: "5-cheese blend, triple meat, ghost pepper sauce — the ultimate!" },
];

let cart = JSON.parse(localStorage.getItem("pfCart") || "[]");
let currentFilter = "all";

// ===== RENDER MENU =====
function renderMenu(filter = "all") {
  const grid = document.getElementById("menuGrid");
  const filtered = filter === "all" ? pizzas : pizzas.filter(p => p.type === filter);
  grid.innerHTML = filtered.map(p => `
    <div class="menu-card" data-type="${p.type}">
      <div class="card-img">
        ${p.emoji}
        <span class="badge-${p.type === 'veg' ? 'veg' : p.type === 'non-veg' ? 'nv' : 'sp'}">
          ${p.type === 'veg' ? '🥦 Veg' : p.type === 'non-veg' ? '🍗 Non-Veg' : '⭐ Special'}
        </span>
      </div>
      <div class="card-body">
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <div class="card-footer">
          <span class="price">₹${p.price}</span>
          <button class="add-btn" onclick="addToCart(${p.id})">+ Add to Cart</button>
        </div>
      </div>
    </div>
  `).join("");
}

// ===== FILTER MENU =====
function filterMenu(type, btn) {
  currentFilter = type;
  document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  renderMenu(type);
}

// ===== CART FUNCTIONS =====
function addToCart(id) {
  const pizza = pizzas.find(p => p.id === id);
  const existing = cart.find(i => i.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...pizza, qty: 1 });
  }
  saveCart();
  updateCartUI();
  showToast(`🍕 ${pizza.name} added to cart!`);
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
  updateCartUI();
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(id);
  else { saveCart(); updateCartUI(); }
}

function saveCart() {
  localStorage.setItem("pfCart", JSON.stringify(cart));
}

function updateCartUI() {
  const count = cart.reduce((s, i) => s + i.qty, 0);
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  document.getElementById("cartCount").textContent = count;
  document.getElementById("cartCount").style.transform = "scale(1.3)";
  setTimeout(() => document.getElementById("cartCount").style.transform = "", 300);

  const cartItems = document.getElementById("cartItems");
  const cartFooter = document.getElementById("cartFooter");

  if (cart.length === 0) {
    cartItems.innerHTML = `<div class="cart-empty">Your cart is empty 🍕<br><small>Add some pizzas!</small></div>`;
    cartFooter.style.display = "none";
  } else {
    cartItems.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-emoji">${item.emoji}</div>
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <p>₹${item.price} each</p>
          <div class="cart-qty">
            <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
            <span>${item.qty}</span>
            <button class="qty-btn" onclick="changeQty(${item.id}, +1)">+</button>
          </div>
        </div>
        <div>
          <div class="cart-item-price">₹${item.price * item.qty}</div>
          <button onclick="removeFromCart(${item.id})" style="background:none;border:none;color:#aaa;cursor:pointer;font-size:1rem;margin-top:6px;">🗑</button>
        </div>
      </div>
    `).join("");
    cartFooter.style.display = "block";
    document.getElementById("cartTotal").textContent = `₹${total}`;
  }

  // Save cart for checkout page
  localStorage.setItem("pfCart", JSON.stringify(cart));
  localStorage.setItem("pfTotal", total);
}

// ===== CART SIDEBAR TOGGLE =====
function toggleCart() {
  document.getElementById("cartSidebar").classList.toggle("open");
  document.getElementById("cartOverlay").classList.toggle("active");
  document.body.style.overflow = document.getElementById("cartSidebar").classList.contains("open") ? "hidden" : "";
}

// ===== MOBILE NAV =====
function toggleMenu() {
  document.querySelector(".nav-links").classList.toggle("show");
}

// ===== TOAST =====
function showToast(msg) {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast"; toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2500);
}

// ===== CONTACT FORM =====
function sendMessage() {
  const name = document.getElementById("msgName").value.trim();
  const phone = document.getElementById("msgPhone").value.trim();
  const text = document.getElementById("msgText").value.trim();
  const success = document.getElementById("formSuccess");
  if (!name || !phone || !text) {
    success.style.color = "#e63946";
    success.textContent = "⚠️ Please fill all fields!";
    return;
  }
  success.style.color = "#2ecc71";
  success.textContent = `✅ Thanks ${name}! We'll contact you at ${phone} shortly.`;
  document.getElementById("msgName").value = "";
  document.getElementById("msgPhone").value = "";
  document.getElementById("msgText").value = "";
}

// ===== INIT =====
document.addEventListener("DOMContentLoaded", () => {
  renderMenu();
  updateCartUI();
});
