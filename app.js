document.getElementById("ctaBtn").addEventListener("click", function () {
    alert("Thanks for clicking! 🚀");
});
const toggle = document.getElementById("themeToggle");

toggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
});

