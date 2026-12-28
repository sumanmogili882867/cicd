
document.addEventListener("DOMContentLoaded", async function() {

    const container = document.getElementById("orders-list");

    try {

        const response = await apiRequest("/api/orders/my");

        const orders = Array.isArray(response)
            ? response
            : response.content || response.orders || [];

        container.innerHTML = "";

        if (orders.length === 0) {

            container.textContent = "No orders found.";

            return;

        }

        orders.forEach(order => {

            const row = document.createElement("div");

            row.className = "cart-item";

            const orderId = order.id || order.orderId;

            const details = document.createElement("div");

            details.innerHTML = `
                <h3>Order #${orderId}</h3>
                <p>Status: ${escapeOrderText(order.status || "Processing")}</p>
                <p>Total: ${formatPrice(order.totalAmount || order.total || 0)}</p>
            `;

            const track = document.createElement("a");

            track.href = `tracking.html?id=${encodeURIComponent(orderId)}`;

            track.className = "btn";

            track.textContent = "Track Order";

            row.append(details, track);

            container.appendChild(row);

        });

    } catch (error) {

        container.textContent =
            "Unable to load orders: " + error.message;

    }

});


function escapeOrderText(value) {

    const element = document.createElement("span");

    element.textContent = value;

    return element.innerHTML;

}
