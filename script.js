const products = [
  { id: 1, name: "Apex Runner", price: 129.0, category: "shoes", image: "assets/images/product-1.jpg", rating: 5 },
  { id: 2, name: "Shadow Hoodie", price: 89.0, category: "streetwear", image: "assets/images/product-2.jpg", rating: 4 },
  { id: 3, name: "Pulse Cargo", price: 95.0, category: "streetwear", image: "assets/images/product-3.jpg", rating: 5 },
  { id: 4, name: "Vector Cap", price: 39.0, category: "accessories", image: "assets/images/product-4.jpg", rating: 4 },
  { id: 5, name: "Orbit Pack", price: 69.0, category: "accessories", image: "assets/images/product-5.jpg", rating: 4 },
  { id: 6, name: "Nova Street Low", price: 119.0, category: "shoes", image: "assets/images/product-6.jpg", rating: 5 }
];

const categories = [
  { key: "shoes", label: "Shoes", image: "assets/images/category-shoes.jpg" },
  { key: "streetwear", label: "Streetwear", image: "assets/images/category-streetwear.jpg" },
  { key: "accessories", label: "Accessories", image: "assets/images/category-accessories.jpg" }
];

const heroSlides = [
  "assets/images/hero.jpg",
  "assets/images/hero-slide-1.jpg",
  "assets/images/hero-slide-2.jpg"
];

const state = {
  cart: [],
  query: "",
  category: "all"
};

const productGrid = document.getElementById("productGrid");
const categoryGrid = document.getElementById("categoryGrid");
const trendRow = document.getElementById("trendRow");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const cartPanel = document.getElementById("cartPanel");
const heroSlidesWrap = document.getElementById("heroSlides");

function stars(n) {
  return "★".repeat(n) + "☆".repeat(5 - n);
}

function getFilteredProducts() {
  return products.filter((p) => {
    const categoryMatch = state.category === "all" || p.category === state.category;
    const queryMatch = p.name.toLowerCase().includes(state.query.toLowerCase());
    return categoryMatch && queryMatch;
  });
}

function renderProducts() {
  const filtered = getFilteredProducts();
  productGrid.innerHTML = filtered
    .map(
      (p) => `
      <article class="product-card reveal show">
        <div class="product-image">
          <img src="${p.image}" alt="${p.name}" loading="lazy" />
        </div>
        <div class="product-info">
          <h3 class="product-title">${p.name}</h3>
          <p class="price">$${p.price.toFixed(2)}</p>
          <button class="btn btn-primary" data-add="${p.id}">Add to Cart</button>
        </div>
      </article>`
    )
    .join("");
}

function renderCategories() {
  categoryGrid.innerHTML = categories
    .map(
      (c) => `
      <a href="#featured" class="category-card" data-category="${c.key}">
        <img src="${c.image}" alt="${c.label}" loading="lazy" />
        <span>${c.label}</span>
      </a>`
    )
    .join("");
}

function renderTrending() {
  trendRow.innerHTML = products
    .slice(0, 5)
    .map(
      (p) => `
      <article class="trend-card">
        <div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy" /></div>
        <div class="product-info">
          <h3 class="product-title">${p.name}</h3>
          <p class="stars">${stars(p.rating)}</p>
          <p class="price">$${p.price.toFixed(2)}</p>
          <button class="btn btn-primary" data-add="${p.id}">Add to Cart</button>
        </div>
      </article>`
    )
    .join("");
}

function initHeroSlideshow() {
  heroSlidesWrap.innerHTML = heroSlides
    .map(
      (src, i) =>
        `<div class="hero-slide ${i === 0 ? "active" : ""}" style="background-image:url('${src}')"></div>`
    )
    .join("");

  const slideEls = heroSlidesWrap.querySelectorAll(".hero-slide");
  let activeIndex = 0;

  setInterval(() => {
    slideEls[activeIndex].classList.remove("active");
    activeIndex = (activeIndex + 1) % slideEls.length;
    slideEls[activeIndex].classList.add("active");
  }, 4500);
}

function addToCart(id) {
  const item = state.cart.find((i) => i.id === id);
  if (item) {
    item.qty += 1;
  } else {
    const product = products.find((p) => p.id === id);
    state.cart.push({ ...product, qty: 1 });
  }
  renderCart();
}

function updateQty(id, delta) {
  const item = state.cart.find((i) => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter((i) => i.id !== id);
  }
  renderCart();
}

function removeFromCart(id) {
  state.cart = state.cart.filter((i) => i.id !== id);
  renderCart();
}

function renderCart() {
  if (state.cart.length === 0) {
    cartItems.innerHTML = "<p>Your cart is empty.</p>";
  } else {
    cartItems.innerHTML = state.cart
      .map(
        (i) => `
        <div class="cart-item">
          <img src="${i.image}" alt="${i.name}" />
          <div>
            <strong>${i.name}</strong>
            <p class="price">$${i.price.toFixed(2)}</p>
            <div class="qty-wrap">
              <button data-qty="${i.id}" data-delta="-1">-</button>
              <span>${i.qty}</span>
              <button data-qty="${i.id}" data-delta="1">+</button>
            </div>
          </div>
          <button class="remove-btn" data-remove="${i.id}">Remove</button>
        </div>`
      )
      .join("");
  }

  const count = state.cart.reduce((acc, item) => acc + item.qty, 0);
  const total = state.cart.reduce((acc, item) => acc + item.qty * item.price, 0);
  cartCount.textContent = count;
  cartTotal.textContent = `$${total.toFixed(2)}`;
}

document.addEventListener("click", (e) => {
  const addBtn = e.target.closest("[data-add]");
  const removeBtn = e.target.closest("[data-remove]");
  const qtyBtn = e.target.closest("[data-qty]");
  const categoryBtn = e.target.closest("[data-category]");

  if (addBtn) addToCart(Number(addBtn.dataset.add));
  if (removeBtn) removeFromCart(Number(removeBtn.dataset.remove));
  if (qtyBtn) updateQty(Number(qtyBtn.dataset.qty), Number(qtyBtn.dataset.delta));

  if (categoryBtn) {
    state.category = categoryBtn.dataset.category;
    document.getElementById("categoryFilter").value = state.category;
    renderProducts();
  }
});

document.getElementById("categoryFilter").addEventListener("change", (e) => {
  state.category = e.target.value;
  renderProducts();
});

document.getElementById("searchInput").addEventListener("input", (e) => {
  state.query = e.target.value.trim();
  renderProducts();
});

document.getElementById("cartBtn").addEventListener("click", () => {
  cartPanel.classList.add("open");
  cartPanel.setAttribute("aria-hidden", "false");
});

document.getElementById("closeCart").addEventListener("click", () => {
  cartPanel.classList.remove("open");
  cartPanel.setAttribute("aria-hidden", "true");
});

document.getElementById("themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("light");
});

document.getElementById("menuBtn").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    document.getElementById("navLinks").classList.remove("open");
  });
});

document.getElementById("trendPrev").addEventListener("click", () => {
  trendRow.scrollBy({ left: -280, behavior: "smooth" });
});

document.getElementById("trendNext").addEventListener("click", () => {
  trendRow.scrollBy({ left: 280, behavior: "smooth" });
});

document.getElementById("newsletterForm").addEventListener("submit", (e) => {
  e.preventDefault();
  e.target.reset();
  alert("You are in. Welcome to MARS.");
});

document.getElementById("year").textContent = new Date().getFullYear();

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("show");
    });
  },
  { threshold: 0.2 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  setTimeout(() => loader.classList.add("hidden"), 500);
});

renderProducts();
renderCategories();
renderTrending();
renderCart();
initHeroSlideshow();
