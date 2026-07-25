// ======================================
// Welcome Notification
// ======================================

window.addEventListener("load", () => {

    console.log("Admin Dashboard Loaded Successfully.");

});

// ======================================
// User Growth Chart
// ======================================

const growthChart = document.getElementById("growthChart");

new Chart(growthChart, {

    type: "line",

    data: {

        labels: [
            "Jan",
            "Feb",
            "Mar",
            "Apr",
            "May",
            "Jun"
        ],

        datasets: [

            {

                label: "Users",

                data: [120, 180, 260, 380, 520, 700],

                borderColor: "#2563EB",

                backgroundColor: "rgba(37,99,235,0.15)",

                fill: true,

                tension: 0.4

            }

        ]

    },

    options: {

        responsive: true,

        maintainAspectRatio: false

    }

});

// ======================================
// User Distribution Chart
// ======================================

const pieChart = document.getElementById("pieChart");

new Chart(pieChart, {

    type: "doughnut",

    data: {

        labels: [

            "Investors",

            "Startup Founders",

            "Admins"

        ],

        datasets: [

            {

                data: [

                    420,

                    830,

                    10

                ],

                backgroundColor: [

                    "#2563EB",

                    "#1E3A8A",

                    "#0F172A"

                ]

            }

        ]

    },

    options: {

        responsive: true,

        maintainAspectRatio: false

    }

});

// ======================================
// Notification Bell
// ======================================

const bell = document.querySelector(".fa-bell");

bell.addEventListener("click", () => {

    alert(
        "🔔 Admin Notifications\n\n" +
        "• 12 New Startup Registrations\n" +
        "• 6 AI Reports Generated\n" +
        "• 2 User Reports Pending"
    );

});

// ======================================
// Approve Users
// ======================================

document.querySelectorAll(".approve").forEach(button => {

    button.addEventListener("click", function () {

        alert("✅ User Approved");

        this.innerHTML = "Approved";

        this.disabled = true;

    });

});

// ======================================
// Block Users
// ======================================

document.querySelectorAll(".block").forEach(button => {

    button.addEventListener("click", function () {

        const answer = confirm(
            "Block this user?"
        );

        if (answer) {

            this.innerHTML = "Blocked";

            this.style.background = "#6B7280";

        }

    });

});

// ======================================
// Delete Users
// ======================================

document.querySelectorAll(".delete").forEach(button => {

    button.addEventListener("click", function () {

        const answer = confirm(
            "Delete this user permanently?"
        );

        if (answer) {

            this.closest("tr").remove();

        }

    });

});

// ======================================
// Logout
// ======================================

const logout = document.getElementById("logoutBtn");

logout.addEventListener("click", () => {

    const answer = confirm("Logout from Admin Panel?");

    if (answer) {

        localStorage.removeItem("loggedInUser");

        window.location.href = "login.html";

    }

});

// ======================================
// Sidebar Active Menu
// ======================================

const menuItems = document.querySelectorAll(".sidebar li");

menuItems.forEach(item => {

    item.addEventListener("click", function () {

        menuItems.forEach(menu => {

            menu.classList.remove("active");

        });

        this.classList.add("active");

    });

});