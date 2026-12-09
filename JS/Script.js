var cartCount = 0;
alert("Welcome to Royal Petals! Every petal is a memorable moment.");
setGreeting();
function setGreeting() {
  var now = new Date();
  var hour = now.getHours();
  var greetBox = document.getElementById("greeting-text");

  if (hour < 12) {
    greetBox.innerHTML = "Good Morning! Fresh flowers are ready at Royal Petals.";
  } else if (hour < 17) {
    greetBox.innerHTML = "Good Afternoon! Pick a sweet gift for someone special.";
  } else {
    greetBox.innerHTML = "Good Evening! Every petal is a memorable moment.";
  }
}
function addToCart(itemName) {
  cartCount = cartCount + 1;
  document.getElementById("cart-count").innerHTML = "Cart (" + cartCount + ")";
  document.getElementById("cart-msg").innerHTML = "Added: " + itemName;
}
function toggleTheme() {
  var bodyEl = document.body;
  if (bodyEl.className == "dark-theme") {
    bodyEl.className = "";
  } else {
    bodyEl.className = "dark-theme";
  }
}

function checkForm() {
  var name = document.getElementById("name").value;
  var email = document.getElementById("email").value;
  var msg = document.getElementById("msg").value;
  var msgBox = document.getElementById("form-msg");

  if (name.length < 3) {
    msgBox.innerHTML = "Name must be at least 3 characters.";
    return false;
  }

  if (email.indexOf("@") == -1 || email.indexOf(".") == -1) {
    msgBox.innerHTML = "Enter a valid email address.";
    return false;
  }

  if (msg.length < 10) {
    msgBox.innerHTML = "Message must be at least 10 characters.";
    return false;
  }

  msgBox.innerHTML = "Thank you, " + name + "! Your enquiry is submitted.";
  return false;
}

function confirmOpen() {
  return confirm("Open this external link in a new tab?");
}

function scrollTopPage() {
  window.scrollTo(0, 0);
}

window.onscroll = function () {
  var topArea = document.getElementById("top-btn-area");
  var pos = window.pageYOffset || document.documentElement.scrollTop;

  if (pos > 300) {
    topArea.style.display = "block";
  } else {
    topArea.style.display = "none";
  }

  var i = 1;
  while (i <= 1) {
    i = i + 1;
  }
};