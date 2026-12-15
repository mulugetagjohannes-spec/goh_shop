
/* =====================================
   GOH SHOP - ORDER CONFIRMATION
===================================== */


// Get saved order information
let order = JSON.parse(
    localStorage.getItem("gohLastOrder")
);


// Get cart and customer information
const cart = JSON.parse(
    localStorage.getItem("gohCart")
) || [];

const customer = JSON.parse(
    localStorage.getItem("gohCustomer")
) || {};

const payment = JSON.parse(
    localStorage.getItem("gohPayment")
) || {};

const total = Number(
    localStorage.getItem("gohOrderTotal")
) || 0;


// Create a new order if one does not exist
if (!order) {

    if (
        cart.length === 0 ||
        !customer.name ||
        !payment.method ||
        total <= 0
    ) {

        alert("No completed demo order was found.");

        window.location.href = "shop.html";

    } else {

        const orderNumber =
            "GOH-" + Date.now();

        order = {

            orderNumber: orderNumber,

            customer: customer,

            products: cart,

            total: total,

            payment: payment,

            orderDate: new Date().toISOString()

        };

        // Save the complete order
        localStorage.setItem(
            "gohLastOrder",
            JSON.stringify(order)
        );

        // Empty the shopping cart
        localStorage.removeItem("gohCart");

    }

}


// Display order information
if (order) {

    document.getElementById("orderNumber").textContent =
        order.orderNumber;

    document.getElementById("customerName").textContent =
        order.customer.name;

    document.getElementById("customerPhone").textContent =
        order.customer.phone;

    document.getElementById("customerAddress").textContent =
        order.customer.address;

    document.getElementById("paymentMethod").textContent =
        order.payment.method;

    document.getElementById("paymentStatus").textContent =
        order.payment.status;


    // Display ordered products
    const confirmedItems =
        document.getElementById("confirmedItems");

    confirmedItems.innerHTML = "";

    order.products.forEach(function(item) {

        const product = document.createElement("div");

        product.className = "confirmed-product";

        const subtotal = item.price * item.quantity;

        product.innerHTML = `
            <p>
                <strong>${item.name}</strong>
                <br>
                Quantity: ${item.quantity}
                <br>
                Price: ETB ${subtotal.toLocaleString()}
            </p>
        `;

        confirmedItems.appendChild(product);

    });


    // Display total
    document.getElementById("confirmedTotal").textContent =
        "ETB " + order.total.toLocaleString();

}


// Print order
document.getElementById("printOrder").addEventListener(
    "click",
    function() {

        window.print();

    }
);
