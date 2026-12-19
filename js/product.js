
// =====================================
// E-INVENTORY PRODUCT MANAGEMENT
// ADD PRODUCT
// =====================================

const addProductForm = document.getElementById("addProductForm");

// Check login
const loggedInUser = JSON.parse(localStorage.getItem("currentUser"));

if (!loggedInUser) {
    window.location.href = "index.html";
}

// Load existing products
function getProducts() {
    return JSON.parse(localStorage.getItem("products")) || [];
}

// Save products
function saveProducts(products) {
    localStorage.setItem("products", JSON.stringify(products));
}

// Add new product
if (addProductForm) {
    addProductForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const productId = document.getElementById("productId").value.trim();
        const productName = document.getElementById("productName").value.trim();
        const category = document.getElementById("category").value;
        const price = Number(document.getElementById("price").value);
        const stock = Number(document.getElementById("stock").value);
        const description = document.getElementById("description").value.trim();

        if (!productId || !productName || !category) {
            alert("Please fill in all required fields.");
            return;
        }

        if (!Number.isFinite(price) || price <= 0) {
            alert("Please enter a valid price greater than zero.");
            return;
        }

        if (!Number.isInteger(stock) || stock < 0) {
            alert("Please enter a valid stock quantity.");
            return;
        }

        const products = getProducts();

        // Check duplicate product ID
        const duplicate = products.some(
            product => String(product.productId).toLowerCase() === productId.toLowerCase()
        );

        if (duplicate) {
            alert("This Product ID already exists!");
            return;
        }

        const newProduct = {
            productId,
            productName,
            category,
            price,
            stock,
            description,
            dateAdded: new Date().toISOString()
        };

        products.push(newProduct);
        saveProducts(products);

        alert("Product added successfully!");

        addProductForm.reset();
    });
}
