var sidenav = document.querySelector(".side-navbar");

function showNavbar() {
    sidenav.style.left = "0";
}

function closeNavbar() {
    sidenav.style.left = "-70%";
}




var productcontainer = document.getElementById("products");
var search = document.getElementById("search");

var productlist = Array.from(
    productcontainer.querySelectorAll(".product-box")
);

search.addEventListener("keyup", function(event) {

    var enteredvalue = event.target.value.toUpperCase();

    productlist.forEach(function(product) {

        var productname = product.querySelector("p").textContent;

        if (productname.toUpperCase().includes(enteredvalue)) {
            product.style.display = "block";
        }
        else {
            product.style.display = "none";
        }

    });

});


var cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];

cartItems.forEach(function(item) {

    if (!item.quantity) {
        item.quantity = 1;
    }

});

var cartCount = document.getElementById("cart-count");
var cartItemsContainer = document.getElementById("cart-items");
var cartTotal = document.getElementById("cart-total");


var addtocart = document.querySelectorAll(".add-to-cart");

addtocart.forEach(function(button) {

    button.addEventListener("click", function() {

        var productbox = button.closest(".product-box");

        var productname = productbox.querySelector("p").textContent;

        var price = Number(productbox.dataset.price);

        var existingItem = cartItems.find(function(item) {
            return item.name == productname;
        });

        if (existingItem) {

            existingItem.quantity++;

        }
        else {

            cartItems.push({
                name: productname,
                price: price,
                quantity: 1
            });

        }

        updateCart();

    });

});


function updateCart() {

    cartCount.textContent = cartItems.reduce(function(total, item) {
        return total + item.quantity;
    }, 0);

    var total = 0;

    cartItemsContainer.innerHTML = "";

    cartItems.forEach(function(item, index) {

        cartItemsContainer.innerHTML +=
            `<div>
                <p>${item.name} - ₹${item.price}</p>

                <button onclick="decreaseQuantity(${index})">-</button>

                <span>${item.quantity}</span>

                <button onclick="increaseQuantity(${index})">+</button>

                <button onclick="removeItem(${index})">Remove</button>
            </div>`;

        total = total + (item.price * item.quantity);

    });

    cartTotal.textContent = total;

    localStorage.setItem("cartItems", JSON.stringify(cartItems));

}


function increaseQuantity(index) {

    cartItems[index].quantity++;

    updateCart();

}


function decreaseQuantity(index) {

    if (cartItems[index].quantity > 1) {

        cartItems[index].quantity--;

    }
    else {

        cartItems.splice(index, 1);

    }

    updateCart();

}


function removeItem(index) {

    cartItems.splice(index, 1);

    updateCart();

}


var clearCart = document.getElementById("clear-cart");

clearCart.addEventListener("click", function() {

    cartItems = [];

    updateCart();

});


updateCart();




var wishlistItems = JSON.parse(localStorage.getItem("wishlistItems")) || [];

var wishlistCount = document.getElementById("wishlist-count");

var wishlistContainer = document.getElementById("wishlist-items");

var wishlistButtons = document.querySelectorAll(".add-to-wishlist");

wishlistButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        var productbox = button.closest(".product-box");

        var productname = productbox.querySelector("p").textContent;

        if (wishlistItems.includes(productname)) {

            alert("Already in your wishlist!");

        }
        else {

            wishlistItems.push(productname);

            updateWishlist();

        }

    });

});


function updateWishlist() {

    wishlistCount.textContent = wishlistItems.length;

    wishlistContainer.innerHTML = "";

    wishlistItems.forEach(function(item, index) {

        wishlistContainer.innerHTML +=
            `<p>${item}
            <button onclick="removeWishlist(${index})">Remove</button>
            </p>`;

    });

    localStorage.setItem("wishlistItems", JSON.stringify(wishlistItems));

}


function removeWishlist(index) {

    wishlistItems.splice(index, 1);

    updateWishlist();

}


updateWishlist();


var filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        var selectedCategory = button.dataset.category;

        productlist.forEach(function(product) {

            var productCategory = product.dataset.category;

            if (selectedCategory == "all" ||
                selectedCategory == productCategory) {

                product.style.display = "block";

            }
            else {

                product.style.display = "none";

            }

        });

    });

});


productlist.forEach(function(product, index) {

    product.dataset.originalIndex = index;

});


var sortProducts = document.getElementById("sort-products");

sortProducts.addEventListener("change", function() {

    var sortValue = sortProducts.value;

    if (sortValue == "low-high") {

        productlist.sort(function(a, b) {
            return Number(a.dataset.price) - Number(b.dataset.price);
        });

    }

    else if (sortValue == "high-low") {

        productlist.sort(function(a, b) {
            return Number(b.dataset.price) - Number(a.dataset.price);
        });

    }

    else if (sortValue == "az") {

        productlist.sort(function(a, b) {

            var nameA = a.querySelector("p").textContent.toLowerCase();

            var nameB = b.querySelector("p").textContent.toLowerCase();

            return nameA.localeCompare(nameB);

        });

    }

    else {

        productlist.sort(function(a, b) {

            return Number(a.dataset.originalIndex) -
                   Number(b.dataset.originalIndex);

        });

    }

    productlist.forEach(function(product) {

        productcontainer.appendChild(product);

    });

});



var detailButtons = document.querySelectorAll(".view-details");

detailButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        var productbox = button.closest(".product-box");

        var name = productbox.querySelector("p").textContent;

        var price = productbox.dataset.price;

        var category = productbox.dataset.category;

        var image = productbox.querySelector("img").src;

        window.location.href =
            "product-details.html?name=" + encodeURIComponent(name) +
            "&price=" + price +
            "&category=" + encodeURIComponent(category) +
            "&image=" + encodeURIComponent(image);

    });

});