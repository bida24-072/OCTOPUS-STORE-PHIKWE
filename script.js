// --- PRODUCT DATABASE ---
// Using real images to avoid "AI smells"
const products = [
    {
        id: 1,
        name: "Air Jordan 1 Retro High",
        brand: "Nike",
        price: 2499.00,
        image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 2,
        name: "Air Force 1 '07",
        brand: "Nike",
        price: 1899.00,
        image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 3,
        name: "Timberland 6-Inch Premium",
        brand: "Timberland",
        price: 2999.00,
        image: "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 4,
        name: "Retro Basketball Jersey",
        brand: "Octopus Sports",
        price: 599.00,
        image: "https://images.unsplash.com/photo-1519861531473-9200262188bf?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 5,
        name: "Pro Cricket Bat",
        brand: "Octopus Gear",
        price: 1200.00,
        image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 6,
        name: "Classic Fitted Cap",
        brand: "New Era",
        price: 350.00,
        image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 7,
        name: "Air Jordan 4 Retro",
        brand: "Nike",
        price: 3499.00,
        image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=800&auto=format&fit=crop"
    },
    {
        id: 8,
        name: "Athletic Jorts",
        brand: "Octopus",
        price: 450.00,
        image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?q=80&w=800&auto=format&fit=crop"
    }
];

// --- CART LOGIC ---
let cart = JSON.parse(localStorage.getItem('octopusCart')) || [];

// Initialize Page
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCartUI();
    checkCookies();
});

function renderProducts() {
    const homeGrid = document.getElementById('home-product-grid');
    const shopGrid = document.getElementById('shop-product-grid');

    const productHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <p class="product-brand">${product.brand}</p>
            <h3 class="product-name">${product.name}</h3>
            <p class="product-price">P${product.price.toFixed(2)}</p>
            <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
        </div>
    `).join('');

    if (homeGrid) homeGrid.innerHTML = productHTML.slice(0, 4); // Show 4 on homepage
    if (shopGrid) shopGrid.innerHTML = productHTML; // Show all on shop page
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateCartUI();
    
    // Open cart automatically on add
    document.getElementById('cart-modal').classList.add('open');
}

function updateCartUI() {
    const cartCount = document.getElementById('cart-count');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartTotalPrice = document.getElementById('cart-total-price');

    if (!cartCount) return; // Exit if not on a page with a cart

    // Update Count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.innerText = totalItems;

    // Render Items
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p style="text-align:center; color:#777; margin-top:20px;">Your cart is empty.</p>';
        cartTotalPrice.innerText = 'P0.00';
        return;
    }

    let totalPrice = 0;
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

    cartTotalPrice.innerText = `P${totalPrice.toFixed(2)}`;
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    updateCartUI();
}

function saveCart() {
    localStorage.setItem('octopusCart', JSON.stringify(cart));
}

// --- WHATSAPP CHECKOUT ---
function checkoutWhatsApp() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const phoneNumber = "26771234567"; // Replace with actual store number
    let message = "Hello Octopus Store! I would like to order:\n\n";
    
    let total = 0;
    cart.forEach(item => {
        message += `- ${item.quantity}x ${item.name} (P${item.price.toFixed(2)})\n`;
        total += item.price * item.quantity;
    });

    message += `\n*Total: P${total.toFixed(2)}*\n\nPlease let me know how to proceed with payment and delivery in Selibe Phikwe.`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
}

// --- UI TOGGLES ---
const cartBtn = document.getElementById('cart-btn');
const closeCartBtn = document.getElementById('close-cart');
const cartModal = document.getElementById('cart-modal');

if (cartBtn) cartBtn.addEventListener('click', () => cartModal.classList.add('open'));
if (closeCartBtn) closeCartBtn.addEventListener('click', () => cartModal.classList.remove('open'));

// --- COOKIE CONSENT LOGIC ---
function checkCookies() {
    const cookiePopup = document.getElementById('cookie-popup');
    const cookieStatus = localStorage.getItem('octopusCookies');
    
    if (!cookieStatus && cookiePopup) {
        // Show popup after a slight delay for better UX
        setTimeout(() => {
            cookiePopup.style.display = 'block';
        }, 1500);
    }
}

function acceptCookies() {
    localStorage.setItem('octopusCookies', 'accepted');
    document.getElementById('cookie-popup').style.display = 'none';
}

function rejectCookies() {
    localStorage.setItem('octopusCookies', 'rejected');
    document.getElementById('cookie-popup').style.display = 'none';
}
