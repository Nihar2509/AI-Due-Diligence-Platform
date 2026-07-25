// ============================
// Display Logged-in User
// ============================

const user = JSON.parse(localStorage.getItem("loggedInUser"));

if (user) {

    const welcome = document.querySelector(".topbar p");

    welcome.textContent = `Welcome Back, ${user.name}`;

}

// ============================
// Investment Growth Chart
// ============================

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

                label: "Investments",

                data: [5, 8, 12, 16, 20, 25],

                borderColor: "#2563EB",

                backgroundColor: "rgba(37,99,235,0.2)",

                fill: true,

                tension: .4

            }

        ]

    },

    options: {

        responsive: true,

        maintainAspectRatio: false

    }

});

// ============================
// Industry Pie Chart
// ============================

const pieChart = document.getElementById("pieChart");

new Chart(pieChart, {

    type: "pie",

    data: {

        labels: [

            "AI",

            "FinTech",

            "Health",

            "EdTech",

            "Energy"

        ],

        datasets: [

            {

                data: [

                    35,

                    20,

                    15,

                    18,

                    12

                ],

                backgroundColor: [

                    "#2563EB",

                    "#1E3A8A",

                    "#3B82F6",

                    "#60A5FA",

                    "#93C5FD"

                ]

            }

        ]

    },

    options: {

        responsive: true,

        maintainAspectRatio: false

    }

});

// ============================
// Notification
// ============================

const bell = document.querySelector(".fa-bell");

bell.addEventListener("click", () => {

    alert("🔔 You have 3 new startup applications.");

});

// ============================
// Sidebar Active Menu
// ============================

const menuItems = document.querySelectorAll(".sidebar li");

menuItems.forEach(item => {

    item.addEventListener("click", function () {

        menuItems.forEach(menu => {

            menu.classList.remove("active");

        });

        this.classList.add("active");

    });

});

// ============================
// Logout
// ============================

const logout = document.querySelector(".fa-right-from-bracket");

logout.addEventListener("click", () => {

    const confirmLogout = confirm("Are you sure you want to logout?");

    if (confirmLogout) {

        localStorage.removeItem("loggedInUser");

        window.location.href = "login.html";

    }

});