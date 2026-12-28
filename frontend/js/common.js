
function updateCartCount() {

    const cart = getCart();

    const count = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const element = document.getElementById("cart-count");

    if (element) {
        element.textContent = count;
    }

}

document.addEventListener("DOMContentLoaded", function() {

    updateCartCount();

    const accountLink = document.getElementById("account-link");

    if (
        accountLink &&
        localStorage.getItem("myapp_token")
    ) {

        accountLink.textContent = "Logout";

        accountLink.href = "#";

        accountLink.onclick = function() {

            localStorage.removeItem("myapp_token");

            localStorage.removeItem("myapp_user");

            window.location.href = "index.html";

        };

    }

});
