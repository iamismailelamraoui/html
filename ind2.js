
const loginForm = document.getElementById("loginForm");
const loginMessage = document.getElementById("loginMessage");


loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(u => u.email === email && u.password === password);

    if (user) {

        window.alert("Login successful!");
        localStorage.setItem("logedin", JSON.parse(user));
        window.location.href = "web2.html";

    } else {
        window.alert("Email or password incorrect");
    }

    loginForm.reset();
});