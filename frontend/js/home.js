
document.addEventListener("DOMContentLoaded", async function() {

    const container = document.getElementById(
        "featured-products"
    );

    try {

        const products = await apiRequest("/api/products");

        const items = Array.isArray(products)
            ? products
            : products.content || products.products || [];

        container.innerHTML = items
            .slice(0, 4)
            .map(product => `
                <div class="product-card">

                    <h3>${escapeHtml(product.name || product.title)}</h3>

                    <p>${formatPrice(product.price)}</p>

                    <a href="product-details.html?id=${product.id}"
                       class="btn">
                       View Product
                    </a>

                </div>
            `)
            .join("");

        if (!items.length) {
            container.textContent = "No products available.";
        }

    } catch (error) {

        container.textContent =
            "Unable to load products: " + error.message;

    }

});

function escapeHtml(value) {

    return String(value || "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);

}
