let total = 0;
let cart = [];

// 🔐 LOGIN
function login() {
  let id = document.getElementById("student_id").value;
  let pass = document.getElementById("password").value;

  fetch("http://127.0.0.1:5000/login", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({student_id: id, password: pass})
  })
  .then(res => res.json())
  .then(data => {
    if (data.status === "success") {
      localStorage.setItem("user", id);
      window.location.href = "home.html";
    } else {
      alert("Login failed");
    }
  });
}

// 🛒 ADD ITEM
function add(item, price) {
  cart.push(item);
  total += price;

  let li = document.createElement("li");
  li.textContent = item + " ₹" + price;
  document.getElementById("cart").appendChild(li);

  document.getElementById("total").textContent = total;
}

// 📦 PLACE ORDER
function placeOrder() {
  let user = localStorage.getItem("user");

  fetch("http://127.0.0.1:5000/order", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      student_id: user,
      items: cart.join(", "),
      total: total
    })
  })
  .then(res => res.json())
  .then(data => {
    alert("Order placed!");
  });
}

// 🚪 LOGOUT
function logout() {
  localStorage.removeItem("user");
  window.location.href = "index.html";
}