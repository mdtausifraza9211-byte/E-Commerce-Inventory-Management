
// =====================================
// E- INVENTORY DASHBOARD
// =====================================

// Check login
const currentUser = JSON.parse(localStorage.getItem("currentUser"));

if (!currentUser) {
    window.location.href = "index.html";
}

// Display user name
const userName = document.getElementById("headerUserName");
const avatar = document.getElementById("headerAvatar");

if (currentUser) {
    if (userName) {
        userName.textContent = currentUser.name;
    }

    if (avatar) {
        avatar.textContent = currentUser.name.charAt(0).toUpperCase();
    }
}

// Get products
const products = JSON.parse(localStorage.getItem("products")) || [];

// Calculate statistics
const totalProducts = products.length;

const totalStock = products.reduce(
    (total, product) => total + Number(product.stock || 0), 0
);

const inventoryValue = products.reduce(
    (total, product) =>
        total + Number(product.price || 0) * Number(product.stock || 0),
    0
);

const lowStockItems = products.filter(
    product => Number(product.stock || 0) <= 5
).length;

// Display statistics
document.getElementById("totalProducts").textContent = totalProducts;

document.getElementById("totalStock").textContent = totalStock;

document.getElementById("inventoryValue").textContent =
    "₹" + inventoryValue.toLocaleString("en-IN");

document.getElementById("lowStockItems").textContent = lowStockItems;

// Display recent products
const recentProducts = document.getElementById("recentProducts");

if (recentProducts) {
    if (products.length === 0) {
        recentProducts.innerHTML = `
            <tr>
                <td colspan="4" class="empty-message">
                    No products added yet.
                </td>
            </tr>
        `;
    } else {
        recentProducts.innerHTML = products.slice(-5).reverse().map(product => `
            <tr>
                <td>${escapeHTML(product.productName || "Unnamed")}</td>
                <td>${escapeHTML(product.category || "-")}</td>
                <td>₹${Number(product.price || 0).toLocaleString("en-IN")}</td>
                <td>${Number(product.stock || 0)}</td>
            </tr>
        `).join("");
    }
}

// Safely display product text
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}
