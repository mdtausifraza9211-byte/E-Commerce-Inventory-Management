
// =====================================
// E-INVENTORY REPORTS & ANALYTICS
// =====================================

const currentUser = JSON.parse(localStorage.getItem("currentUser"));

if (!currentUser) {
    window.location.href = "index.html";
}

function getProducts() {
    return JSON.parse(localStorage.getItem("products")) || [];
}

function getSales() {
    return JSON.parse(localStorage.getItem("sales")) || [];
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

function money(value) {
    return "₹" + Number(value).toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

function loadReports() {
    const products = getProducts();
    const sales = getSales();

    const totalProducts = products.length;

    const totalStock = products.reduce(
        (sum, p) => sum + Number(p.stock || 0), 0
    );

    const inventoryValue = products.reduce(
        (sum, p) => sum + Number(p.price || 0) * Number(p.stock || 0), 0
    );

    const lowStock = products.filter(
        p => Number(p.stock || 0) <= 5
    ).length;

    const totalRevenue = sales.reduce(
        (sum, s) => sum + Number(s.totalAmount || 0), 0
    );

    const unitsSold = sales.reduce(
        (sum, s) => sum + Number(s.quantity || 0), 0
    );

    document.getElementById("reportTotalProducts").textContent = totalProducts;
    document.getElementById("reportTotalStock").textContent = totalStock;
    document.getElementById("reportInventoryValue").textContent = money(inventoryValue);
    document.getElementById("reportLowStock").textContent = lowStock;
    document.getElementById("reportSalesCount").textContent = sales.length;
    document.getElementById("reportRevenue").textContent = money(totalRevenue);
    document.getElementById("reportUnitsSold").textContent = unitsSold;

    // Inventory table
    const inventoryBody = document.getElementById("reportInventoryBody");

    if (products.length === 0) {
        inventoryBody.innerHTML = `
            <tr><td colspan="6">No products available.</td></tr>
        `;
    } else {
        inventoryBody.innerHTML = products.map(p => {
            const stockValue = Number(p.price || 0) * Number(p.stock || 0);

            return `
                <tr>
                    <td>${safeText(p.productId)}</td>
                    <td>${safeText(p.productName)}</td>
                    <td>${safeText(p.category)}</td>
                    <td>${money(p.price)}</td>
                    <td>${Number(p.stock || 0)}</td>
                    <td>${money(stockValue)}</td>
                </tr>
            `;
        }).join("");
    }

    // Sales table
    const salesBody = document.getElementById("reportSalesBody");

    if (sales.length === 0) {
        salesBody.innerHTML = `
            <tr><td colspan="5">No sales recorded yet.</td></tr>
        `;
    } else {
        salesBody.innerHTML = sales.slice(0, 10).map(s => `
            <tr>
                <td>${safeText(s.productId)}</td>
                <td>${safeText(s.productName)}</td>
                <td>${Number(s.quantity || 0)}</td>
                <td>${money(s.totalAmount)}</td>
                <td>${new Date(s.date).toLocaleDateString("en-IN")}</td>
            </tr>
        `).join("");
    }
}

// Print report
document.getElementById("printReportBtn").addEventListener("click", function() {
    window.print();
});

loadReports();
