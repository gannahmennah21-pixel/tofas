const productNameInput = document.getElementById("productName");
const productPriceInput = document.getElementById("productPrice");
const productQuantityInput = document.getElementById("productQuantity");
const saveBtn = document.getElementById("saveBtn");
const productsList = document.getElementById("productsList");

let products = JSON.parse(localStorage.getItem("products")) || [];
displayProducts();

saveBtn.addEventListener("click", function () {
    const name = productNameInput.value.trim();
    const price = productPriceInput.value.trim();
    const quantity = productQuantityInput.value.trim();

    if (!name || !price || !quantity) {
        alert("Please fill in all fields!");
        return;
    }

    const newProduct = {
        id: Date.now(),
        name: name,
        price: price,
        quantity: quantity
    };

    products.push(newProduct);
    localStorage.setItem("products", JSON.stringify(products));

    productNameInput.value = "";
    productPriceInput.value = "";
    productQuantityInput.value = "";

    displayProducts();
});

function displayProducts() {
    productsList.innerHTML = "";

    if (products.length === 0) {
        productsList.innerHTML = "<p style='color: #9ca3af;'>No products added yet.</p>";
        return;
    }

    products.forEach((product) => {
        const item = document.createElement("div");
        item.className = "product-item";
        item.innerHTML = `
            <div>
                <strong>${product.name}</strong> - $${product.price} (Qty: ${product.quantity})
            </div>
            <button class="delete-btn" onclick="deleteProduct(${product.id})">Delete</button>
        `;
        productsList.appendChild(item);
    });
}

function deleteProduct(id) {
    products = products.filter(product => product.id !== id);
    localStorage.setItem("products", JSON.stringify(products));
    displayProducts();
}