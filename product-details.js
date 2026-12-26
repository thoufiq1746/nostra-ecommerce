var params = new URLSearchParams(window.location.search);

var productname = params.get("name");
var price = params.get("price");
var image = params.get("image");
var category = params.get("category");



document.getElementById("detail-name").textContent = productname;

document.getElementById("detail-price").textContent = price;

document.getElementById("detail-image").src = image;

document.getElementById("detail-category").textContent =
    "Category: " + category;



var detailCart = document.getElementById("detail-cart");

detailCart.addEventListener("click", function() {

    var cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];

    var existingItem = cartItems.find(function(item) {
        return item.name == productname;
    });

    if (existingItem) {
        existingItem.quantity++;
    }
    else {
        cartItems.push({
            name: productname,
            price: Number(price),
            quantity: 1
        });
    }

    localStorage.setItem("cartItems", JSON.stringify(cartItems));

    alert("Product added to cart!");

});


