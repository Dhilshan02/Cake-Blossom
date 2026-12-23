function goToMenu() {
    alert("Scrolling to Menu section...");
}
function exploreOffer(offerName) {
    alert("You clicked on: " + offerName + "! Redirecting to offers...");
}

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
    toggleCart();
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
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    document.getElementById("modalTotalAmount").textContent = "$" + totalPrice.toFixed(2);
    toggleCart();
    document.getElementById("checkoutModal").classList.add("active");
}

function closeCheckout() {
    document.getElementById("checkoutModal").classList.remove("active");
}

function placeOrder(event) {
    event.preventDefault();
    const name = document.getElementById("custName").value;
    const payMethod = document.getElementById("payMethod").value;

    alert(`Thank you, ${name}! Your order (${payMethod}) has been placed successfully.`);

    cart = [];
    updateCartUI();
    document.getElementById("orderForm").reset();
    closeCheckout();
}

function scrollToMenu() {
    document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
}
function viewAll() {
    alert("Showing all bakery products!");
}

function learnMore() {
    alert("Thank you for your interest! Read more about our baking journey.");
}

let currentCategory = "all";

function setCategory(category, btnElement) {
    currentCategory = category;

    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.remove("active");
    });
    btnElement.classList.add("active");

    filterProducts();
}

function filterProducts() {
    const searchText = document.getElementById("searchInput").value.toLowerCase();
    const cards = document.querySelectorAll(".product-card");

    cards.forEach(card => {
        const title = card.querySelector("h3").textContent.toLowerCase();
        const category = card.getAttribute("data-category") || "all";

        const matchesSearch = title.includes(searchText);
        const matchesCategory = (currentCategory === "all" || category === currentCategory);

        if (matchesSearch && matchesCategory) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

function openBlog(title) {
    alert("Opening article: " + title);
}

function toggleMobileMenu() {
    const navLinks = document.getElementById("navLinks");
    const menuBtn = document.getElementById("menuToggle");

    if (!navLinks) return;

    navLinks.classList.toggle("active");

    if (menuBtn) {
        menuBtn.textContent = navLinks.classList.contains("active") ? "✕" : "☰";
    }
}

document.querySelectorAll("#navLinks a").forEach(link => {
    link.addEventListener("click", () => {
        const navLinks = document.getElementById("navLinks");
        const menuBtn = document.getElementById("menuToggle");
        if (navLinks && navLinks.classList.contains("active")) {
            navLinks.classList.remove("active");
            if (menuBtn) menuBtn.textContent = "☰";
        }
    });
});

function scrollToCategory(category) {
    const menuSection = document.getElementById("menu");
    if (menuSection) {
        menuSection.scrollIntoView({ behavior: "smooth" });
    }

    const targetBtn = document.querySelector(`.filter-btn[onclick*="'${category}'"]`);
    if (targetBtn) {
        setCategory(category, targetBtn);
    }
}