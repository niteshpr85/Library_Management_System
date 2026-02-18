
function validateLogin(role) {

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let error = document.getElementById("error");

    if(username === "" || password === "") {
        error.innerHTML = "All fields are required!";
        return false;
    }

    if(role === "admin") {
        window.location.href = "admin_home.html";
    } else {
        window.location.href = "user_home.html";
    }

    return false;
}