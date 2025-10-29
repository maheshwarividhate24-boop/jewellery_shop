// Redirect Functions
function goToLogin() {
  window.location.href = 'login.html';
}

function goToCart() {
  const loggedIn = localStorage.getItem('loggedIn');
  if (!loggedIn) {
    alert('Please login first!');
    window.location.href = 'login.html';
  } else {
    window.location.href = 'cart.html';
  }
}

// Add to Cart
function addToCart(name, price) {
  const loggedIn = localStorage.getItem('loggedIn');
  if (!loggedIn) {
    alert('Please login to add items!');
    window.location.href = 'login.html';
    return;
  }

  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  cart.push({ name, price });
  localStorage.setItem('cart', JSON.stringify(cart));
  alert(`${name} added to cart!`);
}

// Login Function
function login() {
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();
  const error = document.getElementById('error');

  if (username === "user" && password === "1234") {
    localStorage.setItem('loggedIn', true);
    alert('Login successful!');
    window.location.href = 'index.html';
  } else {
    error.textContent = "Invalid credentials! Try user / 1234";
  }
}

// Display Cart
if (window.location.pathname.includes('cart.html')) {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  const list = document.getElementById('cart-items');
  const totalDisplay = document.getElementById('total');
  let total = 0;

  cart.forEach(item => {
    const li = document.createElement('li');
    li.textContent = `${item.name} - ₹${item.price}`;
    list.appendChild(li);
    total += item.price;
  });

  totalDisplay.textContent = `Total: ₹${total}`;
}

// Place Order
function placeOrder() {
  localStorage.removeItem('cart');
  document.getElementById('order-message').textContent = "✅ Order Confirmed! Thank you for shopping.";
}
