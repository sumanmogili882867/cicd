
document.addEventListener("DOMContentLoaded", async function() {

    const orderId = getProductId();

    const container = document.getElementById("tracking-result");

    if (!orderId) {

        container.textContent = "Order ID not found.";

        return;

    }

    try {

        const order = await apiRequest(
            `/api/orders/${encodeURIComponent(orderId)}`
        );

        container.innerHTML = "";

        const heading = document.createElement("h2");

        heading.textContent = `Order #${order.id || order.orderId}`;

        const status = document.createElement("h3");

        status.textContent =
            `Current Status: ${order.status || "Processing"}`;

        const address = document.createElement("p");

        address.textContent =
            `Delivery Address: ${order.address || "Not available"}`;

        container.append(
            heading,
            status,
            address
        );

    } catch (error) {

        container.textContent =
            "Unable to track order: " + error.message;

    }

});
