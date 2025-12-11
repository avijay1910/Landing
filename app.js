document.getElementById("ctaBtn").addEventListener("click", function () {
    alert("Thanks for clicking! 🚀");
});
const form = document.getElementById("contactForm");
const statusText = document.getElementById("formStatus");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    statusText.innerText = "Sending...";
    setTimeout(() => {
        statusText.innerText = "Message sent successfully! 🚀";
        form.reset();
    }, 1000);
});
