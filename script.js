document.getElementById("examForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let mobile = document.getElementById("mobile").value.trim();
    let registerNumber = document.getElementById("registerNumber").value.trim();
    let slot = document.getElementById("slot").value;
    let language = document.getElementById("language").value;
    let category = document.getElementById("category").value;
    let photo = document.getElementById("photo").files.length;
    let declaration = document.getElementById("declaration").checked;
    let message = document.getElementById("message");

    if (!registerNumber || !slot || !language || !category) {
        message.style.color = "red";
        message.textContent = "Please complete all exam-specific fields.";
        return;
    }

    if (mobile.length !== 10) {
        message.style.color = "red";
        message.textContent = "Enter a valid 10-digit mobile number.";
        return;
    }

    if (photo === 0) {
        message.style.color = "red";
        message.textContent = "Please upload your photograph.";
        return;
    }

    if (!declaration) {
        message.style.color = "red";
        message.textContent = "You must accept the declaration.";
        return;
    }

    message.style.color = "green";
    message.textContent = "Exam application submitted successfully.";
    document.getElementById("examForm").reset();
});