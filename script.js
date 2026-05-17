const BASE_URL = "https://springboot-backend-production-829d.up.railway.app/orders";


// Create Order
async function createOrder() {

    const customerName = document.getElementById("customerName").value;
    const amount = document.getElementById("amount").value;

    const requestBody = {
        customerName,
        amount
    };

    try {

        const response = await fetch(BASE_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(requestBody)
        });

        const data = await response.json();

        alert("Order Created Successfully!");

        console.log(data);

    } catch (error) {
        console.error(error);
        alert("Error creating order");
    }
}


// Get Single Order
async function getOrder() {

    const orderId = document.getElementById("searchOrderId").value;

    try {

        const response = await fetch(`${BASE_URL}/${orderId}`);

        const order = await response.json();

        const container = document.getElementById("singleOrder");

        container.innerHTML = `
            <div class="order-card">
                <p><strong>Order ID:</strong> ${order.orderId}</p>
                <p><strong>Customer:</strong> ${order.customerName}</p>
                <p><strong>Amount:</strong> ${order.amount}</p>
                <p><strong>Status:</strong> ${order.status}</p>
            </div>
        `;

    } catch (error) {
        console.error(error);
        alert("Order not found");
    }
}


// Get All Orders
async function getAllOrders() {

    try {

        const response = await fetch(BASE_URL);

        const orders = await response.json();

        const container = document.getElementById("ordersContainer");

        container.innerHTML = "";

        orders.forEach(order => {

            container.innerHTML += `
                <div class="order-card">
                    <p><strong>Order ID:</strong> ${order.orderId}</p>
                    <p><strong>Customer:</strong> ${order.customerName}</p>
                    <p><strong>Amount:</strong> ${order.amount}</p>
                    <p><strong>Status:</strong> ${order.status}</p>
                </div>
            `;
        });

    } catch (error) {
        console.error(error);
        alert("Error fetching orders");
    }
}


// Update Status
async function updateStatus() {

    const orderId = document.getElementById("updateOrderId").value;

    try {

        const response = await fetch(`${BASE_URL}/${orderId}/status`, {
            method: "PUT"
        });

        const data = await response.json();

        alert("Status Updated!");

        console.log(data);

    } catch (error) {
        console.error(error);
        alert("Error updating status");
    }
}
