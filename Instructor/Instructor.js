function toggleManage() {
    const box = document.getElementById("manageBox");
    box.style.display = box.style.display === "block" ? "none" : "block";
}

function removeItem(el) {
    el.parentElement.remove();
}

let currentSubmission = null;

function openGrade(button) {
    currentSubmission = button.closest(".submission");
    document.getElementById("gradeModal").style.display = "flex";
}

function closeGrade() {
    document.getElementById("gradeModal").style.display = "none";
}

function submitGrade() {
    const grade = document.getElementById("gradeInput").value;
    if (grade === "") return;

    const gradeSpan = document.createElement("span");
    gradeSpan.className = "graded";
    gradeSpan.innerText = grade + "%";

    currentSubmission.innerHTML = currentSubmission.innerHTML.replace(
        currentSubmission.querySelector("button").outerHTML,
        ""
    );

    currentSubmission.appendChild(gradeSpan);

    closeGrade();
    document.getElementById("gradeInput").value = "";
}

function openAssignment() {
    document.getElementById("assignmentModal").style.display = "flex";
}

function triggerFile() {
    document.getElementById("hiddenFileInput").click();
}

function saveAssignment() {
    const name = document.getElementById("assignmentName").value;
    const fileInput = document.getElementById("hiddenFileInput");

    if (!name || fileInput.files.length === 0) {
        alert("Please enter assignment name and choose a file");
        return;
    }

    const uploadedFilesDiv = document.getElementById("uploadedFiles");

    for (let i = 0; i < fileInput.files.length; i++) {
        const fileItem = document.createElement("div");
        fileItem.className = "item";
        fileItem.innerText = name + " - " + fileInput.files[i].name;
        uploadedFilesDiv.appendChild(fileItem);
    }

    fileInput.value = "";
    document.getElementById("assignmentName").value = "";
    document.getElementById("assignmentModal").style.display = "none";
}

function closeAssignment() {
    document.getElementById("assignmentModal").style.display = "none";
    document.getElementById("assignmentName").value = "";
    document.getElementById("hiddenFileInput").value = "";
}