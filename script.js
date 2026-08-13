const products = [
  {
    id: 1,
    title: "Mechanical Keyboard",
    category: "PERIPHERALS",
    description: "Tactile mechanical switches with customizable per-key RGB backlighting.",
    price: 89.99,
    imageLabel: "Keyboard Image"
  },
  {
    id: 2,
    title: "Ergonomic Wireless Mouse",
    category: "PERIPHERALS",
    description: "Vertical hand-grip posture design reducing wrist strain during long sessions.",
    price: 49.50,
    imageLabel: "Mouse Image"
  },
  {
    id: 3,
    title: "4K IPS Display Monitor",
    category: "MONITORS",
    description: "27-inch Ultra HD panel with 99% sRGB color accuracy and USB-C power delivery.",
    price: 329.00,
    imageLabel: "Monitor Image"
  },
  {
    id: 4,
    title: "Noise-Canceling Headphones",
    category: "AUDIO",
    description: "Active ambient noise attenuation with immersive sound quality and long battery life.",
    price: 199.99,
    imageLabel: "Headphones Image"
  },
  {
    id: 5,
    title: "NVMe M.2 SSD 1TB",
    category: "STORAGE",
    description: "High-speed PCIe Gen4 storage with read speeds up to 7000 MB/s.",
    price: 109.99,
    imageLabel: "SSD Image"
  },
  {
    id: 6,
    title: "USB-C Desktop Dock",
    category: "ACCESSORIES",
    description: "11-in-1 expansion hub featuring dual HDMI, Ethernet, and 100W Pass-Through Power.",
    price: 79.99,
    imageLabel: "Dock Image"
  }
];


let cart = [
  { id: 1, title: "Mechanical Keyboard", price: 89.99, quantity: 2 }
];

function renderProducts() {
  const grid = document.getElementById("products-grid");
  grid.innerHTML = products.map(product => `
    <div class="product-card">
      <div class="product-image">${product.imageLabel}</div>
      <div class="product-info">
        <div class="category">${product.category}</div>
        <div class="product-title">${product.title}</div>
        <div class="product-description">${product.description}</div>
        <div class="product-footer">
          <span class="price">$${product.price.toFixed(2)}</span>
          <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Add to Cart</button>
        </div>
      </div>
    </div>
  `).join("");
}

function renderCart() {
  const cartContainer = document.getElementById("cart-container");
  const headerBtn = document.getElementById("cart-header-btn");

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  headerBtn.textContent = `Cart Items: ${totalItems}`;

  if (cart.length === 0) {
    cartContainer.innerHTML = `<div class="empty-cart-msg">Your cart is empty.</div>`;
    return;
  }

  let cartHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-info">
        <span class="cart-item-title">${item.title}</span>
        <span class="cart-item-price">$${item.price.toFixed(2)} × ${item.quantity} = $${(item.price * item.quantity).toFixed(2)}</span>
      </div>
      <div class="quantity-controls">
        <button onclick="updateQuantity(${item.id}, -1)">-</button>
        <span>${item.quantity}</span>
        <button onclick="updateQuantity(${item.id}, 1)">+</button>
      </div>
    </div>
  `).join("");

  cartHTML += `
    <div class="cart-summary-line">
      <span>Total Units</span>
      <span>${totalItems}</span>
    </div>
    <div class="cart-summary-line total">
      <span>Total Price</span>
      <span>$${totalPrice.toFixed(2)}</span>
    </div>
    <button class="clear-cart-btn" onclick="clearCart()">Clear Cart</button>
  `;

  cartContainer.innerHTML = cartHTML;
}


function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  const existingItem = cart.find(item => item.id === productId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ id: product.id, title: product.title, price: product.price, quantity: 1 });
  }
  renderCart();
}

function updateQuantity(productId, change) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;

  item.quantity += change;
  if (item.quantity <= 0) {
    cart = cart.filter(i => i.id !== productId);
  }
  renderCart();
}

function clearCart() {
  cart = [];
  renderCart();
}


renderProducts();
renderCart();