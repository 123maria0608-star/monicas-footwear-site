/* ============================================================
   Monica's Footwear — script.js
   CUSTOMIZE ME: Edit the products array below to change items
   ============================================================ */

// ================================================================
// PRODUCTS — CUSTOMIZE ME
// To add a product: copy a block and change the fields.
// image: use a real photo URL, or leave the picsum placeholder.
// badge: "New" | "Sale" | "Bestseller" | "Popular" | null
// ================================================================
const products = [
  {
    id: 1,
    name: "Classic White Sneaker",
    category: "Sneakers",
    price: 65,
    badge: "Bestseller",
    badgeGold: false,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80&fit=crop"
  },
  {
    id: 2,
    name: "Tan Leather Sandal",
    category: "Sandals",
    price: 75,
    badge: "New",
    badgeGold: true,
    image: "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=500&q=80&fit=crop"
  },
  {
    id: 3,
    name: "Black Ankle Boot",
    category: "Boots",
    price: 110,
    badge: null,
    badgeGold: false,
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500&q=80&fit=crop"
  },
  {
    id: 4,
    name: "Blush Slip-On",
    category: "Casual",
    price: 55,
    badge: "Sale",
    badgeGold: false,
    image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=500&q=80&fit=crop"
  },
  {
    id: 5,
    name: "Cognac Wedge Heel",
    category: "Heels",
    price: 95,
    badge: null,
    badgeGold: false,
    image: "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=500&q=80&fit=crop"
  },
  {
    id: 6,
    name: "Navy Canvas Sneaker",
    category: "Sneakers",
    price: 50,
    badge: "New",
    badgeGold: true,
    image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=500&q=80&fit=crop"
  },
  {
    id: 7,
    name: "Rose Gold Block Heel",
    category: "Heels",
    price: 85,
    badge: "Popular",
    badgeGold: false,
    image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&q=80&fit=crop"
  },
  {
    id: 8,
    name: "Leopard Print Flat",
    category: "Flats",
    price: 70,
    badge: null,
    badgeGold: false,
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&q=80&fit=crop"
  }
];

// ================================================================
// CART STATE
// ================================================================
let cart = [];

// ================================================================
// RENDER PRODUCTS
// ================================================================
function renderProducts() {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;

  grid.innerHTML = products.map(p => `
    <div class="product-card">
      <div class="product-img-wrap">
        <img
          class="product-img"
          src="${p.image}"
          alt="${p.name}"
          loading="lazy"
          onerror="this.src='https://picsum.photos/seed/${p.id}shoes/500/400'"
        />
        ${p.badge ? `<span class="product-badge${p.badgeGold ? ' gold' : ''}">${p.badge}</span>` : ''}
      </div>
      <div class="product-body">
        <p class="product-cat">${p.category}</p>
        <h3 class="product-name">${p.name}</h3>
        <p class="product-price">$${p.price.toFixed(2)}</p>
        <button
          class="add-to-cart"
          data-id="${p.id}"
          onclick="addToCart(${p.id}, this)"
        >Add to Cart</button>
      </div>
    </div>
  `).join('');
}

// ================================================================
// CART LOGIC
// ================================================================
function addToCart(id, btn) {
  const product = products.find(p => p.id === id);
  if (!product) return;

  const existing = cart.find(i => i.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  syncCartUI();

  // Button flash feedback
  const orig = btn.textContent;
  btn.textContent = '✓ Added!';
  btn.classList.add('added');
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = orig;
    btn.classList.remove('added');
    btn.disabled = false;
  }, 1400);
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
  syncCartUI();
}

function removeItem(id) {
  cart = cart.filter(i => i.id !== id);
  syncCartUI();
}

// ================================================================
// SYNC CART UI (count badge + drawer contents)
// ================================================================
function syncCartUI() {
  const totalQty   = cart.reduce((s, i) => s + i.qty, 0);
  const totalPrice = cart.reduce((s, i) => s + i.price * i.qty, 0);

  // Nav badge
  const countEl = document.getElementById('cartCount');
  countEl.textContent = totalQty;
  countEl.classList.toggle('visible', totalQty > 0);

  // Cart items
  const itemsEl  = document.getElementById('cartItems');
  const footerEl = document.getElementById('cartFooter');

  if (cart.length === 0) {
    itemsEl.innerHTML = '<p class="empty-cart">Your cart is empty.</p>';
    footerEl.classList.remove('visible');
    return;
  }

  footerEl.classList.add('visible');

  itemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img
        class="cart-item-img"
        src="${item.image}"
        alt="${item.name}"
        onerror="this.src='https://picsum.photos/seed/${item.id}/68/68'"
      />
      <div class="cart-item-info">
        <p class="cart-item-name">${item.name}</p>
        <p class="cart-item-price">$${item.price.toFixed(2)}</p>
        <div class="qty-row">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)" aria-label="Decrease">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, 1)" aria-label="Increase">+</button>
          <button class="remove-btn" onclick="removeItem(${item.id})">Remove</button>
        </div>
      </div>
    </div>
  `).join('');

  document.getElementById('cartTotal').textContent = `$${totalPrice.toFixed(2)}`;
}

// ================================================================
// CART DRAWER OPEN / CLOSE
// ================================================================
function openCart()  {
  document.getElementById('cartDrawer').classList.add('open');
  document.getElementById('cartOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeCartDrawer() {
  document.getElementById('cartDrawer').classList.remove('open');
  document.getElementById('cartOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

document.getElementById('cartBtn').addEventListener('click', openCart);
document.getElementById('closeCart').addEventListener('click', closeCartDrawer);
document.getElementById('cartOverlay').addEventListener('click', closeCartDrawer);

// ================================================================
// NAVBAR — scroll shadow + shrink
// ================================================================
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  nav.classList.toggle('scrolled', window.scrollY > 30);
}, { passive: true });

// ================================================================
// MOBILE HAMBURGER MENU
// ================================================================
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('open');
  hamburger.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', open);
});

// Close mobile menu when a link is clicked
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    hamburger.classList.remove('open');
  });
});

// ================================================================
// CONTACT FORM — demo submission
// ================================================================
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const feedback = document.getElementById('formFeedback');
  feedback.textContent = "Message received! We'll get back to you soon. (Demo — no message sent)";
  this.reset();
  setTimeout(() => { feedback.textContent = ''; }, 6000);
});

// ================================================================
// INIT
// ================================================================
renderProducts();
syncCartUI();
