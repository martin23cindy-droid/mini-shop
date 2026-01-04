let cart = 0;

function addToCart() {
  cart++;
  document.getElementById("cart-count").innerText = cart;
}

// Greeting
const greeting = document.getElementById("greeting");
const date = document.getElementById("date");
const hour = new Date().getHours();

if (hour < 12) {
  greeting.innerText = "Good morning!";
} else if (hour < 18) {
  greeting.innerText = "Good afternoon!";
} else {
  greeting.innerText = "Good evening!";
}

date.innerText = new Date().toDateString();

// Theme toggle
function toggleTheme() {
  document.body.classList.toggle("dark");
}
function validateForm() {
  const email = document.getElementById("email").value;

  if (!email.includes("@")) {
    alert("Please enter a valid email address.");
    return false;
  }

  alert("Message sent successfully!");
  return true;
}

function validateForm() {
  const email = document.getElementById("email").value;

  if (!email.includes("@")) {
    alert("Please enter a valid email address.");
    return false;
  }

  alert("Message sent successfully!");
  return true;
}
