const products = [
  {
    id: 1,
    name: "MacBook Pro 16\"",
    category: "laptops",
    price: 285000,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80",
    description: "Powerful laptop with M2 Pro chip, 16GB RAM, 512GB SSD. Perfect for professionals and creators."
  },
  {
    id: 2,
    name: "Dell XPS 15",
    category: "laptops",
    price: 195000,
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600&q=80",
    description: "Ultra-thin design, Intel i7, 16GB RAM, stunning 4K display. Ideal for productivity."
  },
  {
    id: 3,
    name: "HP Pavilion Gaming",
    category: "laptops",
    price: 125000,
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600&q=80",
    description: "Gaming laptop with NVIDIA RTX graphics, 144Hz display, powerful cooling system."
  },
  {
    id: 4,
    name: "iPhone 14 Pro Max",
    category: "phones",
    price: 165000,
    image: "https://images.unsplash.com/photo-1678652449278-838035be485a?w=600&q=80",
    description: "Latest iPhone with Dynamic Island, A16 Bionic chip, Pro camera system."
  },
  {
    id: 5,
    name: "Samsung Galaxy S23 Ultra",
    category: "phones",
    price: 145000,
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&q=80",
    description: "Flagship Android phone with S Pen, 200MP camera, stunning AMOLED display."
  },
  {
    id: 6,
    name: "Google Pixel 8 Pro",
    category: "phones",
    price: 125000,
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&q=80",
    description: "Pure Android experience with Google's best AI features and excellent camera."
  },
  {
    id: 7,
    name: "OnePlus 11",
    category: "phones",
    price: 85000,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&q=80",
    description: "Fast charging, Snapdragon 8 Gen 2, smooth 120Hz display, great value."
  },
  {
    id: 8,
    name: "Sony WH-1000XM5",
    category: "audio",
    price: 42000,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80",
    description: "Industry-leading noise cancellation, 30-hour battery, premium sound quality."
  },
  {
    id: 9,
    name: "AirPods Pro (2nd Gen)",
    category: "audio",
    price: 32000,
    image: "https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?w=600&q=80",
    description: "Active noise cancellation, adaptive audio, seamless Apple integration."
  },
  {
    id: 10,
    name: "JBL Flip 6",
    category: "audio",
    price: 18500,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80",
    description: "Portable Bluetooth speaker, waterproof, powerful bass, 12-hour playtime."
  },
  {
    id: 11,
    name: "Bose QuietComfort Earbuds",
    category: "audio",
    price: 38000,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&q=80",
    description: "Premium earbuds with world-class noise cancellation and comfort."
  },
  {
    id: 12,
    name: "Canon EOS R6 Mark II",
    category: "cameras",
    price: 385000,
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600&q=80",
    description: "Professional mirrorless camera, 24.2MP, 4K video, excellent autofocus."
  },
  {
    id: 13,
    name: "Sony Alpha A7 IV",
    category: "cameras",
    price: 425000,
    image: "https://images.unsplash.com/photo-1606403142778-59f3a5238e5d?w=600&q=80",
    description: "Versatile full-frame camera, 33MP sensor, advanced video capabilities."
  },
  {
    id: 14,
    name: "GoPro Hero 12",
    category: "cameras",
    price: 58000,
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&q=80",
    description: "Action camera with 5.3K video, waterproof, HyperSmooth stabilization."
  },
  {
    id: 15,
    name: "Logitech MX Master 3S",
    category: "accessories",
    price: 12500,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600&q=80",
    description: "Premium wireless mouse with silent clicks, ergonomic design, multi-device."
  },
  {
    id: 16,
    name: "Apple Magic Keyboard",
    category: "accessories",
    price: 15500,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&q=80",
    description: "Wireless keyboard with rechargeable battery, sleek design, quiet typing."
  },
  {
    id: 17,
    name: "Samsung T7 SSD 1TB",
    category: "accessories",
    price: 18500,
    image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=600&q=80",
    description: "Portable SSD with blazing-fast speeds, compact design, password protection."
  },
  {
    id: 18,
    name: "Anker PowerCore 20K",
    category: "accessories",
    price: 5500,
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=600&q=80",
    description: "High-capacity power bank, fast charging, multiple device support."
  },
  {
    id: 19,
    name: "PlayStation 5",
    category: "gaming",
    price: 75000,
    image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=600&q=80",
    description: "Next-gen gaming console with ray tracing, ultra-fast SSD, 4K gaming."
  },
  {
    id: 20,
    name: "Xbox Series X",
    category: "gaming",
    price: 72000,
    image: "https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=600&q=80",
    description: "Powerful gaming console with 12 teraflops, Game Pass, backward compatible."
  }
];

let cart = JSON.parse(localStorage.getItem('cart')) || [];

function updateCartCount() {
  const cartCountElements = document.querySelectorAll('#cart-count');
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCountElements.forEach(element => {
    element.textContent = totalItems;
  });
}

function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
}

function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  const existingItem = cart.find(item => item.id === productId);
  
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  
  saveCart();
  showNotification(`${product.name} added to cart!`);
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  renderCart();
}

function updateQuantity(productId, newQuantity) {
  const item = cart.find(item => item.id === productId);
  if (item) {
    item.quantity = Math.max(1, parseInt(newQuantity));
    saveCart();
    renderCart();
  }
}

function showNotification(message) {
  const notification = document.createElement('div');
  notification.style.cssText = `
    position: fixed;
    top: 100px;
    right: 20px;
    background: #28a745;
    color: white;
    padding: 15px 25px;
    border-radius: 10px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.2);
    z-index: 10000;
    animation: slideIn 0.3s ease-out;
  `;
  notification.textContent = message;
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease-out';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

function renderProducts(containerId, productList, limit = null) {
  const container = document.getElementById(containerId);
  if (!container) return;
  
  const displayProducts = limit ? productList.slice(0, limit) : productList;
  
  container.innerHTML = displayProducts.map(product => `
    <div class="product-card" onclick="viewProduct(${product.id})">
      <img src="${product.image}" alt="${product.name}">
      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h3>${product.name}</h3>
        <p class="product-description">${product.description}</p>
        <p class="product-price">KES ${product.price.toLocaleString()}</p>
        <button class="add-to-cart-btn" onclick="event.stopPropagation(); addToCart(${product.id})">
          <i class="fas fa-shopping-cart"></i> Add to Cart
        </button>
      </div>
    </div>
  `).join('');
}

function viewProduct(productId) {
  window.location.href = `products/product-${productId}.html`;
}

function renderProductDetail() {
  const urlParams = new URLSearchParams(window.location.search);
  const productId = parseInt(urlParams.get('id'));
  const product = products.find(p => p.id === productId);
  
  if (!product) {
    window.location.href = 'products.html';
    return;
  }
  
  const container = document.getElementById('product-detail');
  if (!container) return;
  
  container.innerHTML = `
    <div class="product-image-section">
      <img src="${product.image}" alt="${product.name}">
    </div>
    <div class="product-detail-info">
      <span class="product-category">${product.category}</span>
      <h1>${product.name}</h1>
      <p class="product-price">KES ${product.price.toLocaleString()}</p>
      <p class="product-description">${product.description}</p>
      
      <div class="product-features">
        <h3>Product Features</h3>
        <ul>
          <li><i class="fas fa-check"></i> Premium Quality</li>
          <li><i class="fas fa-check"></i> 1 Year Warranty</li>
          <li><i class="fas fa-check"></i> Fast Delivery</li>
          <li><i class="fas fa-check"></i> Secure Payment</li>
          <li><i class="fas fa-check"></i> 100% Authentic</li>
        </ul>
      </div>
      
      <div class="quantity-selector">
        <button onclick="changeQuantity(-1)">-</button>
        <input type="number" id="quantity-input" value="1" min="1">
        <button onclick="changeQuantity(1)">+</button>
      </div>
      
      <button class="add-to-cart-btn" onclick="addMultipleToCart(${product.id})">
        <i class="fas fa-shopping-cart"></i> Add to Cart
      </button>
    </div>
  `;
  
  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);
  renderProducts('related-products-grid', relatedProducts);
}

function changeQuantity(delta) {
  const input = document.getElementById('quantity-input');
  const currentValue = parseInt(input.value);
  input.value = Math.max(1, currentValue + delta);
}

function addMultipleToCart(productId) {
  const quantity = parseInt(document.getElementById('quantity-input').value);
  const product = products.find(p => p.id === productId);
  const existingItem = cart.find(item => item.id === productId);
  
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({ ...product, quantity });
  }
  
  saveCart();
  showNotification(`${quantity} x ${product.name} added to cart!`);
}

function renderCart() {
  const container = document.getElementById('cart-items-container');
  if (!container) return;
  
  if (cart.length === 0) {
    container.innerHTML = `
      <div class="empty-cart">
        <i class="fas fa-shopping-cart"></i>
        <h3>Your cart is empty</h3>
        <p>Add some products to get started!</p>
        <a href="products.html" class="cta-button" style="margin-top: 20px;">Shop Now</a>
      </div>
    `;
    updateCartSummary(0, 0, 0);
    return;
  }
  
  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <div class="cart-item-info">
        <h3>${item.name}</h3>
        <p class="product-category">${item.category}</p>
        <p class="product-price">KES ${item.price.toLocaleString()}</p>
      </div>
      <div class="cart-item-controls">
        <div class="cart-item-quantity">
          <button onclick="updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
          <input type="number" value="${item.quantity}" onchange="updateQuantity(${item.id}, this.value)" min="1">
          <button onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
        </div>
        <p style="font-weight: bold; font-size: 1.2rem;">KES ${(item.price * item.quantity).toLocaleString()}</p>
        <button class="remove-item-btn" onclick="removeFromCart(${item.id})">
          <i class="fas fa-trash"></i> Remove
        </button>
      </div>
    </div>
  `).join('');
  
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = 500;
  const tax = subtotal * 0.16;
  const total = subtotal + shipping + tax;
  
  updateCartSummary(subtotal, shipping, tax);
}

function updateCartSummary(subtotal, shipping, tax) {
  const total = subtotal + shipping + tax;
  
  const elements = {
    'cart-subtotal': `KES ${subtotal.toLocaleString()}`,
    'cart-shipping': `KES ${shipping.toLocaleString()}`,
    'cart-tax': `KES ${Math.round(tax).toLocaleString()}`,
    'cart-total': `KES ${Math.round(total).toLocaleString()}`,
    'checkout-subtotal': `KES ${subtotal.toLocaleString()}`,
    'checkout-shipping': `KES ${shipping.toLocaleString()}`,
    'checkout-tax': `KES ${Math.round(tax).toLocaleString()}`,
    'checkout-total': `KES ${Math.round(total).toLocaleString()}`
  };
  
  Object.entries(elements).forEach(([id, value]) => {
    const element = document.getElementById(id);
    if (element) element.textContent = value;
  });
}

function renderCheckoutItems() {
  const container = document.getElementById('checkout-items-list');
  if (!container) return;
  
  if (cart.length === 0) {
    window.location.href = 'cart.html';
    return;
  }
  
  container.innerHTML = cart.map(item => `
    <div class="checkout-item">
      <img src="${item.image}" alt="${item.name}">
      <div class="checkout-item-info">
        <h4>${item.name}</h4>
        <p>Qty: ${item.quantity} × KES ${item.price.toLocaleString()}</p>
      </div>
    </div>
  `).join('');
  
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = 500;
  const tax = subtotal * 0.16;
  
  updateCartSummary(subtotal, shipping, tax);
}

function initSlider() {
  const slides = document.querySelectorAll('.slide');
  const dotsContainer = document.querySelector('.slider-dots');
  const prevBtn = document.querySelector('.slider-nav.prev');
  const nextBtn = document.querySelector('.slider-nav.next');
  
  if (!slides.length) return;
  
  let currentSlide = 0;
  
  slides.forEach((_, index) => {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    if (index === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(index));
    dotsContainer.appendChild(dot);
  });
  
  const dots = document.querySelectorAll('.dot');
  
  function goToSlide(index) {
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');
    currentSlide = index;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
  }
  
  function nextSlide() {
    goToSlide((currentSlide + 1) % slides.length);
  }
  
  function prevSlide() {
    goToSlide((currentSlide - 1 + slides.length) % slides.length);
  }
  
  if (prevBtn) prevBtn.addEventListener('click', prevSlide);
  if (nextBtn) nextBtn.addEventListener('click', nextSlide);
  
  setInterval(nextSlide, 5000);
}

function initFilters() {
  const categoryFilter = document.getElementById('category-filter');
  const sortFilter = document.getElementById('sort-filter');
  
  if (!categoryFilter) return;
  
  function applyFilters() {
    let filteredProducts = [...products];
    
    const category = categoryFilter.value;
    if (category !== 'all') {
      filteredProducts = filteredProducts.filter(p => p.category === category);
    }
    
    const sort = sortFilter.value;
    switch(sort) {
      case 'price-low':
        filteredProducts.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filteredProducts.sort((a, b) => b.price - a.price);
        break;
      case 'name':
        filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }
    
    renderProducts('all-products-grid', filteredProducts);
  }
  
  categoryFilter.addEventListener('change', applyFilters);
  sortFilter.addEventListener('change', applyFilters);
}

function initCheckoutForm() {
  const form = document.getElementById('checkout-form');
  if (!form) return;
  
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    if (cart.length === 0) {
      alert('Your cart is empty!');
      window.location.href = 'products.html';
      return;
    }
    
    const firstName = document.getElementById('first-name').value;
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) * 1.16 + 500;
    
    alert(`Thank you ${firstName}! Your order of KES ${Math.round(total).toLocaleString()} has been placed successfully. We'll contact you shortly for confirmation.`);
    
    cart = [];
    saveCart();
    
    window.location.href = 'index.html';
  });
}

function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contact-name').value;
    showNotification(`Thank you ${name}! We'll get back to you soon.`);
    form.reset();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
  
  if (document.getElementById('featured-products-grid')) {
    renderProducts('featured-products-grid', products, 8);
  }
  
  if (document.getElementById('all-products-grid')) {
    renderProducts('all-products-grid', products);
    initFilters();
  }
  
  if (document.getElementById('product-detail')) {
    renderProductDetail();
  }
  
  if (document.getElementById('cart-items-container')) {
    renderCart();
  }
  
  if (document.getElementById('checkout-items-list')) {
    renderCheckoutItems();
    initCheckoutForm();
  }
  
  if (document.querySelector('.hero-slider')) {
    initSlider();
  }
  
  if (document.getElementById('contact-form')) {
    initContactForm();
  }
  
  const mobileToggle = document.querySelector('.mobile-menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (mobileToggle && nav) {
    mobileToggle.addEventListener('click', () => {
      nav.style.display = nav.style.display === 'block' ? 'none' : 'block';
    });
  }
});

const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from { transform: translateX(100%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }
  @keyframes slideOut {
    from { transform: translateX(0); opacity: 1; }
    to { transform: translateX(100%); opacity: 0; }
  }
`;
document.head.appendChild(style);
