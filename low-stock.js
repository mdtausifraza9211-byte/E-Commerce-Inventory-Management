
// =====================================
// E-INVENTORY LOW STOCK ALERTS
// =====================================

const currentUser = JSON.parse(localStorage.getItem("currentUser"));

if (!currentUser) {
    window.location.href = "index.html";
}

const lowStockCount = document.getElementById("lowStockCount");
const outOfStockCount = document.getElementById("outOfStockCount");
const tableBody = document.getElementById("lowStockTableBody");

function getProducts() {
    return JSON.parse(localStorage.getItem("products")) || [];
}

function safeText(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function loadLowStockProducts() {
    const products = getProducts();

    const lowProducts = products.filter(product =>
        Number(product.stock || 0) <= 5
    );

    const outProducts = products.filter(product =>
        Number(product.stock || 0) === 0
    );

    lowStockCount.textContent = lowProducts.length;
    outOfStockCount.textContent = outProducts.length;

    if (lowProducts.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="6" class="empty-message">
                    Great! No products currently need restocking.
                </td>
            </tr>
        `;
        return;
    }

    tableBody.innerHTML = lowProducts.map(product => {
        const stock = Number(product.stock || 0);

        const status = stock === 0 ? "Out of Stock" : "Low Stock";
        const statusClass = stock === 0
            ? "status-out-stock"
            : "status-low-stock";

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

loadLowStockProducts();
