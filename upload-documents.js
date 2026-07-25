// ======================================
// File Upload Module
// ======================================

const uploadBtn = document.getElementById("uploadBtn");
const fileInput = document.getElementById("fileInput");
const fileTable = document.getElementById("fileTable");
const backBtn = document.querySelector(".back-btn");

// Open File Picker
uploadBtn.addEventListener("click", () => {
    fileInput.click();
});

// Store uploaded files
let uploadedFiles = JSON.parse(localStorage.getItem("uploadedFiles")) || [];

// Display Files
function displayFiles() {

    fileTable.innerHTML = "";

    if (uploadedFiles.length === 0) {

        fileTable.innerHTML = `
            <tr>
                <td colspan="4" style="text-align:center;">
                    No files uploaded yet.
                </td>
            </tr>
        `;

        return;
    }

    uploadedFiles.forEach((file, index) => {

        fileTable.innerHTML += `
            <tr>
                <td>${file.name}</td>
                <td>${file.size}</td>
                <td style="color:green;">Uploaded</td>
                <td>
                    <button class="action-btn preview"
                        onclick="previewFile('${file.name}')">
                        Preview
                    </button>

                    <button class="action-btn download"
                        onclick="downloadFile('${file.name}')">
                        Download
                    </button>

                    <button class="action-btn delete"
                        onclick="deleteFile(${index})">
                        Delete
                    </button>
                </td>
            </tr>
        `;

    });

}

// Upload Files
fileInput.addEventListener("change", function () {

    const files = this.files;

    for (let file of files) {

        uploadedFiles.push({

            name: file.name,

            size: (file.size / 1024).toFixed(2) + " KB"

        });

    }

    localStorage.setItem(
        "uploadedFiles",
        JSON.stringify(uploadedFiles)
    );

    alert("Files Uploaded Successfully!");

    displayFiles();

});

// Preview File
function previewFile(fileName) {

    alert("Previewing: " + fileName);

}

// Download File
function downloadFile(fileName) {

    alert("Downloading: " + fileName);

}

// Delete File
function deleteFile(index) {

    const confirmDelete = confirm(
        "Delete this document?"
    );

    if (confirmDelete) {

        uploadedFiles.splice(index, 1);

        localStorage.setItem(
            "uploadedFiles",
            JSON.stringify(uploadedFiles)
        );

        displayFiles();

    }

}

// Dashboard Button
backBtn.addEventListener("click", () => {

    window.location.href = "startup-dashboard.html";

});

// Load Existing Files
displayFiles();