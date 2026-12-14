/* STREAMING_CHUNK:Initializing mock dataset... */
// --- MOCK PRODUCT DATASET ---
const productsData = [
{
id: 1,
title: "Lenovo TWS Bluetooth 5.3 Earbuds ANC Active Noise Cancel",
price: 14.99,
originalPrice: 49.99,
rating: 4.8,
reviews: 1240,
sales: "10k+",
category: "Electronics",
flash: true,
soldPercent: 85,
image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=600&q=80",
description: "HD sound quality with ultra-low latency, 30 hours battery life with charging case."
},
{
id: 2,
title: "Smart Watch AMOLED HD Display Heart Rate Tracker",
price: 29.50,
originalPrice: 89.00,
rating: 4.7,
reviews: 830,
sales: "5k+",
category: "Electronics",
flash: true,
soldPercent: 62,
image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=600&q=80",
description: "IP68 waterproof smartwatch with continuous heart rate and sleep tracking."
},
{
id: 3,
title: "Ultra Waterproof Windbreaker Outdoor Tactical Jacket",
price: 22.10,
originalPrice: 55.00,
rating: 4.9,
reviews: 412,
sales: "2.4k+",
category: "Fashion",
flash: true,
soldPercent: 91,
image: "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=600&q=80",
description: "Breathable thermal jacket designed for hiking, camping, and severe weather."
},
{
id: 4,
title: "RGB Mechanical Gaming Keyboard Tactile Switches",
price: 34.00,
originalPrice: 79.99,
rating: 4.9,
reviews: 2150,
sales: "8k+",
category: "Electronics",
flash: true,
soldPercent: 74,
image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=80",
description: "Customizable dynamic RGB backlight modes with durable mechanical switches."
},
{
id: 5,
title: "Portable Mini Espresso Coffee Maker USB Powered",
price: 42.80,
originalPrice: 99.00,
rating: 4.6,
reviews: 310,
sales: "1.2k+",
category: "Home",
flash: false,
image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80",
description: "Enjoy fresh espresso on the go! Compact lightweight travel coffee maker."
},
{
id: 6,
title: "Automatic Smart Robot Vacuum Cleaner App Control",
price: 88.00,
originalPrice: 210.00,
rating: 4.8,
reviews: 950,
sales: "3.1k+",
category: "Home",
flash: false,
image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=600&q=80",
description: "3-in-1 sweeping, vacuuming, and mopping robot with automatic charging."
}
];

// --- APP STATE ---
let cart = [];
let wishlist = [];
let currentDiscount = 0;
let activeCategory = 'all';

/* STREAMING_CHUNK:Attaching event handlers on page load... */
window.onload = function() {
    renderProducts(productsData);
    setupCarousel();
    startCountdown();
    updateCartUI();

    const openCartBtn = document.getElementById('open-cart-btn');
    if (openCartBtn) {
        openCartBtn.onclick = () => toggleCart(true);
    }
};

// --- DYNAMIC FLASH DEALS TIMER ---
function startCountdown() {
    const INITIAL_TIME = 5 * 3600; // 5 saatlıq taymer
    let totalSeconds = INITIAL_TIME;

    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    if (!hoursEl || !minutesEl || !secondsEl) return;

    setInterval(() => {
        totalSeconds--;

        if (totalSeconds < 0) {
            totalSeconds = INITIAL_TIME;
        }

        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;

        hoursEl.innerText = String(hours).padStart(2, '0');
        minutesEl.innerText = String(minutes).padStart(2, '0');
        secondsEl.innerText = String(seconds).padStart(2, '0');
    }, 1000);
}

// --- SLIDER CAROUSEL LOGIC ---
function setupCarousel() {
    const slides = document.querySelectorAll('.slider-slide');
    if (!slides.length) return;
    let index = 0;

    const nextBtn = document.getElementById('next-slide');
    const prevBtn = document.getElementById('prev-slide');

    if (nextBtn) {
        nextBtn.onclick = () => {
            slides[index].classList.remove('active');
            index = (index + 1) % slides.length;
            slides[index].classList.add('active');
        };
    }

    if (prevBtn) {
        prevBtn.onclick = () => {
            slides[index].classList.remove('active');
            index = (index - 1 + slides.length) % slides.length;
            slides[index].classList.add('active');
        };
    }
}

/* STREAMING_CHUNK:Rendering products and flash deals... */
// --- RENDER PRODUCTS GRID ---
function renderProducts(list) {
    const container = document.getElementById('products-grid');
    const badge = document.getElementById('product-count-badge');
    if (badge) badge.innerText = `${list.length} Items`;

    if (!container) return;

    if (list.length === 0) {
        container.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #777;">No products found.</p>`;
        return;
    }

    container.innerHTML = list.map(p => `
        <div class="product-card">
            <div class="product-img-wrap">
                <img src="${p.image}" alt="${p.title}">
                <button onclick="toggleWishlist(${p.id})" class="wishlist-btn">
                    <i class="${wishlist.includes(p.id) ? 'fa-solid text-red' : 'fa-regular'} fa-heart"></i>
                </button>
            </div>
            <div class="product-title">${p.title}</div>
            <div class="product-rating">★ ${p.rating} <span>(${p.reviews})</span></div>
            <div class="product-price-row">
                <span class="price-current">$${p.price.toFixed(2)}</span>
                <span class="price-old">$${p.originalPrice.toFixed(2)}</span>
            </div>
            <div class="card-actions">
                <button onclick="addToCart(${p.id})" class="btn-add-cart">Add to Cart</button>
                <button onclick="openQuickView(${p.id})" class="btn-quick-view"><i class="fa-solid fa-eye"></i></button>
            </div>
        </div>
    `).join('');
}

// --- CART & TOAST LOGIC ---
function addToCart(productId) {
    const product = productsData.find(p => p.id === productId);
    if (!product) return;

    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...product, qty: 1 });
    }

    updateCartUI();
    showToast("Səbətə əlavə olundu");
}

function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toast-message');
    if (!toast || !toastMsg) return;

    toastMsg.innerText = message;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 2500);
}

function updateCartUI() {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const badge = document.getElementById('cart-badge');
    const drawerCount = document.getElementById('cart-drawer-count');
    if (badge) badge.innerText = totalCount;
    if (drawerCount) drawerCount.innerText = totalCount;

    const listEl = document.getElementById('cart-items-list');
    if (listEl) {
        if (cart.length === 0) {
            listEl.innerHTML = `<p style="text-align:center; color:#888; margin-top:40px;">Səbətiniz boşdur.</p>`;
        } else {
            listEl.innerHTML = cart.map(item => `
                <div style="display:flex; gap:12px; align-items:center; padding:12px 0; border-bottom:1px solid #eee;">
                    <img src="${item.image}" style="width:55px; height:55px; object-fit:cover; border-radius:6px;">
                    <div style="flex:1;">
                        <div style="font-size:13px; font-weight:600; color:#111;">${item.title}</div>
                        <div style="color:#ef4444; font-weight:700; font-size:14px;">$${item.price.toFixed(2)} x ${item.qty}</div>
                    </div>
                    <button onclick="removeFromCart(${item.id})" style="background:none; border:none; color:#999; cursor:pointer; font-size:16px;">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            `).join('');
        }
    }

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const total = Math.max(0, subtotal - currentDiscount);
    const subEl = document.getElementById('cart-subtotal');
    const totEl = document.getElementById('cart-total');
    if (subEl) subEl.innerText = `$${subtotal.toFixed(2)}`;
    if (totEl) totEl.innerText = `$${total.toFixed(2)}`;
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
    showToast("Sifarişiniz silindi");
}

function toggleCart(open) {
    const drawer = document.getElementById('cart-drawer');
    if (!drawer) return;
    if (open) {
        drawer.classList.add('active');
    } else {
        drawer.classList.remove('active');
    }
}

function handleCheckout() {
    if (cart.length === 0) {
        showToast("Səbət boşdur!");
        return;
    }
    cart = [];
    updateCartUI();
    toggleCart(false);
    showToast("Sifarişiniz qəbul olundu!");
}