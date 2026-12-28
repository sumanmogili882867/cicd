
let allProducts = [];

document.addEventListener("DOMContentLoaded", async function() {

    const container = document.getElementById("products");

    try {

        const response = await apiRequest("/api/products");

        allProducts = Array.isArray(response)
            ? response
            : response.content || response.products || [];

        displayProducts(allProducts);

    } catch (error) {

        container.textContent =
            "Error loading products: " + error.message;

    }

    document.getElementById("search").addEventListener(
        "input",
        function(event) {

            const searchValue = event.target.value.toLowerCase();

            const filtered = allProducts.filter(product =>
                (product.name || product.title || "")
                    .toLowerCase()
                    .includes(searchValue)
            );

            displayProducts(filtered);

        }
    );

});


function displayProducts(products) {

    const container = document.getElementById("products");

    container.innerHTML = "";

    if (products.length === 0) {

        container.textContent = "No products found.";

        return;

    }

    products.forEach(product => {

        const card = document.createElement("div");

        card.className = "product-card";

        const name = product.name || product.title || "Product";

        const heading = document.createElement("h3");
        heading.textContent = name;

        const price = document.createElement("p");
        price.textContent = formatPrice(product.price);

        const view = document.createElement("a");
        view.className = "btn";
        view.textContent = "View Details";
        view.href = `product-details.html?id=${encodeURIComponent(product.id)}`;

        const add = document.createElement("button");
        add.textContent = "Add to Cart";

        add.onclick = function() {
            addToCart(product);
        };

        card.append(heading, price, view, add);

        container.appendChild(card);

    });

}
