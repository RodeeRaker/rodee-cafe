/* =====================
   PRELOADER
   ===================== */
window.addEventListener("load", () => {
    const preloader = document.getElementById("preloader");
    setTimeout(() => preloader.classList.add("hidden"), 800);
});

/* =====================
   MOBILE NAV
   ===================== */
const navMenu = document.getElementById("nav");
const openBtn  = document.getElementById("menu-btn");
const closeBtn = document.getElementById("close");

function openmenu() {
    navMenu.classList.add("open");
    navMenu.style.left = "0";
    openBtn.style.display = "none";
    closeBtn.style.display = "block";
}
function closemenu() {
    navMenu.classList.remove("open");
    navMenu.style.left = "-100%";
    openBtn.style.display = "block";
    closeBtn.style.display = "none";
}

/* =====================
   SCROLL EVENTS
   ===================== */
window.addEventListener("scroll", () => {
    // Navbar
    const nav = document.getElementById("navbar");
    nav.classList.toggle("nav-change", window.scrollY > 80);

    // Back to top button
    document.getElementById("back-to-top").classList.toggle("visible", window.scrollY > 400);

    // Reveal elements
    revealOnScroll();
});

/* =====================
   SCROLL REVEAL
   ===================== */
function revealOnScroll() {
    document.querySelectorAll(".reveal").forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight - 80) {
            el.classList.add("visible");
        }
    });
}
revealOnScroll(); // run on load

/* =====================
   BACK TO TOP
   ===================== */
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
}

/* =====================
   EMAIL
   ===================== */
function sendEmail(email) {
    window.location.href = "mailto:" + email;
}

/* =====================
   NEWSLETTER
   ===================== */
function subscribeNewsletter(e) {
    e.preventDefault();
    const msg = document.getElementById("newsletter-msg");
    msg.textContent = "Thanks for subscribing! ✓";
    e.target.reset();
    setTimeout(() => msg.textContent = "", 4500);
}

/* =====================
   CART
   ===================== */
let cart = [];

function openCart() {
    document.getElementById("cart-sidebar").classList.add("open");
    document.getElementById("cart-overlay").classList.add("active");
}
function closeCart() {
    document.getElementById("cart-sidebar").classList.remove("open");
    document.getElementById("cart-overlay").classList.remove("active");
}

function addToCart(btn) {
    const item  = btn.closest(".menu-item");
    const name  = item.dataset.name;
    const price = parseInt(item.dataset.price);

    const existing = cart.find(i => i.name === name);
    if (existing) {
        existing.qty++;
    } else {
        cart.push({ name, price, qty: 1 });
    }

    renderCart();
    updateCartCount();
    showToast(`${name} added to cart!`);

    // Button feedback
    const buyBtn = item.querySelector(".buy-btn");
    if (buyBtn) {
        buyBtn.classList.add("added");
        buyBtn.innerHTML = '<i class="fa-solid fa-check"></i> Added!';
        setTimeout(() => {
            buyBtn.classList.remove("added");
            buyBtn.innerHTML = '<i class="fa-solid fa-bag-shopping"></i> Add to Cart';
        }, 1500);
    }
}

function changeQty(name, delta) {
    const idx = cart.findIndex(i => i.name === name);
    if (idx === -1) return;
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) cart.splice(idx, 1);
    renderCart();
    updateCartCount();
}

function renderCart() {
    const container = document.getElementById("cart-items");
    const footer    = document.getElementById("cart-footer");
    const totalEl   = document.getElementById("cart-total");

    if (cart.length === 0) {
        container.innerHTML = '<p class="cart-empty">Your cart is empty</p>';
        footer.style.display = "none";
        return;
    }

    container.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>P ${item.price * item.qty}</p>
            </div>
            <div class="cart-item-controls">
                <button onclick="changeQty('${item.name}', -1)">&#8722;</button>
                <span>${item.qty}</span>
                <button onclick="changeQty('${item.name}', 1)">&#43;</button>
            </div>
        </div>
    `).join("");

    const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
    totalEl.textContent = `P ${total}`;
    footer.style.display = "block";
}

function updateCartCount() {
    const countEl = document.getElementById("cart-count");
    const total = cart.reduce((sum, i) => sum + i.qty, 0);
    countEl.textContent = total;
    countEl.classList.toggle("visible", total > 0);
}

/* =====================
   TOAST
   ===================== */
function showToast(msg) {
    const toast = document.getElementById("toast");
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => toast.classList.remove("show"), 2800);
}
