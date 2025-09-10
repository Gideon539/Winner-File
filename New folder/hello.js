const button = document.querySelector("button");

button.addEventListener("click", function () {
    const fullNameValue = document.getElementById("fullname").value;
    console.log(fullNameValue);

    const emailValue = document.getElementById("email").value;
    console.log(emailValue);
    const passwordValue = document.getElementById("password").value;
    console.log(passwordValue);
});
