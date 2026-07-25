// ==============================
// Search Startups
// ==============================

const searchInput = document.getElementById("search");
const cards = document.querySelectorAll(".startup-card");

searchInput.addEventListener("keyup", function () {

    const searchValue = this.value.toLowerCase();

    cards.forEach(card => {

        const company = card.querySelector("h2").textContent.toLowerCase();
        const industry = card.querySelector("p").textContent.toLowerCase();

        if (
            company.includes(searchValue) ||
            industry.includes(searchValue)
        ) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

});

// ==============================
// Industry Filter
// ==============================

const industryFilter = document.querySelectorAll("select")[0];

industryFilter.addEventListener("change", function () {

    const value = this.value.toLowerCase();

    cards.forEach(card => {

        const industry = card.querySelector("p").textContent.toLowerCase();

        if (value === "industry") {

            card.style.display = "block";

        }

        else if (industry.includes(value)) {

            card.style.display = "block";

        }

        else {

            card.style.display = "none";

        }

    });

});

// ==============================
// View Profile Button
// ==============================

const profileButtons = document.querySelectorAll(".buttons button:first-child");

profileButtons.forEach(button => {

    button.addEventListener("click", function () {

        window.location.href = "startup-profile.html";

    });

});

// ==============================
// Download Pitch Deck
// ==============================

const downloadButtons = document.querySelectorAll(".buttons button:last-child");

downloadButtons.forEach(button => {

    button.addEventListener("click", function () {

        alert("Downloading Pitch Deck...");

    });

});

// ==============================
// Bookmark Startup
// ==============================

cards.forEach(card => {

    const bookmark = document.createElement("button");

    bookmark.innerHTML = "⭐";

    bookmark.style.position = "absolute";
    bookmark.style.left = "15px";
    bookmark.style.top = "15px";
    bookmark.style.width = "40px";
    bookmark.style.height = "40px";
    bookmark.style.borderRadius = "50%";
    bookmark.style.border = "none";
    bookmark.style.cursor = "pointer";
    bookmark.style.background = "white";
    bookmark.style.boxShadow = "0 5px 10px rgba(0,0,0,.2)";

    card.appendChild(bookmark);

    bookmark.addEventListener("click", function () {

        if (bookmark.innerHTML === "⭐") {

            bookmark.innerHTML = "✅";

            alert("Startup Bookmarked");

        }

        else {

            bookmark.innerHTML = "⭐";

            alert("Bookmark Removed");

        }

    });

});