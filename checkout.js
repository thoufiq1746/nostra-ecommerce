var cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];

var checkoutItems = document.getElementById("checkout-items");
var checkoutTotal = document.getElementById("checkout-total");
var orderMessage = document.getElementById("order-message");
var placeOrder = document.getElementById("place-order");


// DISPLAY ORDER

function displayOrder() {

    checkoutItems.innerHTML = "";

    var total = 0;

    if (cartItems.length == 0) {

        checkoutItems.innerHTML = "<p>Your cart is empty!</p>";
        placeOrder.disabled = true;
        return;
    }

    placeOrder.disabled = false;

    cartItems.forEach(function(item) {

        var subtotal = item.price * item.quantity;

        checkoutItems.innerHTML +=
            `<p>${item.name} × ${item.quantity} - ₹${subtotal}</p>`;

        total = total + subtotal;

    });

    checkoutTotal.textContent = total;

}

displayOrder();


// PLACE ORDER

var checkoutForm = document.getElementById("checkout-form");

checkoutForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (cartItems.length == 0) {
        alert("Your cart is empty!");
        return;
    }

    var customerName = document.getElementById("customer-name").value;
    var customerPhone = document.getElementById("customer-phone").value;
    var customerEmail = document.getElementById("customer-email").value;
    var customerAddress = document.getElementById("customer-address").value;


    // CREATE ORDER

    var order = {

        orderId: Date.now(),

        customerName: customerName,

        customerPhone: customerPhone,

        customerEmail: customerEmail,

        customerAddress: customerAddress,

        items: cartItems.map(function(item) {
            return {
                name: item.name,
                price: item.price,
                quantity: item.quantity
            };
        }),

        total: cartItems.reduce(function(sum, item) {
            return sum + (item.price * item.quantity);
        }, 0),

        orderDate: new Date().toLocaleString(),

        status: "Order Placed"

    };


    // SAVE ORDER HISTORY

    var orderHistory = JSON.parse(localStorage.getItem("orderHistory")) || [];

    orderHistory.push(order);

    localStorage.setItem("orderHistory", JSON.stringify(orderHistory));


    // SUCCESS MESSAGE

    orderMessage.innerHTML =
        `<h2>Order Placed Successfully!</h2>
        <p>Thank you, ${customerName}!</p>
        <p>Phone: ${customerPhone}</p>
        <p>Email: ${customerEmail}</p>
        <p>Delivery Address: ${customerAddress}</p>`;

    orderMessage.style.color = "green";


    // CLEAR CART AFTER SAVING ORDER

    localStorage.removeItem("cartItems");

    cartItems = [];

    placeOrder.disabled = true;

    checkoutForm.reset();

    checkoutItems.innerHTML = "<p>Your cart is empty!</p>";

    checkoutTotal.textContent = "0";

});