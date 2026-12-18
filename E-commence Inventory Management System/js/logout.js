```javascript
// ==========================================
// LOGOUT FUNCTIONALITY
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    const logoutButton = document.getElementById("confirmLogoutBtn");
    const cancelButton = document.getElementById("cancelLogoutBtn");

    // Check login session
    if (!localStorage.getItem("currentUser")) {
        window.location.replace("index.html");
        return;
    }

    // Logout button
    if (logoutButton) {
        logoutButton.addEventListener("click", function () {

            const confirmLogout = window.confirm(
                "Are you sure you want to logout?"
            );

            if (confirmLogout) {
                localStorage.removeItem("currentUser");

                alert("Logout successful!");

                window.location.replace("index.html");
            }
        });
    }

    // Cancel button
    if (cancelButton) {
        cancelButton.addEventListener("click", function () {
            window.location.href = "dashboard.html";
        });
    }

});
```