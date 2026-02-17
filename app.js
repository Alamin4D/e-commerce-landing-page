// SwiftCart - Vanilla JavaScript E-Commerce Website

// API URL
const API_URL = 'https://fakestoreapi.com/products';

// State Management
let products = [];
let categories = [];
let selectedCategory = 'all';
let cart = [];

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const categoryFilter = document.getElementById('categoryFilter');
const trendingProducts = document.getElementById('trendingProducts');
const loader = document.getElementById('loader');
const cartBtn = document.getElementById('cartBtn');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const cartClose = document.getElementById('cartClose');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const sidebarCartCount = document.getElementById('sidebarCartCount');
const cartTotal = document.getElementById('cartTotal');
const productModal = document.getElementById('productModal');
const modalClose = document.getElementById('modalClose');
const modalBody = document.getElementById('modalBody');
const mobileToggle = document.getElementById('mobileToggle');
const mobileMenu = document.getElementById('mobileMenu');
const newsletterForm = document.getElementById('newsletterForm');
const emailInput = document.getElementById('emailInput');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadCartFromStorage();
    fetchProducts();
    fetchCategories();
    setupEventListeners();
});

// Fetch Products from API
async function fetchProducts() {
    try {
        loader.classList.remove('hidden');
        const response = await fetch(API_URL);
        const data = await response.json();
        products = data;
        
        // Hide loader
        loader.classList.add('hidden');
        
        // Render products
        renderProducts(products);
        
        // Render trending products (first 3)
        renderTrendingProducts(products.slice(0, 3));
    } catch (error) {
        console.error('Error fetching products:', error);
        loader.innerHTML = '<p class="error">Failed to load products. Please try again.</p>';
    }
}

// Fetch Categories from API
async function fetchCategories() {
    try {
        const response = await fetch(`${API_URL}/categories`);
        const data = await response.json();
        categories = ['all', ...data];
        renderCategories();
    } catch (error) {
        console.error('Error fetching categories:', error);
    }
}

// Render Categories
function renderCategories() {
    categoryFilter.innerHTML = categories.map(category => `
        <button class="category-btn ${category === 'all' ? 'active' : ''}" data-category="${category}">
            ${category === 'all' ? 'All' : capitalizeFirstLetter(category)}
        </button>
    `).join('');

    // Add click event listeners
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const category = btn.dataset.category;
            selectCategory(category);
        });
    });
}

// Select Category
function selectCategory(category) {
    selectedCategory = category;
    
    // Update active state
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.category === category) {
            btn.classList.add('active');
        }
    });

    // Filter products
    if (category === 'all') {
        renderProducts(products);
    } else {
        const filtered = products.filter(product => product.category === category);
        renderProducts(filtered);
    }
}

// Render Products
function renderProducts(productsData) {
    productsGrid.innerHTML = productsData.map(product => `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.title}">
                <span class="product-badge">${product.category}</span>
            </div>
            <div class="product-body">
                <h3 title="${product.title}">${truncateText(product.title, 50)}</h3>
                <div class="rating">
                    ${renderStars(product.rating.rate)}
                </div>
                <p class="price">$${product.price.toFixed(2)}</p>
                <div class="product-actions">
                    <button class="btn-details" onclick="showProductDetails(${product.id})">Details</button>
                    <button class="btn-add-cart" onclick="addToCart(${product.id})">Add to Cart</button>
                </div>
            </div>
        </div>
    `).join('');
}

// Render Trending Products
function renderTrendingProducts(productsData) {
    trendingProducts.innerHTML = productsData.map(product => `
        <div class="trending-card">
            <img src="${product.image}" alt="${product.title}">
            <div class="trending-card-body">
                <h3>${truncateText(product.title, 40)}</h3>
                <div class="rating">
                    ${renderStars(product.rating.rate)}
                </div>
                <p class="price">$${product.price.toFixed(2)}</p>
            </div>
        </div>
    `).join('');
}

// Render Stars Rating
function renderStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= Math.round(rating)) {
            stars += '<i class="fas fa-star"></i>';
        } else {
            stars += '<i class="fas fa-star empty"></i>';
        }
    }
    return stars;
}

// Show Product Details Modal
function showProductDetails(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    modalBody.innerHTML = `
        <img src="${product.image}" alt="${product.title}" class="modal-product-image">
        <h2 class="modal-product-title">${product.title}</h2>
        <div class="rating">
            ${renderStars(product.rating.rate)}
            <span style="color: #6b7280; margin-left: 10px;">(${product.rating.count} reviews)</span>
        </div>
        <p class="modal-product-price">$${product.price.toFixed(2)}</p>
        <p class="modal-product-desc">${product.description}</p>
        <span class="modal-product-category">${product.category}</span>
        <div class="modal-product-actions">
            <button class="btn-primary" onclick="addToCart(${product.id}); closeModal();">Add to Cart</button>
            <button style="background: #1f2937; color: white;" onclick="addToCart(${product.id}); closeModal(); openCart();">Buy Now</button>
        </div>
    `;

    productModal.classList.add('active');
}

// Close Modal
function closeModal() {
    productModal.classList.remove('active');
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCartUI();
    saveCartToStorage();
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
    saveCartToStorage();
}

// Update Quantity
function updateQuantity(productId, delta) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartUI();
            saveCartToStorage();
        }
    }
}

// Update Cart UI
function updateCartUI() {
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    sidebarCartCount.textContent = totalItems;

    // Calculate total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = `$${total.toFixed(2)}`;

    // Render cart items
    if (cart.length === 0) {
        cartItems.innerHTML = '<div class="cart-empty">Your cart is empty</div>';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.title}" class="cart-item-image">
                <div class="cart-item-info">
                    <h4>${truncateText(item.title, 30)}</h4>
                    <p class="price">$${item.price.toFixed(2)}</p>
                    <div class="cart-item-controls">
                        <button onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="updateQuantity(${item.id}, 1)">+</button>
                        <button class="cart-item-remove" onclick="removeFromCart(${item.id})">Remove</button>
                    </div>
                </div>
            </div>
        `).join('');
    }
}

// Open Cart
function openCart() {
    cartSidebar.classList.add('active');
    cartOverlay.classList.add('active');
}

// Close Cart
function closeCart() {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
}

// Save Cart to LocalStorage
function saveCartToStorage() {
    localStorage.setItem('swiftcart', JSON.stringify(cart));
}

// Load Cart from LocalStorage
function loadCartFromStorage() {
    const savedCart = localStorage.getItem('swiftcart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartUI();
    }
}

// Setup Event Listeners
function setupEventListeners() {
    // Cart button
    cartBtn.addEventListener('click', openCart);
    
    // Cart close
    cartClose.addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', closeCart);
    
    // Modal close
    modalClose.addEventListener('click', closeModal);
    
    // Close modal on outside click
    productModal.addEventListener('click', (e) => {
        if (e.target === productModal) {
            closeModal();
        }
    });

    // Mobile menu toggle
    mobileToggle.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
    });

    // Close mobile menu on link click
    document.querySelectorAll('.mobile-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
        });
    });

    // Newsletter form
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (emailInput.value) {
            alert(`Thank you for subscribing with ${emailInput.value}!`);
            emailInput.value = '';
        }
    });

    // Smooth scroll for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Update active nav link on scroll
    window.addEventListener('scroll', () => {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (window.scrollY >= sectionTop - 100) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // Keyboard events
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
            closeCart();
        }
    });
}

// Utility Functions
function capitalizeFirstLetter(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
}

function truncateText(text, maxLength) {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
}

// Make functions globally accessible
window.showProductDetails = showProductDetails;
window.closeModal = closeModal;
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;
window.openCart = openCart;
