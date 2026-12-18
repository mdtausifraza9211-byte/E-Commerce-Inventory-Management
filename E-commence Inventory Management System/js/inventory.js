
// =====================================
// E-INVENTORY PRODUCT INVENTORY
// SEARCH, DISPLAY AND DELETE PRODUCTS
// =====================================

const inventoryBody = document.getElementById("inventoryTableBody");
const inventorySearch = document.getElementById("inventorySearch");

let products = JSON.parse(localStorage.getItem("products")) || [];

// Check login
const currentUser = JSON.parse(localStorage.getItem("currentUser"));

if (!currentUser) {
    window.location.href = "index.html";
}

// Save products
function saveInventory() {
    localStorage.setItem("products", JSON.stringify(products));
}

// Safe text display
function safeText(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// Update summary cards
function updateInventorySummary() {
    const totalProducts = products.length;

    const totalStock = products.reduce(
        (sum, product) => sum + Number(product.stock || 0), 0
    );

    const totalValue = products.reduce(
        (sum, product) =>
            sum + Number(product.price || 0) * Number(product.stock || 0), 0
    );

    document.getElementById("inventoryTotalProducts").textContent = totalProducts;
    document.getElementById("inventoryTotalStock").textContent = totalStock;
    document.getElementById("inventoryTotalValue").textContent =
        "₹" + totalValue.toLocaleString("en-IN");
}

// Display products
function displayInventory(searchValue = "") {
    const search = searchValue.toLowerCase().trim();

    const filteredProducts = products.filter(product =>
        String(product.productId || "").toLowerCase().includes(search) ||
        String(product.productName || "").toLowerCase().includes(search) ||
        String(product.category || "").toLowerCase().includes(search)
    );

    if (filteredProducts.length === 0) {
        inventoryBody.innerHTML = `
            <tr>
                <td colspan="7" class="empty-message">
                    ${products.length === 0
                        ? "No products available. Add your first product!"
                        : "No matching products found."}
                </td>
            </tr>
        `;
    } else {
        inventoryBody.innerHTML = filteredProducts.map(product => {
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
                    <td>
                        <button
                            class="delete-product-btn"
                            data-product-id="${safeText(product.productId)}">
                            Delete
                        </button>
                    </td>
                </tr>
            `;
        }).join("");
    }

    document.getElementById("inventoryCount").textContent =
        `Showing ${filteredProducts.length} of ${products.length} products`;

    updateInventorySummary();
}

// Search products
if (inventorySearch) {
    inventorySearch.addEventListener("input", function () {
        displayInventory(this.value);
    });
}

// Delete product
inventoryBody.addEventListener("click", function (event) {
    const button = event.target.closest(".delete-product-btn");

    if (!button) return;

    const productId = button.dataset.productId;

    const confirmed = confirm(
        "Are you sure you want to delete this product?"
    );

    if (!confirmed) return;

    products = products.filter(
        product => String(product.productId) !== productId
    );

    saveInventory();
    displayInventory(inventorySearch.value);

    alert("Product deleted successfully!");
});

// Initial display
displayInventory();
