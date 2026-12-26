
const products = [
  {
    id: 1,
    name: "Studio Headphones",
    price: 2499,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900"
  },
  {
    id: 2,
    name: "Minimal Timepiece",
    price: 3299,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900"
  },
  {
    id: 3,
    name: "Wireless Sound",
    price: 1799,
    image: "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=900"
  },
  {
    id: 4,
    name: "Retro Camera",
    price: 4499,
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=900"
  },
  {
    id: 5,
    name: "Modern Living",
    price: 1299,
    image: "https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=900"
  },
  {
    id: 6,
    name: "Everyday Motion",
    price: 2899,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900"
  }
];

let cart = [];

const $ = (selector) => document.querySelector(selector);

const cartDrawer = $("#cartDrawer");
const cartOverlay = $("#cartOverlay");
const cartItems = $("#cartItems");
const cartCount = $("#cartCount");
const cartTotal = $("#cartTotal");
const drawerCount = $("#drawerCount");
const toast = $("#toast");

const formatPrice = (price) =>
  "₹" + price.toLocaleString("en-IN");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timer);

  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

function openCart() {
  cartDrawer.classList.add("open");
  cartOverlay.classList.add("open");
  document.body.classList.add("no-scroll");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartOverlay.classList.remove("open");
  document.body.classList.remove("no-scroll");
}

$("#cartToggle").addEventListener("click", openCart);
$("#cartClose").addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

function addToCart(id) {
  const product = products.find(item => item.id === Number(id));

  if (!product) return;

  const existing = cart.find(item => item.id === product.id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  updateCart();
  showToast(product.name + " added to bag");
}

function changeQuantity(id, amount) {
  const item = cart.find(product => product.id === Number(id));

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(product => product.id !== Number(id));
  }

  updateCart();
}

function removeFromCart(id) {
  cart = cart.filter(product => product.id !== Number(id));
  updateCart();
}

function updateCart() {
  const totalQuantity = cart.reduce(
    (sum, item) => sum + item.quantity, 0
  );

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  cartCount.textContent = totalQuantity;
  drawerCount.textContent = `(${totalQuantity})`;
  cartTotal.textContent = formatPrice(totalPrice);

  if (cart.length === 0) {
    cartItems.innerHTML =
      '<p class="empty-cart">Your bag is currently empty.</p>';
    return;
  }

  cartItems.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}">

      <div class="cart-item-details">
        <h4>${item.name}</h4>
        <p>${formatPrice(item.price)}</p>

        <div class="quantity-controls">
          <button data-action="minus" data-id="${item.id}">−</button>
          <span>${item.quantity}</span>
          <button data-action="plus" data-id="${item.id}">+</button>
        </div>

        <button class="remove-item" data-action="remove" data-id="${item.id}">
          REMOVE
        </button>
      </div>
    </div>
  `).join("");
}

document.addEventListener("click", event => {
  const addButton = event.target.closest(".quick-add");

  if (addButton) {
    addToCart(addButton.dataset.id);
  }

  const actionButton = event.target.closest("[data-action]");

  if (actionButton) {
    const id = actionButton.dataset.id;
    const action = actionButton.dataset.action;

    if (action === "plus") changeQuantity(id, 1);
    if (action === "minus") changeQuantity(id, -1);
    if (action === "remove") removeFromCart(id);
  }
});

// Category filtering

const filters = document.querySelectorAll(".filter");
const productCards = document.querySelectorAll(".product-card");

filters.forEach(button => {
  button.addEventListener("click", () => {
    filters.forEach(filter => filter.classList.remove("active"));
    button.classList.add("active");

    const category = button.dataset.category;

    productCards.forEach(card => {
      const matches =
        category === "all" || card.dataset.category === category;

      card.style.display = matches ? "" : "none";
    });

    checkNoResults();
  });
});

function checkNoResults() {
  const visible = [...productCards].some(
    card => card.style.display !== "none"
  );

  $("#noResults").style.display = visible ? "none" : "block";
}

// Search

$("#searchToggle").addEventListener("click", () => {
  $("#searchPanel").classList.toggle("open");
  $("#searchInput").focus();
});

$("#searchClose").addEventListener("click", () => {
  $("#searchPanel").classList.remove("open");
  $("#searchInput").value = "";
  productCards.forEach(card => card.style.display = "");
  checkNoResults();
});

$("#searchInput").addEventListener("input", event => {
  const query = event.target.value.toLowerCase().trim();

  filters.forEach(filter => filter.classList.remove("active"));

  productCards.forEach(card => {
    const name = card.querySelector("h3").textContent.toLowerCase();
    const category = card.dataset.category.toLowerCase();

    card.style.display =
      name.includes(query) || category.includes(query) ? "" : "none";
  });

  checkNoResults();
});

// Mobile navigation

$("#menuToggle").addEventListener("click", () => {
  $("#nav").classList.toggle("open");
});

document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => {
    $("#nav").classList.remove("open");
  });
});

// Newsletter demonstration

$("#newsletterForm").addEventListener("submit", event => {
  event.preventDefault();

  const email = $("#newsletterEmail").value.trim();

  if (!email) return;

  $("#newsletterMessage").textContent =
    "Thank you for joining the SYRA community.";

  $("#newsletterEmail").value = "";
});

// Checkout demonstration

$("#checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Your bag is empty.");
    return;
  }

  showToast("Checkout is coming soon!");
});

// Scroll reveal animations

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

document.querySelectorAll(".reveal").forEach(element => {
  observer.observe(element);
});

// Page loader

window.addEventListener("load", () => {
  setTimeout(() => {
    $("#loader").classList.add("hide");
  }, 700);
});

// Initial cart

updateCart();
