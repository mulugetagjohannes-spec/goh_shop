
// =====================================
// GOH SHOP - CHECKOUT SYSTEM
// =====================================


// Get cart data from LocalStorage
let cart = JSON.parse(localStorage.getItem("gohCart")) || [];


// Get HTML elements
const checkoutItems = document.getElementById("checkoutItems");

const checkoutTotal = document.getElementById("checkoutTotal");

const checkoutForm = document.getElementById("checkoutForm");


// Calculate total price
function calculateTotal() {

    let total = 0;

    cart.forEach(function(item) {

        total += item.price * item.quantity;

    });

    return total;

}


// Display order summary
function displayCheckoutSummary() {

    if (cart.length === 0) {

        checkoutItems.innerHTML =
            "<p>Your cart is empty. Please add products first.</p>";

        checkoutTotal.textContent = "ETB 0";

        checkoutForm.querySelector("button").disabled = true;

        return;

    }


    let total = 0;

    checkoutItems.innerHTML = "";


    cart.forEach(function(item) {

        const subtotal = item.price * item.quantity;

        total += subtotal;

        const product = document.createElement("div");

        product.className = "checkout-product";

        product.innerHTML = `
            <p>
                <strong>${item.name}</strong>
                <br>
                Quantity: ${item.quantity}
                <br>
                Price: ETB ${subtotal.toLocaleString()}
            </p>
        `;

        checkoutItems.appendChild(product);

    });


    checkoutTotal.textContent =
        "ETB " + total.toLocaleString();

}


// Display summary when page loads
displayCheckoutSummary();


// =====================================
// CUSTOMER INFORMATION
// =====================================

checkoutForm.addEventListener("submit", function(event) {

    event.preventDefault();


    // Check cart
    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;

    }


    // Get customer information
    const customerName =
        document.getElementById("customerName").value.trim();

    const customerPhone =
        document.getElementById("customerPhone").value.trim();

    const customerAddress =
        document.getElementById("customerAddress").value.trim();


    // Check empty fields
    if (!customerName || !customerPhone || !customerAddress) {

        alert("Please complete all required fields.");

        return;

    }


    // Create customer information object
    const customer = {

        name: customerName,

        phone: customerPhone,

        address: customerAddress

    };


    // Save customer information
    localStorage.setItem(
        "gohCustomer",
        JSON.stringify(customer)
    );


    // Save order total
    localStorage.setItem(
        "gohOrderTotal",
        calculateTotal()
    );


    // Move to payment page
    window.location.href = "payment.html";

});
