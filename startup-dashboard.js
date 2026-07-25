// ===============================
// Load Logged-in User
// ===============================

const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

const welcome = document.getElementById("welcome");

if (loggedInUser) {

    welcome.textContent = `Welcome Back, ${loggedInUser.name}`;

}

// ===============================
// Notification Bell
// ===============================

const bell = document.querySelector(".fa-bell");

bell.addEventListener("click", () => {

    alert(
        "🔔 Notifications\n\n" +
        "• AI Report Generated\n" +
        "• 3 Investors Viewed Your Profile\n" +
        "• Meeting Scheduled Tomorrow"
    );

});

// ===============================
// Animate Funding Progress
// ===============================

const progress = document.querySelector(".progress-fill");

let value = 0;

const target = 70;

const animation = setInterval(() => {

    if (value >= target) {

        clearInterval(animation);

    }

    else {

        value++;

        progress.style.width = value + "%";

        progress.innerHTML = value + "%";

    }

}, 20);

// ===============================
// Sidebar Navigation
// ===============================

const menuItems = document.querySelectorAll(".sidebar li");

menuItems.forEach(item => {

    item.addEventListener("click", function () {

        menuItems.forEach(i => {

            i.classList.remove("active");

        });

        this.classList.add("active");

    });

});

// ===============================
// Logout
// ===============================

const logout = document.querySelector(".fa-right-from-bracket");

logout.addEventListener("click", () => {

    const answer = confirm("Do you want to logout?");

    if (answer) {

        localStorage.removeItem("loggedInUser");

        window.location.href = "login.html";

    }

});

// ===============================
// Dashboard Cards Click
// ===============================

const cards = document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("click", () => {

        alert(card.querySelector("h3").innerText);

    });

});