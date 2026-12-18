
// =====================================
// E-INVENTORY UPDATE PRODUCT
// =====================================

const currentUser = JSON.parse(localStorage.getItem("currentUser"));

if (!currentUser) {
    window.location.href = "index.html";
}

const searchId = document.getElementById("updateSearchId");
const findButton = document.getElementById("findProductBtn");
const updateForm = document.getElementById("updateProductForm");
const message = document.getElementById("updateMessage");
const saveButton = document.getElementById("saveProductChanges");

let selectedProductId = null;

function getProducts() {
    return JSON.parse(localStorage.getItem("products")) || [];
}

function findProduct() {
    const id = searchId.value.trim();

    if (!id) {
        message.textContent = "Please enter a Product ID.";
        return;
    }

    const products = getProducts();

    const product = products.find(p =>
        String(p.productId).toLowerCase() === id.toLowerCase()
    );

    if (!product) {
        message.textContent = "Product not found. Check the Product ID.";
        selectedProductId = null;
        saveButton.disabled = true;
        updateForm.reset();
        return;
    }

    selectedProductId = product.productId;

    document.getElementById("updateProductName").value = product.productName || "";
    document.getElementById("updateCategory").value = product.category || "";
    document.getElementById("updatePrice").value = product.price ?? "";
    document.getElementById("updateStock").value = product.stock ?? "";
    document.getElementById("updateDescription").value = product.description || "";

    saveButton.disabled = false;
    message.textContent = "Product found! You can now edit its details.";
}

findButton.addEventListener("click", findProduct);

searchId.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        findProduct();
    }
});

updateForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (selectedProductId === null) {
        message.textContent = "Please find a product first.";
        return;
    }

    const name = document.getElementById("updateProductName").value.trim();
    const category = document.getElementById("updateCategory").value.trim();
    const price = Number(document.getElementById("updatePrice").value);
    const stockValue = document.getElementById("updateStock").value;
    const stock = Number(stockValue);
    const description = document.getElementById("updateDescription").value.trim();

    if (!name || !category || price <= 0 || stockValue === "" ||
        !Number.isInteger(stock) || stock < 0) {
        message.textContent = "Please enter valid product information.";
        return;
    }

    const products = getProducts();

    const index = products.findIndex(p =>
        String(p.productId).toLowerCase() ===
        String(selectedProductId).toLowerCase()
    );

    if (index === -1) {
        message.textContent = "Product no longer exists.";
        return;
    }

    products[index] = {
        ...products[index],
        productName: name,
        category: category,
        price: price,
        stock: stock,
        description: description
    };

    localStorage.setItem("products", JSON.stringify(products));

    message.textContent = "Product updated successfully!";
});

updateForm.addEventListener("reset", function() {
    selectedProductId = null;
    saveButton.disabled = true;
    message.textContent = "";
});
