// ===============================
// Back Button
// ===============================

const backButton = document.querySelector(".back-btn");

backButton.addEventListener("click", () => {

    window.history.back();

});

// ===============================
// Bookmark
// ===============================

const bookmarkButton = document.querySelector(".bookmark-btn");

let bookmarked = false;

bookmarkButton.addEventListener("click", () => {

    bookmarked = !bookmarked;

    if (bookmarked) {

        bookmarkButton.innerHTML = "⭐ Bookmarked";

        alert("Startup added to bookmarks.");

    }

    else {

        bookmarkButton.innerHTML = "⭐ Bookmark";

        alert("Bookmark removed.");

    }

});

// ===============================
// Approve
// ===============================

const approveButton = document.querySelector(".approve");

approveButton.addEventListener("click", () => {

    const confirmApprove = confirm(
        "Approve this startup for investment?"
    );

    if (confirmApprove) {

        alert("Startup Approved Successfully.");

    }

});

// ===============================
// Reject
// ===============================

const rejectButton = document.querySelector(".reject");

rejectButton.addEventListener("click", () => {

    const confirmReject = confirm(
        "Reject this startup?"
    );

    if (confirmReject) {

        alert("Startup Rejected.");

    }

});

// ===============================
// Schedule Meeting
// ===============================

const meetingButton = document.querySelector(".meeting");

meetingButton.addEventListener("click", () => {

    alert("Meeting Scheduler will open here.");

});

// ===============================
// Send Message
// ===============================

const messageButton = document.querySelector(".message");

messageButton.addEventListener("click", () => {

    alert("Opening Investor Chat...");

});

// ===============================
// Download Pitch Deck
// ===============================

const downloadButton = document.querySelector(".download");

downloadButton.addEventListener("click", () => {

    alert("Downloading Pitch Deck...");

});

// ===============================
// AI Score Color
// ===============================

const score = document.querySelector(".score");

const scoreValue = 94;

if (scoreValue >= 90) {

    score.style.background = "#DCFCE7";
    score.style.color = "#166534";

}

else if (scoreValue >= 70) {

    score.style.background = "#FEF3C7";
    score.style.color = "#92400E";

}

else {

    score.style.background = "#FEE2E2";
    score.style.color = "#991B1B";

}