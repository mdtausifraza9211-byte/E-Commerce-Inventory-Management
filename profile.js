
// =====================================
// E-INVENTORY PROFILE MANAGEMENT
// =====================================

// Check login
let currentUser = JSON.parse(localStorage.getItem("currentUser"));

if (!currentUser) {
    window.location.href = "index.html";
}

// Elements
const profileForm = document.getElementById("profileForm");
const profileName = document.getElementById("profileName");
const profileEmail = document.getElementById("profileEmail");
const profilePhone = document.getElementById("profilePhone");

const photoInput = document.getElementById("profilePhotoInput");
const profilePhoto = document.getElementById("profilePhoto");
const profileInitials = document.getElementById("profileInitials");

const profileMessage = document.getElementById("profileMessage");

let selectedPhoto = currentUser.profilePhoto || "";

// Show profile photo or initial
function displayProfilePhoto(photo) {

    if (photo) {
        profilePhoto.src = photo;
        profilePhoto.style.display = "block";
        profileInitials.style.display = "none";
    } else {
        profilePhoto.removeAttribute("src");
        profilePhoto.style.display = "none";

        profileInitials.textContent =
            (currentUser.name || "U").trim().charAt(0).toUpperCase();

        profileInitials.style.display = "block";
    }
}

// Load saved information
function loadProfile() {

    profileName.value = currentUser.name || "";
    profileEmail.value = currentUser.email || "";
    profilePhone.value = currentUser.phone || "";

    selectedPhoto = currentUser.profilePhoto || "";

    displayProfilePhoto(selectedPhoto);

}

// Click circular ring to upload photo
photoInput.addEventListener("change", function() {

    const file = this.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        profileMessage.textContent = "Please select a valid image.";
        this.value = "";
        return;
    }

    if (file.size > 1.5 * 1024 * 1024) {
        profileMessage.textContent =
            "Image size must be less than 1.5 MB.";
        this.value = "";
        return;
    }

    const reader = new FileReader();

    reader.onload = function(event) {

        selectedPhoto = event.target.result;

        displayProfilePhoto(selectedPhoto);

        profileMessage.textContent =
            "Photo selected! Click Save Changes to save it.";

    };

    reader.readAsDataURL(file);

});

// Save profile
profileForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = profileName.value.trim();
    const phone = profilePhone.value.trim();

    if (!name) {
        profileMessage.textContent = "Please enter your name.";
        return;
    }

    // Update current user
    currentUser.name = name;
    currentUser.phone = phone;
    currentUser.profilePhoto = selectedPhoto;

    localStorage.setItem(
        "currentUser",
        JSON.stringify(currentUser)
    );

    // Update registered user
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const userIndex = users.findIndex(user =>
        String(user.email).toLowerCase() ===
        String(currentUser.email).toLowerCase()
    );

    if (userIndex !== -1) {

        users[userIndex].name = name;
        users[userIndex].phone = phone;
        users[userIndex].profilePhoto = selectedPhoto;

        localStorage.setItem(
            "users",
            JSON.stringify(users)
        );

    }

    profileMessage.textContent =
        "Profile updated successfully!";

});

// Reset to saved information
profileForm.addEventListener("reset", function(event) {

    event.preventDefault();

    loadProfile();

    photoInput.value = "";

    profileMessage.textContent = "";

});

// Initial load
loadProfile();
