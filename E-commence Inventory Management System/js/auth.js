
// =====================================
// E- INVENTORY MANAGEMENT SYSTEM
// AUTHENTICATION USING LOCAL STORAGE
// =====================================

// Get registered users
function getUsers() {
    return JSON.parse(localStorage.getItem("users")) || [];
}

// Save registered users
function saveUsers(users) {
    localStorage.setItem("users", JSON.stringify(users));
}

// REGISTRATION
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("fullName").value.trim();
        const email = document.getElementById("registerEmail").value.trim().toLowerCase();
        const phone = document.getElementById("phone").value.trim();
        const password = document.getElementById("registerPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        if (!/[A-Za-z]/.test(password) ||
            !/[0-9]/.test(password) ||
            !/[^A-Za-z0-9]/.test(password)) {
            alert("Password must contain a letter, number and symbol.");
            return;
        }

        const users = getUsers();

        if (users.some(user => user.email === email)) {
            alert("This email is already registered!");
            return;
        }

        users.push({
            name,
            email,
            phone,
            password
        });

        saveUsers(users);

        alert("Account created successfully!");
        window.location.href = "index.html";
    });
}

// LOGIN
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const email = document.getElementById("email").value.trim().toLowerCase();
        const password = document.getElementById("password").value;

        const users = getUsers();

        const user = users.find(
            item => item.email === email && item.password === password
        );

        if (!user) {
            alert("Invalid email or password!");
            return;
        }

        localStorage.setItem("currentUser", JSON.stringify(user));

        alert("Login successful!");
        window.location.href = "dashboard.html";
    });
}

// FORGOT PASSWORD
const forgotPasswordForm = document.getElementById("forgotPasswordForm");

if (forgotPasswordForm) {
    forgotPasswordForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const email = document.getElementById("resetEmail").value.trim().toLowerCase();
        const users = getUsers();

        const user = users.find(item => item.email === email);

        if (!user) {
            alert("Email address not found!");
            return;
        }

        alert("Your account exists. Password reset by email is not available in LocalStorage mode.");
    });
}

// GOOGLE SIGN-IN PLACEHOLDER
const googleButtons = ["googleSignIn", "googleSignUp"];

googleButtons.forEach(function (id) {
    const button = document.getElementById(id);

    if (button) {
        button.addEventListener("click", function () {
            alert("Google Sign-In requires Firebase or another authentication service.");
        });
    }
});

// PASSWORD VISIBILITY
const togglePassword = document.getElementById("togglePassword");

if (togglePassword) {
    togglePassword.addEventListener("click", function () {
        const passwordInput = document.getElementById("password");

        if (passwordInput) {
            passwordInput.type =
                passwordInput.type === "password" ? "text" : "password";
        }
    });
}
