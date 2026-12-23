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

// Cart counter
let cartCount = 0;

function addToCart(productName, price) {
    cartCount++;
    alert(productName + " ($" + price + ") added to cart! Total items: " + cartCount);
}

function viewAll() {
    alert("Showing all bakery products!");
}

// About Us button function
function learnMore() {
    alert("Thank you for your interest! Read more about our baking journey.");
}