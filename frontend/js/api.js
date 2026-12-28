
const API_BASE_URL = "http://localhost:8080";

// Common API request function

async function apiRequest(endpoint, options = {}) {

    const token = localStorage.getItem("myapp_token");

    const headers = {
        "Content-Type": "application/json",
        ...options.headers
    };

    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(
        `${API_BASE_URL}${endpoint}`,
        {
            ...options,
            headers
        }
    );

    const text = await response.text();

    let data;

    try {
        data = text ? JSON.parse(text) : null;
    } catch {
        data = text;
    }

    if (!response.ok) {
        throw new Error(
            data?.message || data?.error || `HTTP ${response.status}`
        );
    }

    return data;
}

// Currency formatting

function formatPrice(price) {

    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR"
    }).format(Number(price || 0));

}

// Get cart

function getCart() {

    return JSON.parse(
        localStorage.getItem("myapp_cart") || "[]"
    );

}

// Save cart

function saveCart(cart) {

    localStorage.setItem(
        "myapp_cart",
        JSON.stringify(cart)
    );

}

// Add product to cart

function addToCart(product) {

    const cart = getCart();

    const existing = cart.find(
        item => String(item.id) === String(product.id)
    );

    if (existing) {

        existing.quantity++;

    } else {

        cart.push({
            id: product.id,
            name: product.name || product.title,
            price: Number(product.price || 0),
            quantity: 1
        });

    }

    saveCart(cart);

    alert("Product added to cart!");

}

// Get URL ID

function getProductId() {

    return new URLSearchParams(
        window.location.search
    ).get("id");

}
