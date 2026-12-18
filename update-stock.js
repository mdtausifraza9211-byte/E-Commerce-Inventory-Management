
// =====================================
// E-INVENTORY UPDATE STOCK
// =====================================

const currentUser = JSON.parse(localStorage.getItem("currentUser"));

if (!currentUser) {
    window.location.href = "index.html";
}

const productIdInput = document.getElementById("stockProductId");
const findButton = document.getElementById("findStockProduct");
const currentStockInput = document.getElementById("currentStock");
const stockAction = document.getElementById("stockAction");
const quantityInput = document.getElementById("stockQuantity");
const updateForm = document.getElementById("stockUpdateForm");
const updateButton = document.getElementById("updateStockButton");
const details = document.getElementById("stockProductDetails");
const message = document.getElementById("stockUpdateMessage");

let selectedProductId = null;

function getProducts() {
    return JSON.parse(localStorage.getItem("products")) || [];
}

// Find product
function findStockProduct() {
    const id = productIdInput.value.trim();

    if (!id) {
        message.textContent = "Please enter a Product ID.";
        return;
    }

    const products = getProducts();

    const product = products.find(p =>
        String(p.productId).toLowerCase() === id.toLowerCase()
    );

    if (!product) {
        selectedProductId = null;
        currentStockInput.value = "";
        details.textContent = "";
        updateButton.disabled = true;
        message.textContent = "Product not found.";
        return;
    }

    selectedProductId = product.productId;
    currentStockInput.value = Number(product.stock || 0);

    details.innerHTML = `
        <div class="inventory-summary-card">
            <h3>${String(product.productName).replace(/[&<>"']/g, c =>
                ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])
            )}</h3>
            <p>Product ID: ${String(product.productId).replace(/[&<>"']/g, "")}</p>
            <p>Category: ${String(product.category || "").replace(/[&<>"']/g, "")}</p>
        </div>
    `;

    updateButton.disabled = false;
    message.textContent = "Product found. You can update its stock.";
}

findButton.addEventListener("click", findStockProduct);

productIdInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        findStockProduct();
    }
});

// Update stock
updateForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (selectedProductId === null) {
        message.textContent = "Please find a product first.";
        return;
    }

    const quantity = Number(quantityInput.value);

    if (!Number.isInteger(quantity) || quantity <= 0) {
        message.textContent = "Enter a valid quantity greater than zero.";
        return;
    }

    const products = getProducts();

    const index = products.findIndex(p =>
        String(p.productId).toLowerCase() ===
        String(selectedProductId).toLowerCase()
    );

    if (index === -1) {
        message.textContent = "Product not found.";
        return;
    }

    let newStock = Number(products[index].stock || 0);

    if (stockAction.value === "add") {
        newStock += quantity;
    } else {
        if (quantity > newStock) {
            message.textContent = "You cannot remove more stock than available.";
            return;
        }

        newStock -= quantity;
    }

    products[index].stock = newStock;

    localStorage.setItem("products", JSON.stringify(products));

    currentStockInput.value = newStock;
    quantityInput.value = "";

    message.textContent = `Stock updated successfully! New stock: ${newStock}`;
});

// Reset
updateForm.addEventListener("reset", function() {
    selectedProductId = null;
    updateButton.disabled = true;
    currentStockInput.value = "";
    details.innerHTML = "";
    message.textContent = "";
});
