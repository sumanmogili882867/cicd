
document.addEventListener("DOMContentLoaded", function() {

    displayCart();

});


function displayCart() {

    const cart = getCart();

    const container = document.getElementById("cart-items");

    const summary = document.getElementById("cart-summary");

    container.innerHTML = "";

    if (cart.length === 0) {

        container.textContent = "Your cart is empty.";

        summary.innerHTML = `
            <a href="products.html">Continue Shopping</a>
        `;

        return;

    }

    let total = 0;

    cart.forEach((item, index) => {

        const subtotal = item.price * item.quantity;

        total += subtotal;

        const row = document.createElement("div");

        row.className = "cart-item";

        const details = document.createElement("div");

        details.innerHTML = `
            <h3>${escapeCartText(item.name)}</h3>
            <p>${formatPrice(item.price)}</p>
        `;

        const quantity = document.createElement("span");

        quantity.textContent = `Quantity: ${item.quantity}`;

        const decrease = document.createElement("button");

        decrease.textContent = "-";

        decrease.onclick = () => changeQuantity(index, -1);

        const increase = document.createElement("button");

        increase.textContent = "+";

        increase.onclick = () => changeQuantity(index, 1);

        const remove = document.createElement("button");

        remove.textContent = "Remove";

        remove.onclick = () => removeItem(index);

        row.append(
            details,
            quantity,
            decrease,
            increase,
            remove
        );

        container.appendChild(row);

    });

    summary.innerHTML = `
        <div class="cart-summary">
            <h2>Total: ${formatPrice(total)}</h2>
            <a href="checkout.html" class="btn">
                Proceed to Checkout
            </a>
        </div>
    `;

}


function changeQuantity(index, amount) {

    const cart = getCart();

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {

        cart.splice(index, 1);

    }

    saveCart(cart);

    displayCart();

}


function removeItem(index) {

    const cart = getCart();

    cart.splice(index, 1);

    saveCart(cart);

    displayCart();

}


function escapeCartText(value) {

    const element = document.createElement("span");

    element.textContent = value;

    return element.innerHTML;

}
