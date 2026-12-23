// Order Now button click 
const orderBtn = document.getElementById('orderBtn');

orderBtn.addEventListener('click', function () {
    alert("Welcome to Anti Bakery! Our menu is coming soon.");
});

// Hero section buttons
function goToMenu() {
    alert("Scrolling to Menu section...");
}
// Promo buttons click panna function
function exploreOffer(offerName) {
    alert("You clicked on: " + offerName + "! Redirecting to offers...");
}

// ===== REAL SHOPPING CART =====
let cart = [];

function toggleCart() {
    document.getElementById("cartDrawer").classList.toggle("active");
    document.getElementById("cartOverlay").classList.toggle("active");
}

function addToCart(productName, price) {
    const existing = cart.find(item => item.name === productName);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ name: productName, price: price, qty: 1 });
    }
    updateCartUI();
    toggleCart(); // Item add panna odane cart open aagum
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

function updateCartUI() {
    const cartItemsEl = document.getElementById("cartItems");
    const cartBadgeEl = document.getElementById("cart-badge");
    const cartTotalEl = document.getElementById("cartTotal");

    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

    cartBadgeEl.textContent = totalItems;
    cartTotalEl.textContent = "$" + totalPrice.toFixed(2);

    if (cart.length === 0) {
        cartItemsEl.innerHTML = '<p class="empty-msg">Your cart is empty.</p>';
        return;
    }

    cartItemsEl.innerHTML = cart.map((item, index) => `
        <div class="cart-item-row">
            <div class="cart-item-info">
                <h4>${item.name} (x${item.qty})</h4>
                <p>$${(item.price * item.qty).toFixed(2)}</p>
            </div>
            <button class="remove-btn" onclick="removeFromCart(${index})">Remove</button>
        </div>
    `).join("");
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty! Please add a cake first.");
        return;
    }
    alert("Order placed successfully! Thank you for ordering from Anti Bakery.");
    cart = [];
    updateCartUI();
    toggleCart();
}

function scrollToMenu() {
    document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
}
function viewAll() {
    alert("Showing all bakery products!");
}

// About Us button function
function learnMore() {
    alert("Thank you for your interest! Read more about our baking journey.");
}