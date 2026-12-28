
document.addEventListener("DOMContentLoaded", async function() {

    const productId = getProductId();

    const container = document.getElementById("product-detail");

    if (!productId) {

        container.textContent = "Product ID not found.";

        return;

    }

    try {

        const product = await apiRequest(
            `/api/products/${encodeURIComponent(productId)}`
        );

        const name = product.name || product.title || "Product";

        container.innerHTML = "";

        const heading = document.createElement("h1");
        heading.textContent = name;

        const description = document.createElement("p");
        description.textContent = product.description || "No description available.";

        const price = document.createElement("h2");
        price.textContent = formatPrice(product.price);

        const button = document.createElement("button");
        button.textContent = "Add to Cart";

        button.onclick = function() {
            addToCart(product);
        };

        container.append(
            heading,
            description,
            price,
            button
        );

    } catch (error) {

        container.textContent =
            "Unable to load product: " + error.message;

    }

});
