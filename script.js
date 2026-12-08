/* =====================================
   DENTAL SMART FINDER
   COMPLETE JAVASCRIPT
===================================== */


/* 1. STUDENT REGISTRATION */

const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const fullName = document.getElementById("fullName").value.trim();

        alert(
            "Welcome " + fullName +
            "! Your registration was completed successfully."
        );

        registerForm.reset();
    });
}


/* 2. SHOPPING CART */

let cart = [];

function addToCart(productName, price, button) {

    const productCard = button.parentElement;
    const quantityInput = productCard.querySelector(".quantity");

    const quantity = Number(quantityInput.value);

    if (!Number.isInteger(quantity) || quantity < 1) {
        alert("Please enter a valid quantity.");
        return;
    }

    const existingProduct = cart.find(
        item => item.name === productName
    );

    if (existingProduct) {
        existingProduct.quantity += quantity;
    } else {
        cart.push({
            name: productName,
            price: price,
            quantity: quantity
        });
    }

    quantityInput.value = 1;

    updateCart();
}


function updateCart() {

    const cartItems = document.getElementById("cartItems");
    const cartTotal = document.getElementById("cartTotal");

    if (!cartItems || !cartTotal) return;

    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    }

    cart.forEach((item, index) => {

        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const product = document.createElement("div");
        product.className = "cart-item";

        const productInfo = document.createElement("p");

        productInfo.textContent =
            item.name + " x " + item.quantity +
            " = " + itemTotal + " EGP";

        const removeButton = document.createElement("button");

        removeButton.textContent = "Remove";
        removeButton.type = "button";
        removeButton.className = "remove-btn";

        removeButton.addEventListener("click", function() {
            removeFromCart(index);
        });

        product.appendChild(productInfo);
        product.appendChild(removeButton);

        cartItems.appendChild(product);
    });

    cartTotal.textContent = total.toLocaleString("en-US");
}


function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}


/* 3. CHECKOUT */

function checkout() {

    if (cart.length === 0) {
        alert("Your shopping cart is empty.");
        return;
    }

    let total = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
    });

    alert(
        "Your order has been placed successfully!\n" +
        "Total Amount: " + total + " EGP"
    );

    cart = [];
    updateCart();
}


/* 4. RENTAL EQUIPMENT SELECTION */

function selectEquipment(name, price, card) {

    const equipmentSelect = document.getElementById("equipment");

    if (!equipmentSelect) return;

    equipmentSelect.value = price;

    const cards = document.querySelectorAll(".rent-item");

    cards.forEach(item => {
        item.classList.remove("selected");
    });

    card.classList.add("selected");

    calculateRent();
}


/* 5. RENTAL PRICE CALCULATOR */

function calculateRent() {

    const equipment = document.getElementById("equipment");
    const daysInput = document.getElementById("days");
    const rentTotal = document.getElementById("rentTotal");
    const rentDescription = document.getElementById("rentDescription");

    if (!equipment || !daysInput || !rentTotal) return;

    const dailyPrice = Number(equipment.value);
    const days = Number(daysInput.value);

    const selectedOption = equipment.options[equipment.selectedIndex];
    const equipmentName = selectedOption.dataset.name || selectedOption.textContent;

    if (!Number.isInteger(days) || days < 1) {
        rentTotal.textContent = "0 EGP";

        if (rentDescription) {
            rentDescription.textContent = "Please enter a valid duration.";
        }

        return;
    }

    const total = dailyPrice * days;

    rentTotal.textContent = total.toLocaleString("en-US") + " EGP";

    if (rentDescription) {
        rentDescription.textContent =
            equipmentName + " × " + days +
            (days === 1 ? " Day" : " Days");
    }
}


/* 6. RENTAL FORM */

const rentForm = document.getElementById("rentForm");

if (rentForm) {

    const equipment = document.getElementById("equipment");
    const daysInput = document.getElementById("days");
    const rentalDate = document.getElementById("rentalDate");

    // Prevent selecting a date in the past
    const today = new Date();
    const localToday = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    rentalDate.min = localToday;
    rentalDate.value = localToday;

    equipment.addEventListener("change", function() {
        document.querySelectorAll(".rent-item").forEach(card => {
            card.classList.remove("selected");
        });

        calculateRent();
    });

    daysInput.addEventListener("input", calculateRent);

    rentForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const days = Number(daysInput.value);
        const selectedOption = equipment.options[equipment.selectedIndex];
        const equipmentName = selectedOption.dataset.name || selectedOption.textContent;
        const dailyPrice = Number(equipment.value);
        const date = rentalDate.value;

        if (!Number.isInteger(days) || days < 1) {
            alert("Please enter a valid rental duration.");
            return;
        }

        if (!date || date < localToday) {
            alert("Please select a valid rental date.");
            return;
        }

        const total = dailyPrice * days;

        alert(
            "Rental Request Submitted Successfully!\n\n" +
            "Equipment: " + equipmentName + "\n" +
            "Start Date: " + date + "\n" +
            "Duration: " + days + " Days\n" +
            "Total: " + total + " EGP"
        );

        rentForm.reset();

        rentalDate.value = localToday;
        equipment.value = "80";

        document.querySelectorAll(".rent-item").forEach(card => {
            card.classList.remove("selected");
        });

        const firstCard = document.querySelector(".rent-item");

        if (firstCard) {
            firstCard.classList.add("selected");
        }

        calculateRent();
    });

    calculateRent();
}