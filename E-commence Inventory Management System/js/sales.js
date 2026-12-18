
// =====================================
// E-INVENTORY SALES MANAGEMENT
// =====================================

const currentUser = JSON.parse(localStorage.getItem("currentUser"));

if (!currentUser) {
    window.location.href = "index.html";
}

const salesForm = document.getElementById("salesForm");
const saleMessage = document.getElementById("saleMessage");
const salesTableBody = document.getElementById("salesTableBody");

function getProducts() {
    return JSON.parse(localStorage.getItem("products")) || [];
}

function getSales() {
    return JSON.parse(localStorage.getItem("sales")) || [];
}

function saveSales(sales) {
    localStorage.setItem("sales", JSON.stringify(sales));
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

function formatCurrency(value) {
    return "₹" + Number(value).toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

// Record a sale
salesForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const productId = document.getElementById("saleProductId").value.trim();
    const quantity = Number(document.getElementById("saleQuantity").value);

    if (!productId || !Number.isInteger(quantity) || quantity <= 0) {
        saleMessage.textContent = "Please enter a valid Product ID and quantity.";
        return;
    }

    const products = getProducts();

    const productIndex = products.findIndex(product =>
        String(product.productId).toLowerCase() === productId.toLowerCase()
    );

    if (productIndex === -1) {
        saleMessage.textContent = "Product not found.";
        return;
    }

    const product = products[productIndex];
    const availableStock = Number(product.stock || 0);

    if (quantity > availableStock) {
        saleMessage.textContent =
            `Insufficient stock. Available quantity: ${availableStock}`;
        return;
    }

    const unitPrice = Number(product.price);
    const totalAmount = unitPrice * quantity;

    // Reduce inventory stock
    products[productIndex].stock = availableStock - quantity;

    localStorage.setItem("products", JSON.stringify(products));

    // Save sale record
    const sales = getSales();

    sales.unshift({
        productId: product.productId,
        productName: product.productName,
        quantity: quantity,
        unitPrice: unitPrice,
        totalAmount: totalAmount,
        date: new Date().toISOString()
    });

    saveSales(sales);

    saleMessage.textContent =
        `Sale recorded successfully! Total: ${formatCurrency(totalAmount)}`;

    salesForm.reset();

    loadSales();
});

// Display sales
function loadSales() {
    const sales = getSales();

    const totalRevenue = sales.reduce(
        (sum, sale) => sum + Number(sale.totalAmount || 0), 0
    );

    document.getElementById("totalSalesCount").textContent = sales.length;
    document.getElementById("totalRevenue").textContent =
        formatCurrency(totalRevenue);

    if (sales.length === 0) {
        salesTableBody.innerHTML = `
            <tr>
                <td colspan="6">No sales recorded yet.</td>
            </tr>
        `;
        return;
    }

    salesTableBody.innerHTML = sales.map(sale => `
        <tr>
            <td>${safeText(sale.productId)}</td>
            <td>${safeText(sale.productName)}</td>
            <td>${Number(sale.quantity)}</td>
            <td>${formatCurrency(sale.unitPrice)}</td>
            <td>${formatCurrency(sale.totalAmount)}</td>
            <td>${new Date(sale.date).toLocaleDateString("en-IN")}</td>
        </tr>
    `).join("");
}

loadSales();
