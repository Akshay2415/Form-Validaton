// Selecting form and inputs
const form = document.getElementById("registrationForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");

// Error elements
const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const phoneError = document.getElementById("phoneError");
const passwordError = document.getElementById("passwordError");
const confirmPasswordError = document.getElementById("confirmPasswordError");

// Submit event
form.addEventListener("submit", function (e) {
    e.preventDefault(); // stop form submission

    // Clear old errors
    clearErrors();

    let isValid = true;

    // Name validation
    if (nameInput.value.length < 5) {
        nameError.innerText = "Name must be at least 5 characters";
        isValid = false;
    }

    // Email validation
    if (!emailInput.value.includes("@")) {
        emailError.innerText = "Enter correct email ID";
        isValid = false;
    }

    // Phone validation
    if (
        phoneInput.value.length !== 10 ||
        phoneInput.value === "1234567890" ||
        isNaN(phoneInput.value)
    ) {
        phoneError.innerText = "Enter valid 10-digit phone number";
        isValid = false;
    }

    // Password validation
    if (
        passwordInput.value.length < 8 ||
        passwordInput.value.toLowerCase() === "password" ||
        passwordInput.value.toLowerCase() === nameInput.value.toLowerCase()
    ) {
        passwordError.innerText = "Password is not strong";
        isValid = false;
    }

    // Confirm password validation
    if (passwordInput.value !== confirmPasswordInput.value) {
        confirmPasswordError.innerText = "Passwords do not match";
        isValid = false;
    }

    // Final check
    if (isValid) {
        alert("Form submitted successfully!");
        form.reset();
    }
});

// onChange validation for better UX
nameInput.addEventListener("change", () => {
    if (nameInput.value.length >= 5) nameError.innerText = "";
});

emailInput.addEventListener("change", () => {
    if (emailInput.value.includes("@")) emailError.innerText = "";
});

phoneInput.addEventListener("change", () => {
    if (phoneInput.value.length === 10) phoneError.innerText = "";
});

passwordInput.addEventListener("change", () => {
    if (passwordInput.value.length >= 8) passwordError.innerText = "";
});

confirmPasswordInput.addEventListener("change", () => {
    if (passwordInput.value === confirmPasswordInput.value)
        confirmPasswordError.innerText = "";
});

// Function to clear errors
function clearErrors() {
    nameError.innerText = "";
    emailError.innerText = "";
    phoneError.innerText = "";
    passwordError.innerText = "";
    confirmPasswordError.innerText = "";
}
