
const form = document.getElementById("loginForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (email && password.length >= 6) {
        message.style.color = "#4ade80";
        message.textContent = "Login successful! Welcome back.";

        form.reset();
    } else {
        message.style.color = "#f87171";
        message.textContent = "Password must contain at least 6 characters.";
    }
});
