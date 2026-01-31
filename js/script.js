// JavaScript for EcoMart

// Form validation
function validateForm() {
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;

    if (name == "" || email == "") {
        alert("Please fill all fields!");
        return false;
    }
    alert("Form submitted successfully!");
    return true;
}

// ===== PRODUCT SORTING FUNCTIONS =====
// Simple sorting functions for the products page

// Sort products from low price to high price
function sortByLowToHigh() {
    // Get all the products
    var box = document.getElementById("productContainer");
    var items = box.querySelectorAll(".product");
    
    // Convert to array and sort by price
    var arr = Array.from(items);
    arr.sort(function(a, b) {
        var priceA = parseInt(a.getAttribute("data-price"));
        var priceB = parseInt(b.getAttribute("data-price"));
        return priceA - priceB;
    });
    
    // Clear the box and add sorted products back
    box.innerHTML = "";
    for (var i = 0; i < arr.length; i++) {
        box.appendChild(arr[i]);
    }
}

// Sort products from high price to low price
function sortByHighToLow() {
    // Get all the products
    var box = document.getElementById("productContainer");
    var items = box.querySelectorAll(".product");
    
    // Convert to array and sort by price
    var arr = Array.from(items);
    arr.sort(function(a, b) {
        var priceA = parseInt(a.getAttribute("data-price"));
        var priceB = parseInt(b.getAttribute("data-price"));
        return priceB - priceA;
    });
    
    // Clear the box and add sorted products back
    box.innerHTML = "";
    for (var i = 0; i < arr.length; i++) {
        box.appendChild(arr[i]);
    }
}

// simple cart (no localStorage)
var cart = [];

// add product
function addToCart(name, price) {
    var found = false;

    for (var i = 0; i < cart.length; i++) {
        if (cart[i].name === name) {
            cart[i].quantity = cart[i].quantity + 1;
            found = true;
            break;
        }
    }

    if (!found) {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    updateCartCount();
    showCartItems();
}

// remove one product fully
function removeFromCart(name) {
    var newCart = [];

    for (var i = 0; i < cart.length; i++) {
        if (cart[i].name !== name) {
            newCart.push(cart[i]);
        }
    }

    cart = newCart;
    updateCartCount();
    showCartItems();
}

// clear all
function clearCart() {
    cart = [];
    updateCartCount();
    showCartItems();
}

// count items
function getCartCount() {
    var count = 0;

    for (var i = 0; i < cart.length; i++) {
        count = count + cart[i].quantity;
    }

    return count;
}

// total price
function getCartTotal() {
    var total = 0;

    for (var i = 0; i < cart.length; i++) {
        total = total + (cart[i].price * cart[i].quantity);
    }

    return total;
}

// update cart number near button
function updateCartCount() {
    var el = document.getElementById("cartCount");
    if (el == null) return;

    var count = getCartCount();
    if (count > 0) {
        el.innerHTML = " (" + count + ")";
    } else {
        el.innerHTML = "";
    }
}

// popup open
function openCart() {
    document.getElementById("cartPopup").style.display = "block";
    showCartItems();
}

// popup close
function closeCart() {
    document.getElementById("cartPopup").style.display = "none";
}

// show cart in popup
function showCartItems() {
    var itemsDiv = document.getElementById("cartItems");
    var totalP = document.getElementById("cartTotal");

    itemsDiv.innerHTML = "";

    if (cart.length === 0) {
        itemsDiv.innerHTML = "Your cart is empty";
        totalP.innerHTML = "";
        return;
    }

    for (var i = 0; i < cart.length; i++) {
        var item = cart[i];
        var total = item.price * item.quantity;

        itemsDiv.innerHTML +=
            "<p>" +
            "<span>" + item.name + "</span>" +
            "<span>रु" + item.price + " x " + item.quantity + "</span>" +
            "<span>रु" + total + "</span>" +
            "<button onclick=\"removeFromCart('" + item.name + "')\">X</button>" +
            "</p>";
    }

    totalP.innerHTML = "Total: रु" + getCartTotal();
}

