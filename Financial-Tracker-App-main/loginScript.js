// Utility: Hash password (simple simulation)
function hashPassword(password) {
    return btoa(password); // Base64 encoding (demo only)
}

// Toggle password visibility
function togglePassword(id) {
    const input = document.getElementById(id);
    input.type = input.type === "password" ? "text" : "password";
}

// Open/Close Modal
function openRegister() {
    document.getElementById("registerModal").style.display = "block";
}

function closeRegister() {
    document.getElementById("registerModal").style.display = "none";
}

// Get users from localStorage
function getUsers() {
    return JSON.parse(localStorage.getItem("users")) || [];
}

// Save users
function saveUsers(users) {
    localStorage.setItem("users", JSON.stringify(users));
}

// REGISTER
document.getElementById("registerForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    const error = document.getElementById("registerError");
    const success = document.getElementById("registerSuccess");

    error.textContent = "";
    success.textContent = "";

    if (password !== confirmPassword) {
        error.textContent = "Passwords do not match!";
        return;
    }

    let users = getUsers();

    // Check duplicate email
    const exists = users.find(user => user.email === email);
    if (exists) {
        error.textContent = "Account already exists!";
        return;
    }

    const newUser = {
        id: Date.now(),
        name,
        email,
        password: hashPassword(password)
    };

    users.push(newUser);
    saveUsers(users);

    success.textContent = "Account created successfully!";
    document.getElementById("registerForm").reset();
});

// LOGIN
document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value;
    const password = hashPassword(document.getElementById("loginPassword").value);

    const error = document.getElementById("loginError");
    error.textContent = "";

    let users = getUsers();

    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
        error.textContent = "Invalid email or password!";
        return;
    }

    // Save session
    localStorage.setItem("currentUser", JSON.stringify(user));

    alert("Login successful!");

    // Redirect (dashboard)
    window.location.href = "dashboard.html";
});