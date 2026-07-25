// =====================================
// AI Score Animation
// =====================================

const scoreElement = document.querySelector(".score-circle h1");

let score = 0;
const targetScore = 94;

const counter = setInterval(() => {

    if (score >= targetScore) {

        clearInterval(counter);

    } else {

        score++;

        scoreElement.textContent = score;

    }

}, 25);

// =====================================
// Download Report
// =====================================

const downloadBtn = document.getElementById("downloadBtn");

downloadBtn.addEventListener("click", () => {

    alert("📄 AI Report Download Started");

});

// =====================================
// Approve Investment
// =====================================

const investBtn = document.getElementById("investBtn");

investBtn.addEventListener("click", () => {

    const answer = confirm(
        "Approve this startup for investment?"
    );

    if (answer) {

        investBtn.innerHTML = "✅ Approved";

        investBtn.style.background =
            "linear-gradient(135deg,#16A34A,#15803D)";

        alert("Investment Approved Successfully.");

    }

});

// =====================================
// Card Hover Effect
// =====================================

const cards = document.querySelectorAll(".analysis-card");

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-10px) scale(1.02)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0) scale(1)";

    });

});

// =====================================
// Recommendation Highlight
// =====================================

const recommendation = document.querySelector(".recommendation");

recommendation.addEventListener("click", () => {

    alert(
        "AI Recommendation:\n\n" +
        "✔ Strong Business Model\n" +
        "✔ High Growth Potential\n" +
        "✔ Healthy Financials\n" +
        "✔ Recommended for Investment"
    );

});

// =====================================
// Report Loaded
// =====================================

window.addEventListener("load", () => {

    console.log("AI Due Diligence Report Loaded Successfully.");

});