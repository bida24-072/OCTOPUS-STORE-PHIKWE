// --- MASTER PRODUCT DATABASE ---
const allProducts = [
    // --- SNEAKERS ---
    { id: 1, category: "sneakers", name: "Air Jordan 1 Retro High", brand: "Nike", price: 2499.00, image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=800&auto=format&fit=crop" },
    { id: 2, category: "sneakers", name: "Air Force 1 '07", brand: "Nike", price: 1899.00, image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=800&auto=format&fit=crop" },
    { id: 3, category: "sneakers", name: "Air Jordan 4 Retro", brand: "Nike", price: 3499.00, image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=800&auto=format&fit=crop" },
    { id: 4, category: "sneakers", name: "Adidas Yeezy Boost 350", brand: "Adidas", price: 2800.00, image: "https://images.unsplash.com/photo-1584735175315-9d5df23860e6?q=80&w=800&auto=format&fit=crop" },
    { id: 5, category: "sneakers", name: "New Balance 550", brand: "New Balance", price: 1600.00, image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=800&auto=format&fit=crop" },
    { id: 6, category: "sneakers", name: "Puma RS-X", brand: "Puma", price: 1400.00, image: "https://images.unsplash.com/photo-1603808033192-082d6919d3e1?q=80&w=800&auto=format&fit=crop" },

    // --- BASKETBALL ---
    { id: 7, category: "basketball", name: "Nike KD 15", brand: "Nike", price: 2100.00, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800&auto=format&fit=crop" },
    { id: 8, category: "basketball", name: "Under Armour Curry 9", brand: "Under Armour", price: 1850.00, image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=800&auto=format&fit=crop" },

    // --- BOOTS ---
    { id: 9, category: "boots", name: "Timberland 6-Inch Premium", brand: "Timberland", price: 2999.00, image: "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?q=80&w=800&auto=format&fit=crop" },
    { id: 10, category: "boots", name: "Dr. Martens 1460", brand: "Dr. Martens", price: 2200.00, image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?q=80&w=800&auto=format&fit=crop" },

    // --- SPORTS GEAR ---
    { id: 11, category: "sports-gear", name: "Pro Cricket Bat", brand: "Octopus Gear", price: 1200.00, image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=800&auto=format&fit=crop" },
    { id: 12, category: "sports-gear", name: "Carbon Fiber Cue Stick", brand: "Octopus Gear", price: 950.00, image: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=800&auto=format&fit=crop" },
    { id: 13, category: "sports-gear", name: "Sports Gym Bag", brand: "Nike", price: 650.00, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=800&auto=format&fit=crop" },

    // --- JERSEYS & JORTS ---
    { id: 14, category: "jerseys", name: "Retro Basketball Jersey", brand: "Octopus Sports", price: 599.00, image: "https://images.unsplash.com/photo-1519861531473-9200262188bf?q=80&w=800&auto=format&fit=crop" },
    { id: 15, category: "jerseys", name: "Athletic Jorts", brand: "Octopus", price: 450.00, image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?q=80&w=800&auto=format&fit=crop" },
    { id: 16, category: "jerseys", name: "Premium Varsity Jacket", brand: "Octopus", price: 1500.00, image: "https://th.bing.com/th/id/OIP.KUa1fFqkIQPg4FBnblljlAHaF8?w=226&h=190&c=7&r=0&o=7&pid=1.7&rm=3" },
    { id: 17, category: "jerseys", name: "Fleece Sweatpants", brand: "Octopus", price: 400.00, image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800&auto=format&fit=crop" },

    // --- CAPS ---
    { id: 18, category: "caps", name: "Classic Fitted Cap", brand: "New Era", price: 350.00, image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=800&auto=format&fit=crop" },
    { id: 19, category: "caps", name: "Snapback Sports Cap", brand: "Mitchell & Ness", price: 400.00, image: "https://images.unsplash.com/photo-1575428652377-a2d80e2277fc?q=80&w=800&auto=format&fit=crop" },

    // --- SALE ---
    { id: 20, category: "sale", name: "Air Max 270 (Clearance)", brand: "Nike", price: 999.00, oldPrice: 1899.00, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800&auto=format&fit=crop" },
    { id: 21, category: "sale", name: "Old School Canvas Sneakers", brand: "Vans", price: 499.00, oldPrice: 899.00, image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=800&auto=format&fit=crop" }
];

let cart = JSON.parse(localStorage.getItem('octopusCart')) || [];

document.addEventListener('DOMContentLoaded', () => {
    const path = window.location.pathname;
    const urlParams = new URLSearchParams(window.location.search);
    const categoryType = urlParams.get('type');

    if (path.includes('index.html') || path === '/' || path.endsWith('/')) {
        renderFeaturedProducts();
    } else if (path.includes('category.html') && categoryType) {
        renderCategoryPage(categoryType);
    }
    updateCartUI();
    checkCookies();
});

// --- CUSTOM LAYOUTS PER CATEGORY ---
function renderCategoryPage(type) {
    const titleElement = document.getElementById('category-title');
    const bannerElement = document.getElementById('category-banner');
    const grid = document.getElementById('shop-product-grid');
    
    if (!grid) return;

    // 1. Filter Products
    const products = allProducts.filter(p => p.category === type);

    // 2. Set Layout & Title based on category
    if (type === 'sale') {
        titleElement.innerText = "🔥 SPECIAL OFFERS";
        titleElement.style.color = "#e63946";
        bannerElement.innerHTML = `<div style="background: #e63946; color: white; padding: 20px; border-radius: 8px; text-align: center; margin-bottom: 20px;">
            <h2>Massive Clearance Sale!</h2>
            <p>Up to 50% off selected items. While stocks last.</p>
        </div>`;
    } 
    else if (type === 'jerseys') {
        titleElement.innerText = "Jerseys, Jorts & Jackets";
        bannerElement.innerHTML = `<div style="display: flex; background: #222; color: white; border-radius: 8px; overflow: hidden; margin-bottom: 30px;">
            <div style="flex: 1; padding: 40px;">
                <h2 style="font-size: 32px; margin-bottom: 10px;">The Varsity Collection</h2>
                <p>Fresh Jerseys, Comfy Jorts, and Premium Jackets for the winter.</p>
            </div>
            <div style="flex: 1; background: url('https://th.bing.com/th/id/OIP.KUa1fFqkIQPg4FBnblljlAHaF8?w=226&h=190&c=7&r=0&o=7&pid=1.7&rm=3') center/cover; min-height: 200px;"></div>
        </div>`;
    }
    else if (type === 'sports-gear') {
        titleElement.innerText = "Professional Sports Gear";
        bannerElement.innerHTML = `<p style="font-size: 18px; color: #555; margin-bottom: 20px; font-style: italic;">"Equip yourself like a pro." - Bats, Cues, Bags & more.</p>`;
    }
    else if (type === 'sneakers') {
        titleElement.innerText = "Sneaker Culture";
        bannerElement.innerHTML = ""; // Clean look
    }
    else {
        titleElement.innerText = type.replace('-', ' ').toUpperCase();
        bannerElement.innerHTML = "";
    }

    // 3. Render Products with specific HTML variations
    grid.innerHTML = products.map(product => {
        // Special Sale Styling
        if (type === 'sale') {
            return `
            <div class="product-card" style="border: 2px solid #e63946; position: relative;">
                <span style="position: absolute; top: 10px; left: 10px; background: #e63946; color: white; padding: 5px 10px; font-size: 12px; font-weight: bold; border-radius: 4px;">SALE</span>
                <img src="${product.image}" class="product-image" style="margin-top: 20px;">
                <p class="product-brand">${product.brand}</p>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-price"><span style="text-decoration: line-through; color: #777; font-size: 14px; margin-right: 10px;">P${product.oldPrice.toFixed(2)}</span> P${product.price.toFixed(2)}</p>
                <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>`;
        }
        
        // Standard Styling for everything else
        return `
        <div class="product-card">
            <img src="${product.image}" class="product-image">
            <p class="product-brand">${product.brand}</p>
            <h3 class="product-name">${product.name}</h3>
            <p class="product-price">P${product.price.toFixed(2)}</p>
            <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
        </div>`;
    }).join('');
}

// --- REMAINING CART LOGIC (UNCHANGED) ---
function renderFeaturedProducts() {
    const grid = document.getElementById('home-product-grid');
    if (grid) {
        // Changed to show 8 products instead of 4 so there is enough to slide through
        const featured = allProducts.filter(p => p.category === 'sneakers' || p.category === 'basketball').slice(0, 8);
        
        grid.innerHTML = featured.map(p => `
            <div class="product-card">
                <img src="${p.image}" class="product-image">
                <p class="product-brand">${p.brand}</p>
                <h3 class="product-name">${p.name}</h3>
                <p class="product-price">P${p.price.toFixed(2)}</p>
                <button class="add-to-cart" onclick="addToCart(${p.id})">Add to Cart</button>
            </div>
        `).join('');
    }
}

function addToCart(id) {
    const product = allProducts.find(p => p.id === id);
    const existingItem = cart.find(item => item.id === id);
    if (existingItem) { existingItem.quantity += 1; } 
    else { cart.push({ ...product, quantity: 1 }); }
    saveCart();
    updateCartUI();
    document.getElementById('cart-modal').classList.add('open');
}

function updateCartUI() {
    const cartCount = document.getElementById('cart-count');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartTotalPrice = document.getElementById('cart-total-price');
    if (!cartCount) return;

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.innerText = totalItems;

    if (cart.length === 0) {
        if(cartItemsContainer) cartItemsContainer.innerHTML = '<p style="text-align:center; color:#777; margin-top:20px;">Your cart is empty.</p>';
        if(cartTotalPrice) cartTotalPrice.innerText = 'P0.00';
        return;
    }

    let totalPrice = 0;
    if(cartItemsContainer) {
        cartItemsContainer.innerHTML = cart.map(item => {
            totalPrice += item.price * item.quantity;
            return `
                <div class="cart-item">
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <p>Qty: ${item.quantity} × P${item.price.toFixed(2)}</p>
                    </div>
                    <button onclick="removeFromCart(${item.id})" style="background:none; border:none; color:#e63946; cursor:pointer;"><i class="fa-solid fa-trash"></i></button>
                </div>
            `;
        }).join('');
    }
    if(cartTotalPrice) cartTotalPrice.innerText = `P${totalPrice.toFixed(2)}`;
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    updateCartUI();
}

function saveCart() { localStorage.setItem('octopusCart', JSON.stringify(cart)); }

function checkoutWhatsApp() {
    if (cart.length === 0) { alert("Your cart is empty!"); return; }
    const phoneNumber = "26771234567"; // YOUR NUMBER
    let message = "Hello Octopus Store! I would like to order:\n\n";
    let total = 0;
    cart.forEach(item => {
        message += `- ${item.quantity}x ${item.name} (P${item.price.toFixed(2)})\n`;
        total += item.price * item.quantity;
    });
    message += `\n*Total: P${total.toFixed(2)}*\n\nPlease let me know how to proceed.`;
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank');
}

const cartBtn = document.getElementById('cart-btn');
const closeCartBtn = document.getElementById('close-cart');
const cartModal = document.getElementById('cart-modal');
if (cartBtn) cartBtn.addEventListener('click', () => cartModal.classList.add('open'));
if (closeCartBtn) closeCartBtn.addEventListener('click', () => cartModal.classList.remove('open'));

function checkCookies() {
    const cookiePopup = document.getElementById('cookie-popup');
    if (!localStorage.getItem('octopusCookies') && cookiePopup) {
        setTimeout(() => { cookiePopup.style.display = 'block'; }, 1500);
    }
}
function acceptCookies() { localStorage.setItem('octopusCookies', 'accepted'); document.getElementById('cookie-popup').style.display = 'none'; }
function rejectCookies() { localStorage.setItem('octopusCookies', 'rejected'); document.getElementById('cookie-popup').style.display = 'none'; }
