
document.addEventListener("DOMContentLoaded", function() {

    const form = document.getElementById("checkout-form");

    form.addEventListener("submit", async function(event) {

        event.preventDefault();

        const cart = getCart();

        const message = document.getElementById("form-message");

        if (cart.length === 0) {

            message.textContent = "Your cart is empty.";

            return;

        }

        const formData = new FormData(form);

        const orderData = {

            items: cart.map(item => ({

                productId: item.id,

                quantity: item.quantity

            })),

            address: formData.get("address"),

            paymentMethod: formData.get("paymentMethod")

        };

        try {

            const response = await apiRequest(
                "/api/orders",
                {
                    method: "POST",

                    body: JSON.stringify(orderData)
                }
            );

            localStorage.removeItem("myapp_cart");

            const orderId = response.id || response.orderId;

            window.location.href =
                `tracking.html?id=${encodeURIComponent(orderId || "")}`;

        } catch (error) {

            message.textContent = error.message;

        }

    });

});
