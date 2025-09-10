document.getElementById("signupForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
   const number = document.getElementById("number").value.trim();
    const message = document.getElementById("message");
    // Basic validation
    if (!username || !email || !password || !confirmPassword ||!number) {
        message.textContent = "Please fill in all fields.";
        return;
    }

    if (!validateEmail(email)) {
        message.push("Invalid email format");
        return;
    }
    if(password.length <= 6){
         message.textContent ="Password is too short ";
        return;
    }

    if (password !== confirmPassword) {
        message.textContent = "Passwords do not match.";
        return;
    }

    // Simulate successful signup
    message.style.color = "white";
    message.textContent = "Signup successful!";
    document.getElementById("signupForm").reset();
});

// Email format checker
function validateEmail(email) {
    const re =/[^\s@]+@[^\s@]+\.[^\s@]/;
    return re.test(String(email).toLowerCase());
}
