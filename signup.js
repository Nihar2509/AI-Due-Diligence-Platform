// Get form
const form = document.getElementById("signupForm");

// Auto select role from URL
const params = new URLSearchParams(window.location.search);

const role = params.get("role");

const roleSelect = document.getElementById("role");

if (role === "investor") {

    roleSelect.value = "Investor";

}

if (role === "startup") {

    roleSelect.value = "Startup Founder";

}

// Form Validation

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const password = document.getElementById("password").value;

    const confirmPassword = document.getElementById("confirmPassword").value;

    const terms = document.getElementById("terms").checked;

    if (name === "") {

        alert("Please enter your name.");

        return;

    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        alert("Please enter a valid email.");

        return;

    }

    if (password.length < 6) {

        alert("Password must be at least 6 characters.");

        return;

    }

    if (password !== confirmPassword) {

        alert("Passwords do not match.");

        return;

    }

    if (!terms) {

        alert("Please accept the Terms & Conditions.");

        return;

    }

    // Save user in browser (Frontend Demo)

    const user = {

        name: name,

        email: email,

        password: password,

        role: roleSelect.value

    };

    localStorage.setItem("user", JSON.stringify(user));

    alert("Account created successfully!");

    window.location.href = "login.html";

});