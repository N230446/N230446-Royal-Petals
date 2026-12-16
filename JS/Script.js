var cartCount = 0;
var cartTotal = 0;
var cartItems = [];

function addToCart(productName, price) {
    cartCount++;
    cartTotal = cartTotal + price;

    cartItems.push({
        name: productName,
        price: price
    });

    document.getElementById("cart-count").textContent = cartCount;
    document.getElementById("cart-total").textContent = cartTotal;

    displayCart();

    alert(productName + " added to your cart!");
}

function displayCart() {
    var cartBox = document.getElementById("cart-items");

    if (cartItems.length === 0) {
        cartBox.textContent = "Your cart is empty.";
        return;
    }
    cartBox.innerHTML = "";
    cartItems.forEach(function(item) {
        var product = document.createElement("p");

        product.textContent = item.name + " - ₹" + item.price;

        cartBox.appendChild(product);
    });
}

function clearCart() {
    if (cartItems.length === 0) {
        alert("Your cart is already empty.");
        return;
    }
    var answer = confirm("Are you sure you want to clear your cart?");

    if (answer) {
        cartItems = [];
        cartCount = 0;
        cartTotal = 0;

        document.getElementById("cart-count").textContent = 0;
        document.getElementById("cart-total").textContent = 0;

        displayCart();

        alert("Your cart has been cleared.");
    }
}

document.addEventListener("DOMContentLoaded", function() {

    var addButtons = document.querySelectorAll(".add-cart");

    addButtons.forEach(function(button) {
        button.addEventListener("click", function() {
            var name = this.getAttribute("data-name");
            var price = Number(this.getAttribute("data-price"));

            addToCart(name, price);
        });
    });

    document.getElementById("clear-cart").addEventListener("click", clearCart);

    document.getElementById("name-prompt-btn").addEventListener("click", function() {
        var visitorName = prompt("Please enter your name:");

        if (visitorName === null) {
            return;
        }

        visitorName = visitorName.trim();

        if (visitorName === "") {
            alert("Please enter a valid name.");
        } else {
            document.getElementById("personal-message").textContent =
                "Welcome to Royal Petals, " + visitorName + "! Enjoy our collection.";
        }
    });

    document.getElementById("contact-form").addEventListener("submit", function(event) {
        event.preventDefault();

        var name = document.getElementById("customer-name").value.trim();
        var email = document.getElementById("customer-email").value.trim();
        var message = document.getElementById("customer-message").value.trim();

        if (name === "" || email === "" || message === "") {
            alert("Please fill in all the fields.");
            return;
        }

        var confirmSubmit = confirm("Do you want to submit your enquiry?");

        if (confirmSubmit) {
            document.getElementById("form-result").textContent =
                "Thank you, " + name + "! Your enquiry has been received.";

            alert("Thank you for contacting Royal Petals!");

            document.getElementById("contact-form").reset();
        }
    });

});