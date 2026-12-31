
// Switch between mobile and desktop preview
function setView(view) {

    const container = document.getElementById("pageContainer");

    if (view === "mobile") {
        container.classList.add("mobile-view");
    } else {
        container.classList.remove("mobile-view");
    }
}

// Contact form submission
document.getElementById("contactForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;

    alert("Thank you, " + name + "! Your form has been submitted.");

    this.reset();
});
