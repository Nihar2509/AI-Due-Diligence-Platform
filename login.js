const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const email = document.getElementById("email").value.trim();

    const password = document.getElementById("password").value.trim();

    const remember = document.getElementById("remember").checked;

    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {

        alert("No account found. Please sign up first.");

        window.location.href = "signup.html";

        return;

    }

    if (email !== user.email) {

        alert("Invalid email.");

        return;

    }

    if (password !== user.password) {

        alert("Incorrect password.");

        return;

    }

    if (remember) {

        localStorage.setItem("rememberMe", "true");

    } else {

        localStorage.removeItem("rememberMe");

    }

    localStorage.setItem("loggedInUser", JSON.stringify(user));

    alert("Login Successful!");

    if (user.role === "Investor") {

        window.location.href = "investor-dashboard.html";

    }

    else if (user.role === "Startup Founder") {

        window.location.href = "startup-dashboard.html";

    }

});
