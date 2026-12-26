var ordersContainer = document.getElementById("orders-container");

var orderHistory = JSON.parse(localStorage.getItem("orderHistory")) || [];



function displayOrders() {

    ordersContainer.innerHTML = "";

    if (orderHistory.length === 0) {

        ordersContainer.innerHTML = "<h3>No orders found!</h3>";

        return;
    }

    orderHistory.slice().reverse().forEach(function(order) {

        var orderHTML = `

            <div class="order-box">

                <h2>Order ID: ${order.orderId}</h2>

                <p><b>Date:</b> ${order.orderDate}</p>

                <p><b>Name:</b> ${order.customerName}</p>

                <p><b>Phone:</b> ${order.customerPhone}</p>

                <p><b>Email:</b> ${order.customerEmail}</p>

                <p><b>Address:</b> ${order.customerAddress}</p>

                <h3>Products</h3>

        `;

        order.items.forEach(function(item) {

            orderHTML += `

                <p>
                    ${item.name} × ${item.quantity}
                    - ₹${item.price * item.quantity}
                </p>

            `;

        });

        orderHTML += `

                <h3>Total: ₹${order.total}</h3>

                <p><b>Status:</b> ${order.status}</p>

        `;



        if (order.status !== "Cancelled") {

            orderHTML += `

                <button onclick="cancelOrder(${order.orderId})">
                    Cancel Order
                </button>

            `;

        }
        else {

            orderHTML += `

                <p style="color:red;font-weight:bold;">
                    Order Cancelled
                </p>

            `;

        }

        orderHTML += `</div>`;

        ordersContainer.innerHTML += orderHTML;

    });

}



function cancelOrder(orderId) {

    var confirmCancel = confirm("Are you sure you want to cancel this order?");

    if (confirmCancel) {

        var selectedOrder = orderHistory.find(function(order) {

            return order.orderId == orderId;

        });

        if (selectedOrder) {

            selectedOrder.status = "Cancelled";

            localStorage.setItem(
                "orderHistory",
                JSON.stringify(orderHistory)
            );

            displayOrders();

            alert("Order cancelled successfully!");

        }

    }

}



displayOrders();