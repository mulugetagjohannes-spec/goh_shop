/* =====================================
   GOH SHOP - PAYMENT SYSTEM
   DEMONSTRATION ONLY
===================================== */

const cart = JSON.parse(localStorage.getItem("gohCart")) || [];
const customer = JSON.parse(localStorage.getItem("gohCustomer")) || {};
const total = Number(localStorage.getItem("gohOrderTotal")) || 0;

const paymentForm = document.getElementById("paymentForm");
const paymentTotal = document.getElementById("paymentTotal");
const payButton = document.getElementById("payButton");

const paymentDetailsBox = document.getElementById("paymentDetailsBox");
const accountProvider = document.getElementById("accountProvider");
const accountNumber = document.getElementById("accountNumber");
const accountHolder = document.getElementById("accountHolder");

const screenshotInput = document.getElementById("paymentScreenshot");
const screenshotFileName = document.getElementById("screenshotFileName");
const screenshotPreviewBox = document.getElementById("screenshotPreviewBox");
const screenshotPreview = document.getElementById("screenshotPreview");
const removeScreenshotBtn = document.getElementById("removeScreenshotBtn");

const paymentAccounts = {
    "Telebirr": {
        provider: "Ethio telecom Telebirr",
        number: "0911 234 567",
        holder: "GOH SHOP Demo"
    },
    "CBE Birr": {
        provider: "Commercial Bank of Ethiopia (CBE Birr)",
        number: "1000 1234 56789",
        holder: "GOH SHOP Demo"
    },
    "Bank Transfer": {
        provider: "Bank Transfer (CBE / Local Bank)",
        number: "1000 9876 54321",
        holder: "GOH SHOP Demo"
    }
};

let screenshotDataUrl = "";

if (paymentTotal) {
    paymentTotal.textContent = "ETB " + total.toLocaleString();
}

if (cart.length === 0 || !customer.name || total <= 0) {
    if (paymentTotal) {
        paymentTotal.textContent = "No valid order";
    }
    if (payButton) {
        payButton.disabled = true;
    }
}

function showAccountForMethod(methodName) {
    const info = paymentAccounts[methodName];
    if (!info || !paymentDetailsBox) return;

    if (accountProvider) accountProvider.textContent = info.provider;
    if (accountNumber) accountNumber.textContent = info.number;
    if (accountHolder) accountHolder.textContent = info.holder;
    paymentDetailsBox.style.display = "block";
}

const paymentRadios = document.querySelectorAll('input[name="paymentMethod"]');

paymentRadios.forEach(function(radio) {
    radio.addEventListener("change", function() {
        if (radio.checked) {
            showAccountForMethod(radio.value);
        }
    });

    radio.addEventListener("click", function() {
        showAccountForMethod(radio.value);
    });
});

function clearScreenshot() {
    screenshotDataUrl = "";
    if (screenshotInput) {
        screenshotInput.value = "";
    }
    if (screenshotFileName) {
        screenshotFileName.textContent = "No file chosen";
    }
    if (screenshotPreview) {
        screenshotPreview.src = "";
    }
    if (screenshotPreviewBox) {
        screenshotPreviewBox.style.display = "none";
    }
}

function handleScreenshotFile(file) {
    if (!file) {
        clearScreenshot();
        return;
    }

    if (!file.type.startsWith("image/")) {
        alert("Please choose a valid image file.");
        clearScreenshot();
        return;
    }

    if (screenshotFileName) {
        screenshotFileName.textContent = file.name;
    }

    const reader = new FileReader();
    reader.onload = function(e) {
        screenshotDataUrl = e.target.result;
        if (screenshotPreview) {
            screenshotPreview.src = screenshotDataUrl;
        }
        if (screenshotPreviewBox) {
            screenshotPreviewBox.style.display = "flex";
        }
    };
    reader.readAsDataURL(file);
}

if (screenshotInput) {
    screenshotInput.addEventListener("change", function() {
        const file = screenshotInput.files && screenshotInput.files[0];
        handleScreenshotFile(file);
    });
}

if (removeScreenshotBtn) {
    removeScreenshotBtn.addEventListener("click", function() {
        clearScreenshot();
    });
}

if (paymentForm) {
    paymentForm.addEventListener("submit", function(event) {
        event.preventDefault();

        if (cart.length === 0 || !customer.name || total <= 0) {
            alert("Your order information is incomplete.");
            return;
        }

        const selectedMethod = document.querySelector('input[name="paymentMethod"]:checked');

        if (!selectedMethod) {
            alert("Please select a payment method.");
            return;
        }

        const accountInfo = paymentAccounts[selectedMethod.value] || {};

        const payment = {
            method: selectedMethod.value,
            accountProvider: accountInfo.provider || "",
            accountNumber: accountInfo.number || "",
            accountHolder: accountInfo.holder || "",
            screenshot: screenshotDataUrl,
            amount: total,
            status: "Demo payment - not actually paid",
            date: new Date().toISOString()
        };

        localStorage.setItem("gohPayment", JSON.stringify(payment));
        localStorage.removeItem("gohLastOrder");

        window.location.href = "confirmation.html";
    });
}
