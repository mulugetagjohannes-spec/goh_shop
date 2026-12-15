
// =====================================
// GOH SHOP - SHOPPING CART SYSTEM
// =====================================

// Get existing cart from LocalStorage
let cart = JSON.parse(localStorage.getItem("gohCart")) || [];


// Save cart to LocalStorage
function saveCart() {
    localStorage.setItem("gohCart", JSON.stringify(cart));
}


// Add products to cart
const addButtons = document.querySelectorAll(".add-to-cart");

addButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        // Check whether product already exists
        const existingProduct = cart.find(function(item) {
            return item.name === name;
        });

        if (existingProduct) {

            // Increase quantity
            existingProduct.quantity++;

        } else {

            // Add new product
            cart.push({
                name: name,
                price: price,
                quantity: 1
            });

        }

        // Save changes
        saveCart();

        alert(name + " added to your cart!");

    });

});


// =====================================
// DISPLAY CART PRODUCTS
// =====================================

const cartItemsContainer = document.getElementById("cartItems");
const cartTotalElement = document.getElementById("cartTotal");

if (cartItemsContainer && cartTotalElement) {

    displayCart();

}


function displayCart() {

    cart = JSON.parse(localStorage.getItem("gohCart")) || [];

    cartItemsContainer.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {

        cartItemsContainer.innerHTML =
            "<p>Your shopping cart is empty.</p>";

        cartTotalElement.textContent = "ETB 0";

        return;
    }


    cart.forEach(function(item, index) {

        const subtotal = item.price * item.quantity;

        total += subtotal;

        const product = document.createElement("div");

        product.className = "cart-item";

        product.innerHTML = `
            <div>
                <h3>${item.name}</h3>
                <p>Price: ETB ${item.price.toLocaleString()}</p>
                <p>Subtotal: ETB ${subtotal.toLocaleString()}</p>
            </div>

            <div class="cart-controls">

                <button onclick="changeQuantity(${index}, -1)">
                    -
                </button>

                <span>${item.quantity}</span>

                <button onclick="changeQuantity(${index}, 1)">
                    +
                </button>

                <button onclick="removeProduct(${index})">
                    Remove
                </button>

            </div>
        `;

        cartItemsContainer.appendChild(product);

    });


    cartTotalElement.textContent =
        "ETB " + total.toLocaleString();

}


// =====================================
// CHANGE PRODUCT QUANTITY
// =====================================

function changeQuantity(index, amount) {

    cart = JSON.parse(localStorage.getItem("gohCart")) || [];

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    saveCart();

    displayCart();

}


// =====================================
// REMOVE PRODUCT
// =====================================

function removeProduct(index) {

    cart = JSON.parse(localStorage.getItem("gohCart")) || [];

    cart.splice(index, 1);

    saveCart();

    displayCart();

}
