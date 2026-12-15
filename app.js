// --- GEMINI API KEY (Brauzer yaddaşından avtomatik oxunur) ---
const GEMINI_API_KEY = localStorage.getItem("rsr_gemini_key") || atob("QVEuQWI4Uk42SUdFaEVrNmMzbFdDVDlWbzNCSDlfT2lhRzNqMUVzMlN4bDlhRW5OMnE5Q0E=");
// --- MOCK PRODUCT DATASET (8 Məhsul + Ətraflı Məlumat) ---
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
        image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=600&q=80",
        description: "Aktiv səs-küy ləğvetmə (ANC) texnologiyası, ultra aşağı gecikmə və şarj qutusu ilə birlikdə 30 saata qədər batareya ömrü təqdim edən simsiz qulaqcıq.",
        specs: ["Bluetooth 5.3 sürətli bağlantı", "30 saat ümumi batareya ömrü", "IPX5 tər və suya davamlılıq", "Type-C sürətli şarj dəstəyi"]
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
        image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=600&q=80",
        description: "Parlaq AMOLED HD ekran, 24/7 ürək döyüntüsü və yuxu izləmə funksiyalarına malik suya davamlı ağıllı saat.",
        specs: ["1.43 düymlük AMOLED HD ekran", "IP68 tam suya davamlı korpus", "100+ idman rejimi və nəbz ölçümü", "10 günə qədər enerji saxlama"]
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
        image: "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=600&q=80",
        description: "Küləyə və yağışa tam davamlı, nəfəs alan termal materialdan hazırlanmış yüngül taktiki gödəkçə.",
        specs: ["100% su və külək keçirməyən parça", "Nəfəs alan daxili astar", "Çoxsaylı gizli fermuarlı ciblər", "Gündəlik və kamp istifadəsi üçün ideal"]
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
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=80",
        description: "Yüksək həssaslıqlı mexaniki düymələr və fərdiləşdirilə bilən dinamik RGB işıqlandırma rejimləri ilə oyunçu klaviaturası.",
        specs: ["Tactile mexaniki switch-lər", "18 fərqli RGB işıqlandırma rejimi", "Anti-Ghosting tam düymə dəstəyi", "Çıxarıla bilən örgü USB-C kabel"]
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
        description: "Səyahətdə, ofisdə və ya avtomobildə bir düymə ilə təzə espresso hazırlayan yığcam portativ qəhvə aparatı.",
        specs: ["15 bar təzyiq sistemi", "Həm kapsul, həm üyüdülmüş qəhvə dəstəyi", "USB-C ilə şarj olunan batareya", "Asan yuyulan paslanmayan polad hissələr"]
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
        description: "Mobil tətbiq ilə idarə olunan, süpürmə, sovurma və yaş silmə funksiyalarını birləşdirən ağıllı robot tozsoran.",
        specs: ["3-ü 1-də: Süpürmə + Tozsoran + Mop", "Maneələri tanıyan ağıllı sensorlar", "Enerji azaldıqda avtomatik stansiyaya qayıdış", "Səssiz işləmə rejimi (<55 dB)"]
    },
    {
        id: 7,
        title: "Pro Adjustable Dumbbell Set & Fitness Resistance Kit",
        price: 39.90,
        originalPrice: 75.00,
        rating: 4.8,
        reviews: 520,
        sales: "1.8k+",
        category: "Sports",
        flash: true,
        image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=600&q=80",
        description: "Ev şəraitində peşəkar məşqlər üçün çəkisi tənzimlənən qantel və müqavimət rezinləri dəsti.",
        specs: ["Sürüşməyən erqonomik tutacaqlar", "Tənzimlənən çəki diskləri", "Döşəməni cızmayan qoruyucu örtük", "Daşıma çantası daxildir"]
    },
    {
        id: 8,
        title: "Ultrasonic Facial Cleansing & Skincare Spa Device",
        price: 19.50,
        originalPrice: 45.00,
        rating: 4.7,
        reviews: 640,
        sales: "4.2k+",
        category: "Beauty",
        flash: false,
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80",
        description: "Dərini dərindən təmizləyən və qan dövranını stimullaşdıran ultrasəs texnologiyalı üz baxım cihazı.",
        specs: ["Yumşaq tibbi silikon başlıq", "5 fərqli vibrasiya intensivliyi", "Tam suya davamlı dizayn", "Tək şarjla 1 ay istifadə"]
    }
];

let cart = JSON.parse(localStorage.getItem('rsr_cart')) || [];
let wishlist = [];
let currentDiscount = 0;
let detailQty = 1;

window.onload = function() {
    // Əgər tək məhsul səhifəsindəyiksə (product.html)
    if (document.getElementById('product-detail-container')) {
        renderProductDetails();
    } else {
        const pageFilter = document.body.getAttribute('data-filter');
        if (pageFilter) {
            applyPageFilter(pageFilter);
        } else {
            renderProducts(productsData);
        }
    }

    setupCarousel();
    startCountdown();
    updateCartUI();
    setupChatbot();

    const openCartBtn = document.getElementById('open-cart-btn');
    if (openCartBtn) {
        openCartBtn.onclick = () => toggleCart(true);
    }
};

// --- GÖZ (INSPECT) DÜYMƏSİNƏ BASANDA MƏHSUL SƏHİFƏSİNƏ KEÇİD ---
function openQuickView(productId) {
    window.location.href = `product.html?id=${productId}`;
}

// --- TƏK MƏHSUL SƏHİFƏSİNİ RENDER ET ---
function renderProductDetails() {
    const container = document.getElementById('product-detail-container');
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get('id'), 10);
    const product = productsData.find(p => p.id === id) || productsData[0];

    document.title = `${product.title} - RSR Shopping`;
    const discountPercent = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

    const specsHTML = (product.specs || [])
        .map(s => `<li><i class="fa-solid fa-circle-check"></i> ${s}</li>`)
        .join('');

    container.innerHTML = `
        <div class="product-detail-card">
            <div class="detail-image-box">
                <span class="detail-discount-tag">-${discountPercent}% ENDİRİM</span>
                <img src="${product.image}" alt="${product.title}">
            </div>

            <div class="detail-info-box">
                <span class="detail-category-badge">${product.category}</span>
                <h1 class="detail-title">${product.title}</h1>

                <div class="detail-rating-row">
                    <span class="stars">★ ${product.rating}</span>
                    <span>(${product.reviews} rəy)</span>
                    <span>•</span>
                    <span>${product.sales || "1k+"} satılıb</span>
                </div>

                <div class="detail-price-box">
                    <span class="detail-price-current">$${product.price.toFixed(2)}</span>
                    <span class="detail-price-old">$${product.originalPrice.toFixed(2)}</span>
                </div>

                <p class="detail-desc">${product.description}</p>

                <ul class="detail-specs-list">
                    ${specsHTML}
                </ul>

                <div class="detail-actions-row">
                    <div class="detail-qty-box">
                        <button onclick="changeDetailQty(-1)">−</button>
                        <span id="detail-qty-val">1</span>
                        <button onclick="changeDetailQty(1)">+</button>
                    </div>
                    <button onclick="addDetailToCart(${product.id})" class="btn-detail-cart">
                        <i class="fa-solid fa-cart-plus"></i>
                        <span>Səbətə əlavə et</span>
                    </button>
                </div>
            </div>
        </div>
    `;
}

function changeDetailQty(delta) {
    detailQty = Math.max(1, detailQty + delta);
    const el = document.getElementById('detail-qty-val');
    if (el) el.innerText = detailQty;
}

function addDetailToCart(productId) {
    const product = productsData.find(p => p.id === productId);
    if (!product) return;

    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.qty += detailQty;
    } else {
        cart.push({ ...product, qty: detailQty });
    }

    detailQty = 1;
    const el = document.getElementById('detail-qty-val');
    if (el) el.innerText = 1;

    updateCartUI();
    showToast("Səbətə əlavə olundu");
}

function applyPageFilter(filter) {
    let filtered = productsData;
    if (filter === 'flash') {
        filtered = productsData.filter(p => p.flash);
    } else if (filter === 'top-rated') {
        filtered = productsData.filter(p => p.rating >= 4.8);
    } else if (filter !== 'all') {
        filtered = productsData.filter(p => p.category === filter);
    }
    renderProducts(filtered);
}

// --- DYNAMIC FLASH DEALS TIMER ---
function startCountdown() {
    const INITIAL_TIME = 5 * 3600;
    let totalSeconds = INITIAL_TIME;

    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    if (!hoursEl || !minutesEl || !secondsEl) return;

    setInterval(() => {
        totalSeconds--;
        if (totalSeconds < 0) totalSeconds = INITIAL_TIME;

        hoursEl.innerText = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
        minutesEl.innerText = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
        secondsEl.innerText = String(totalSeconds % 60).padStart(2, '0');
    }, 1000);
}

// --- SLIDER CAROUSEL ---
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

// --- RENDER PRODUCTS ---
function renderProducts(list) {
    const container = document.getElementById('products-grid');
    const badge = document.getElementById('product-count-badge');
    if (badge) badge.innerText = `${list.length} Məhsul`;
    if (!container) return;

    if (list.length === 0) {
        container.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #777;">Məhsul tapılmadı.</p>`;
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
                <button onclick="openQuickView(${p.id})" class="btn-quick-view" title="Məhsula bax"><i class="fa-solid fa-eye"></i></button>
            </div>
        </div>
    `).join('');
}

// --- CART & TOAST ---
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
    setTimeout(() => toast.classList.remove('show'), 2500);
}

function updateCartUI() {
    localStorage.setItem('rsr_cart', JSON.stringify(cart));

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
    const chatbot = document.querySelector('.chatbot-wrapper');
    if (!drawer) return;

    drawer.classList.toggle('active', open);

    if (chatbot) {
        chatbot.style.display = open ? 'none' : '';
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

// --- AI CHATBOT LOGIC ---
function setupChatbot() {
    const toggleBtn = document.getElementById('chatbot-toggle');
    const closeBtn = document.getElementById('chatbot-close');
    const win = document.getElementById('chatbot-window');
    const sendBtn = document.getElementById('chatbot-send');
    const input = document.getElementById('chatbot-input');

    if (!toggleBtn || !win) return;

    toggleBtn.onclick = () => win.classList.toggle('hidden');
    if (closeBtn) closeBtn.onclick = () => win.classList.add('hidden');

    if (sendBtn && input) {
        sendBtn.onclick = () => handleUserChat();
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleUserChat();
        });
    }
}

function sendQuickChat(text) {
    const input = document.getElementById('chatbot-input');
    if (input) {
        input.value = text;
        handleUserChat();
    }
}

async function handleUserChat() {
    const input = document.getElementById('chatbot-input');
    const messagesBox = document.getElementById('chatbot-messages');
    if (!input || !messagesBox) return;

    const userText = input.value.trim();
    if (!userText) return;

    messagesBox.innerHTML += `<div class="chat-msg user">${userText}</div>`;
    input.value = '';
    messagesBox.scrollTop = messagesBox.scrollHeight;

    const reply = await getBotResponse(userText);
    messagesBox.innerHTML += `<div class="chat-msg bot">${reply}</div>`;
    messagesBox.scrollTop = messagesBox.scrollHeight;
}

async function getBotResponse(query) {
    if (GEMINI_API_KEY) {
        try {
            const catalogSummary = productsData.map(p => `${p.title} ($${p.price}, ${p.category})`).join("; ");
            const prompt = `Sən RSR Shopping saytının müştəri dəstək köməkçisisən. Qısa və səmimi Azərbaycan dilində cavab ver. Mağaza məhsulları: ${catalogSummary}. Çatdırılma 7 günədir, $10 üzəri sifarişlər pulsuzdur. Müştəri sualı: ${query}`;

            const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${GEMINI_API_KEY.trim()}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
            });
            const data = await res.json();

            if (data.error) {
                return `API Xətası: ${data.error.message}`;
            }

            return data.candidates?.[0]?.content?.parts?.[0]?.text || "Boş cavab qayıtdı.";
        } catch (err) {
            return "Şəbəkə xətası baş verdi, bir az sonra yenidən yoxlayın.";
        }
    }

    const q = query.toLowerCase();
    if (q.includes("ucuz") || q.includes("qiymət")) {
        const cheap = [...productsData].sort((a, b) => a.price - b.price).slice(0, 2);
        return `Ən sərfəli məhsullarımız: <b>${cheap[0].title}</b> ($${cheap[0].price}) və <b>${cheap[1].title}</b> ($${cheap[1].price}).`;
    }
    if (q.includes("çatdırılma") || q.includes("neçə gün")) {
        return "Bütün sifarişlər <b>7 gün</b> ərzində qlobal çatdırılır və <b>$10-dan yuxarı</b> sifarişlərdə çatdırılma tamamilə <b>PULSUZDUR</b> 🚚.";
    }
    if (q.includes("superdeal") || q.includes("endirim")) {
        return "SuperDeals bölməsində 70%-ə qədər endirimlər aktivdir! Yuxarı menyudan <b>SuperDeals</b> bölməsinə keçib baxa bilərsiniz 🔥.";
    }
    if (q.includes("qulaqcıq") || q.includes("earbuds")) {
        return "<b>Lenovo TWS Bluetooth 5.3 Earbuds</b> hazırda endirimlə cəmi <b>$14.99</b>-dır!";
    }
    return "RSR Shopping-də sizə məhsul seçimi, endirimlər və çatdırılma ilə bağlı kömək edə bilərəm. Məsələn, <i>'ən ucuz məhsullar'</i> və ya <i>'çatdırılma'</i> yazaraq yoxlaya bilərsiniz 😊.";
}