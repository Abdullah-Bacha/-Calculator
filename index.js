// Product Data
const products = [
    {
        id: 1,
        name: "Premium Cotton T-Shirt",
        category: "fashion",
        price: 29.99,
        oldPrice: 39.99,
        rating: 4.5,
        reviews: 128,
        badge: "Sale",
        color: "#FFE5E5"
    },
    {
        id: 2,
        name: "Wireless Headphones",
        category: "electronics",
        price: 89.99,
        oldPrice: 129.99,
        rating: 4.8,
        reviews: 256,
        badge: "Hot",
        color: "#E5F3FF"
    },
    {
        id: 3,
        name: "Modern Table Lamp",
        category: "home",
        price: 45.99,
        oldPrice: null,
        rating: 4.3,
        reviews: 89,
        badge: null,
        color: "#FFF5E5"
    },
    {
        id: 4,
        name: "Luxury Face Cream",
        category: "beauty",
        price: 34.99,
        oldPrice: 49.99,
        rating: 4.7,
        reviews: 342,
        badge: "New",
        color: "#F0E5FF"
    },
    {
        id: 5,
        name: "Denim Jacket",
        category: "fashion",
        price: 79.99,
        oldPrice: 99.99,
        rating: 4.6,
        reviews: 167,
        badge: "Sale",
        color: "#FFE5E5"
    },
    {
        id: 6,
        name: "Smart Watch Pro",
        category: "electronics",
        price: 199.99,
        oldPrice: 299.99,
        rating: 4.9,
        reviews: 523,
        badge: "Hot",
        color: "#E5F3FF"
    },
    {
        id: 7,
        name: "Decorative Cushion Set",
        category: "home",
        price: 39.99,
        oldPrice: null,
        rating: 4.4,
        reviews: 76,
        badge: null,
        color: "#FFF5E5"
    },
    {
        id: 8,
        name: "Organic Lipstick",
        category: "beauty",
        price: 19.99,
        oldPrice: 24.99,
        rating: 4.5,
        reviews: 234,
        badge: "New",
        color: "#F0E5FF"
    },
    {
        id: 9,
        name: "Running Sneakers",
        category: "fashion",
        price: 69.99,
        oldPrice: 89.99,
        rating: 4.7,
        reviews: 445,
        badge: "Sale",
        color: "#FFE5E5"
    },
    {
        id: 10,
        name: "Bluetooth Speaker",
        category: "electronics",
        price: 59.99,
        oldPrice: null,
        rating: 4.6,
        reviews: 189,
        badge: null,
        color: "#E5F3FF"
    },
    {
        id: 11,
        name: "Wall Art Canvas",
        category: "home",
        price: 54.99,
        oldPrice: 74.99,
        rating: 4.8,
        reviews: 112,
        badge: "New",
        color: "#FFF5E5"
    },
    {
        id: 12,
        name: "Perfume Set",
        category: "beauty",
        price: 89.99,
        oldPrice: 119.99,
        rating: 4.9,
        reviews: 678,
        badge: "Hot",
        color: "#F0E5FF"
    }
];

// Shopping Cart
let cart = [];

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const cartBtn = document.getElementById('cartBtn');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const totalAmount = document.getElementById('totalAmount');
const filterBtns = document.querySelectorAll('.filter-btn');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const nav = document.getElementById('nav');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderProducts(products);
    updateCart();
    initializeEventListeners();
});

// Render Products
function renderProducts(productsToRender) {
    productsGrid.innerHTML = '';
    
    productsToRender.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

// Create Product Card
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.setAttribute('data-category', product.category);
    
    const stars = '★'.repeat(Math.floor(product.rating)) + '☆'.repeat(5 - Math.floor(product.rating));
    
    card.innerHTML = `
        <div class="product-image">
            <svg width="100%" height="250" viewBox="0 0 300 250">
                <rect width="300" height="250" fill="${product.color}"/>
                <text x="50%" y="50%" text-anchor="middle" dy=".3em" fill="#333" font-size="48" font-weight="bold">
                    ${getCategoryEmoji(product.category)}
                </text>
            </svg>
            ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
        </div>
        <div class="product-info">
            <div class="product-category">${product.category}</div>
            <h3 class="product-name">${product.name}</h3>
            <div class="product-rating">
                <span class="stars">${stars}</span>
                <span class="rating-count">(${product.reviews})</span>
            </div>
            <div class="product-footer">
                <div>
                    <span class="product-price">$${product.price.toFixed(2)}</span>
                    ${product.oldPrice ? `<span class="old-price">$${product.oldPrice.toFixed(2)}</span>` : ''}
                </div>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        </div>
    `;
    
    return card;
}

// Get Category Emoji
function getCategoryEmoji(category) {
    const emojis = {
        fashion: '👕',
        electronics: '💻',
        home: '🏠',
        beauty: '💄'
    };
    return emojis[category] || '🛍️';
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCart();
    showCart();
    
    // Show feedback
    showNotification('Product added to cart!');
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

// Update Quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCart();
        }
    }
}

// Update Cart Display
function updateCart() {
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    cartCount.style.display = totalItems > 0 ? 'block' : 'none';
    
    // Update cart items
    if (cart.length === 0) {
        cartItems.innerHTML = '<div class="empty-cart"><p>Your cart is empty</p></div>';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">
                    <svg width="80" height="80" viewBox="0 0 80 80">
                        <rect width="80" height="80" fill="${item.color}"/>
                        <text x="50%" y="50%" text-anchor="middle" dy=".3em" fill="#333" font-size="24">
                            ${getCategoryEmoji(item.category)}
                        </text>
                    </svg>
                </div>
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                    <div class="cart-item-controls">
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span class="cart-item-quantity">${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
                <button class="remove-item" onclick="removeFromCart(${item.id})">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
            </div>
        `).join('');
    }
    
    // Update total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    totalAmount.textContent = `$${total.toFixed(2)}`;
    
    // Save to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Show Cart
function showCart() {
    cartSidebar.classList.add('active');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Hide Cart
function hideCart() {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

// Filter Products
function filterProducts(category) {
    const filteredProducts = category === 'all' 
        ? products 
        : products.filter(p => p.category === category);
    
    renderProducts(filteredProducts);
}

// Show Notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #48bb78;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Initialize Event Listeners
function initializeEventListeners() {
    // Cart buttons
    cartBtn.addEventListener('click', showCart);
    closeCart.addEventListener('click', hideCart);
    cartOverlay.addEventListener('click', hideCart);
    
    // Filter buttons
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterProducts(btn.dataset.filter);
        });
    });
    
    // Mobile menu
    mobileMenuBtn.addEventListener('click', () => {
        nav.classList.toggle('active');
    });
    
    // Navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            nav.classList.remove('active');
            
            const target = link.getAttribute('href');
            if (target.startsWith('#')) {
                const element = document.querySelector(target);
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
    
    // Newsletter form
    const newsletterForm = document.querySelector('.newsletter-form');
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input').value;
        showNotification('Thank you for subscribing!');
        newsletterForm.reset();
    });
    
    // Load cart from localStorage
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCart();
    }
    
    // Smooth scroll for all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href.length > 1) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
}

// Add animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.product-card, .category-card, .feature-card');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(el);
    });
});
