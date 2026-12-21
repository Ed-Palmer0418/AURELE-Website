// AURELÉ - small beginner-friendly interactions

// FIND YOUR SPACE: suggest a café zone based on the visitor's activity.
const spaceForm = document.getElementById("space-form");

if (spaceForm) {
    spaceForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const activity = document.getElementById("activity").value;
        const result = document.getElementById("space-result");

        const suggestions = {
            study: "<strong>Focus Zone</strong><br>A quieter area for studying and reading.",
            work: "<strong>Focus Zone</strong><br>Choose an individual seat for laptop work.",
            meet: "<strong>Social Zone</strong><br>A shared space for conversations and collaboration.",
            relax: "<strong>Lounge Zone</strong><br>A comfortable area to slow down and enjoy your coffee."
        };

        if (activity === "") {
            result.textContent = "Please choose an activity first.";
        } else {
            result.innerHTML = suggestions[activity];
        }
    });
}

// DEMO ENQUIRY FORM: show a confirmation message only.
// This form does not send or store information.
const enquiryForm = document.getElementById("enquiry-form");

if (enquiryForm) {
    enquiryForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const message = document.getElementById("enquiry-result");
        message.textContent = "Thank you! This is a demonstration form; your message has not been sent.";
        enquiryForm.reset();
    });
}
