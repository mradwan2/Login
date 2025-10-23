// ===================== REGISTER =====================
const registerForm = document.getElementById("registerForm");
if (registerForm) {
  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const msg = document.getElementById("registerMsg");

    if (!name || !email || !password) {
      msg.textContent = "All fields are required!";
      return;
    }

    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
      msg.textContent = "Invalid email format!";
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const emailExists = users.find((user) => user.email === email);
    if (emailExists) {
      msg.textContent = "Email already exists! Try another.";
      return;
    }

    users.push({ name, email, password });
    localStorage.setItem("users", JSON.stringify(users));

    msg.style.color = "green";
    msg.textContent = "Registration successful! Redirecting...";

    setTimeout(() => {
      window.location.href = "login.html";
    }, 1500);
  });
}

// ===================== LOGIN =====================
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();
    const msg = document.getElementById("loginMsg");

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const validUser = users.find(
      (user) => user.email === email && user.password === password
    );

    if (!validUser) {
      msg.textContent = "Incorrect email or password!";
      return;
    }

    localStorage.setItem("loggedUser", validUser.name);
    window.location.href = "home.html";
  });
}

// ===================== HOME =====================
const welcomeMsg = document.getElementById("welcomeMsg");
if (welcomeMsg) {
  const username = localStorage.getItem("loggedUser");
  if (!username) {
    window.location.href = "login.html";
  } else {
    welcomeMsg.textContent = `Welcome, ${username}!`;
  }

  const logoutBtn = document.getElementById("logoutBtn");
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("loggedUser");
    window.location.href = "login.html";
  });
}