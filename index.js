
const signupForm = document.getElementById("signupForm");
const signMessage = document.getElementById("signMessage");

signupForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const tel = document.getElementById("tel").value;
    const password = document.getElementById("password").value;
    const confPassword = document.getElementById("confPassword").value;

    if (password !== confPassword) {
        signMessage.textContent = "Passwords do not match!";
        signMessage.style.color = "red";
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    if (users.some(u => u.email === email)) {
        signMessage.textContent = "Email already registered";
        signMessage.style.color = "red";
        return;
    }

    users.push({ email, tel, password });
    localStorage.setItem("users", JSON.stringify(users));

    signMessage.textContent = "Sign up successful!";
    signMessage.style.color = "green";
    window.location.href = "login.html";
    signupForm.reset();
});
