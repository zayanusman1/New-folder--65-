function validate(e) {
    e.preventDefault();
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const age = document.getElementById("age").value;
    const msgbox = document.getElementById("message");
    let message = "";
    if (email === "") {
        message = "Email is required.";
        msgbox.style.color = "red";
    } else if (password === "") {
        message = "Password is required.";
        msgbox.style.color = "red";
    } else if (age === "") {
        message = "Age is required.";
        msgbox.style.color = "red";
    }
    else {message = "Login successful!"
        msgbox.style.color = "green";
    }
    msgbox.textContent = message;
}
document.getElementById("loginform").onsubmit = validate;
document.getElementById("email").oninput = () => validate({preventDefault: () => {}});
document.getElementById("password").oninput = () => validate({preventDefault: () => {}});
document.getElementById("age").oninput = () => validate({preventDefault: () => {}});