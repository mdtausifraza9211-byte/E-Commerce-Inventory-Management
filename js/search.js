
// =====================================
// E-INVENTORY SEARCH PRODUCTS
// =====================================

const searchInput = document.getElementById("productSearchInput");
const searchButton = document.getElementById("searchProductBtn");
const clearButton = document.getElementById("clearSearchBtn");
const resultsBody = document.getElementById("searchResultsBody");
const resultMessage = document.getElementById("searchResultMessage");

// Check login
const currentUser = JSON.parse(localStorage.getItem("currentUser"));

if (!currentUser) {
    window.location.href = "index.html";
}

// Get products
function getProducts() {
    return JSON.parse(localStorage.getItem("products")) || [];
}

// Safely display text
function safeText(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// Display search results
function searchProducts() {
    const query = searchInput.value.trim().toLowerCase();
    const products = getProducts();

    if (!query) {
        resultsBody.innerHTML = `
            <tr>
                <td colspan="6" class="empty-message">
                    Please enter a product ID, name or category.
                </td>
            </tr>
        `;
        resultMessage.textContent = "Enter a search term to continue.";
        return;
    }

    const results = products.filter(product =>
        String(product.productId || "").toLowerCase().includes(query) ||
        String(product.productName || "").toLowerCase().includes(query) ||
        String(product.category || "").toLowerCase().includes(query)
    );

    resultMessage.textContent = `${results.length} matching product(s) found.`;

    if (results.length === 0) {
        resultsBody.innerHTML = `
            <tr>
                <td colspan="6" class="empty-message">
                    No matching products found.
                </td>
            </tr>
        `;
        return;
    }

    resultsBody.innerHTML = results.map(product => {
        const stock = Number(product.stock || 0);

        let status = "In Stock";
        let statusClass = "status-in-stock";

        if (stock === 0) {
            status = "Out of Stock";
            statusClass = "status-out-stock";
        } else if (stock <= 5) {
            status = "Low Stock";
            statusClass = "status-low-stock";
        }

        return `
            <tr>
                <td>${safeText(product.productId)}</td>
                <td>${safeText(product.productName)}</td>
                <td>${safeText(product.category)}</td>
                <td>₹${Number(product.price || 0).toLocaleString("en-IN")}</td>
                <td>${stock}</td>
                <td>
                    <span class="inventory-status ${statusClass}">
                        ${status}
                    </span>
                </td>
            </tr>
        `;
    }).join("");
}

// Search button
searchButton.addEventListener("click", searchProducts);

// Search using Enter
searchInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        searchProducts();
    }
});

// Clear search
clearButton.addEventListener("click", function () {
    searchInput.value = "";
    resultsBody.innerHTML = `
        <tr>
            <td colspan="6" class="empty-message">
                Enter a search term to find products.
            </td>
        </tr>
    `;
    resultMessage.textContent = "Your matching products will appear here.";
    searchInput.focus();
});
