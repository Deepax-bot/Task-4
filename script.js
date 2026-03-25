document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    // Get values from the form
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    // Validation: Ensure no empty fields
    if (name === "" || email === "" || message === "") {
        alert("All fields are required!");
        return;
    }

    // LocalStorage: Get existing data or start a new array
    let submissions = JSON.parse(localStorage.getItem("contacts")) || [];

    // Add new data object
    submissions.push({ name, email, message });

    // Save back to LocalStorage
    localStorage.setItem("contacts", JSON.stringify(submissions));

    alert("Form submitted successfully!");
    
    // Redirect to the submissions page to show the stored data
    window.location.href = "submissions.html";
});